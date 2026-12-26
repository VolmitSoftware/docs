---
title: "Mutation Abilities - Ranged"
description: "The abilities of every mutation Ranged leads"
published: true
date: 2026-12-23T18:48:43.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Pickaxes](/adapt/mutation-abilities/pickaxe) · [All mutations](/adapt/mutation-abilities) · [Rift →](/adapt/mutation-abilities/rift)

Choose a partner below to see the three abilities you get when **Ranged** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/ranged/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/ranged/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Ranged leading Agility makes the **Fleet Marksman**. [Swap lead to Agility](/adapt/mutation-abilities/agility#ranged)

[← Previous](/adapt/mutation-abilities/pickaxe#unarmed "Iron-Fisted Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#architect "Stonewrought Marksman")

### Air Draw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Air Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-agility/1-air-draw.408f334e7c0c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Air Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-agility/1-air-draw.e431b5102aa0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Air Draw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-agility/1-air-draw-pack.37c3113fe9d8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Air Draw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-agility/1-air-draw-pack.b5adfca726a8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Air Draw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-agility/1-air-draw-plain.80015f2d2bc9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Air Draw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-agility/1-air-draw-plain.57d244d17f3b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Drawing a bow in the air slows your fall. Half draws fly as full shots, and your first hit before landing refills Skyrunner.

How to use: Draw a bow while airborne.

| Key | Default | What it does |
|---|---|---|
| `slowFallTicksAtFirstLevel` | `40` | Ticks of slowed fall per airtime at level 1. |
| `slowFallTicksAtTopLevel` | `80` | Ticks of slowed fall per airtime at the top level. |
| `fullDrawSpeed` | `3` | Speed of a fully drawn arrow, in blocks per tick. |
| `minimumDraw` | `0.5` | Least draw an air shot needs to fly fully drawn, from 0 to 1. 0.5 is half a draw. |
| `cooldownMillis` | `0` | Cooldown after an air shot, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |

### Slipped Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slipped Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-agility/2-slipped-guard.8abb7263e6dc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slipped Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-agility/2-slipped-guard.7e87e8293623-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Slipped Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-agility/2-slipped-guard-pack.a5060e91870e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Slipped Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-agility/2-slipped-guard-pack.aeb280bbcf7b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Slipped Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-agility/2-slipped-guard-plain.0e6bb541f37e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Slipped Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-agility/2-slipped-guard-plain.05eb7e0ca2fe-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

While you draw a bow, the first melee blow that would hit you is sidestepped. You slip clear, keep your draw, and your next shot flies at full strength.

How to use: Get hit in melee while drawing a bow.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow", "minecraft:crossbow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `slipBlocksByLevel` | `2, 2.5, 3` | Blocks you slip clear of the blow at levels 1, 2 and 3. |
| `fullDrawWindowMillis` | `1500` | Milliseconds after a slip in which your next shot flies fully drawn. |
| `fullDrawSpeed` | `3` | Speed of a fully drawn arrow, in blocks per tick. |
| `minimumDraw` | `0.5` | Least draw the answering shot needs to fly fully drawn, from 0 to 1. 0.5 is half a draw. |

### Running Release

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Release" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-agility/3-running-release.c0f809efa0da-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Running Release" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-agility/3-running-release.375cfafd0f66-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Running Release, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-agility/3-running-release-pack.64be9d965050-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Running Release, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-agility/3-running-release-pack.af56c1a560a5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Running Release, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-agility/3-running-release-plain.22dddb5d2061-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Running Release, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-agility/3-running-release-plain.758da5b099dd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Drawing a bow no longer slows you down. Run at full pace with the string drawn; shots loosed on the run fly faster. Full speed needs the Adapt client.

How to use: Draw a bow while moving.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow", "minecraft:crossbow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `keepSpeedByLevel` | `0.5, 0.75, 1` | Share of your movement speed the Adapt client keeps while drawing, at levels 1, 2 and 3. Vanilla keeps 0.2. |
| `keepSprintLevel` | `3` | Least level at which starting a draw no longer drops your sprint on the Adapt client. |
| `fallbackSpeedCap` | `0.3` | Largest movement speed bonus a vanilla client gets while drawing, as a share of its speed. |
| `releaseSpeedBonusByLevel` | `0.1, 0.2, 0.3` | Extra arrow speed for a shot loosed faster than a walk, at levels 1, 2 and 3. |
| `walkSpeed` | `0.22` | Ground speed, in blocks per tick, a shot has to beat to count as loosed on the run. A walk is about 0.22. |

## Architect {#architect .pt-4 .pt-md-0}

Ranged leading Architect makes the **Stonewrought Marksman**. [Swap lead to Architect](/adapt/mutation-abilities/architect#ranged)

[← Previous](/adapt/mutation-abilities/ranged#agility "Fleet Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#axes "Cleaving Marksman")

### Span Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Span Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-architect/1-span-shot.d4719f0c4ccd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Span Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-architect/1-span-shot.dd01203de337-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Span Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-architect/1-span-shot-pack.edc563fa4d99-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Span Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-architect/1-span-shot-pack.99c4a7a89fde-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Span Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-architect/1-span-shot-plain.10dfb0c8eadb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Span Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-architect/1-span-shot-plain.18bf2a9861f1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and shoot with a block in your off hand: a path of that block builds from your feet to where the arrow lands, as a staircase where it climbs.

How to use: Sneak and shoot with a block in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `maxLengthByLevel` | `24, 40, 64` | Most blocks one span lays at levels 1, 2 and 3. |
| `blocksPerTick` | `4` | Blocks laid per tick, before the server-wide buildBlocksPerTick cap. |
| `stairSlopeDegrees` | `30` | Slope in degrees above which the span is laid as a staircase. |

### Long Trowel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Long Trowel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-architect/2-long-trowel.564ca379768b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Long Trowel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-architect/2-long-trowel.6b8fdf84e53f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Long Trowel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-architect/2-long-trowel-pack.e428de10aaaf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Long Trowel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-architect/2-long-trowel-pack.2696401dd77c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Long Trowel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-architect/2-long-trowel-plain.91e892233210-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Long Trowel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-architect/2-long-trowel-plain.caa18d6e1378-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 s, 0.75 s, 0.5 s at levels 1, 2 and 3.

Shoot a block face with a block in your off hand and Builder's Wand covers it from where you stand, up to 48 blocks away.

How to use: Shoot a block face with a block in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 750, 500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `areaByLevel` | `9, 16, 25` | Most blocks one shot adds to the struck face at levels 1, 2 and 3. |
| `rangeByLevel` | `32, 40, 48` | Farthest a struck face may be from you, in blocks, at levels 1, 2 and 3. |
| `blocksPerTick` | `8` | Blocks laid per tick, before the server-wide buildBlocksPerTick cap. |

### Watchtower

<div class="adapt-demo">
<video aria-label="First-person demonstration of Watchtower" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-architect/3-watchtower.f7585f29aceb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Watchtower" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-architect/3-watchtower.d3fa9e27219e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Watchtower, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-architect/3-watchtower-pack.c068b0c90246-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Watchtower, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-architect/3-watchtower-pack.28efcfff41c2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Watchtower, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-architect/3-watchtower-plain.f6b4abd30daa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Watchtower, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-architect/3-watchtower-plain.2230a0be122a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 min, 50 s, 40 s at levels 1, 2 and 3.

Press swap-hands with your bow on the ground and a block pillar lifts you up, ringed with a parapet. It folds back down after a while.

How to use: Press swap-hands with a bow in hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 50000, 40000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heightByLevel` | `4, 6, 8` | Blocks the tower lifts you at levels 1, 2 and 3. |
| `lifeTicksByLevel` | `600, 900, 1200` | Ticks the tower stands before it folds at levels 1, 2 and 3. |
| `stepTicks` | `3` | Ticks between lifts while the tower rises. |
| `foldStepTicks` | `4` | Ticks between blocks as the tower folds. |
| `liftVelocity` | `0.42` | Upward velocity of each lift, in blocks per tick. |
| `foldWaitTicks` | `40` | Ticks a fold step waits for you to land on the top block before the rest folds at once. |
| `spareLifts` | `3` | Lifts allowed beyond one per level before a tower that cannot rise stops where it is. |

## Axes {#axes .pt-4 .pt-md-0}

Ranged leading Axes makes the **Cleaving Marksman**. [Swap lead to Axes](/adapt/mutation-abilities/axes#ranged)

[← Previous](/adapt/mutation-abilities/ranged#architect "Stonewrought Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#blocking "Shielded Marksman")

### Splitting Arrows

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splitting Arrows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-axes/1-splitting-arrows.77e92243df2e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Splitting Arrows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-axes/1-splitting-arrows.74c06550de05-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Splitting Arrows, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-axes/1-splitting-arrows-pack.c79c64cb3cf2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Splitting Arrows, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-axes/1-splitting-arrows-pack.ac6e3a0c74ac-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Splitting Arrows, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-axes/1-splitting-arrows-plain.636462cacd70-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Splitting Arrows, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-axes/1-splitting-arrows-plain.f4e8826b1212-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Every arrow hit shreds armor as Sundering Cleave does, and your arrows hit harder for each stack. An arrow on a raised shield knocks it down briefly.

How to use: Hit creatures with arrows.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `stacksByLevel` | `3, 4, 5` | Most shred stacks arrows build at levels 1, 2 and 3 when Sundering Cleave is not held. Held, its own cap applies. |
| `fallbackArmorByLevel` | `2, 2.5, 3` | Armor each stack removes at levels 1, 2 and 3 when Sundering Cleave is not held. |
| `damagePerStack` | `0.05` | Share of the arrow's damage each stack adds on that target. |
| `shieldDisableTicksByLevel` | `30, 40, 50` | Ticks an arrow disables a raised shield at levels 1, 2 and 3. |
| `shieldLockMillis` | `8000` | Milliseconds before the same target's shield can be disabled by you again. |

### Cleaving Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cleaving Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-axes/2-cleaving-shot.f938fe2d7931-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cleaving Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-axes/2-cleaving-shot.02e4269e2ee9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Cleaving Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-axes/2-cleaving-shot-pack.ba27ebb6dbea-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Cleaving Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-axes/2-cleaving-shot-plain.9909f1e09765-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

An arrow hit from at least half a draw cleaves into the creatures around the target and shreds their armor. A full draw that kills cleaves once more.

How to use: Hit a creature in a crowd.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `minDraw` | `0.5` | Draw, from 0 to 1, an arrow needs to cleave. |
| `targetsByLevel` | `2, 3, 5` | Creatures around the target one cleave hits at levels 1, 2 and 3. |
| `shareByLevel` | `0.4, 0.6, 0.8` | Share of the arrow's damage each cleaved creature takes at levels 1, 2 and 3. |
| `radius` | `3` | Blocks around the target the cleave reaches. |

### Felling Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felling Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-axes/3-felling-arrow.564fa9f05b53-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Felling Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-axes/3-felling-arrow.edf58a750c45-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Felling Arrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-axes/3-felling-arrow-pack.bdccb7f696d4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Felling Arrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-axes/3-felling-arrow-pack.dd981cb600f3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Felling Arrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-axes/3-felling-arrow-plain.2523e559c87a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Felling Arrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-axes/3-felling-arrow-plain.392278439595-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3.

A full draw arrow into a natural tree fells all of it as Timberfall would, and the wood flies back to you. Your best hotbar axe pays the wear.

How to use: Shoot a tree trunk with a full draw.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `maxRange` | `48` | Blocks between you and the struck trunk the arrow can fell from. |
| `maxTrunk` | `32` | Most trunk blocks searched below the struck block to find the foot of the tree. |
| `wearPerLog` | `1` | Axe durability spent for each log felled. |

## Blocking {#blocking .pt-4 .pt-md-0}

Ranged leading Blocking makes the **Shielded Marksman**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#ranged)

[← Previous](/adapt/mutation-abilities/ranged#axes "Cleaving Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#brewing "Distilled Marksman")

### Pavise Archer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pavise Archer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-blocking/1-pavise-archer.42f524d5302c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pavise Archer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-blocking/1-pavise-archer.02fd02b01030-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pavise Archer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-blocking/1-pavise-archer-pack.7732ddc9ebcc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pavise Archer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-blocking/1-pavise-archer-pack.85ef3b7be3cc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pavise Archer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-blocking/1-pavise-archer-plain.ddf8e92ae241-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pavise Archer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-blocking/1-pavise-archer-plain.3c27d250f433-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

With a shield in your off hand, drawing a bow keeps the shield up. Mob shots from the front are blocked, melee is softened, and one player shot per rest is blocked.

How to use: Draw a bow with a shield in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `frontArcDegrees` | `120` | Width of the covered arc in front of you, in degrees. |
| `meleeReductionByLevel` | `0.5, 0.65, 0.8` | Share of a melee hit the shield takes while you draw, at levels 1, 2 and 3. |
| `restMillisByLevel` | `1500, 1250, 1000` | Milliseconds after a blocked player shot in which further player shots get through, at levels 1, 2 and 3. Mob shots are always blocked. |
| `axeDisableTicks` | `100` | Ticks an axe hit takes the shield out after the blow it softens, as vanilla disables a shield. |

### Bash Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bash Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-blocking/2-bash-shot.204e010aa7e6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bash Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-blocking/2-bash-shot.879c93851ce3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bash Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-blocking/2-bash-shot-pack.adc6d7a9e0db-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bash Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-blocking/2-bash-shot-pack.32b42fdc0156-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bash Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-blocking/2-bash-shot-plain.7a0ee313a92b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bash Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-blocking/2-bash-shot-plain.bd718b7ad424-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A melee hit on your shield while you draw bashes the attacker back and slows it, and your next arrow at it flies at full draw speed as a critical hit.

How to use: Take a melee hit on your shield while drawing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow", "minecraft:crossbow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `shoveBlocksByLevel` | `3, 4, 5` | Blocks the attacker is bashed back at levels 1, 2 and 3. |
| `slowTicks` | `30` | Ticks the bashed attacker is slowed. |
| `critWindowMillis` | `3000` | Milliseconds after a bash in which your next shot at the attacker flies at full draw as a critical hit. |
| `perAttackerMillis` | `4000` | Milliseconds before the same attacker can be bashed again. |
| `aimConeDegrees` | `25` | Widest sideways angle between your shot and the attacker, in degrees, for a shot to count as aimed at it. |
| `fullDrawSpeed` | `3` | Speed of a fully drawn arrow, in blocks per tick. |

### Grudge Seeker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grudge Seeker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-blocking/3-grudge-seeker.3f1c1bf355ff-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grudge Seeker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-blocking/3-grudge-seeker.759c61e40fc3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Grudge Seeker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-blocking/3-grudge-seeker-pack.fe6dcaa2e809-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Grudge Seeker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-blocking/3-grudge-seeker-pack.fff5d45e370c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Grudge Seeker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-blocking/3-grudge-seeker-plain.54e0ff2ccb3c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Grudge Seeker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-blocking/3-grudge-seeker-plain.28ce19fb0aa4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Shots your shield blocks build a grudge. Your next arrow from at least a half draw seeks the latest shooter and hits harder for every shot it blocked. It does not seek players.

How to use: Block shots, then shoot back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `bonusPerGrudgeByLevel` | `0.2, 0.3, 0.4` | Extra damage of the grudge arrow for each blocked shot, at levels 1, 2 and 3. |
| `maxGrudgesByLevel` | `3, 4, 5` | Most blocked shots from one shooter that count, at levels 1, 2 and 3. |
| `playerGrudgeCap` | `2` | Most blocked shots from a player that count at any level. |
| `seekPlayers` | `false` | Whether the grudge arrow also turns toward a player shooter. |
| `minForce` | `0.5` | Least draw the answering shot needs, from 0 to 1. 0.5 is half a draw. |
| `windowMillis` | `10000` | Milliseconds after the last blocked shot in which a grudge can still be answered. |
| `range` | `48` | Blocks within which the arrow keeps seeking the shooter. |
| `turnDegreesPerTick` | `12` | Largest turn of the arrow per tick, in degrees. |
| `seekTicks` | `60` | Ticks the arrow keeps seeking after it leaves the bow. |

## Brewing {#brewing .pt-4 .pt-md-0}

Ranged leading Brewing makes the **Distilled Marksman**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#ranged)

[← Previous](/adapt/mutation-abilities/ranged#blocking "Shielded Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#chronos "Timeless Marksman")

### Vial Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vial Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-brewing/1-vial-arrow.96f12fc525e6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Vial Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-brewing/1-vial-arrow.c8e92b4f43a3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Vial Arrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-brewing/1-vial-arrow-pack.c83d26349221-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Vial Arrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-brewing/1-vial-arrow-pack.b1f79fb9e925-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Vial Arrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-brewing/1-vial-arrow-plain.ea682a67a35b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Vial Arrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-brewing/1-vial-arrow-plain.5a434255f9f3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Hold a splash or lingering potion in your off hand and shoot a fully drawn bow: the arrow splashes a weaker dose of that potion where it lands. One potion lasts a few shots. Harmful effects never touch you, and a lingering potion splashes without leaving a cloud.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `shotsPerPotionByLevel` | `2, 3, 4` | Shots one potion lasts at levels 1, 2 and 3. |
| `strengthByLevel` | `0.4, 0.6, 0.8` | Share of the potion's strength each arrow's splash carries at levels 1, 2 and 3. |
| `splashRadius` | `4` | Radius of an arrow's splash, in blocks. |
| `lingerTicks` | `200` | Ticks a lingering cloud stays where the arrow landed, where the server can leave one. |

### Contagion

<div class="adapt-demo">
<video aria-label="First-person demonstration of Contagion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-brewing/2-contagion.a7153c288ac1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Contagion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-brewing/2-contagion.72743a0bef2e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Contagion, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-brewing/2-contagion-pack.f6ace3eef356-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Contagion, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-brewing/2-contagion-pack.cabb7db576c5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Contagion, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-brewing/2-contagion-plain.672354f7355f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Contagion, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-brewing/2-contagion-plain.9e67a3b78cda-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

An arrow kill on a creature carrying your harmful potions bursts them onto everything nearby, and those creatures burst too when they fall.

How to use: Kill a dosed creature with an arrow.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `radiusByLevel` | `4, 5, 6` | Blocks around the body each burst reaches at levels 1, 2 and 3. |
| `chainCapByLevel` | `3, 5, 8` | How many bursts one chain can make at levels 1, 2 and 3. |

### Battle Tonic

<div class="adapt-demo">
<video aria-label="First-person demonstration of Battle Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-brewing/3-battle-tonic.293b12742d63-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Battle Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-brewing/3-battle-tonic.51b7189c6ca3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Battle Tonic, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-brewing/3-battle-tonic-pack.c52a98871e20-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Battle Tonic, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-brewing/3-battle-tonic-pack.85be0d5da3dd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Battle Tonic, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-brewing/3-battle-tonic-plain.8a222d55ef4b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Battle Tonic, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-brewing/3-battle-tonic-plain.eec4e77f5f59-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Arrow hits on enemies add time back to the potions you drank, up to their full length, so your buffs last as long as you keep hitting.

How to use: Drink potions, then keep hitting.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `refillTicksByLevel` | `40, 60, 80` | Ticks each hit adds back to every helpful potion effect you drank at levels 1, 2 and 3. |
| `regenerationBonusTicksByLevel` | `0, 0, 20` | Extra ticks each hit adds to Regeneration at levels 1, 2 and 3, still never past its drunk length. |

## Chronos {#chronos .pt-4 .pt-md-0}

Ranged leading Chronos makes the **Timeless Marksman**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#ranged)

[← Previous](/adapt/mutation-abilities/ranged#brewing "Distilled Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#crafting "Forged Marksman")

### Replayed Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Replayed Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-chronos/1-replayed-shot.f144602c493d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Replayed Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-chronos/1-replayed-shot.6541f001fca2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Replayed Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-chronos/1-replayed-shot-pack.e214e3beaf73-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Replayed Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-chronos/1-replayed-shot-pack.f53dd19d78c3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Replayed Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-chronos/1-replayed-shot-plain.a707b21bc645-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Replayed Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-chronos/1-replayed-shot-plain.a3714a0a17fd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 3 s, 2 s, 1.5 s at levels 1, 2 and 3.

Every full draw is followed by an echo that leaves your bow a moment later and flies at the creature your arrow hit, or along the shot's path if it missed. Echoes spend no arrow, cannot be picked up and cannot echo.

How to use: Shoot with a full draw.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 2000, 1500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageShareByLevel` | `0.6, 0.8, 1` | Share of the shot's damage the echo deals at levels 1, 2 and 3. |
| `delayTicks` | `12` | Ticks between the shot and its echo. |
| `fullDrawForce` | `1` | Draw strength a shot needs, from 0 to 1. |
| `range` | `48` | Furthest the echo aims at the creature the shot hit, in blocks. |
| `turnDegreesPerTick` | `5` | Largest turn of the echo per tick toward its target, in degrees. |
| `seekTicks` | `30` | Ticks the echo keeps turning toward its target after it leaves the bow. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |

### Stopped Volley

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stopped Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-chronos/2-stopped-volley.7f569fd87e61-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stopped Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-chronos/2-stopped-volley.bdce3a59d8fb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stopped Volley, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-chronos/2-stopped-volley-pack.1663ea3fb1c0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stopped Volley, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-chronos/2-stopped-volley-pack.8c6fbb0519df-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stopped Volley, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-chronos/2-stopped-volley-plain.bff927e8a1b0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stopped Volley, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-chronos/2-stopped-volley-plain.75fca4bf8d08-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 25 s, 20 s, 15 s at levels 1, 2 and 3.

Press swap-hands while drawing to stop time for your arrows: every shot hangs a block in front of the bow, aimed where you aimed. Press it again, or wait out the hold, and they all fly together with bonus damage.

How to use: Press swap-hands while drawing, shoot, press again.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `25000, 20000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `maxArrowsByLevel` | `3, 4, 5` | Most arrows the stopped moment holds at levels 1, 2 and 3. |
| `damageBonusByLevel` | `0.2, 0.3, 0.4` | Damage added to every held arrow on release at levels 1, 2 and 3, as a share. |
| `sessionMillis` | `6000` | Milliseconds the stopped moment lasts before it lets go by itself. |
| `holdDistance` | `1` | Blocks in front of the bow where a held arrow hangs. |

### Clockstop Arrows

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clockstop Arrows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-chronos/3-clockstop-arrows.ccc9e8bb2e06-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Clockstop Arrows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-chronos/3-clockstop-arrows.1f80a4c445da-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Clockstop Arrows, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-chronos/3-clockstop-arrows-pack.288f8e48c28b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Clockstop Arrows, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-chronos/3-clockstop-arrows-pack.c750f4c3d704-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Clockstop Arrows, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-chronos/3-clockstop-arrows-plain.f2c131d81a12-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Clockstop Arrows, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-chronos/3-clockstop-arrows-plain.ac1422451585-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each arrow hit slows the creature's clock, and the third hit within a few seconds stops it in place for a moment. Bosses are stopped for half as long, a creature can be stopped once per lock, and players are only slowed.

How to use: Hit the same creature three times.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `stacksToStop` | `3` | Hits on one creature that stop it. |
| `stackWindowTicks` | `80` | Ticks after a hit within which the next hit stacks. |
| `slowTicks` | `80` | Ticks a stack of slowed time lasts. |
| `stopTicksByLevel` | `20, 30, 40` | Ticks a stopped creature stays stopped at levels 1, 2 and 3. |
| `bossStopShare` | `0.5` | Share of the stop a boss gets. |
| `stopLockTicks` | `160` | Ticks after a stop before the same creature can be stopped again. |
| `playerMaxStacks` | `2` | Most stacks a player can be given; players are never stopped. |
| `rootAmplifier` | `10` | Slowness amplifier the stop gets where the server cannot scale a creature's ticks. |
| `trackedTargetLimit` | `256` | Creatures tracked before spent stacks are swept. |

## Crafting {#crafting .pt-4 .pt-md-0}

Ranged leading Crafting makes the **Forged Marksman**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#ranged)

[← Previous](/adapt/mutation-abilities/ranged#chronos "Timeless Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#discovery "Wayfaring Marksman")

### Quiver Craft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiver Craft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-crafting/1-quiver-craft.7cd13435448f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quiver Craft, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-crafting/1-quiver-craft-pack.e32cd18ea8d9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quiver Craft, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-crafting/1-quiver-craft-plain.395b832b36e4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Right-click with a bow while you carry no arrows to turn flint, sticks and feathers from your inventory into a few plain arrows. With Field Workshop, each right-click makes more.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `arrowsByLevel` | `4, 8, 12` | Arrows one empty draw crafts at levels 1, 2 and 3. |
| `arrowsPerSet` | `4` | Arrows made from one flint, one stick and one feather. |
| `bulkArtisanMultiplier` | `2` | How many times as many arrows a draw crafts while Bulk Artisan is learned. |

### Kept Tips

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kept Tips" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-crafting/2-kept-tips.3fd14b91bbce-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Kept Tips" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-crafting/2-kept-tips.34955d34609a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Kept Tips, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-crafting/2-kept-tips-pack.017441d9bd72-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Kept Tips, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-crafting/2-kept-tips-pack.aed9407cda07-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Kept Tips, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-crafting/2-kept-tips-plain.b45687709e61-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Kept Tips, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-crafting/2-kept-tips-plain.99a37ab1c7cc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Arrow Recovery](/adapt/26-skill-ranged#arrow-recovery-ranged-recovery).

Passive: every few hits your tipped arrows land on a mob or player, one tipped arrow with the same effect comes back to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `keepEveryByLevel` | `4, 3, 2` | One in this many tipped arrow hits comes back with its tip, at levels 1, 2 and 3. |

### Bundled Volley

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bundled Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-crafting/3-bundled-volley.0e4a2f6a4ac0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bundled Volley, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-crafting/3-bundled-volley-pack.5bab4465a6dd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bundled Volley, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-crafting/3-bundled-volley-plain.298e1e505e47-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 4.5 s, 3.5 s, 2.5 s at levels 1, 2 and 3.

Shoot a bow with a bundle holding plain arrows in your off hand to fire extra arrows from the bundle, fanned out beside your shot. Each extra arrow deals a share of the main arrow's damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4500, 3500, 2500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `extraArrowsByLevel` | `1, 2, 3` | Extra arrows a split shot spends from the bundle at levels 1, 2 and 3. |
| `extraDamageShare` | `0.4` | Share of the shot's damage each extra arrow deals. |
| `spreadDegrees` | `5` | Angle between the shot and each pair of extra arrows, in degrees. |

## Discovery {#discovery .pt-4 .pt-md-0}

Ranged leading Discovery makes the **Wayfaring Marksman**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#ranged)

[← Previous](/adapt/mutation-abilities/ranged#crafting "Forged Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#enchanting "Runic Marksman")

### Scout Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scout Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-discovery/1-scout-arrow.9a05a3bc4278-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Scout Arrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-discovery/1-scout-arrow-pack.4ad8ba282a23-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Scout Arrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-discovery/1-scout-arrow-plain.32caf23d3f5c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1.5 s.

Passive: when your arrow hits a block, chests, barrels, spawners and vaults around it get an outline you can see through blocks for a few seconds. From level 3, ores nearby are outlined too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1500, 1500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `radiusByLevel` | `3, 5, 6` | Blocks around the arrow searched at levels 1, 2 and 3. |
| `outlineTicksByLevel` | `180, 240, 320` | Ticks the outlines stay at levels 1, 2 and 3. |
| `oreLevel` | `3` | Level from which ores are outlined too. |
| `maxOutlines` | `32` | Most outlines one arrow shows. |

### Weak Spot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Weak Spot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-discovery/2-weak-spot.edfd9d0fcd54-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Weak Spot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-discovery/2-weak-spot-pack.a8c68f7af911-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Weak Spot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-discovery/2-weak-spot-plain.8dd4db4f1a7d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Start drawing a bow while looking at a mob or player to note its weak spot for a while. Your arrows that hit it then ignore part of its armor.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `armorIgnoredByLevel` | `0.2, 0.35, 0.5` | Share of the target's armor arrows ignore at levels 1, 2 and 3. |
| `markTicks` | `600` | Ticks a looked-over creature stays marked. |
| `lookRange` | `48` | Blocks a drawn bow reads a creature from. |

### Brush Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brush Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-discovery/3-brush-shot.179c55cff0fc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brush Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-discovery/3-brush-shot-pack.7a62f1774f0c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brush Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-discovery/3-brush-shot-plain.7608800eddf0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 7.5 s, 5 s, 3 s at levels 1, 2 and 3.

An arrow that lands in sand, gravel or soft earth brushes out the nearest suspicious block close by with Archaeologist's rolls, and Fetch Shot brings the find to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `7500, 5000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `rareChance` | `0.15` | Chance the find is one of Archaeologist's rare rewards. |
| `searchRadiusByLevel` | `3, 4, 5` | Blocks around the arrow searched for suspicious sand or gravel at levels 1, 2 and 3. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Ranged leading Enchanting makes the **Runic Marksman**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#ranged)

[← Previous](/adapt/mutation-abilities/ranged#discovery "Wayfaring Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#excavation "Earthen Marksman")

### Disenchanting Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Disenchanting Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-enchanting/1-disenchanting-shot.1d963a1f8b8c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Disenchanting Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-enchanting/1-disenchanting-shot.5f12e597e1b7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Disenchanting Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-enchanting/1-disenchanting-shot-pack.86ce6afc56f6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Disenchanting Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-enchanting/1-disenchanting-shot-pack.a948950dd54f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Disenchanting Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-enchanting/1-disenchanting-shot-plain.e048a8a69de1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Disenchanting Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-enchanting/1-disenchanting-shot-plain.8258a23d63d3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when your arrow kills a mob wearing or holding enchanted gear, it may drop an enchanted book with one of that gear's enchantments. Kills from long range drop a book more often.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `bookChanceByLevel` | `0.3, 0.45, 0.65` | Chance a bow kill drops a book at levels 1, 2 and 3. |
| `rangeMultiplierByLevel` | `1.5, 2, 3` | How many times the book chance a long range kill gets at levels 1, 2 and 3. |
| `longRange` | `20` | Blocks from the mob from which a kill counts as long range. |

### Ward Breaker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ward Breaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-enchanting/2-ward-breaker.c773d6c2ebd2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ward Breaker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-enchanting/2-ward-breaker-pack.027cd6e627ec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ward Breaker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-enchanting/2-ward-breaker-plain.f2dd3ba5d69e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A full draw or crossbow bolt steals one beneficial effect from a mob. Protective enchantments on its armor lose strength and add damage to your shot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stolenTicksByLevel` | `100, 160, 240` | Longest borrowed enchantment in ticks. |
| `stealableEffects` | `"resistance", "strength", "regeneration", "speed", "fire_resistance", "invisibility"` | Beneficial effects a charged shot can steal, in priority order. |
| `launchers` | `"minecraft:bow", "minecraft:crossbow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `pointsIgnoredByLevel` | `4, 6, 8` | Protection points against arrows the shot ignores at levels 1, 2 and 3; Protection gives 1 per level and Projectile Protection 2. |
| `damagePerLevelByLevel` | `0.25, 0.375, 0.5` | Damage each worn protective enchantment level adds at levels 1, 2 and 3. |
| `maxLevelsCounted` | `8` | Most protective enchantment levels that add damage. |
| `perTargetTicks` | `60` | Ticks before the same target can be broken again. |

### Reroll Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reroll Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-enchanting/3-reroll-shot.3d8cb293711a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Reroll Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-enchanting/3-reroll-shot-pack.0b7269e41e38-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Reroll Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-enchanting/3-reroll-shot-plain.4f74e87d27f5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 16 s, 10 s, 6 s at levels 1, 2 and 3.

Shoot an enchanting table and its offers reshuffle for you, for one lapis and one level. Cheaper than Offer Reroll.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `16000, 10000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow", "minecraft:crossbow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `rangeByLevel` | `12, 20, 32` | Farthest the table may be from you, in blocks, at levels 1, 2 and 3. |
| `lapisCost` | `1` | Lapis lazuli each reroll costs. |
| `levelCost` | `1` | Experience levels each reroll costs. |

## Excavation {#excavation .pt-4 .pt-md-0}

Ranged leading Excavation makes the **Earthen Marksman**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#ranged)

[← Previous](/adapt/mutation-abilities/ranged#enchanting "Runic Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#golemancy "Clockwork Marksman")

### Digging Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Digging Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-excavation/1-digging-shot.4d73b3cd1e5f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Digging Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-excavation/1-digging-shot-pack.95088b1b3608-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Digging Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-excavation/1-digging-shot-plain.6e42edc2ef6f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 0.5 s, 0.35 s, 0.25 s at levels 1, 2 and 3.

An arrow into soft ground digs a 3 by 3 patch around it and the blocks fly to you, with your finds rolled as if you had dug them.

How to use: Shoot soft ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `500, 350, 250` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `rangeByLevel` | `32, 40, 48` | Farthest a dug block may be from you, in blocks, at levels 1, 2 and 3. |

### Sleeper Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sleeper Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-excavation/2-sleeper-shot.b757f378084b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sleeper Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-excavation/2-sleeper-shot-pack.c41283d73871-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sleeper Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-excavation/2-sleeper-shot-plain.c261908b9b00-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Arrows that land in soft ground burrow in and erupt under the next hostile to cross them.

How to use: Shoot into dirt, sand or gravel.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `lifeTicksByLevel` | `400, 600, 800` | Ticks a buried arrow stays armed at levels 1, 2 and 3. |
| `armedByLevel` | `3, 4, 5` | Arrows armed at once at levels 1, 2 and 3; a new one retires the oldest. |
| `bonusByLevel` | `1.25, 1.5, 1.75` | Multiplier on the damage the arrow carried at impact, at levels 1, 2 and 3. |
| `pinTicksByLevel` | `20, 30, 40` | Ticks Pinning Shot's slowness holds the mob hit, at levels 1, 2 and 3. |
| `pinAmplifier` | `2` | Amplifier of the slowness the eruption applies. |
| `playerShare` | `0.5` | Share of the damage a player standing on the exact block takes. |
| `killCreditRange` | `32` | Blocks from the buried arrow's mob within which the shooter must stand for the kill to pay XP and loot. |
| `puffTicks` | `40` | Ticks between the dust puffs a buried arrow gives off. |
| `fallbackCap` | `6` | Damage cap used when neither hand holds a bow or crossbow. |

### Clod Burst

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clod Burst" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-excavation/3-clod-burst.c51e115cdbb5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Clod Burst" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-excavation/3-clod-burst.3b1e724d9050-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Clod Burst, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-excavation/3-clod-burst-pack.bad158cf94f1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Clod Burst, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-excavation/3-clod-burst-pack.54c99ea90ffb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Clod Burst, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-excavation/3-clod-burst-plain.39be53b00b6f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Clod Burst, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-excavation/3-clod-burst-plain.c12dc49dc6e9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Arrows that hit a creature on soft ground fling clods of earth into the hostiles around it.

How to use: Shoot creatures standing on soft ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `clodsByLevel` | `2, 3, 4` | Clods one arrow flings, one per hostile, at levels 1, 2 and 3. |
| `damageByLevel` | `5, 6, 7` | Damage of each clod at levels 1, 2 and 3. |
| `reach` | `8` | Blocks around the impact searched for hostiles to fling clods at. |
| `missRadius` | `3` | Blocks from a hostile an arrow striking soft ground still counts, with no creature hit. |
| `slownessAmplifier` | `1` | Amplifier of the slowness a clod applies; 1 is Slowness II. |
| `slownessTicks` | `40` | Ticks of slowness a clod applies. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Ranged leading Golemancy makes the **Clockwork Marksman**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#ranged)

[← Previous](/adapt/mutation-abilities/ranged#excavation "Earthen Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#herbalism "Verdant Marksman")

### Spotter Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spotter Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-golemancy/1-spotter-shot.8970757d5189-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spotter Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-golemancy/1-spotter-shot.19559c5ae78e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spotter Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-golemancy/1-spotter-shot-pack.5539b2e3237d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Spotter Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-golemancy/1-spotter-shot-pack.9de54005fe4a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spotter Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-golemancy/1-spotter-shot-plain.1f98008746db-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Spotter Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-golemancy/1-spotter-shot-plain.4ea4527f85d0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your arrows pass through your golems and curve onto the creature your nearest golem is fighting.

How to use: Shoot near your golems.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `golemRangeByLevel` | `12, 18, 24` | Blocks from you within which a fighting golem guides your arrows, at levels 1, 2 and 3. |
| `turnShareByLevel` | `0.5, 0.75, 1` | Share of Heartseeker's turn the arrows get at levels 1, 2 and 3. |
| `heartseekerTurnDegrees` | `12` | Heartseeker's turn per tick, in degrees, that the share applies to. |
| `seekRange` | `48` | Blocks within which an arrow keeps seeking the mob. |
| `seekTicks` | `60` | Ticks an arrow keeps seeking after it leaves the bow. |

### Iron Mantlet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Mantlet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-golemancy/2-iron-mantlet.aa8588efe854-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Mantlet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-golemancy/2-iron-mantlet.c0f90060e954-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Iron Mantlet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-golemancy/2-iron-mantlet-pack.22566a82c8d1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Iron Mantlet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-golemancy/2-iron-mantlet-pack.ec868d2a9c87-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Iron Mantlet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-golemancy/2-iron-mantlet-plain.862c22cdd6e4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Iron Mantlet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-golemancy/2-iron-mantlet-plain.ab91b67fb4be-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your golems near a line of fire jump in and take arrows meant for you, and your shots past them hit harder.

How to use: Fight with your golems between you and the enemy.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `interceptProjectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `reductionByLevel` | `0.5, 0.65, 0.8` | Share of the arrow's damage the golem is spared, at levels 1, 2 and 3. |
| `interceptMillisByLevel` | `2000, 1500, 1000` | Milliseconds before the same golem can take another arrow, at levels 1, 2 and 3. |
| `playerInterceptMillis` | `2000` | Milliseconds after a golem takes a player's arrow before another player arrow is taken for you, however many golems you have. |
| `damageBonusByLevel` | `0.15, 0.2, 0.25` | Extra damage of your arrows with a golem ahead of you on the line to the target, at levels 1, 2 and 3. |
| `searchBlocks` | `12` | Blocks from you within which golems are looked at for cover. |
| `coverBlocks` | `3` | Blocks from the line between shooter and you within which a golem steps in. |
| `lungeSpeed` | `0.6` | Blocks a golem is pushed toward the line each tick of its lunge, as speed. |
| `lungeLift` | `0.2` | Upward speed of the lunge. |
| `leastDamage` | `2` | Damage a taken arrow counts for at the least, before the reduction. |
| `unknownShooterBlocks` | `16` | Blocks behind an arrow with no known shooter that the shot is taken to come from. |
| `behindRangeBlocks` | `4` | Blocks from you within which a golem ahead of you adds to your arrows. |
| `behindLineBlocks` | `2` | Blocks from the line to your target within which a golem ahead of you adds to your arrows. |

### Avenging Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Avenging Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-golemancy/3-avenging-shot.f5e5adec80f7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Avenging Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-golemancy/3-avenging-shot.3aedad003553-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Avenging Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-golemancy/3-avenging-shot-pack.5391216b6ddc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Avenging Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-golemancy/3-avenging-shot-pack.c7ab4135368d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Avenging Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-golemancy/3-avenging-shot-plain.31c77bfef3b3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Avenging Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-golemancy/3-avenging-shot-plain.802d9384c4ec-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Arrows on a creature that recently hit your golem deal much more damage and mend the golem it struck.

How to use: Shoot what attacks your golems.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `windowTicks` | `100` | Ticks after a creature hits one of your golems in which your arrows on it are avenging. |
| `bonusByLevel` | `0.5, 0.75, 1` | Extra damage of an avenging arrow at levels 1, 2 and 3. |
| `healShareByLevel` | `0.2, 0.3, 0.4` | Share of the damage an avenging arrow deals that mends the golem struck, at levels 1, 2 and 3. |
| `mendRangeBlocks` | `48` | Blocks from you within which the struck golem is mended. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Ranged leading Herbalism makes the **Verdant Marksman**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#ranged)

[← Previous](/adapt/mutation-abilities/ranged#golemancy "Clockwork Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#hunter "Feral Marksman")

### Bramble Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bramble Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-herbalism/1-bramble-arrow.8ecfe62dc8a4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bramble Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-herbalism/1-bramble-arrow.60210a06a6ee-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bramble Arrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-herbalism/1-bramble-arrow-pack.739b5930c383-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bramble Arrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-herbalism/1-bramble-arrow-pack.e697a675d16f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bramble Arrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-herbalism/1-bramble-arrow-plain.b3e4385ca16a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bramble Arrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-herbalism/1-bramble-arrow-plain.d2acfd3d6b26-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Every arrow that hits a creature standing on natural ground wraps its legs in a berry bush that holds it and scratches it. Players are only slowed.

How to use: Hit mobs with arrows.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `surfaces` | `"grass_block", "dirt", "coarse_dirt", "rooted_dirt", "podzol", "mycelium", "mud", "moss_block", "sand", "red_sand", "gravel", "clay", "stone", "granite", "diorite", "andesite", "deepslate", "tuff", "netherrack", "sandstone", "red_sandstone"` | Blocks a creature must stand on, by block name. |
| `bindTicksByLevel` | `40, 50, 60` | Ticks the creature is held in the bush, and the bush stands, at levels 1, 2 and 3. |
| `scratchTicks` | `10` | Ticks between thorn scratches while bound. |
| `scratchDamage` | `1` | Damage of each thorn scratch. |
| `perMobMillis` | `8000` | Milliseconds before the same creature can be bound again. |
| `perPlayerMillis` | `10000` | Milliseconds before the same player can be slowed again. |
| `playerSlowTicks` | `20` | Ticks of slowness a struck player gets. |
| `playerSlowAmplifier` | `1` | Slowness amplifier a struck player gets; 1 is Slowness II. |
| `trackedTargetLimit` | `256` | Creatures tracked before expired lockouts are swept. |

### Poultice Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Poultice Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-herbalism/2-poultice-shot.556fe2b3ed26-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Poultice Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-herbalism/2-poultice-shot.a9ccee4ac4be-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Poultice Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-herbalism/2-poultice-shot-pack.fc2b973db741-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Poultice Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-herbalism/2-poultice-shot-pack.e71ecf9d4cfc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Poultice Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-herbalism/2-poultice-shot-plain.8b792797b311-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Poultice Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-herbalism/2-poultice-shot-plain.91867488311d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Arrows heal your pets, golems and allies instead of hurting them. Each heal costs one crop. Iron Stomach adds extra healing.

How to use: Carry crops and shoot an ally.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `foods` | `minecraft:beetroot = 1, minecraft:carrot = 3, minecraft:glistering_melon_slice = 2, minecraft:glow_berries = 2, minecraft:golden_carrot = 6, minecraft:melon_slice = 2, minecraft:potato = 1, minecraft:sweet_berries = 2, minecraft:wheat = 1` | Crops that work as medicine, with the health each heals before the level scale. |
| `doubled` | `"minecraft:golden_carrot", "minecraft:glistering_melon_slice"` | Crops that heal double. |
| `healScaleByLevel` | `1, 1.25, 1.5` | Share of a crop's health that heals at levels 1, 2 and 3. |
| `regenTicksByLevel` | `60, 80, 100` | Ticks of Regeneration I the target gets at levels 1, 2 and 3. |
| `capByLevel` | `20, 30, 40` | Most health one target can be healed in a minute at levels 1, 2 and 3. |
| `perTargetMillis` | `3000` | Milliseconds before the same target can be mended again. |
| `windowMillis` | `60000` | Milliseconds the per-target health cap covers. |
| `trackedTargetLimit` | `256` | Targets tracked before expired timers are swept. |

### Thorn Seed

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thorn Seed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-herbalism/3-thorn-seed.74212b48cd35-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thorn Seed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-herbalism/3-thorn-seed.ab2eaaf0a166-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Thorn Seed, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-herbalism/3-thorn-seed-pack.c3671c8bf5e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Thorn Seed, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-herbalism/3-thorn-seed-pack.f7540fe0a537-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Thorn Seed, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-herbalism/3-thorn-seed-plain.83f049e23893-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Thorn Seed, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-herbalism/3-thorn-seed-plain.ed526ef9a1d6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

Press swap-hands, then shoot: a thicket of thorns grows where the arrow lands, slowing and hurting what walks in.

How to use: Press swap-hands with a bow, then shoot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow", "minecraft:crossbow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `sizeByLevel` | `5, 7, 9` | Width of the square thicket at levels 1, 2 and 3. |
| `lifeTicksByLevel` | `200, 240, 300` | Ticks the thicket stands at levels 1, 2 and 3. |
| `armTicks` | `100` | Ticks after the Bow Key within which the next arrow carries the seed. |
| `rippleTicks` | `2` | Ticks between each ring of the ripple as the thicket grows outward. |
| `groundReach` | `3` | Blocks above and below the landing the thicket looks for ground and crops. |
| `vines` | `true` | Whether vines cling to walls beside the bushes. |
| `slowShare` | `0.6` | Share of its speed a creature in the thicket loses. |
| `thornDamage` | `1` | Damage a creature in the thicket takes each damage interval. |
| `damageTicks` | `20` | Ticks between thorn damage. |
| `pulseTicks` | `10` | Ticks between checks of what stands in the thicket. |
| `slowGraceTicks` | `5` | Ticks the slow outlasts one check. |
| `growStages` | `1` | Growth stages each crop in the thicket gains. |

## Hunter {#hunter .pt-4 .pt-md-0}

Ranged leading Hunter makes the **Feral Marksman**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#ranged)

[← Previous](/adapt/mutation-abilities/ranged#herbalism "Verdant Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#kinetics "Kinetic Marksman")

### Blood Fletching

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Fletching" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-hunter/1-blood-fletching.90a9b3ae19d6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blood Fletching" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-hunter/1-blood-fletching.27415f32aa1f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blood Fletching, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-hunter/1-blood-fletching-pack.89dad841934b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blood Fletching, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-hunter/1-blood-fletching-pack.74ef7a59b7fe-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blood Fletching, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-hunter/1-blood-fletching-plain.6e2962a28aba-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blood Fletching, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-hunter/1-blood-fletching-plain.27a8710bd65a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when your arrow leaves a mob or player badly hurt, it is marked with a burst of blood only you see. For a while after, arrows you shoot from a bow roughly toward it curve onto it, even from far away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `woundedShareByLevel` | `0.3, 0.4, 0.5` | Health share at or under which a hit mob leaves a trail, at levels 1, 2 and 3. |
| `extraRangeByLevel` | `8, 16, 24` | Blocks of lock range past Trueflight's at levels 1, 2 and 3. |
| `trueflightRange` | `24` | Trueflight's lock range the bonus adds to, in blocks. |
| `trailTicks` | `400` | Ticks a blood trail lasts. |
| `aimCone` | `0.85` | How close to the aim the prey must be, as the cosine of the angle. |
| `turnDegreesPerTick` | `10` | Largest turn of the arrow per tick, in degrees. |
| `seekTicks` | `80` | Ticks the arrow keeps seeking after it leaves the bow. |

### Snare Bolt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snare Bolt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-hunter/2-snare-bolt.5490ea26bc24-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Snare Bolt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-hunter/2-snare-bolt-pack.8c849ad6f07f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Snare Bolt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-hunter/2-snare-bolt-plain.0184eeb65773-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 14 s, 10 s, 7 s at levels 1, 2 and 3.

Hold a crafted snare (the Stalker's Trail trap) in your off hand and shoot a fully drawn bow to send it with the arrow. A target it hits is held in place for a moment, and if it hits a block, the snare is set there and holds the first hostile mob that steps on it. Bosses, wardens and elder guardians are never held.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `14000, 10000, 7000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `holdTicksByLevel` | `20, 30, 40` | Ticks a snared mob is held at levels 1, 2 and 3. |
| `armedTicks` | `600` | Ticks an armed snare waits for a mob. |
| `triggerRadius` | `1` | Blocks from an armed snare within which a hostile mob sets it off. |

### Steady Aim

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steady Aim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-hunter/3-steady-aim.f41a4391bf1c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Steady Aim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-hunter/3-steady-aim.2f3f3b7cd0d6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Steady Aim, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-hunter/3-steady-aim-pack.c9e9f6761c43-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Steady Aim, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-hunter/3-steady-aim-pack.de68f04a8427-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Steady Aim, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-hunter/3-steady-aim-plain.5b10cdc41ae8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Steady Aim, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-hunter/3-steady-aim-plain.055879b8e871-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Consecutive arrows snare and reveal your quarry as you build Predator Focus. Close in and spend the stacks on a melee hit before the trail goes cold.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `focusTicks` | `120` | Ticks before an untouched quarry loses its focus stacks. |
| `snareTicksByLevel` | `20, 28, 36` | Ticks a monster is snared as a shot builds a focus stack. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `hitsPerStackByLevel` | `3, 2, 2` | Arrow hits needed per stack at levels 1, 2 and 3. |
| `maxStacksByLevel` | `3, 4, 5` | Most stacks arrows build at levels 1, 2 and 3. |
| `perStackBonus` | `0.07` | Extra damage per stack, as Predator Focus adds. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Ranged leading Kinetics makes the **Kinetic Marksman**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#ranged)

[← Previous](/adapt/mutation-abilities/ranged#hunter "Feral Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#nether "Infernal Marksman")

### Plunging Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Plunging Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-kinetics/1-plunging-shot.9eadd7390dab-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Plunging Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-kinetics/1-plunging-shot.d1550bcebc5e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Plunging Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-kinetics/1-plunging-shot-pack.277f77d167e8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Plunging Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-kinetics/1-plunging-shot-pack.3af926b00b32-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Plunging Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-kinetics/1-plunging-shot-plain.525c40e06cc3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Plunging Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-kinetics/1-plunging-shot-plain.588370ee45fa-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Shoot downhill to scatter the crowd around your target. Each block past the first three adds damage, up to a limit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxDrop` | `24` | Most blocks credited after the initial drop. |
| `playerDrop` | `8` | Most blocks credited against another player. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `damagePerBlockByLevel` | `0.3, 0.4, 0.5` | Extra damage per block dropped past the free drop, at levels 1, 2 and 3. |
| `throwShareByLevel` | `0.4, 0.7, 1` | Share of a Windburst throw nearby mobs take at levels 1, 2 and 3. |
| `freeDrop` | `3` | Blocks of drop that add nothing. |
| `throwRadius` | `3.5` | Blocks around the target within which mobs are thrown. |
| `throwForce` | `1.2` | Horizontal speed of a full throw, in blocks per tick. |
| `throwLift` | `0.45` | Upward speed of a full throw, in blocks per tick. |
| `maxThrown` | `8` | Most mobs one smash throws. |

### Recoil Hop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Recoil Hop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-kinetics/2-recoil-hop.d7bc9c9f78e9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Recoil Hop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-kinetics/2-recoil-hop.4087c4b8df4a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Recoil Hop, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-kinetics/2-recoil-hop-pack.5779dd5d9271-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Recoil Hop, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-kinetics/2-recoil-hop-pack.91b1d2d97156-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Recoil Hop, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-kinetics/2-recoil-hop-plain.e2e4d14c9da4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Recoil Hop, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-kinetics/2-recoil-hop-plain.11615965fc6d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Advance while you release a full draw to put your speed into the arrow. Fire down in midair to kick yourself upward instead.

How to use: Move toward the target while shooting or aim down in midair.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `startSpeed` | `0.8` | Forward speed in blocks per second where a full draw starts taking your momentum. |
| `topSpeed` | `5.6` | Forward speed giving a full transfer in blocks per second. |
| `speedBonusByLevel` | `0.35, 0.55, 0.8` | Maximum projectile speed bonus when advancing at each level. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `heightByLevel` | `2, 3, 4` | Blocks the kick lifts you at levels 1, 2 and 3. |
| `downwardness` | `0.8` | How straight down the shot must go, from 0 to 1, where 1 is straight down. |

### Dropped Weight

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dropped Weight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-kinetics/3-dropped-weight.e41d696c0bf4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Dropped Weight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-kinetics/3-dropped-weight.3d520a63475b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Dropped Weight, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-kinetics/3-dropped-weight-pack.de6bf2694e64-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Dropped Weight, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-kinetics/3-dropped-weight-pack.7a985977b5ba-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Dropped Weight, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-kinetics/3-dropped-weight-plain.dc11a3f11ce7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Dropped Weight, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-kinetics/3-dropped-weight-plain.78d547d0f174-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Floaters](/adapt/26-skill-ranged#floaters-ranged-floaters).

A full draw drives creatures back. Pin one against a wall to daze it and crack its armor. Creatures lifted by Floaters also hit the ground harder and lose armor.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Launchers whose full draw drives creatures back. |
| `pushByLevel` | `0.75, 1, 1.25` | Horizontal force of a full draw at each level. |
| `crushDamageByLevel` | `4, 6, 8` | Extra damage when the target has its back against a solid wall. |
| `dazeTicks` | `30` | How long a wall impact dazes a mob in ticks. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `fallMultiplierByLevel` | `1.5, 1.75, 2` | How many times its fall damage a lifted creature takes at levels 1, 2 and 3. |
| `armorStrippedByLevel` | `2, 3, 4` | Armor points the landing strips at levels 1, 2 and 3. |
| `crackTicks` | `100` | Ticks the armor stays cracked. |
| `landingTicks` | `400` | Ticks after the lift in which a landing still counts. |

## Nether {#nether .pt-4 .pt-md-0}

Ranged leading Nether makes the **Infernal Marksman**. [Swap lead to Nether](/adapt/mutation-abilities/nether#ranged)

[← Previous](/adapt/mutation-abilities/ranged#kinetics "Kinetic Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#pickaxes "Deep Marksman")

### Skull Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-nether/1-skull-arrow.14433b5426c6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Skull Arrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-nether/1-skull-arrow-pack.c34ea84328b7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Skull Arrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-nether/1-skull-arrow-plain.26c429c8f391-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A full draw sends a spectral skull that withers monsters around the impact. Carry a wither skeleton skull in your off hand to spend it for a longer, explosive burst.

How to use: Release a full draw at a group of monsters.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spectralShare` | `0.6` | Fraction of Wither duration on a shot without a physical skull. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `strengthByLevel` | `0.5, 0.75, 1` | Share of a thrown skull's burst the arrow carries at levels 1, 2 and 3. |
| `blastPower` | `1` | Explosion power of a full skull burst; it never breaks blocks. |
| `witherRadius` | `2.5` | Blocks around the burst that are withered. |
| `witherTicks` | `200` | Ticks of wither from a full skull burst. |
| `witherAmplifier` | `1` | Wither amplifier, where 1 is Wither II. |

### Hot Ricochet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hot Ricochet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-nether/2-hot-ricochet.4bfb0bc2098c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hot Ricochet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-nether/2-hot-ricochet-pack.384502caa688-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hot Ricochet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-nether/2-hot-ricochet-plain.96cb372bf7c0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your arrows bounce once off netherrack, magma blocks and basalt and leave the bounce burning. A target the burning arrow hits is set on fire.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `burnTicksByLevel` | `80, 120, 160` | Ticks a target struck by the burning arrow burns at levels 1, 2 and 3. |
| `speedKept` | `0.8` | Share of its speed the arrow keeps off the bounce. |

### Golden Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golden Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-nether/3-golden-shot.333c14e0154e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Golden Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-nether/3-golden-shot-pack.df87e9fb1b85-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Golden Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-nether/3-golden-shot-plain.8188af8da249-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 7 s, 4.5 s, 2.5 s at levels 1, 2 and 3.

A soft, half-drawn arrow at a calm piglin hands it a gold ingot from your pack instead of hurting it, and what it barters flies back to you. Full-draw shots hurt as usual.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `7000, 4500, 2500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `ingotsPerShot` | `1` | Gold ingots one shot hands over. |
| `barterTicks` | `300` | Ticks the handed ingot's barter is still sent to you. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Ranged leading Pickaxes makes the **Deep Marksman**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#ranged)

[← Previous](/adapt/mutation-abilities/ranged#nether "Infernal Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#rift "Rifted Marksman")

### Mining Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mining Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-pickaxe/1-mining-arrow.90d5f501a21c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mining Arrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-pickaxe/1-mining-arrow-pack.37b3559ad302-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mining Arrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-pickaxe/1-mining-arrow-plain.e502b507f56b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Passive: when your arrow hits stone, deepslate, similar rock or any ore, the block breaks as if mined with the best pickaxe in your hotbar, enchantments included. At higher levels it also breaks the stone or ore block right behind it. Each block costs that pickaxe durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `deepLevel` | `3` | Level from which the arrow also breaks the stone, deepslate or ore behind the block it hit. |

### Stone Recovery

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Recovery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-pickaxe/2-stone-recovery.3f8931799435-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stone Recovery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-pickaxe/2-stone-recovery.9f91489cfdca-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stone Recovery, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-pickaxe/2-stone-recovery-pack.8b5b4f8302d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stone Recovery, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-pickaxe/2-stone-recovery-pack.5cbaa78c122c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stone Recovery, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-pickaxe/2-stone-recovery-plain.338284708e31-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stone Recovery, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-pickaxe/2-stone-recovery-plain.cc49668b02d5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: some of your plain arrows that hit stone, deepslate, similar rock or any ore come straight back to your inventory instead of staying in the block. Arrows from an Infinity bow do not count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `returnEveryByLevel` | `3, 2, 1` | One in this many arrows that hit stone come back, at levels 1, 2 and 3. |

### Sighted Ore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sighted Ore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-pickaxe/3-sighted-ore.b5227211806c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sighted Ore, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-pickaxe/3-sighted-ore-pack.714ff7edeb6f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sighted Ore, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-pickaxe/3-sighted-ore-plain.800f336ca454-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 s.

Right-click with a bow while there are blocks above your head, such as underground, to outline the ores along the line you aim. The outlines show through blocks for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `reachByLevel` | `12, 18, 24` | Blocks along the aim that are searched at levels 1, 2 and 3. |
| `outlineTicks` | `60` | Ticks an outline stays. |
| `maxOutlines` | `24` | Most ore outlines one draw shows. |

## Rift {#rift .pt-4 .pt-md-0}

Ranged leading Rift makes the **Rifted Marksman**. [Swap lead to Rift](/adapt/mutation-abilities/rift#ranged)

[← Previous](/adapt/mutation-abilities/ranged#pickaxes "Deep Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#seaborne "Tidal Marksman")

### Arrow Pearl

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrow Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-rift/1-arrow-pearl.ac6532b1520c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Arrow Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-rift/1-arrow-pearl.6a687b1fd3a9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Arrow Pearl, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-rift/1-arrow-pearl-pack.363df38e505e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Arrow Pearl, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-rift/1-arrow-pearl-pack.d930fd7a7120-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Arrow Pearl, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-rift/1-arrow-pearl-plain.5cbe845e7b1b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Arrow Pearl, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-rift/1-arrow-pearl-plain.e361efefe412-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 5 s at levels 1, 2 and 3.

Shoot a bow with an ender pearl in your off hand to spend the pearl and teleport to where the arrow lands. If it lands too far away or where you have no room to stand, the pearl is still used and you stay put.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `rangeByLevel` | `30, 45, 60` | Farthest landing, in blocks from where you shot, at levels 1, 2 and 3. |

### Rift Fetch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-rift/2-rift-fetch.f7e4b5d195c1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rift Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-rift/2-rift-fetch.fd06793a5c55-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rift Fetch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-rift/2-rift-fetch-pack.687f6b49cd8a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rift Fetch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-rift/2-rift-fetch-pack.d1c69c8f8d9c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rift Fetch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-rift/2-rift-fetch-plain.00311dc5a0a7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rift Fetch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-rift/2-rift-fetch-plain.4f0289c0cfc4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: Fetch Shot pulls dropped items near your arrow's impact into your inventory. When your inventory is full, the items it could not take go into your ender chest instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `itemsByLevel` | `16, 32, 64` | Most items one shot sends to the ender chest at levels 1, 2 and 3. |
| `radius` | `4` | Blocks around the impact searched for items. |
| `afterFetchTicks` | `3` | Ticks after the impact before the leftovers go to the ender chest, so Fetch Shot takes its share first. |

### Anchor Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Anchor Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-rift/3-anchor-shot.b01478349549-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Anchor Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-rift/3-anchor-shot-pack.d17c8ca97597-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Anchor Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-rift/3-anchor-shot-plain.adb7cb6229b8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your arrows hit endermen instead of letting them teleport away. A hit enderman is anchored for a few seconds: whenever it teleports or wanders off, it is pulled back to where it was hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `anchorTicksByLevel` | `60, 80, 100` | Ticks a struck enderman stays anchored at levels 1, 2 and 3. |
| `driftAllowed` | `4` | Blocks an anchored enderman may move before it is pulled back. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Ranged leading Seaborne makes the **Tidal Marksman**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#ranged)

[← Previous](/adapt/mutation-abilities/ranged#rift "Rifted Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#stealth "Silent Marksman")

### Wet Fletching

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wet Fletching" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-seaborne/1-wet-fletching.a06dcc1b0b07-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wet Fletching" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-seaborne/1-wet-fletching.6c239541cd89-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Wet Fletching, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-seaborne/1-wet-fletching-pack.7c7fb1fba204-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Wet Fletching, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-seaborne/1-wet-fletching-pack.4ec941431090-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wet Fletching, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-seaborne/1-wet-fletching-plain.0d4622499542-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Wet Fletching, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-seaborne/1-wet-fletching-plain.10d3d6e568c3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: arrows you shoot from a bow while in water or rain lose less speed underwater. From level 2, every few hits these arrows land on the same target call down lightning that damages it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `dragCutByLevel` | `0.5, 0.75, 1` | Share of water drag taken away at levels 1, 2 and 3. |
| `stormLevel` | `2` | Level from which wet arrow hits count toward lightning. |
| `hitsPerStrike` | `3` | Wet arrow hits on the same creature that call lightning. |
| `lightningDamage` | `5` | Damage of the lightning. |
| `flightTicks` | `100` | Ticks an arrow keeps its water speed after it leaves the bow. |

### Sinker Arrows

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sinker Arrows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-seaborne/2-sinker-arrows.18d296b55eb3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sinker Arrows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-seaborne/2-sinker-arrows.43721b37255c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sinker Arrows, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-seaborne/2-sinker-arrows-pack.c7075d35a67a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sinker Arrows, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-seaborne/2-sinker-arrows-pack.21bac4a220b8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sinker Arrows, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-seaborne/2-sinker-arrows-plain.2ea280ce7fb3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sinker Arrows, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-seaborne/2-sinker-arrows-plain.b031cc8c36b5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your arrow hits on a mob or player in water drag it down, and for a moment it cannot swim back up. Any Levitation the hit gave it is removed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `dragBlocksByLevel` | `2, 3, 4` | Blocks a hit drags the creature down at levels 1, 2 and 3. |
| `noSwimTicksByLevel` | `60, 90, 120` | Ticks the creature cannot swim up at levels 1, 2 and 3. |
| `dragSpeedPerRootBlock` | `0.35` | Downward speed per square root block of drag, in blocks per tick. |

### Skipping Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skipping Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-seaborne/3-skipping-shot.04f8b73d5135-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Skipping Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-seaborne/3-skipping-shot.2012b913c0c4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Skipping Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-seaborne/3-skipping-shot-pack.5eff7de5525d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Skipping Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-seaborne/3-skipping-shot-pack.df3e53a194f7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Skipping Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-seaborne/3-skipping-shot-plain.059e8742d46d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Skipping Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-seaborne/3-skipping-shot-plain.0fbb030a2244-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: an arrow you shoot from a bow at a low angle skips off water when it comes down on it, flying on a little faster after each skip.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `skipsByLevel` | `2, 3, 5` | Skips per arrow at levels 1, 2 and 3. |
| `shallowness` | `0.35` | Steepest shot that still skims, as the share of its speed that goes up or down. |
| `speedGainPerSkip` | `0.1` | Speed an arrow gains per skip. |
| `skipLift` | `0.7` | Share of its downward speed a skip turns upward. |
| `flightTicks` | `80` | Ticks an arrow is watched for water after it leaves the bow. |

## Stealth {#stealth .pt-4 .pt-md-0}

Ranged leading Stealth makes the **Silent Marksman**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#ranged)

[← Previous](/adapt/mutation-abilities/ranged#seaborne "Tidal Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#swords "Bladed Marksman")

### Silent Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silent Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-stealth/1-silent-shot.578c14900213-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Silent Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-stealth/1-silent-shot-pack.8fd95264fd94-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Silent Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-stealth/1-silent-shot-plain.2216e5bfda14-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: an arrow you shoot while hidden (invisible, or sneaking unseen by any mob) deals extra damage. For a few seconds after, the target and the mobs around it cannot target you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `multiplierShareByLevel` | `0.4, 0.6, 0.8` | Share of Assassinate's multiplier a hidden arrow gets at levels 1, 2 and 3. |
| `assassinateMultiplier` | `2` | Assassinate's multiplier the share applies to. |
| `quietTicks` | `60` | Ticks the target and the mobs around it cannot turn on you. |
| `quietRadius` | `12` | Blocks around the target whose mobs stay quiet too. |
| `maxHushed` | `16` | Most mobs around the target hushed by one shot. |

### Trip Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trip Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-stealth/2-trip-shot.7c124af8a398-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trip Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-stealth/2-trip-shot-pack.3f6faacd2f2f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trip Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-stealth/2-trip-shot-plain.8f23a20b0aa4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: an arrow that hits a tripwire, tripwire hook, pressure plate or sculk sensor within range sets it off from a distance. From level 2 it removes the trap instead, silently and with no drop.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `rangeByLevel` | `24, 36, 48` | Farthest a trap may be from you, in blocks, at levels 1, 2 and 3. |
| `silentBreakLevel` | `2` | Level from which the arrow breaks traps silently instead of setting them off. |

### Spotted Pin

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spotted Pin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-stealth/3-spotted-pin.9424174f6626-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spotted Pin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-stealth/3-spotted-pin.765b5604dd6d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spotted Pin, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-stealth/3-spotted-pin-pack.09eb8c7eff52-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Spotted Pin, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-stealth/3-spotted-pin-pack.123e9b28d8ed-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spotted Pin, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-stealth/3-spotted-pin-plain.577792515a50-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Spotted Pin, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-stealth/3-spotted-pin-plain.781d4750c524-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 15 s, 12 s, 9 s at levels 1, 2 and 3.

Shoot the monster that spotted you to pin it, vanish from view and shake off nearby pursuers.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 9000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `vanishTicksByLevel` | `40, 60, 80` | How long the archer vanishes after pinning a spotter. |
| `escapeRadius` | `12` | Range at which visible pursuers lose your trail. |
| `maxPursuers` | `12` | Most pursuers checked by a single escape. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `windowTicksByLevel` | `40, 60, 80` | Ticks after being spotted in which the arrow pins, at levels 1, 2 and 3. |
| `pinAmplifier` | `3` | Slowness tier of the pin, Pinning Shot's full strength. |
| `pinTicks` | `120` | Ticks the pin lasts, Pinning Shot's full length. |
| `horizontalVelocityFactor` | `0.15` | Share of its sideways speed the pinned mob keeps. |

## Swords {#swords .pt-4 .pt-md-0}

Ranged leading Swords makes the **Bladed Marksman**. [Swap lead to Swords](/adapt/mutation-abilities/swords#ranged)

[← Previous](/adapt/mutation-abilities/ranged#stealth "Silent Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#taming "Wild Marksman")

### Barbed Arrows

<div class="adapt-demo">
<video aria-label="First-person demonstration of Barbed Arrows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-swords/1-barbed-arrows.c0f9c8f71d5a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Barbed Arrows, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-swords/1-barbed-arrows-pack.b240d5d7d561-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Barbed Arrows, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-swords/1-barbed-arrows-plain.ea339bbbad9a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Arrows leave bleeding wounds. A hit on a badly wounded monster deals extra damage and scatters barbs that make nearby monsters bleed too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `splinterTargetsByLevel` | `2, 4, 6` | Monsters struck by splinters from a finishing shot. |
| `splinterRadius` | `5` | Maximum distance a barb travels from the target. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `bleedMillisByLevel` | `1000, 1500, 2000` | Milliseconds an arrow's bleed lasts at levels 1, 2 and 3. |
| `executeShareByLevel` | `0.5, 0.75, 1` | Share of Executioner's Edge's bonus arrows get at levels 1, 2 and 3. |
| `damagePerPulse` | `0.5` | Damage of each bleed pulse. |
| `executeThreshold` | `0.3` | Health share at or under which Executioner's Edge's bonus applies. |
| `executeBonus` | `0.5` | Executioner's Edge's bonus damage the share applies to. |

### Hamstring Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hamstring Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-swords/2-hamstring-shot.a9b378644b66-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hamstring Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-swords/2-hamstring-shot.86cd081d8560-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hamstring Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-swords/2-hamstring-shot-pack.4a43b303a578-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hamstring Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-swords/2-hamstring-shot-pack.83c7cf8293d3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hamstring Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-swords/2-hamstring-shot-plain.796fe1189424-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hamstring Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-swords/2-hamstring-shot-plain.c40909554056-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A heavy arrow steals a runner’s momentum. Monsters stop in their tracks, players lose their sprint, and you gain Speed II for the chase.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rootTicksByLevel` | `15, 25, 35` | Ticks a heavy shot holds a running monster in place. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `slowTicksByLevel` | `40, 60, 80` | Ticks the target is slowed at levels 1, 2 and 3. |
| `slow` | `0.45` | Share of its speed the target loses. |
| `runSpeed` | `0.14` | Horizontal speed, in blocks per tick, from which a target counts as running. |

### Juggling Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Juggling Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-swords/3-juggling-shot.c121fab2d209-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Juggling Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-swords/3-juggling-shot.1c4b9945453c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Juggling Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-swords/3-juggling-shot-pack.6d39f28e82b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Juggling Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-swords/3-juggling-shot-pack.4ad928ef8bdf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Juggling Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-swords/3-juggling-shot-plain.761e8098e408-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Juggling Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-swords/3-juggling-shot-plain.7d23f4c01e1d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Carry a sword on your hotbar to launch grounded creatures with arrows. Follow a launched or airborne hit with a sprinting sword cut or critical hit for extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchByLevel` | `0.5, 0.7, 0.9` | Lift of a grounded mob shot while you have a sword ready. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `bonusDamageByLevel` | `2, 3, 4` | Extra damage of the falling swing at levels 1, 2 and 3. |
| `liftTicks` | `100` | Ticks after the arrow hit in which the swing counts. |

## Taming {#taming .pt-4 .pt-md-0}

Ranged leading Taming makes the **Wild Marksman**. [Swap lead to Taming](/adapt/mutation-abilities/taming#ranged)

[← Previous](/adapt/mutation-abilities/ranged#swords "Bladed Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#tragoul "Sanguine Marksman")

### Marking Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marking Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-taming/1-marking-shot.604bab24023a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Marking Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-taming/1-marking-shot.c7f7fe63cd2e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Marking Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-taming/1-marking-shot-pack.dc3f051468b4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Marking Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-taming/1-marking-shot-pack.9e69ec86baae-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Marking Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-taming/1-marking-shot-plain.0fa5ae371ad6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Marking Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-taming/1-marking-shot-plain.afd7891218c3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Passive: when your arrow hits a mob or player, your nearest tamed wolves, cats and llamas attack it, and their hits on it deal extra damage for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `petsByLevel` | `2, 3, 4` | Pets sent after the mark at levels 1, 2 and 3. |
| `chaseTicksByLevel` | `120, 180, 240` | Ticks the pets chase with the bonus at levels 1, 2 and 3. |
| `bonusDamageByLevel` | `1, 2, 3` | Extra damage each bite on the mark deals at levels 1, 2 and 3. |
| `petReach` | `16` | Blocks from you within which pets answer the mark. |

### Horse Archer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Horse Archer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-taming/2-horse-archer.aa4d4a9551ee-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Horse Archer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-taming/2-horse-archer.2d209a47d786-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Horse Archer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-taming/2-horse-archer-pack.123a80c75fc1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Horse Archer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-taming/2-horse-archer-pack.79fb7470522f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Horse Archer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-taming/2-horse-archer-plain.a75f70a79d13-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Horse Archer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-taming/2-horse-archer-plain.114cc472fb2a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: arrows you shoot from a bow while riding your own horse, donkey, mule or camel at speed deal extra damage, more the faster you ride, and carry some of your mount's speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `maxBonusByLevel` | `0.15, 0.25, 0.35` | Most extra damage, at full gallop, at levels 1, 2 and 3. |
| `gallopSpeed` | `0.1` | Least horizontal mount speed that counts as galloping, in blocks per tick. |
| `fullSpeed` | `0.5` | Mount speed that gives the full bonus, in blocks per tick. |
| `carriedSpeed` | `0.5` | Share of the mount's speed added to the arrow. |

### Spotter Pet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spotter Pet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-taming/3-spotter-pet.cccc47345a67-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spotter Pet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-taming/3-spotter-pet-pack.808a8ad50183-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spotter Pet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-taming/3-spotter-pet-plain.fc3949081c7f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

With one of your pets close by, hostiles you cannot see are outlined while you draw your bow.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `reachByLevel` | `16, 24, 32` | Blocks within which hidden hostiles are outlined at levels 1, 2 and 3. |
| `petReach` | `16` | Blocks from you within which one of your pets must be. |
| `maxOutlines` | `12` | Most hostiles outlined at once. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Ranged leading TragOul makes the **Sanguine Marksman**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#ranged)

[← Previous](/adapt/mutation-abilities/ranged#taming "Wild Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#unarmed "Iron-Fisted Marksman")

### Marrow Arrows

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marrow Arrows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-tragoul/1-marrow-arrows.a487bc7f583b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Marrow Arrows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-tragoul/1-marrow-arrows.a87360194b00-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Marrow Arrows, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-tragoul/1-marrow-arrows-pack.0539e80779bd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Marrow Arrows, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-tragoul/1-marrow-arrows-pack.221d7a24b5ed-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Marrow Arrows, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-tragoul/1-marrow-arrows-plain.13d008b1d0f3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Marrow Arrows, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-tragoul/1-marrow-arrows-plain.f6a7e70d3ef0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Right-click with a bow while you carry no arrows to spend one bone and fire a bone shot at once, with no draw. A bone shot that hits drains health: the target loses extra health and you regain the same amount. Bone shots have a short wait between them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `drainByLevel` | `1, 1.5, 2.5` | Health a bone hit drains from the target to you at levels 1, 2 and 3. |
| `damageShareByLevel` | `0.7, 0.85, 1` | Share of an arrow's damage a bone deals at levels 1, 2 and 3. |
| `arrowDamage` | `2` | Base damage of an arrow that bones are measured against. |
| `boneSpeed` | `2.4` | Speed a bone leaves the bow at, in blocks per tick. |
| `looseIntervalTicks` | `20` | Least ticks between two bones. |

### Wound Seeker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wound Seeker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-tragoul/2-wound-seeker.e7a1c55ef01d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Wound Seeker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-tragoul/2-wound-seeker-pack.b22ad6691aab-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wound Seeker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-tragoul/2-wound-seeker-plain.49ce1879c251-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you shoot a bow roughly toward mobs or players that are badly hurt, the arrow curves onto the most hurt of them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `extraRangeByLevel` | `8, 14, 20` | Blocks of seeking range wounded creatures add at levels 1, 2 and 3. |
| `baseRange` | `16` | Seeking range before the wounded bonus, in blocks. |
| `woundedShare` | `0.5` | Health share below which a creature counts as badly wounded. |
| `aimCone` | `0.9` | How close to the aim a creature must be, as the cosine of the angle. |
| `turnDegreesPerTick` | `10` | Largest turn of the arrow per tick, in degrees. |
| `seekTicks` | `60` | Ticks the arrow keeps seeking after it leaves the bow. |

### Frail Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Frail Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-tragoul/3-frail-shot.708d9a1af664-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Frail Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-tragoul/3-frail-shot.9aade1a94a68-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Frail Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-tragoul/3-frail-shot-pack.3daacdcb142c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Frail Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-tragoul/3-frail-shot-pack.6eb49bf7ff99-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Frail Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-tragoul/3-frail-shot-plain.a999e0cc2711-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Frail Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-tragoul/3-frail-shot-plain.0133435cd19f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A full draw weakens its target. Shoot it again to spread a stronger curse to nearby monsters. Below half health even a quick shot spreads the curse immediately.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spreadLimitByLevel` | `3, 5, 8` | Most nearby monsters infected by a second strike. |
| `spreadRadius` | `6` | Range of the spreading curse in blocks. |
| `launchers` | `"minecraft:bow"` | Launchers whose shots can charge this ability. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `weaknessTicksByLevel` | `60, 80, 100` | Ticks of weakness each hit lays at levels 1, 2 and 3. |
| `weaknessAmplifier` | `0` | Weakness amplifier, where 0 is Weakness I. |
| `woundedShare` | `0.5` | Your health share below which the curse rides your arrows. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Ranged leading Unarmed makes the **Iron-Fisted Marksman**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#ranged)

[← Previous](/adapt/mutation-abilities/ranged#tragoul "Sanguine Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#agility "Fleet Voidwalker")

### Softening Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Softening Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-unarmed/1-softening-shot.06eb9ffc449b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Softening Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-unarmed/1-softening-shot-pack.efdc13fb1796-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Softening Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-unarmed/1-softening-shot-plain.8af2f64eaa04-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your arrow slows and weakens its target. Follow with a punch to spend the stored pressure points, launch the monster and leave it dazed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchPerStack` | `0.3` | How hard each stored pressure point lifts a punched monster. |
| `stunPerStack` | `12` | Ticks of daze per pressure point spent. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `openingStacksByLevel` | `1, 2, 3` | Combo stacks the opening punch counts as having at levels 1, 2 and 3. |
| `damagePerStack` | `0.5` | Extra damage per opening stack, as a Combo Chain stack adds. |
| `punchWindowTicks` | `60` | Ticks after the arrow hit in which a punch opens with the stacks. |
| `maxSlownessAmplifier` | `2` | Highest slowness amplifier arrow hits build to. |
| `slownessTicks` | `60` | Ticks of slowness each arrow hit gives. |
| `maxWeaknessAmplifier` | `1` | Highest weakness amplifier arrow hits build to. |
| `weaknessTicks` | `60` | Ticks of weakness each arrow hit gives. |

### Disarming Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Disarming Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-unarmed/2-disarming-shot.44c5dfda2bee-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Disarming Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-unarmed/2-disarming-shot.1e3593a03321-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Disarming Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-unarmed/2-disarming-shot-pack.7da4a1259e00-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Disarming Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-unarmed/2-disarming-shot-pack.bb08ea1bf98b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Disarming Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-unarmed/2-disarming-shot-plain.bffea9cbef91-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Disarming Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-unarmed/2-disarming-shot-plain.eb500ce0737a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Pinning Shot](/adapt/26-skill-ranged#pinning-shot-ranged-pinning-shot).

Passive: when your arrow hits a mob pinned by Hunter's Web (a Snare Arrow hit cuts its movement hard), it may lose the item in its hand or its shield, which drops only at that slot's own death drop chance. Players keep their items.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `chanceByLevel` | `0.5, 0.75, 1` | Chance a pinning hit disarms at levels 1, 2 and 3. |
| `pickupDelayTicks` | `40` | Ticks before a knocked weapon can be picked up. |

### Bare Draw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bare Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-unarmed/3-bare-draw.9416ab3b1721-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bare Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-unarmed/3-bare-draw.b866841046ab-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bare Draw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-unarmed/3-bare-draw-pack.eaa40f101064-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bare Draw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-unarmed/3-bare-draw-pack.a79eb73d50f8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bare Draw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-unarmed/3-bare-draw-plain.08701eeed251-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bare Draw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-unarmed/3-bare-draw-plain.25e82dbe4ee2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Keep your off hand free to punch monsters back with a close full draw. Heavy Draw also hits harder without armor.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reach` | `5` | Range in blocks for a close punch shot. |
| `punchDamageByLevel` | `3, 5, 7` | Extra point blank damage with an empty off hand. |
| `push` | `1.4` | Knockback applied by a point blank hit. |
| `launchers` | `"minecraft:bow"` | Launchers whose shots can charge this ability. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |
| `bonusGrowthByLevel` | `0.1, 0.15, 0.2` | Share of Heavy Draw's bonus added on top while unarmored, at levels 1, 2 and 3. |

## Fuel

An upgrade that overcharges with Ranged's Fuel takes 1 arrow. The settings are in `adaptations/adapt/ranged/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `arrows` | `1` | Arrows taken per use. |

## See also

[← Pickaxes](/adapt/mutation-abilities/pickaxe) · [All mutations](/adapt/mutation-abilities) · [Rift →](/adapt/mutation-abilities/rift)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Ranged upgrades](/adapt/upgrades/ranged). Skill: [Ranged](/adapt/26-skill-ranged).
