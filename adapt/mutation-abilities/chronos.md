---
title: "Mutation Abilities - Chronos"
description: "The abilities of every mutation Chronos leads"
published: true
date: 2026-12-23T18:48:43.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Brewing](/adapt/mutation-abilities/brewing) · [All mutations](/adapt/mutation-abilities) · [Crafting →](/adapt/mutation-abilities/crafting)

Choose a partner below to see the three abilities you get when **Chronos** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/chronos/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/chronos/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Chronos leading Agility makes the **Fleet Timekeeper**. [Swap lead to Agility](/adapt/mutation-abilities/agility#chronos)

[← Previous](/adapt/mutation-abilities/brewing#unarmed "Iron-Fisted Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#architect "Stonewrought Timekeeper")

### Borrowed Airtime

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Airtime" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/1-borrowed-airtime.55dc328ad04f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Borrowed Airtime" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/1-borrowed-airtime.00dc68775934-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Borrowed Airtime, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/1-borrowed-airtime-pack.9d6e021f93b4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Borrowed Airtime, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/1-borrowed-airtime-pack.9dc43f506a1b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Borrowed Airtime, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/1-borrowed-airtime-plain.71e2c54d851a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Borrowed Airtime, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/1-borrowed-airtime-plain.11b90eeb5c3a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Each Air Dash or mid-air jump you spend winds itself back a second later, and dashes in that airtime reach farther.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnsByLevel` | `1, 2, 3` | Spent charges returned per airtime at levels 1, 2 and 3. |
| `refundDelayTicks` | `20` | Ticks after a charge is spent before it comes back. |
| `fartherByLevel` | `0.25, 0.4, 0.6` | Extra air dash distance at levels 1, 2 and 3. |

### Retake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Retake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/2-retake.268a1aec9fe6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Retake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/2-retake.7fa35504a54d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Retake, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/2-retake-pack.4d3c6dd676fc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Retake, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/2-retake-pack.12649c7cd75d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Retake, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/2-retake-plain.b316e23b5b0e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Retake, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/2-retake-plain.d6a175dd6125-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 7 s, 5 s at levels 1, 2 and 3.

Tap swap hands in mid-air to return to the edge you jumped from, keeping your speed.

How to use: Press swap hands while airborne.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 7000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `4000, 5000, 6000` | How long after leaving the ground the return still works, at levels 1, 2 and 3, in milliseconds. |

### Slow Wake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slow Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/3-slow-wake.42169f2d9cdc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slow Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/3-slow-wake.80d36ef22e1a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Slow Wake, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/3-slow-wake-pack.e4060aa78971-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Slow Wake, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/3-slow-wake-pack.a7110010a3fd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Slow Wake, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/3-slow-wake-plain.5676dabba378-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Slow Wake, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/3-slow-wake-plain.f4990c8b9574-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Slipstream](/adapt/upgrades/agility#slipstream-upgraded-agility-slipstream).

When you stop sprinting your Slipstream speed is held for a few seconds. Mobs you run past are caught in your wake; your first hit on each one stops it and lands harder the faster you were.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdMillisByLevel` | `4000, 6000, 8000` | How long Slipstream's speed is held after you stop sprinting, at levels 1, 2 and 3, in milliseconds. |
| `holdMinimumBonus` | `0.2` | Smallest Slipstream bonus, as a share of walking speed, that a stop holds. |
| `wakeMinimumBonus` | `0.4` | Smallest Slipstream bonus, as a share of walking speed, at which passed mobs are marked. |
| `radiusByLevel` | `3, 4, 5` | Blocks around you that the wake reaches at levels 1, 2 and 3. |
| `scanMillis` | `500` | How often the wake looks for mobs while you sprint, in milliseconds. |
| `markMillis` | `6000` | How long a mob stays marked, in milliseconds; it can be slowed again only after. |
| `maxMarked` | `12` | Most mobs marked at once. |
| `slowTicks` | `30` | Ticks of Slowness a mob gets when it is marked. |
| `slowAmplifier` | `1` | Slowness amplifier a marked mob gets; 1 is Slowness II. |
| `hitBonusCapByLevel` | `0.3, 0.4, 0.5` | Most extra damage of the first hit on a marked mob at levels 1, 2 and 3, as a share; the hit adds half your held Slipstream bonus up to this. |
| `freezeTicks` | `20` | Ticks a marked mob stays stopped after your first hit. |
| `freezeAmplifier` | `6` | Slowness amplifier of the stop where entity ticks cannot be stopped. |
| `bossSlowAmplifier` | `3` | Slowness amplifier a boss gets instead of being stopped. |

## Architect {#architect .pt-4 .pt-md-0}

Chronos leading Architect makes the **Stonewrought Timekeeper**. [Swap lead to Architect](/adapt/mutation-abilities/architect#chronos)

[← Previous](/adapt/mutation-abilities/chronos#agility "Fleet Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#axes "Cleaving Timekeeper")

### Restore Point

<div class="adapt-demo">
<video aria-label="First-person demonstration of Restore Point" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/1-restore-point.bb70b3c6ef1c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Restore Point" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/1-restore-point.997151d2f3b2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Restore Point, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/1-restore-point-pack.82a69d905330-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Restore Point, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/1-restore-point-pack.db447f75d159-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Restore Point, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/1-restore-point-plain.d71f2581f189-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Restore Point, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/1-restore-point-plain.930d85ed7e52-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot.

Mark a build site, then put every block in it back as it was. Blocks you added return to you; blocks that went missing are paid from your inventory.

How to use: Sneak and press swap hands with a clock: once to mark, again inside the site to restore.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sizeByLevel` | `16, 24, 32` | Side of the marked cube at levels 1, 2 and 3, in blocks. |
| `keepMinutesByLevel` | `30, 60, 120` | How long a mark lasts at levels 1, 2 and 3, in minutes. |
| `markCooldownMillis` | `60000` | Time between two marks, in milliseconds. |
| `captureBlocksPerTick` | `4096` | Cells of the cube read per tick while a mark is taken. |
| `restoreBlocksPerTick` | `64` | Blocks a restore changes per tick, before the server-wide build cap. |
| `placedCap` | `32768` | Most placements a mark remembers. |
| `aimReach` | `8` | How far away the looked-at block may be, in blocks. |
| `chimeEvery` | `16` | A soft chime sounds every this many changed blocks. |

### Lent Masonry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lent Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/2-lent-masonry.d95bf9c45b71-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lent Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/2-lent-masonry.ecf855b04c1e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lent Masonry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/2-lent-masonry-pack.e8fda43924e2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lent Masonry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/2-lent-masonry-pack.d8ce9d9eeae0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lent Masonry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/2-lent-masonry-plain.1863cb8ae8ea-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lent Masonry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/2-lent-masonry-plain.8e105a5303d6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

With a Time in a Bottle in your off hand, your Architect placements lay blocks lent from the future. They cost stored time instead of items, drop nothing, and are gone after a few minutes.

How to use: Hold a Time in a Bottle in your off hand while you place with the wand or chalk.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `secondsPerBlockByLevel` | `0.5, 0.35, 0.25` | Stored bottle seconds each lent block costs at levels 1, 2 and 3. |
| `lifetimeMinutesByLevel` | `2, 4, 8` | How long lent blocks stand at levels 1, 2 and 3, in minutes. |
| `maxStandingByLevel` | `256, 512, 1024` | Most lent blocks standing at once at levels 1, 2 and 3. |
| `playerGap` | `4` | No lent block is laid this close to another player, in blocks. |
| `maxHardness` | `50` | Blocks this hard or harder are never lent. |
| `wallHeight` | `4` | Layers a chalk wall fill stacks when lent. |
| `fadeTicksPerLayer` | `4` | Ticks between two layers folding away when a loan ends. |
| `shimmerTicks` | `60` | Ticks between two amethyst glints on standing lent blocks. |
| `shimmerOneIn` | `8` | One standing lent block in this many glints each time. |
| `refusedBlocks` | `"sand", "red_sand", "gravel", "anvil", "chipped_anvil", "damaged_anvil", "dragon_egg", "grass_block", "mycelium", "podzol", "moss_block", "pumpkin", "carved_pumpkin", "melon", "beehive", "bee_nest", "sugar_cane", "bamboo", "cactus", "kelp", "dried_kelp_block", "hay_block", "farmland", "budding_amethyst", "crimson_nylium", "warped_nylium", "sculk", "sculk_catalyst", "snow_block", "slime_block", "honey_block", "bone_block", "tnt", "note_block", "redstone_lamp", "observer", "piston", "sticky_piston", "target", "iron_block", "gold_block", "diamond_block", "emerald_block", "lapis_block", "redstone_block", "coal_block", "netherite_block", "raw_iron_block", "raw_gold_block", "raw_copper_block", "quartz_block", "amethyst_block", "glowstone", "sea_lantern", "magma_block", "bedrock", "barrier", "obsidian", "crying_obsidian", "reinforced_deepslate", "end_portal_frame"` | Block ids never lent: they fall, tick, grow, spread, can be sheared or harvested, or store items. |
| `refusedParts` | `"_ore", "copper", "concrete_powder", "leaves", "sapling", "ice", "suspicious", "shulker", "infested", "_wart_block", "mushroom_block"` | Parts of block ids never lent: ores, copper, powders, leaves, saplings, ice and the like. |

### Clockwork Crew

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clockwork Crew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/3-clockwork-crew.dfd25c11a382-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Clockwork Crew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/3-clockwork-crew.7c40d87ad7c4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Clockwork Crew, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/3-clockwork-crew-pack.85c86cb08255-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Clockwork Crew, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/3-clockwork-crew-pack.4fa1ddfb5043-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Clockwork Crew, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/3-clockwork-crew-plain.6b0c72c8fb18-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Clockwork Crew, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/3-clockwork-crew-plain.6806728ac469-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Master Builder](/adapt/upgrades/architect#master-builder-upgraded-architect-master-builder).

Wind a chalk guide with a Time in a Bottle and it fills itself from your supplies while you stay nearby, with no fill cap.

How to use: Right-click your chalk guide with a Time in a Bottle, the building block in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rateByLevel` | `32, 64, 128` | Blocks laid per second at levels 1, 2 and 3. |
| `totalByLevel` | `4096, 16384, 65536` | Most blocks one winding lays at levels 1, 2 and 3. |
| `presenceRadius` | `48` | The crew keeps building while you are this close to the next cell, in blocks. |
| `secondsPerBlock` | `0.05` | Stored bottle seconds each laid block costs. |
| `wallHeight` | `4` | Layers a wall fill stacks. |
| `solidMasterBuilderLevel` | `2` | Master Builder level a solid fill needs; below it a solid fill lays the outline. |
| `tickEvery` | `16` | A clock tick sounds every this many blocks laid. |
| `restockWaitTicks` | `40` | Ticks a paused crew waits before it looks for blocks and stored time again. |

## Axes {#axes .pt-4 .pt-md-0}

Chronos leading Axes makes the **Cleaving Timekeeper**. [Swap lead to Axes](/adapt/mutation-abilities/axes#chronos)

[← Previous](/adapt/mutation-abilities/chronos#architect "Stonewrought Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#blocking "Shielded Timekeeper")

### Return Stroke

<div class="adapt-demo">
<video aria-label="First-person demonstration of Return Stroke" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/1-return-stroke.3121f6956721-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Return Stroke" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/1-return-stroke.3ff169833bbd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Return Stroke, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/1-return-stroke-pack.8879c19fbbbb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Return Stroke, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/1-return-stroke-pack.82cf043e5d87-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Return Stroke, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/1-return-stroke-plain.513fb97d81ec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Return Stroke, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/1-return-stroke-plain.8a66192a08c4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

When your thrown axe flies home, it drags the creatures it struck back to your feet, slowed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxTargetsByLevel` | `3, 5, 8` | Most creatures one throw pulls at levels 1, 2 and 3. |
| `slowTicksByLevel` | `30, 40, 50` | Ticks of Slowness a pulled creature gets at levels 1, 2 and 3. |
| `slowAmplifier` | `2` | Slowness amplifier a pulled creature gets; 2 is Slowness III. |
| `playerPullShare` | `0.5` | Share of the distance a pulled player travels; players are never slowed. |
| `maxSizeRatio` | `2` | Largest creature height, as a multiple of yours, that can be pulled. |
| `frontDistance` | `2` | Blocks in front of you the pulled creatures are drawn to. |
| `pullTicks` | `10` | Ticks the pull lasts. |
| `maxPullSpeed` | `1.6` | Fastest pull, in blocks per tick. |
| `maxLift` | `0.4` | Most upward push per tick that climbs a creature to your level. |
| `arrivedDistance` | `0.4` | Horizontal distance, in blocks, at which a creature counts as arrived. |

### Echo Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/2-echo-throw.1c3333d31598-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Echo Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/2-echo-throw.7d659ed9103a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Echo Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/2-echo-throw-pack.3e1aa8b75095-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Echo Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/2-echo-throw-pack.9a8495805ef8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Echo Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/2-echo-throw-plain.ace63b8f955b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Echo Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/2-echo-throw-plain.74c5e6688c35-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Temporal Echo](/adapt/16-skill-chronos#temporal-echo-chronos-temporal-echo) and [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

A moment after your thrown axe hits, its afterimage strikes again where its victims now stand, with a second ground smash.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the direct throw hit the echo repeats at levels 1, 2 and 3. |
| `smashShareByLevel` | `0.5, 0.75, 1` | Share of Worldsplitter's ground smash damage the echo repeats at levels 1, 2 and 3. |
| `delayTicks` | `20` | Ticks between the throw's first strike and its echo. |
| `edgeDamageRatio` | `0.4` | Share of the echo smash's damage that lands at its outer edge. |
| `smashForce` | `1` | Knockback force of the echo smash. |
| `cueRadius` | `2.5` | Radius of the afterimage's dust ring, in blocks. |

### Petrified Bark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Petrified Bark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/3-petrified-bark.72c11b8d6430-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Petrified Bark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/3-petrified-bark.7b8c87aaadda-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Petrified Bark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/3-petrified-bark-pack.a0911745996d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Petrified Bark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/3-petrified-bark-pack.9a744b62415a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Petrified Bark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/3-petrified-bark-plain.566a5ac0ad93-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Petrified Bark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/3-petrified-bark-plain.51682fc1ab31-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 4 s.

A cleave that hits three or more creatures hardens your bark into absorption hearts, and delays their next blows.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 4000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heartsByLevel` | `2, 3, 4` | Absorption hearts one qualifying swing grants at levels 1, 2 and 3. |
| `maxHeartsByLevel` | `4, 6, 8` | Most absorption hearts the swings can stack at levels 1, 2 and 3. |
| `minimumTargets` | `3` | Fewest creatures, not counting farmed ones, a swing must hit to harden the bark. |
| `lastsTicks` | `120` | Ticks the absorption lasts after the last grant. |
| `attackWindowTicks` | `40` | Ticks after the swing in which a cleaved creature's first attack is held back. |
| `holdTicks` | `20` | Ticks a held creature's attacks are cancelled once the first one is caught. |
| `maxHeld` | `256` | Most creatures tracked for a held attack at once. |

## Blocking {#blocking .pt-4 .pt-md-0}

Chronos leading Blocking makes the **Shielded Timekeeper**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#chronos)

[← Previous](/adapt/mutation-abilities/chronos#axes "Cleaving Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#brewing "Distilled Timekeeper")

### Banked Blows

<div class="adapt-demo">
<video aria-label="First-person demonstration of Banked Blows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/1-banked-blows.57f857f4bedb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Banked Blows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/1-banked-blows.987a87c5ca1d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Banked Blows, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/1-banked-blows-pack.7e91daa9c670-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Banked Blows, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/1-banked-blows-pack.537c4ead0c05-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Banked Blows, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/1-banked-blows-plain.3cdff9df72a8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Banked Blows, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/1-banked-blows-plain.fd1452c3ee46-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Blows your shield stops are stored in it. A perfect guard or a shield bash releases them all at once.

How to use: Block with a raised shield, then perfect guard or bash.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of each stopped blow that is banked at levels 1, 2 and 3. |
| `capByLevel` | `12, 20, 30` | Most health points the bank holds at levels 1, 2 and 3. |
| `explosionCap` | `6` | Most one blocked explosion adds to the bank, before the share. |
| `playerReleaseCap` | `8` | Most of the bank a release adds to a hit on a player. |
| `fadeAfterMillis` | `5000` | Milliseconds without a block before the bank starts to fade. |
| `fadePerSecond` | `0.2` | Share of the bank that fades each second once it starts. |
| `releaseRange` | `4.5` | Farthest a release reaches, in blocks. |

### Standing Shade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Standing Shade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/2-standing-shade.5eeb0646177d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Standing Shade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/2-standing-shade.25cffb6c4d21-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Standing Shade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/2-standing-shade-pack.a1f1fcae15e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Standing Shade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/2-standing-shade-pack.e8e80f1aca50-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Standing Shade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/2-standing-shade-plain.fa2e2bfe5405-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Standing Shade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/2-standing-shade-plain.ca42497e2018-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While you hold your shield up, a shade of your last swing keeps striking the enemy in front of you.

How to use: Land a melee hit, then raise your shield facing an enemy.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `intervalMillis` | `1000` | Milliseconds between shade swings. |
| `shareByLevel` | `0.3, 0.4, 0.5` | Share of your weapon's attack damage and damage enchantments one swing deals at levels 1, 2 and 3. |
| `playerShare` | `0.5` | Further multiplier on a swing that hits a player. |
| `reach` | `3.5` | How far in front the shade reaches, in blocks. |
| `coneDegrees` | `60` | Full angle of the cone in front of you the shade strikes into, in degrees. |
| `realHitWindowMillis` | `6000` | Milliseconds after your last real melee hit that the shade keeps swinging. |

### Shield Bubble

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shield Bubble" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/3-shield-bubble.b55e0b44be01-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shield Bubble" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/3-shield-bubble.9650a9ed0892-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shield Bubble, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/3-shield-bubble-pack.1902b76d2b67-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shield Bubble, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/3-shield-bubble-pack.a419846e1c8e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shield Bubble, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/3-shield-bubble-plain.246e24eedd15-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shield Bubble, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/3-shield-bubble-plain.9017f0b109a5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Stasis Field](/adapt/16-skill-chronos#stasis-field-chronos-stasis-field).

Throwing your stasis shard with a shield ready makes a bubble that follows you. Shots that enter it hang, and allies inside take less damage. With Mirror Guard the shots fly back when it ends.

How to use: Throw Frozen Moment with a shield in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durationTicksByLevel` | `120, 160, 200` | Ticks the shield bubble follows you at levels 1, 2 and 3. |
| `reductionByLevel` | `0.3, 0.4, 0.5` | Share of mob damage the bubble takes off you, your pets and permitted allies inside at levels 1, 2 and 3. |
| `maxWithLivingWall` | `0.6` | Highest total cut when Living Wall covers the same target. |
| `radiusByLevel` | `4, 5, 6` | Shield bubble radius in blocks at levels 1, 2 and 3. |

## Brewing {#brewing .pt-4 .pt-md-0}

Chronos leading Brewing makes the **Distilled Timekeeper**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#chronos)

[← Previous](/adapt/mutation-abilities/chronos#blocking "Shielded Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#crafting "Forged Timekeeper")

### Aged Proof

<div class="adapt-demo">
<video aria-label="First-person demonstration of Aged Proof" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/1-aged-proof.6cd0d9bfba15-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Aged Proof" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/1-aged-proof.fec2339f789a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Aged Proof, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/1-aged-proof-pack.bfc1ebae1404-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Aged Proof, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/1-aged-proof-pack.b606bc25624b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Aged Proof, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/1-aged-proof-plain.f6e5321f961f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Aged Proof, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/1-aged-proof-plain.1643c259597d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Time in a Bottle](/adapt/16-skill-chronos#time-in-a-bottle-chronos-time-bottle).

Spend stored time to age a potion one strength above what a brewing stand can make. Each potion ages once.

How to use: Use a Time in a Bottle with a potion in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `costSecondsByLevel` | `480, 360, 240` | Stored bottle seconds one potion costs at levels 1, 2 and 3. |
| `durationBonusByLevel` | `0, 0.25, 0.5` | Extra duration an amplified effect gains at levels 1, 2 and 3, as a share of its own. |
| `noAmplifierDurationBonus` | `0.5` | Extra duration an effect with no stronger level gains, as a share of its own. |
| `amplifiedCapTicks` | `3600` | Longest an amplified Strength, Speed or Regeneration may last on the bottle, in ticks. |
| `timeLordCapOnAged` | `0.5` | Most Time Lord's potion stretch may add to an aged effect, as a share of its duration. |
| `cappedEffects` | `"strength", "speed", "regeneration"` | Effects whose duration is capped when amplified. |
| `durationOnlyEffects` | `"fire_resistance", "water_breathing", "invisibility", "night_vision", "slow_falling"` | Effects that have no stronger level and gain duration instead. |
| `refusedEffects` | `"instant_health", "instant_damage", "resistance"` | Effects whose potions are never aged. |
| `refusedPotions` | `"turtle_master", "long_turtle_master", "strong_turtle_master"` | Potions that are never aged. |

### Steeped Bomb

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steeped Bomb" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/2-steeped-bomb.eb253145ffb1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Steeped Bomb" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/2-steeped-bomb.1be843a02004-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Steeped Bomb, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/2-steeped-bomb-pack.d58a1ba30c43-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Steeped Bomb, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/2-steeped-bomb-pack.c487819dc80e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Steeped Bomb, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/2-steeped-bomb-plain.82ccff452926-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Steeped Bomb, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/2-steeped-bomb-plain.e3190ec1c690-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Stasis Field](/adapt/16-skill-chronos#stasis-field-chronos-stasis-field).

Throw splash or lingering potions into your stasis field: every two seconds it doses every mob it pins with each of them, one strength higher, and Harming or Healing hits them again each pulse.

How to use: Throw a splash or lingering potion into your own Frozen Moment field.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `steepsByLevel` | `2, 3, 4` | Different potions one field can hold at levels 1, 2 and 3. |
| `pulseTicks` | `40` | Ticks between the field's doses. |
| `instantShareByLevel` | `0.5, 0.75, 1` | Share of a Harming or Healing potion's value each instant pulse deals at levels 1, 2 and 3. |
| `instantPulsesByLevel` | `3, 4, 5` | Pulses per field that deal Harming or Healing at levels 1, 2 and 3. |
| `helpfulOverlapTicks` | `20` | Ticks a helpful effect outlasts one pulse, so it holds without gaps while you stay inside. |

### Ripened Venom

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ripened Venom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/3-ripened-venom.08e88912f2a5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ripened Venom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/3-ripened-venom.8b61fc3e18ee-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ripened Venom, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/3-ripened-venom-pack.eb10e8b1807b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ripened Venom, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/3-ripened-venom-pack.cf9d4d2b2de4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ripened Venom, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/3-ripened-venom-plain.79b9247cd11e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ripened Venom, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/3-ripened-venom-plain.061e80cbfecf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Poison you put on mobs that cannot be poisoned becomes Wither, and your Poison and Wither deal their whole course in moments and can kill.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `burstTicksByLevel` | `40, 30, 20` | Ticks a dose's whole course is dealt over at levels 1, 2 and 3. |
| `bonusByLevel` | `0, 0.25, 0.5` | Extra damage on top of the whole course at levels 1, 2 and 3. |
| `bossBurstTicks` | `80` | Ticks a boss takes the whole course over. |
| `burstSliceTicks` | `5` | Ticks between the strikes of one burst. |
| `cloudDurationShare` | `0.25` | Share of a cloud potion's length one cloud round gives, as vanilla clouds do. |
| `arrowDurationShare` | `0.125` | Share of a potion's length a tipped arrow gives, as vanilla arrows do. |
| `poisonImmuneTypes` | `"spider", "cave_spider"` | Mobs that cannot be poisoned besides the undead, so your Poison reaches them as Wither. |
| `unaffectedTypes` | `"wither_skeleton", "wither"` | Mobs your Poison and Wither never burst on. |

## Crafting {#crafting .pt-4 .pt-md-0}

Chronos leading Crafting makes the **Forged Timekeeper**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#chronos)

[← Previous](/adapt/mutation-abilities/chronos#brewing "Distilled Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#discovery "Wayfaring Timekeeper")

### Heirloom

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heirloom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/1-heirloom.bbed8ca45e30-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Heirloom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/1-heirloom.de7a7fbe40da-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Heirloom, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/1-heirloom-pack.9fc4b30b5723-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Heirloom, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/1-heirloom-pack.fe47a0795039-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Heirloom, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/1-heirloom-plain.67e620250d28-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Heirloom, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/1-heirloom-plain.75400314996f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Gear you crafted grows stronger with every hour of real use and rewinds instead of breaking.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `secondsPerStage` | `3600` | Counted seconds of use one stage takes. |
| `countGapTicks` | `20` | Least ticks between two counted uses of one item. |
| `stagesByLevel` | `3, 4, 5` | Most stages an item reaches at levels 1, 2 and 3. |
| `attackPerStage` | `0.5` | Attack damage a weapon gains per stage. |
| `miningPerStage` | `0.1` | Mining speed a tool gains per stage, as a share of the base. |
| `hastePerLevel` | `0.2` | Mining speed one Haste level stands for where the mining speed attribute is missing. |
| `hasteTicks` | `40` | Ticks the Haste fallback lasts after each dig. |
| `toughnessPerStage` | `0.5` | Armor toughness an armor piece gains per stage. |
| `arrowPerStage` | `0.05` | Arrow damage a bow or crossbow adds per stage, as a share. |
| `durabilityPerStage` | `0.1` | Durability an elytra or shield gains per stage, as a share of its base. |
| `playerAttackShare` | `0.5` | Share of the damage bonus that counts against players. |
| `saveDurability` | `0.1` | Share of durability a saved item is rewound to. |
| `saveCostSeconds` | `30` | Stored bottle seconds one save costs. |
| `saveGapMillis` | `60000` | Least milliseconds between two saves of one item. |

### Unlost

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unlost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/2-unlost.d0de42fe9e54-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Unlost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/2-unlost.8cdff53df874-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Unlost, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/2-unlost-pack.38a2ba49f3eb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Unlost, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/2-unlost-pack.ede332ce81bc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Unlost, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/2-unlost-plain.d8c6bd5c50c1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Unlost, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/2-unlost-plain.c9ed6d59b918-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 min, 7 min, 5 min at levels 1, 2 and 3.

Gear you crafted that is destroyed by lava, fire, the void, explosions or despawning can be recalled to your hand.

How to use: Sneak and right-click the air with a clock to see what you lost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `600000, 420000, 300000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keptByLevel` | `3, 5, 8` | Lost items remembered at levels 1, 2 and 3; the newest are kept. |
| `costSecondsByLevel` | `120, 90, 60` | Stored bottle seconds one recall costs at levels 1, 2 and 3. |

### Borrowed Makings

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Makings" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/3-borrowed-makings.45cb02ead42d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Borrowed Makings" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/3-borrowed-makings.708331923829-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Borrowed Makings, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/3-borrowed-makings-pack.dc888d6160a6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Borrowed Makings, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/3-borrowed-makings-pack.0c6abf268227-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Borrowed Makings, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/3-borrowed-makings-plain.0c2e52251922-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Borrowed Makings, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/3-borrowed-makings-plain.2dbb37dc4376-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Craft gear with ingredients you do not have yet. The item stays bound to you until the ingredients you pick up repay the debt.

How to use: Shift-click a tool, weapon or armor recipe in the recipe book while a few ingredients are missing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `typesByLevel` | `1, 2, 3` | Different missing ingredients one craft may borrow at levels 1, 2 and 3. |
| `itemsByLevel` | `8, 16, 32` | Missing items one craft may borrow at levels 1, 2 and 3. |
| `deadlineMinutesByLevel` | `20, 40, 60` | Minutes to repay the debt at levels 1, 2 and 3. |
| `checkTicks` | `20` | Ticks between repayment and deadline checks. |

## Discovery {#discovery .pt-4 .pt-md-0}

Chronos leading Discovery makes the **Wayfaring Timekeeper**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#chronos)

[← Previous](/adapt/mutation-abilities/chronos#crafting "Forged Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#enchanting "Runic Timekeeper")

### Foreseen Blow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Foreseen Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/1-foreseen-blow.25dbafde678f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Foreseen Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/1-foreseen-blow.4701bf229981-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Foreseen Blow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/1-foreseen-blow-pack.656e64c092f2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Foreseen Blow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/1-foreseen-blow-pack.b64368f48960-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Foreseen Blow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/1-foreseen-blow-plain.4b9e98ddee80-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Foreseen Blow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/1-foreseen-blow-plain.39c798ead2cc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Species you have studied show their attacks a moment early. Step out of reach and the blow misses.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `killsByLevel` | `5, 3, 1` | Field Notes kills of a species needed at levels 1, 2 and 3. |
| `holdMillisByLevel` | `500, 600, 750` | How long a blow is held before it lands at levels 1, 2 and 3, in milliseconds. |
| `maxHeld` | `6` | Most blows held for one player at once. |
| `reachMarginBlocks` | `0.83` | How far past its body a mob reaches, in blocks. |
| `excluded` | `"minecraft:wither", "minecraft:ender_dragon", "minecraft:warden", "minecraft:elder_guardian"` | Mob types never foreseen, besides bosses. |
| `creepers` | `"minecraft:creeper"` | Creeper types whose fuse is lengthened and blast ring shown. |
| `archers` | `"minecraft:skeleton", "minecraft:stray", "minecraft:bogged", "minecraft:pillager"` | Archer types whose shot line shows as they draw. |
| `vanillaFuseTicks` | `30` | A creeper's own fuse in ticks. |
| `extraFuseTicks` | `20` | Ticks added to a studied creeper's fuse while it targets you. |
| `blastRadius` | `3` | Radius of the blast ring shown under a studied creeper, in blocks. |
| `ringShownWithinBlocks` | `3.5` | How close a studied creeper must be before its ring shows, in blocks. |
| `shotLineTicks` | `20` | How long an archer's shot line shows, in ticks. |
| `watchRadius` | `24` | Radius around you searched for creepers and archers, in blocks. |
| `watchPeriodTicks` | `4` | Ticks between reads of the creepers and archers around you. |

### Retrace

<div class="adapt-demo">
<video aria-label="First-person demonstration of Retrace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/2-retrace.baf544c1d1c1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Retrace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/2-retrace.9181b6708a22-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Retrace, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/2-retrace-pack.85f4b4686bec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Retrace, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/2-retrace-pack.c908db298e18-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Retrace, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/2-retrace-plain.9ba012931b87-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Retrace, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/2-retrace-plain.a1c34995d725-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 90 s, 1 min, 45 s at levels 1, 2 and 3.

Rewind along the path you walked, several times faster than sprinting, until you sneak again, get hurt or reach the end of your recorded path.

How to use: Sneak and right-click the air with a clock. Sneak again to stop.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `90000, 60000, 45000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pathMinutesByLevel` | `5, 10, 20` | Minutes of walking remembered at levels 1, 2 and 3. |
| `speedByLevel` | `3, 4, 5` | Rewind speed as a multiple of sprinting at levels 1, 2 and 3. |
| `sprintBlocksPerSecond` | `5.612` | Sprinting speed in blocks a second. |
| `secondsPerTenSecondsOfPath` | `1` | Stored seconds paid for each stretch of rewound walking. |
| `pathMillisPerPayment` | `10000` | Milliseconds of recorded walking each payment covers. |
| `maxGapBlocks` | `4` | Longest step between two recorded points before the rewind stops there, in blocks. |
| `maxRise` | `1.5` | Highest rise between two recorded points before the rewind stops there, in blocks. |
| `maxPoints` | `8000` | Most points remembered per player, one per block walked. |

### Foretold Road

<div class="adapt-demo">
<video aria-label="First-person demonstration of Foretold Road" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/3-foretold-road.6ca1ee10d238-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Foretold Road, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/3-foretold-road-pack.9fe52d4d0299-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Foretold Road, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/3-foretold-road-plain.945fbf784a6e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 5 min, 3 min, 2 min at levels 1, 2 and 3.

A ghost of you walks toward the nearest kind of structure you have not discovered yet.

How to use: Sneak and right-click the air with a compass.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `300000, 180000, 120000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `1000, 2000, 4000` | Search range in blocks at levels 1, 2 and 3. |
| `costSeconds` | `120` | Stored seconds taken from a carried Time in a Bottle per use. |
| `ghostTicks` | `1200` | How long the ghost walks ahead, in ticks. |
| `leadBlocks` | `20` | How far ahead of you the ghost walks, in blocks. |
| `arrivedBlocks` | `24` | How close to the structure the ghost walk ends, in blocks. |
| `groundSnapBlocks` | `8` | Most height the ghost steps up or down to stand on the surface, in blocks. |
| `updateTicks` | `5` | Ticks between ghost updates. |
| `reuseSearchBlocks` | `64` | How far you may move before a repeat use searches again, in blocks. |
| `structureTypes` | `"minecraft:jigsaw", "minecraft:ocean_monument", "minecraft:woodland_mansion", "minecraft:desert_pyramid", "minecraft:jungle_temple", "minecraft:swamp_hut", "minecraft:igloo", "minecraft:stronghold", "minecraft:fortress", "minecraft:end_city"` | Structure types searched, one locate each. |
| `structures` | `"minecraft:village_plains", "minecraft:village_desert", "minecraft:village_savanna", "minecraft:village_snowy", "minecraft:village_taiga", "minecraft:pillager_outpost", "minecraft:monument", "minecraft:mansion", "minecraft:ancient_city", "minecraft:trial_chambers", "minecraft:desert_pyramid", "minecraft:jungle_pyramid", "minecraft:swamp_hut", "minecraft:igloo", "minecraft:stronghold", "minecraft:fortress", "minecraft:bastion_remnant", "minecraft:end_city"` | Structures the ghost may lead to. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Chronos leading Enchanting makes the **Runic Timekeeper**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#chronos)

[← Previous](/adapt/mutation-abilities/chronos#discovery "Wayfaring Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#excavation "Earthen Timekeeper")

### Borrowed Runes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/1-borrowed-runes.4cef09854203-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Borrowed Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/1-borrowed-runes.3aed3f446ed3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Borrowed Runes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/1-borrowed-runes-pack.bc2604af7cb3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Borrowed Runes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/1-borrowed-runes-pack.73efcb8616fb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Borrowed Runes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/1-borrowed-runes-plain.ecc82bc6ead2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Borrowed Runes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/1-borrowed-runes-plain.23cd26a37a2b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you carry stored time, your enchantments act one level past their maximum, and stored time drains as you use them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `raisedEnchantments` | `"minecraft:sharpness", "minecraft:smite", "minecraft:bane_of_arthropods", "minecraft:power", "minecraft:impaling", "minecraft:efficiency", "minecraft:feather_falling", "minecraft:unbreaking", "minecraft:piercing"` | Enchantments raised on the held or worn item in use. Protection kinds are raised once for the whole worn set. |
| `doubleRaised` | `"minecraft:sharpness", "minecraft:power", "minecraft:efficiency"` | Enchantments raised twice as far at the double raise level. |
| `raise` | `1` | Levels added past the vanilla maximum. |
| `doubleRaiseLevel` | `3` | Mutation level from which the double raised list gets two levels. |
| `protectionRaise` | `1` | Levels the highest worn Protection type gains, once for the whole set. |
| `maxExtraProtection` | `3` | Most extra protection points the worn set can gain from the raise. |
| `secondsOfUseByLevel` | `20, 25, 30` | Seconds of use of one item that cost one stored second, at levels 1, 2 and 3. |
| `storedSecondsPerPeriod` | `1` | Stored seconds taken each time an item's use period is paid. |
| `useMillisPerStrike` | `1000` | Milliseconds of use one strike, shot, hit taken or block started counts for after a pause. |
| `idleGapMillis` | `4000` | Longest gap in milliseconds between uses that still counts as continuous use. |
| `pulseMillis` | `2500` | Milliseconds between the amber pulse cues while the raise is in use. |

### Unworked Iron

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unworked Iron" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/2-unworked-iron.c31835a31c45-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Unworked Iron" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/2-unworked-iron.c71ef45a7a47-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Unworked Iron, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/2-unworked-iron-pack.e68f715928ee-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Unworked Iron, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/2-unworked-iron-pack.bbc9407fbb55-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Unworked Iron, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/2-unworked-iron-plain.faccb76bb112-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Unworked Iron, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/2-unworked-iron-plain.97ca2b029214-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Time in a Bottle](/adapt/16-skill-chronos#time-in-a-bottle-chronos-time-bottle).

Spend stored time on an anvil: for a minute, jobs there cost at most five levels, and your stored time pays for the rest.

How to use: Use a Time in a Bottle on an anvil.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `openCostSeconds` | `30` | Stored bottle seconds opening the window costs. |
| `secondsPerSavedLevelByLevel` | `8, 6, 4` | Stored bottle seconds paid for each level above the cap a job would have cost, at levels 1, 2 and 3. |
| `windowMillis` | `60000` | How long the wipe holds, in milliseconds. |
| `freshCostCap` | `5` | Highest level cost an anvil job shows during the window. |

### Unwritten

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unwritten" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/3-unwritten.a236469ba53e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Unwritten" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/3-unwritten.c40446314e31-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Unwritten, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/3-unwritten-pack.0bb68712ccbb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Unwritten, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/3-unwritten-pack.51bcc883dfe8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Unwritten, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/3-unwritten-plain.480342013f95-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Unwritten, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/3-unwritten-plain.e36410073bea-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Time in a Bottle](/adapt/16-skill-chronos#time-in-a-bottle-chronos-time-bottle).

Spend stored time to lift enchantments off an item onto books, at their full levels. Curses stay.

How to use: Use a Time in a Bottle with an enchanted item in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `liftedByLevel` | `1, 3, 99` | Enchantments lifted per use at levels 1, 2 and 3. |
| `secondsPerEnchantmentByLevel` | `60, 45, 30` | Stored bottle seconds each lifted enchantment costs at levels 1, 2 and 3. |
| `allLabelFrom` | `99` | Lifted count from which the stat line reads All. |

## Excavation {#excavation .pt-4 .pt-md-0}

Chronos leading Excavation makes the **Earthen Timekeeper**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#chronos)

[← Previous](/adapt/mutation-abilities/chronos#enchanting "Runic Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#golemancy "Clockwork Timekeeper")

### Erosion

<div class="adapt-demo">
<video aria-label="First-person demonstration of Erosion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/1-erosion.b0bea4daac9f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Erosion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/1-erosion.c5f77b4f583f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Erosion, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/1-erosion-pack.4eaa06bbaf6c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Erosion, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/1-erosion-pack.351d58908890-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Erosion, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/1-erosion-plain.c527d150147f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Erosion, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/1-erosion-plain.b7fa84188bcb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Time in a Bottle](/adapt/16-skill-chronos#time-in-a-bottle-chronos-time-bottle).

With a Time in a Bottle in your off hand, each shovel dig erodes the soft ground behind it, a few blocks deep.

How to use: Dig natural soft ground with a shovel while a Time in a Bottle with stored time is in your off hand. Each eroded block costs 0.2 stored seconds and 1 durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `2, 3, 4` | How many blocks deep the 3 by 3 face erodes behind the dug block at levels 1, 2 and 3. |
| `secondsPerBlock` | `0.2` | Stored seconds each eroded block takes from the bottle in the off hand. |
| `durabilityPerBlock` | `1` | Shovel durability each eroded block costs. |
| `erodeTicks` | `20` | Ticks the erosion takes to run from the dug block to the deepest layer. |
| `fallbackDust` | `8` | Crack bits a plain viewer sees per stroke. |

### Overburden

<div class="adapt-demo">
<video aria-label="First-person demonstration of Overburden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/2-overburden.dbd544788587-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Overburden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/2-overburden.cbfcc2211a02-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Overburden, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/2-overburden-pack.5e1650dc1cda-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Overburden, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/2-overburden-pack.d6bb3bdba59e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Overburden, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/2-overburden-plain.43d0207372f8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Overburden, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/2-overburden-plain.1c8a05fe7d41-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Stasis Field](/adapt/16-skill-chronos#stasis-field-chronos-stasis-field) and [Earth Mover](/adapt/20-skill-excavation#earth-mover-excavation-earth-mover).

Earth Mover cast at your stasis field hangs a clod of ground over every mob it holds. When the field ends, the clods fall on them.

How to use: Cast Earth Mover while standing in or near one of your own Frozen Moment fields. Once per field.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxClodsByLevel` | `6, 9, 12` | Most clods one cast lifts over pinned mobs at levels 1, 2 and 3. |
| `damageByLevel` | `5, 7, 9` | Damage each clod deals before Earth Mover's shovel scaling, at levels 1, 2 and 3. |
| `slowTicksByLevel` | `40, 60, 80` | Ticks of Slowness a clod leaves at levels 1, 2 and 3. |
| `slowAmplifier` | `2` | Slowness amplifier a clod leaves; 2 is Slowness III. |
| `hangHeight` | `3` | Blocks above its target a clod hangs. |
| `castRangeFromRim` | `8` | Blocks outside a field's rim the caster may stand and still cast at it. |
| `playerLeadTicks` | `30` | Ticks a clod over a player hangs before it lands. |
| `playerShare` | `0.5` | Share of the clod damage a player takes. |
| `bossShare` | `0.5` | Share of the clod damage a boss takes. |
| `ringRadius` | `1` | Blocks from the clod's column a player must step to dodge it. |
| `dropTicks` | `4` | Ticks the clods take to fall when the field ends. |
| `turnTicks` | `200` | Ticks a clod takes for its slow quarter turn. |
| `hangCueTicks` | `20` | Ticks between redraws of the shadow rings while the clods hang. |
| `softGround` | `"grass_block", "dirt", "coarse_dirt", "rooted_dirt", "podzol", "mycelium", "sand", "red_sand", "gravel", "clay", "mud", "snow_block", "soul_soil", "soul_sand"` | Block ids, without the minecraft prefix, of the natural soft ground a clod can be lifted from. |
| `fallbackDust` | `6` | Dust bits a plain viewer sees per clod moment. |

### Weathered Rock

<div class="adapt-demo">
<video aria-label="First-person demonstration of Weathered Rock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/3-weathered-rock.d923dafa322e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Weathered Rock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/3-weathered-rock.437c96158adb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Weathered Rock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/3-weathered-rock-pack.9fd28e175900-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Weathered Rock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/3-weathered-rock-pack.506040035903-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Weathered Rock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/3-weathered-rock-plain.f152c8d7e649-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Weathered Rock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/3-weathered-rock-plain.5331d0970ea4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your shovel digs natural stone at the speed of gravel and it crumbles to gravel. Landshaper and Erosion work on it too. Ores are left standing.

How to use: Dig natural stone with a shovel.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `weatheredBlocks` | `"stone", "deepslate", "tuff", "andesite", "diorite", "granite", "calcite", "netherrack", "blackstone", "basalt", "end_stone"` | Block ids, without the minecraft prefix, a shovel weathers. Ores, cobblestone and bricks never belong here. |
| `dropFor` | `blackstone = soul_soil, end_stone = sand, netherrack = soul_soil` | Block ids, without the minecraft prefix, mapped to the item id they crumble to; any other weathered block drops gravel. |
| `shovelSpeed` | `copper = 5, diamond = 8, golden = 12, iron = 6, netherite = 9, stone = 4, wooden = 2` | Vanilla dig speed of each shovel tier on gravel, before Efficiency. |
| `gravelHardness` | `0.6` | Hardness of gravel, the speed rock is brought to. |
| `wrongToolPenalty` | `3.333` | How much slower the game breaks a block with a tool that cannot harvest it. |
| `speedTicks` | `100` | Ticks the rock speed lasts once a dig starts. |
| `maxHaste` | `255` | Highest Haste amplifier used where the break speed attribute is missing. |
| `fallbackDust` | `5` | Dust bits a plain viewer sees per weathered break. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Chronos leading Golemancy makes the **Clockwork Timekeeper**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#chronos)

[← Previous](/adapt/mutation-abilities/chronos#excavation "Earthen Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#herbalism "Verdant Timekeeper")

### Overclock

<div class="adapt-demo">
<video aria-label="First-person demonstration of Overclock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/1-overclock.cb183c4de3bc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Overclock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/1-overclock.40e8f7b7af58-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Overclock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/1-overclock-pack.2d2109feae14-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Overclock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/1-overclock-pack.423399655083-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Overclock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/1-overclock-plain.b61e7ac6ef67-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Overclock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/1-overclock-plain.cda4d56a825b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3, counted from when it ends. Requires [Time in a Bottle](/adapt/16-skill-chronos#time-in-a-bottle-chronos-time-bottle).

Your golems nearby run at triple speed for a while: moving, fighting and working. Where the server cannot speed up creatures, they move twice as fast and hit harder instead.

How to use: Sneak and press swap hands with a clock near your golems.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedMultiplier` | `3` | How many times faster overclocked golems work and, where entity ticks scale, move and fight. |
| `durationSecondsByLevel` | `15, 20, 30` | How long golems stay overclocked at levels 1, 2 and 3, in seconds. |
| `golemRadius` | `24` | How far from you a golem may be to be overclocked, in blocks. |
| `bottleSecondsByLevel` | `45, 40, 30` | Stored chrono bottle seconds one overclock costs at levels 1, 2 and 3. |
| `fallbackSpeed` | `1` | Extra movement speed as a share of base speed where entity ticks cannot be scaled; 1 doubles it. |
| `fallbackDamage` | `0.5` | Extra attack damage as a share of base damage where entity ticks cannot be scaled. |

### Clockwork Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clockwork Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/2-clockwork-guard.3c97d52b515b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Clockwork Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/2-clockwork-guard.16858f931b0c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Clockwork Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/2-clockwork-guard-pack.f68ea68b6538-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Clockwork Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/2-clockwork-guard-pack.a4611ac266d0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Clockwork Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/2-clockwork-guard-plain.288bca0adca3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Clockwork Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/2-clockwork-guard-plain.39ab77e68b93-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Mobs your golems hit are stopped in time for a moment and take more damage from you and your golems.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `freezeTicksByLevel` | `20, 30, 40` | Ticks a mob is stopped at levels 1, 2 and 3. |
| `markMillis` | `4000` | How long a stopped mob stays marked, in milliseconds. |
| `bonusByLevel` | `0.25, 0.35, 0.5` | Extra damage a marked mob takes from you and your golems at levels 1, 2 and 3, as a share. |
| `bossShare` | `0.5` | Share of the bonus a boss takes; bosses are slowed, not stopped. |
| `gateMillis` | `4000` | Time before the same mob can be stopped again, in milliseconds. |
| `freezeAmplifier` | `6` | Slowness amplifier of the stop where entity ticks cannot be stopped. |
| `bossSlowAmplifier` | `3` | Slowness amplifier a boss gets instead of being stopped; 3 is Slowness IV. |
| `soundVolume` | `0.12` | Volume of the anvil strike that marks a stop. |

### Golem Hourglass

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Hourglass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/3-golem-hourglass.b6e3dbf6c0bc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Hourglass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/3-golem-hourglass.ee34c44e3bb4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Golem Hourglass, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/3-golem-hourglass-pack.93c889a8c95b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Golem Hourglass, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/3-golem-hourglass-pack.7097b8512132-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Golem Hourglass, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/3-golem-hourglass-plain.17cf8c438f63-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Golem Hourglass, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/3-golem-hourglass-plain.d3b4155d107f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot.

A golem that dies leaves an hourglass. Use a Time in a Bottle on it in time and the golem returns whole, runes and all.

How to use: Use a Time in a Bottle on a fallen golem's hourglass.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowSecondsByLevel` | `60, 90, 120` | How long the hourglass stands at levels 1, 2 and 3, in seconds. |
| `costSecondsByLevel` | `120, 90, 60` | Stored bottle seconds one revival costs at levels 1, 2 and 3. |
| `perGolemCooldownMinutesByLevel` | `5, 4, 3` | Minutes before the same golem can leave an hourglass again after a revival, at levels 1, 2 and 3. |
| `radius` | `48` | How close to you the golem must die, in blocks. |
| `maxHourglasses` | `8` | Most hourglasses one player can have standing at once. |
| `markerWidth` | `0.9` | Width of the click box of an hourglass, in blocks. |
| `markerHeight` | `1.6` | Height of the click box of an hourglass, in blocks. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Chronos leading Herbalism makes the **Verdant Timekeeper**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#chronos)

[← Previous](/adapt/mutation-abilities/chronos#golemancy "Clockwork Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#hunter "Feral Timekeeper")

### Season Turn

<div class="adapt-demo">
<video aria-label="First-person demonstration of Season Turn" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-herbalism/1-season-turn.3ba9829997b3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Season Turn, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-herbalism/1-season-turn-pack.810916c97da2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Season Turn, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-herbalism/1-season-turn-plain.9f51e18bc5b6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and press swap hands with a clock in either hand to grow every crop around you by one stage, once per in-game day. Crops grown this way count as bone-mealed.

| Key | Default | What it does |
|---|---|---|
| `radiusAtFirstLevel` | `8` | Radius of the field at level 1, in blocks. |
| `radiusAtTopLevel` | `16` | Radius of the field at the top level, in blocks. |
| `verticalReach` | `2` | Blocks above and below your feet that are searched for crops. |
| `searchGapMillis` | `2000` | Least time between two field searches, in milliseconds. |
| `cropsPerTick` | `32` | Crops aged per tick. |

### Bottled Season

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Season" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-herbalism/2-bottled-season.1f106dcc1b3f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bottled Season, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-herbalism/2-bottled-season-pack.34a6d4f484f7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bottled Season, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-herbalism/2-bottled-season-plain.9eb9fc2b7f3a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Time in a Bottle](/adapt/16-skill-chronos#time-in-a-bottle-chronos-time-bottle).

Right-click with a chrono bottle (the bottle that stores time as you carry it) to spend stored time: a composter fills up at once. Higher levels add beehives and bee nests, which fill with honey, and then saplings, which grow into trees.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargeSeconds` | `60` | Stored seconds that make one bottle charge. |
| `usesPerChargeByLevel` | `3, 6, 9` | Uses one bottle charge pays for at levels 1, 2 and 3. |
| `hiveLevel` | `2` | Lowest level that works on beehives. |
| `saplingLevel` | `3` | Lowest level that works on saplings. |
| `saplingTries` | `12` | Bone meal tries spent growing one sapling. |
| `saplingFactor` | `64` | Tick rate a sapling runs at while the bottle speeds it up, where block time can be sped up. |
| `saplingTicks` | `40` | Ticks a sapling is sped up for before bone meal finishes the job, where block time can be sped up. |

### Borrowed Harvest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-herbalism/3-borrowed-harvest.601ff585d179-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Borrowed Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-herbalism/3-borrowed-harvest.613614dce0a0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Borrowed Harvest, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-herbalism/3-borrowed-harvest-pack.4ed105b2f7ba-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Borrowed Harvest, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-herbalism/3-borrowed-harvest-pack.508993fa573b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Borrowed Harvest, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-herbalism/3-borrowed-harvest-plain.5c577e4e7c62-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Borrowed Harvest, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-herbalism/3-borrowed-harvest-plain.ab873ea179ee-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when delayed damage from Second Chance or Borrowed Time (part of each hit you took, dealt to you over the next seconds) comes due, part of each payment comes out of your food bar instead of your health, until your food runs low.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `foodShareByLevel` | `0.6, 0.8, 1` | Share of each payback pulse paid from food at levels 1, 2 and 3. |
| `foodFloor` | `2` | Food and saturation always left untouched. |

## Hunter {#hunter .pt-4 .pt-md-0}

Chronos leading Hunter makes the **Feral Timekeeper**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#chronos)

[← Previous](/adapt/mutation-abilities/chronos#herbalism "Verdant Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#kinetics "Kinetic Timekeeper")

### Back to the Wound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Back to the Wound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/1-back-to-the-wound.356e4b53cf9e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Back to the Wound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/1-back-to-the-wound.a4374ba26e81-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Back to the Wound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/1-back-to-the-wound-pack.454fe07469ee-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Back to the Wound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/1-back-to-the-wound-pack.16da90652b01-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Back to the Wound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/1-back-to-the-wound-plain.4543c7c7f986-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Back to the Wound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/1-back-to-the-wound-plain.2416ae1abae1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 15 s, 10 s, 6 s at levels 1, 2 and 3.

Use a clock to pull a fleeing creature on a live blood trail back to the site of its first wound. Each trail can be rewound once. At rank three the clock reaches 48 blocks.

How to use: Click with a clock while a blood trail is live.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 10000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 32, 48` | How far the trailed mob may be from you, in blocks, at levels 1, 2 and 3. |

### Rooted Prey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rooted Prey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/2-rooted-prey.15992395a69d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rooted Prey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/2-rooted-prey.42b29d35fd2b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rooted Prey, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/2-rooted-prey-pack.ff1b9b8b9c02-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rooted Prey, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/2-rooted-prey-pack.348821858c44-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rooted Prey, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/2-rooted-prey-plain.c79164097c23-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rooted Prey, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/2-rooted-prey-plain.a2c83b374070-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Aberrant Touch](/adapt/16-skill-chronos#aberrant-touch-chronos-aberrant-touch).

Passive: with Frozen Moment, your melee hits on a badly wounded mob add a stack, and once enough stacks build up it is rooted (stopped in place) for a moment. Stacks fade if you stop hitting it for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stackShareByLevel` | `0.75, 0.6, 0.5` | Share of the usual stacks needed to root a wounded mob at levels 1, 2 and 3. |
| `usualStacks` | `5` | Stacks Aberrant Touch usually needs to root. |
| `woundedShare` | `0.5` | Health share at or below which a mob counts as wounded and on your trail. |
| `stackResetMillis` | `2500` | Milliseconds without a hit before the stacks fade. |
| `rootTicks` | `30` | Ticks the root holds. |
| `rootAmplifier` | `10` | Slowness amplifier of the root. |

### Overtime Instinct

<div class="adapt-demo">
<video aria-label="First-person demonstration of Overtime Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/3-overtime-instinct.684d3414e8c7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Overtime Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/3-overtime-instinct.ff327536dc19-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Overtime Instinct, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/3-overtime-instinct-pack.e9f7dbe3e6e8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Overtime Instinct, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/3-overtime-instinct-pack.7361afb75cc2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Overtime Instinct, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/3-overtime-instinct-plain.b7fc7dff053e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Overtime Instinct, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/3-overtime-instinct-plain.e31b9d13c84f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Overtime](/adapt/16-skill-chronos#overtime-chronos-overtime).

Passive: buffs you get the moment a hit lands on you, such as Blood Frenzy's Regeneration, last even longer: on top of Time Lord's longer potion effects, they gain an extra share of that extension.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.75, 1, 1.25` | Share of Overtime's extension given to Hunter's on hit effects at levels 1, 2 and 3. |
| `maxBonusTicks` | `600` | Most ticks one effect is lengthened by. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Chronos leading Kinetics makes the **Kinetic Timekeeper**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#chronos)

[← Previous](/adapt/mutation-abilities/chronos#hunter "Feral Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#nether "Infernal Timekeeper")

### Suspended Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Suspended Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/1-suspended-smash.090c0abd2a1e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Suspended Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/1-suspended-smash.88710d2604ef-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Suspended Smash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/1-suspended-smash-pack.1ef09d70b78f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Suspended Smash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/1-suspended-smash-pack.8df2ec8663f9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Suspended Smash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/1-suspended-smash-plain.42b37e42d538-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Suspended Smash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/1-suspended-smash-plain.f336855cdb9d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when Pocket Watch slows your fall (sneak while falling with a clock in your inventory) while you hold a mace, you keep part of the fall height you had, and each moment you hover adds more, up to a cap. Your next mace hit before landing smashes as if from that height.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keptByLevel` | `0.5, 0.75, 1` | Share of the fall height kept when the slow begins at levels 1, 2 and 3. |
| `millisPerBlockByLevel` | `1000, 750, 500` | Milliseconds of hovering per extra block of smash at levels 1, 2 and 3. |
| `maxBonusBlocksByLevel` | `6, 9, 12` | Most extra blocks hovering adds at levels 1, 2 and 3. |

### Long Touch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Long Touch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/2-long-touch.4991ffa2887e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Long Touch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/2-long-touch.d11e604550f3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Long Touch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/2-long-touch-pack.eeaca7bdcc71-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Long Touch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/2-long-touch-pack.bd4da129a027-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Long Touch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/2-long-touch-plain.36479e5122c5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Long Touch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/2-long-touch-plain.6b2d0669ea87-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Aberrant Touch](/adapt/16-skill-chronos#aberrant-touch-chronos-aberrant-touch).

Passive: with Frozen Moment, each hit you land with a spear adds more than one stack to the mob, and at a few stacks it is rooted (stopped in place) for a moment. Stacks fade a few seconds after your last hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraStacksByLevel` | `1, 1, 2` | Extra stacks each spear hit adds at levels 1, 2 and 3. |
| `rootAtStacks` | `5` | Stacks that root the target, as Aberrant Touch needs. |
| `stackResetMillis` | `2500` | Milliseconds without a hit before the stacks fade. |
| `rootTicks` | `20` | Ticks the root holds. |
| `rootAmplifier` | `10` | Slowness amplifier of the root. |

### Shattered Stillness

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shattered Stillness" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/3-shattered-stillness.6722acca1966-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shattered Stillness" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/3-shattered-stillness.2f40bab5492e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shattered Stillness, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/3-shattered-stillness-pack.6dc781a51f54-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shattered Stillness, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/3-shattered-stillness-pack.8f04a795d8de-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shattered Stillness, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/3-shattered-stillness-plain.17d519692316-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shattered Stillness, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/3-shattered-stillness-plain.1f539897e32a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Stasis Field](/adapt/16-skill-chronos#stasis-field-chronos-stasis-field).

Passive: a mace smash attack (a hit while falling) on a target inside your own Frozen Moment stasis field deals a share of its damage to every other mob held in the field, then ends your fields.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.3, 0.45, 0.6` | Share of the smash dealt to every other pinned mob at levels 1, 2 and 3. |

## Nether {#nether .pt-4 .pt-md-0}

Chronos leading Nether makes the **Infernal Timekeeper**. [Swap lead to Nether](/adapt/mutation-abilities/nether#chronos)

[← Previous](/adapt/mutation-abilities/chronos#kinetics "Kinetic Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#pickaxes "Deep Timekeeper")

### Held Fireballs

<div class="adapt-demo">
<video aria-label="First-person demonstration of Held Fireballs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/1-held-fireballs.bad1651c59bd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Held Fireballs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/1-held-fireballs.b927a0993ab6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Held Fireballs, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/1-held-fireballs-pack.ca7e5ff62ab6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Held Fireballs, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/1-held-fireballs-pack.3b4555d7aa66-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Held Fireballs, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/1-held-fireballs-plain.21c9ac793a10-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Held Fireballs, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/1-held-fireballs-plain.fcc806dee674-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Stasis Field](/adapt/16-skill-chronos#stasis-field-chronos-stasis-field).

Passive: your Frozen Moment stasis field catches up to a few ghast fireballs, blaze fireballs and wither skulls that others shot into it and holds them still. When the field ends, they fly back at whoever fired them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxReturnedByLevel` | `3, 5, 7` | Most fireballs or skulls held and thrown back per field at levels 1, 2 and 3. |
| `speedByLevel` | `0.5, 0.75, 1` | Share of a shot's speed it flies back at, at levels 1, 2 and 3. |

### Lava Hover

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Hover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/2-lava-hover.bbd7a767c348-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lava Hover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/2-lava-hover.b63f75671039-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lava Hover, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/2-lava-hover-pack.170389fa34aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lava Hover, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/2-lava-hover-pack.b087adb9909b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lava Hover, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/2-lava-hover-plain.1453f1dd7663-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lava Hover, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/2-lava-hover-plain.336d810c2162-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Pocket Watch](/adapt/16-skill-chronos#pocket-watch-chronos-pocket-watch).

Pocket Watch holds you above lava, magma and open flames for up to five seconds, keeping your sideways motion so you can reach the bank.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hoverMillisByLevel` | `2000, 3500, 5000` | How long you hang over lava at levels 1, 2 and 3, in milliseconds. |
| `lavaDepth` | `6` | How many blocks below you lava may be. |

### Long Ember

<div class="adapt-demo">
<video aria-label="First-person demonstration of Long Ember" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/3-long-ember.667e54b1a7dd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Long Ember" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/3-long-ember.6282ef1e84a6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Long Ember, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/3-long-ember-pack.82b6e24f62ac-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Long Ember, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/3-long-ember-pack.c86dfc2394e6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Long Ember, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/3-long-ember-plain.24b854210bc5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Long Ember, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/3-long-ember-plain.b4ed950e30e1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Overtime](/adapt/16-skill-chronos#overtime-chronos-overtime).

Passive: every Fire Resistance you get, from potions, Hellwalker's lava walking or anything else, lasts longer than Time Lord alone makes it (Time Lord stretches beneficial effects on you).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `longerByLevel` | `0.75, 1, 1.5` | Extra Fire Resistance time beyond Overtime's own at levels 1, 2 and 3, as a share of the effect. |
| `maxBonusTicks` | `6000` | Most ticks one Fire Resistance is lengthened by. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Chronos leading Pickaxes makes the **Deep Timekeeper**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#chronos)

[← Previous](/adapt/mutation-abilities/chronos#nether "Infernal Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#ranged "Far-Sighted Timekeeper")

### Fast Hours

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fast Hours" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/1-fast-hours.971c9a8e5c76-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fast Hours" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/1-fast-hours.a9d57b24bc43-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fast Hours, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/1-fast-hours-pack.58ca587663e7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Fast Hours, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/1-fast-hours-pack.3b54a0bdb317-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fast Hours, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/1-fast-hours-plain.623092da1e46-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Fast Hours, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/1-fast-hours-plain.0486f6cbc5d5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Stasis Field](/adapt/16-skill-chronos#stasis-field-chronos-stasis-field).

Passive: while you stand in your Frozen Moment stasis field (thrown with an amethyst shard) holding a pickaxe, you mine with Haste. Each block you break inside adds a little time, and when the field ends that time reopens it on the same spot for one more amethyst shard, up to a cap.

When the field would end, the time it earned opens again on the same spot and takes one amethyst shard from your inventory. Without a shard the field ends on time and the action bar says so. Your next Frozen Moment throw waits until 3 seconds after the added time runs out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hasteAmplifierByLevel` | `1, 2, 3` | Haste amplifier inside the field at levels 1, 2 and 3; 0 is Haste I. |
| `extendTicksPerBlock` | `10` | Ticks each block broken inside the field adds to it. |
| `maxTimeByLevel` | `1.25, 1.5, 2` | Longest a field can last with its added time, as a multiple of its own time, at levels 1, 2 and 3. |

### Stilled Flow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stilled Flow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/2-stilled-flow.3c8e9e585f34-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stilled Flow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/2-stilled-flow.e2c98b9c24e6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stilled Flow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/2-stilled-flow-pack.5e611a6b3d43-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stilled Flow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/2-stilled-flow-pack.f66a739cce33-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stilled Flow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/2-stilled-flow-plain.79343d6d9703-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stilled Flow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/2-stilled-flow-plain.b98dc0f9ab3a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Stasis Field](/adapt/16-skill-chronos#stasis-field-chronos-stasis-field).

Passive: while your Frozen Moment stasis field (thrown with an amethyst shard) lasts, lava and water near its middle stop flowing, so you can mine through a lava pocket and wall it off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 8, 10` | Blocks from the field's middle where fluids hold at levels 1, 2 and 3; never past the field. |

### Ore Furnace

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ore Furnace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/3-ore-furnace.5a8e45f36edf-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ore Furnace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/3-ore-furnace.60d0a58761be-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ore Furnace, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/3-ore-furnace-pack.308e6ecc6470-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ore Furnace, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/3-ore-furnace-pack.4a3aa0f94800-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ore Furnace, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/3-ore-furnace-plain.eb9450df37d7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ore Furnace, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/3-ore-furnace-plain.ef1cc62baf5e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Accelerate](/adapt/16-skill-chronos#accelerate-chronos-accelerate).

Your aura speeds ore smelting. Wind a whole bank of lit ore furnaces to the last tick of their recipes with a pickaxe.

How to use: Sneak and right-click a smelting furnace with a pickaxe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedupByLevel` | `1.5, 2, 2.5` | How many times the aura's usual speedup ore smelting gets at levels 1, 2 and 3. |
| `cookShare` | `0.1` | Share of a smelt moved ahead per pulse at a speedup of 1. |
| `samples` | `24` | Blocks sampled around you per pulse. |
| `groupByLevel` | `6, 12, 24` | Maximum connected targets in a focused pulse. |
| `restMillis` | `6000` | Milliseconds between focused pulses. |

## Ranged {#ranged .pt-4 .pt-md-0}

Chronos leading Ranged makes the **Far-Sighted Timekeeper**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#chronos)

[← Previous](/adapt/mutation-abilities/chronos#pickaxes "Deep Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#rift "Rifted Timekeeper")

### Arrow Stop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrow Stop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/1-arrow-stop.c5de533e6704-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Arrow Stop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/1-arrow-stop.2bf5722141b3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Arrow Stop, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/1-arrow-stop-pack.92de64c83427-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Arrow Stop, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/1-arrow-stop-pack.553da2477b20-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Arrow Stop, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/1-arrow-stop-plain.f627fc2426dc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Arrow Stop, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/1-arrow-stop-plain.3e22ffce91c7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

A shot that hits you while you draw a bow or crossbow stops short, and so does every enemy shot near you. When they resume they fly back at their shooters as your own, with your Stormshot pierce and Hunter's Web snare.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 9, 12` | How far from you enemy shots are frozen, in blocks, at levels 1, 2 and 3. |
| `frozenTicksByLevel` | `20, 40, 60` | How long shots stay frozen before they fly back, in ticks, at levels 1, 2 and 3. |
| `maxShots` | `24` | Most shots one use freezes. |
| `launchers` | `"minecraft:bow", "minecraft:crossbow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |

### Hanging Draw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hanging Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/2-hanging-draw.bf5c5a3f7171-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hanging Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/2-hanging-draw.96ff9252352e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hanging Draw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/2-hanging-draw-pack.ccd007cfd368-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hanging Draw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/2-hanging-draw-pack.162001aa7afe-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hanging Draw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/2-hanging-draw-plain.5cde82fc223b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hanging Draw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/2-hanging-draw-plain.76a8b9091dd3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Draw your bow faster as you fall or drift with Pocket Watch. A quick shot can reach full strength, with the same speed limit as a full draw.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fasterByLevel` | `0.35, 0.6, 0.9` | How much faster the bow draws at levels 1, 2 and 3. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |

### Seen This Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seen This Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/3-seen-this-shot.3e5e2e2cc09c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Seen This Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/3-seen-this-shot.75caec8fbc54-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Seen This Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/3-seen-this-shot-pack.64c9efd8956d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Seen This Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/3-seen-this-shot-pack.c86077b4a99a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Seen This Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/3-seen-this-shot-plain.2e4b0c590e92-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Seen This Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/3-seen-this-shot-plain.245e3ca0e75a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Deja Vu](/adapt/16-skill-chronos#deja-vu-chronos-deja-vu).

Passive: once a mob or player has hit you with projectiles more than once, its next shots slow down as they come close to you, more with each repeat hit, so you can step aside. Shooters are forgotten a while after their last hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slowPerRepeatByLevel` | `0.1, 0.2, 0.3` | How much slower a learned shot gets per repeat at levels 1, 2 and 3. |
| `maxRepeats` | `3` | Most repeats a shooter is remembered for. |
| `maxSlow` | `0.9` | Largest share of speed a shot can lose. |
| `memoryMillis` | `60000` | How long a shooter is remembered after its last hit, in milliseconds. |
| `slowRadius` | `6` | Distance from you at which a learned shot slows, in blocks. |
| `maxShooters` | `16` | Most shooters remembered per player. |
| `maxTracked` | `64` | Most learned shots in flight followed at once. |
| `flightMillis` | `5000` | How long a learned shot is followed after launch, in milliseconds. |

## Rift {#rift .pt-4 .pt-md-0}

Chronos leading Rift makes the **Rifted Timekeeper**. [Swap lead to Rift](/adapt/mutation-abilities/rift#chronos)

[← Previous](/adapt/mutation-abilities/chronos#ranged "Far-Sighted Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#seaborne "Tidal Timekeeper")

### Recall the Blink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Recall the Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/1-recall-the-blink.4a4f97129940-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Recall the Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/1-recall-the-blink.6f1540c2c378-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Recall the Blink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/1-recall-the-blink-pack.901af98fab11-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Recall the Blink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/1-recall-the-blink-pack.ebdfcc956949-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Recall the Blink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/1-recall-the-blink-plain.6306d648d3a7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Recall the Blink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/1-recall-the-blink-plain.535c9f1d8fe9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 30 s.

Sneak and press swap hands with a clock in either hand shortly after you teleport by ender pearl, chorus fruit or Phase Step blink to go back to where you left, with at least the health you had there. It fails if that spot is protected from you.

| Key | Default | What it does |
|---|---|---|
| `windowSecondsAtFirstLevel` | `3` | Seconds after a rift teleport you can still go back, at level 1. |
| `windowSecondsAtTopLevel` | `5` | Seconds after a rift teleport you can still go back, at the top level. |
| `cooldownMillis` | `30000` | Cooldown after a recall, in milliseconds. |

### Pearl Stasis

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pearl Stasis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/2-pearl-stasis.61a5f5d77d1f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pearl Stasis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/2-pearl-stasis.8f34ab8e3cc2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pearl Stasis, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/2-pearl-stasis-pack.ea8e31d67730-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pearl Stasis, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/2-pearl-stasis-pack.ea64f2d38882-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pearl Stasis, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/2-pearl-stasis-plain.a0b0686ab247-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pearl Stasis, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/2-pearl-stasis-plain.0aa53afc90ae-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 9 s, 6 s at levels 1, 2 and 3.

Passive: an ender pearl you throw while your Frozen Moment stasis field is open stops when it enters the field and hangs there until the field ends or a time limit runs out, then flies on, so you arrive later.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 9000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `200, 400, 600` | How long pearls hang, in ticks, at levels 1, 2 and 3. |
| `maxPearls` | `8` | Most pearls one press stops. |

### Void Watch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Watch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/3-void-watch.df9445a2ea3a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void Watch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/3-void-watch.eb6c9a2aa437-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Void Watch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/3-void-watch-pack.95ecffb01a10-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Void Watch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/3-void-watch-pack.685919e33ea7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Void Watch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/3-void-watch-plain.3f1c1fe7e3f6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Void Watch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/3-void-watch-plain.4d722013d21f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 15 s. Requires [Pocket Watch](/adapt/16-skill-chronos#pocket-watch-chronos-pocket-watch).

Pocket Watch spends a pearl to pull you back to recent safe ground when you hit lava or fall into the void. Sneak over the void to save the pearl.

How to use: Keep a pearl on hand. Fire Resistance lets you swim in lava without spending it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthBelowFloor` | `2` | Blocks below the floor of the world you must fall before the blink. |
| `memoryMillis` | `15000` | How long solid ground stays available as a landing. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Chronos leading Seaborne makes the **Tidal Timekeeper**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#chronos)

[← Previous](/adapt/mutation-abilities/chronos#rift "Rifted Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#stealth "Silent Timekeeper")

### Stopped Tide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stopped Tide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/1-stopped-tide.637e05c49f17-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stopped Tide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/1-stopped-tide.dbaca2d92bd0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stopped Tide, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/1-stopped-tide-pack.ba7a9390017a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stopped Tide, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/1-stopped-tide-pack.2d55dc4a4546-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stopped Tide, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/1-stopped-tide-plain.7c22eb67f976-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stopped Tide, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/1-stopped-tide-plain.342571e4f1dc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Stasis Field](/adapt/16-skill-chronos#stasis-field-chronos-stasis-field).

Passive: when your Frozen Moment stasis field opens in water, the water inside stops for part of the field's time: it stops flowing, mobs in it cannot swim or drift, and tridents that enter hang still until it ends.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heldShareByLevel` | `0.5, 0.75, 1` | Share of the field's time the water is held at levels 1, 2 and 3. |

### Tide Accelerate

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tide Accelerate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/2-tide-accelerate.864ea8c91664-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tide Accelerate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/2-tide-accelerate.9e0b825bc3ce-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tide Accelerate, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/2-tide-accelerate-pack.cadb26714a31-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tide Accelerate, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/2-tide-accelerate-pack.6faa3f6e74d6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tide Accelerate, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/2-tide-accelerate-plain.3d925eb435c8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tide Accelerate, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/2-tide-accelerate-plain.b1cc09bbf96a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Accelerate](/adapt/16-skill-chronos#accelerate-chronos-accelerate).

Your aura grows sea plants and ages turtle eggs. Use a nautilus shell to grow a whole reef at once or bring a clutch of eggs to its last hatching stage from rank two.

How to use: Sneak and right-click sea plants or turtle eggs with a nautilus shell.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `growChanceByLevel` | `0.15, 0.225, 0.3` | Chance per pulse that a sampled sea plant grows at levels 1, 2 and 3. |
| `turtleEggLevel` | `2` | Lowest level at which turtle eggs crack toward hatching. |
| `samples` | `24` | Blocks sampled around you per pulse. |
| `groupByLevel` | `12, 24, 48` | Maximum connected targets in a focused pulse. |
| `restMillis` | `6000` | Milliseconds between focused pulses. |

### Borrowed Breath

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Breath" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/3-borrowed-breath.b44a746c7afe-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Borrowed Breath" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/3-borrowed-breath.dd431f39d0c4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Borrowed Breath, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/3-borrowed-breath-pack.8d5911f77d4a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Borrowed Breath, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/3-borrowed-breath-pack.c6ff9a87a010-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Borrowed Breath, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/3-borrowed-breath-plain.6c9de9a06cb9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Borrowed Breath, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/3-borrowed-breath-plain.08fc31fad721-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Requires [Borrowed Time](/adapt/16-skill-chronos#borrowed-time-chronos-borrowed-time).

Crouch underwater at half air or less to borrow another breath. Borrowed Time also delays drowning damage and forgives the remaining water debt when you surface.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `airTicksByLevel` | `120, 210, 300` | Air ticks recovered by crouching at half air or below. |
| `breathCooldownMillis` | `30000` | Milliseconds between voluntary breaths. |
| `deferShareByLevel` | `0.25, 0.4, 0.6` | Share of each drowning hit deferred at levels 1, 2 and 3. |
| `paybackPulses` | `10` | Borrowed Time pulses the deferred drowning damage is spread over. |

## Stealth {#stealth .pt-4 .pt-md-0}

Chronos leading Stealth makes the **Silent Timekeeper**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#chronos)

[← Previous](/adapt/mutation-abilities/chronos#seaborne "Tidal Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#swords "Bladed Timekeeper")

### Recall Decoy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Recall Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/1-recall-decoy.507b05448758-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Recall Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/1-recall-decoy.8730070981b9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Recall Decoy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/1-recall-decoy-pack.6f67b5419638-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Recall Decoy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/1-recall-decoy-pack.468a0cb0198d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Recall Decoy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/1-recall-decoy-plain.71860341e9f7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Recall Decoy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/1-recall-decoy-plain.b6f6cfac1a21-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when Second Chance rewinds you to where you stood a few seconds ago, a decoy (a copy of you that nearby mobs attack instead) stays at the spot you left, and you are invisible while it lasts.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `decoyTicksByLevel` | `100, 140, 180` | How long the decoy lasts and keeps you invisible, in ticks, at levels 1, 2 and 3. |
| `aggroRadius` | `12` | How far the decoy pulls hostile mobs onto itself, in blocks. |

### Hidden Debt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hidden Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/2-hidden-debt.2c94e6393a7a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hidden Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/2-hidden-debt.2e8f58bd6435-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hidden Debt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/2-hidden-debt-pack.757df8b325f2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hidden Debt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/2-hidden-debt-pack.021b2aab9033-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hidden Debt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/2-hidden-debt-plain.b1b8353dec90-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hidden Debt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/2-hidden-debt-plain.b7f335d81743-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Stay hidden with Shadowmeld or Umbral Form to pause the damage you owe from Borrowed Time or Second Chance. Each second you stay hidden erases a share of the remaining debt. On the Adapt client, your hourglass runs backward while the debt shrinks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `decayShareByLevel` | `0.1, 0.2, 0.3` | Share of the debt that fades each second while hidden at levels 1, 2 and 3. |

### Frozen Prey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Frozen Prey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/3-frozen-prey.36fbfbc81a15-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Frozen Prey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/3-frozen-prey.04071a287da7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Frozen Prey, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/3-frozen-prey-pack.0fbb46bb75a8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Frozen Prey, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/3-frozen-prey-pack.78f528ee6b62-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Frozen Prey, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/3-frozen-prey-plain.12f7b2dde585-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Frozen Prey, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/3-frozen-prey-plain.7c750e24ea6a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Stasis Field](/adapt/16-skill-chronos#stasis-field-chronos-stasis-field).

Passive: your melee hits on mobs held in your Frozen Moment stasis field (thrown with an amethyst shard) deal extra damage, as if you struck unseen. With Death Mark, such a hit also counts as one the mob did not see.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.4, 0.6, 0.8` | Share of Assassinate's extra damage your hits on pinned mobs carry at levels 1, 2 and 3. |

## Swords {#swords .pt-4 .pt-md-0}

Chronos leading Swords makes the **Bladed Timekeeper**. [Swap lead to Swords](/adapt/mutation-abilities/swords#chronos)

[← Previous](/adapt/mutation-abilities/chronos#stealth "Silent Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#taming "Wild Timekeeper")

### Echo Strike

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/1-echo-strike.d755165545c6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Echo Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/1-echo-strike.e83ad866800f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Echo Strike, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/1-echo-strike-pack.3526a1a71b5f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Echo Strike, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/1-echo-strike-pack.2cb6af2d60b4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Echo Strike, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/1-echo-strike-plain.a5260780949b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Echo Strike, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/1-echo-strike-plain.0fbe6e12dd0b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Every third sword hit strikes again a second later as a shade. At full rank the shade repeats the entire hit.

| Key | Default | What it does |
|---|---|---|
| `damageShareAtFirstLevel` | `0.7` | Share of the third hit's damage the echo deals at level 1. |
| `damageShareAtTopLevel` | `1` | Share of the third hit's damage the echo deals at the top level. |
| `hitsPerEcho` | `3` | Sword hits needed for each echo. |
| `delayTicks` | `20` | Ticks between the hit and its echo. |
| `cooldownMillis` | `0` | Cooldown after an echo, in milliseconds. |

### Held Bleed

<div class="adapt-demo">
<video aria-label="First-person demonstration of Held Bleed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/2-held-bleed.0215656c3867-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Held Bleed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/2-held-bleed.ec4191bf87cf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Held Bleed, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/2-held-bleed-pack.10f74fd958d1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Held Bleed, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/2-held-bleed-pack.25ad5df53eee-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Held Bleed, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/2-held-bleed-plain.43a332e26a42-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Held Bleed, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/2-held-bleed-plain.c0847ea71aa5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Stasis Field](/adapt/16-skill-chronos#stasis-field-chronos-stasis-field) and [Bloody Blade](/adapt/30-skill-swords#bloody-blade-sword-bloody-blade).

Passive: Witherblade bleed (magic damage your sword hits keep dealing for a few seconds) on a mob held in your Frozen Moment stasis field is held back. When the field ends, all of it lands at once, multiplied.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `releaseMultiplierByLevel` | `1.15, 1.35, 1.65` | Multiplier on the held bleed when it lands at levels 1, 2 and 3. |

### Last Second Parry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Last Second Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/3-last-second-parry.927cc2ad0630-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Last Second Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/3-last-second-parry.497c662d7847-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Last Second Parry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/3-last-second-parry-pack.a6c0636802cf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Last Second Parry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/3-last-second-parry-pack.47f469188bcf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Last Second Parry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/3-last-second-parry-plain.c462dd59a285-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Last Second Parry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/3-last-second-parry-plain.2bc94d9f501d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

An Hourglass Guard save or a shield block against a monster arms your next sword hit with Riposte and Executioner damage. Shield counters recover in eight seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blockRecoveryMillis` | `8000` | Milliseconds between sword counters earned by blocking a monster. |
| `windowMillisByLevel` | `2000, 3000, 4000` | How long the riposte stays armed after a save or block at levels 1, 2 and 3, in milliseconds. |
| `riposteBonus` | `0.4` | Extra damage share of the riposte, as Riposte Window gives. |
| `executionBonus` | `0.35` | Further damage share of the riposte, as Executioner's Edge gives. |

## Taming {#taming .pt-4 .pt-md-0}

Chronos leading Taming makes the **Wild Timekeeper**. [Swap lead to Taming](/adapt/mutation-abilities/taming#chronos)

[← Previous](/adapt/mutation-abilities/chronos#swords "Bladed Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#tragoul "Sanguine Timekeeper")

### Rewound Companion

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rewound Companion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/1-rewound-companion.2f48e366cb1c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rewound Companion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/1-rewound-companion.24997db8737f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rewound Companion, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/1-rewound-companion-pack.6a51a69f094b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rewound Companion, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/1-rewound-companion-pack.46d1a855bc72-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rewound Companion, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/1-rewound-companion-plain.e840731d79ff-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rewound Companion, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/1-rewound-companion-plain.e5d97731ca8f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot.

Passive: when one of your pets would die, it rewinds instead: it goes back to where it stood a few seconds ago, with the health it had then. Each pet can rewind once per cooldown.

| Key | Default | What it does |
|---|---|---|
| `rewindMillis` | `4000` | How far back a dying pet rewinds, in milliseconds. |
| `petCooldownMinutesAtFirstLevel` | `10` | Minutes before the same pet can rewind again, at level 1. |
| `petCooldownMinutesAtTopLevel` | `5` | Minutes before the same pet can rewind again, at the top level. |

### Pack in Stasis

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack in Stasis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/2-pack-in-stasis.5a7c73620b18-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack in Stasis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/2-pack-in-stasis.d125d2f83ec9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack in Stasis, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/2-pack-in-stasis-pack.03ab3afb4da6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pack in Stasis, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/2-pack-in-stasis-pack.e83c76c15b4e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack in Stasis, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/2-pack-in-stasis-plain.39ca0ed74a87-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pack in Stasis, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/2-pack-in-stasis-plain.09e17d8ec53a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Stasis Field](/adapt/16-skill-chronos#stasis-field-chronos-stasis-field).

Passive: your pets deal extra damage to mobs held in your Frozen Moment stasis field (thrown with an amethyst shard, it slows mobs to a crawl). The field never slows your pets, so they can fight inside it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `biteDamageByLevel` | `3, 5, 7` | Damage added to a pet's bite on a pinned mob at levels 1, 2 and 3. |

### Bottled Recovery

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Recovery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/3-bottled-recovery.0dd02287272e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bottled Recovery, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/3-bottled-recovery-pack.4688c88f3b2b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bottled Recovery, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/3-bottled-recovery-plain.4364461cd089-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Time in a Bottle](/adapt/16-skill-chronos#time-in-a-bottle-chronos-time-bottle).

Right-click a hurt pet with a chrono bottle (the bottle that stores time as you carry it) in your main hand to spend stored time healing it, as much as the bottle can pay for.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `secondsPerHealthByLevel` | `4, 3, 2` | Stored seconds spent per point of health at levels 1, 2 and 3. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Chronos leading TragOul makes the **Sanguine Timekeeper**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#chronos)

[← Previous](/adapt/mutation-abilities/chronos#taming "Wild Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#unarmed "Iron-Fisted Timekeeper")

### Echoed Deaths

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echoed Deaths" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/1-echoed-deaths.0f1f3b542822-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Echoed Deaths" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/1-echoed-deaths.b6ed1bef3ffd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Echoed Deaths, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/1-echoed-deaths-pack.80102e02e817-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Echoed Deaths, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/1-echoed-deaths-pack.7e9d0e4020cd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Echoed Deaths, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/1-echoed-deaths-plain.f7350f3a22b2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Echoed Deaths, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/1-echoed-deaths-plain.33f44c1c03d3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when Second Chance rewinds you to where you stood a few seconds ago, each mob you killed in the seconds before bursts again where it fell, damaging hostile mobs around it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `4500, 6000, 8000` | How far back before the recall kills are replayed, in milliseconds, at levels 1, 2 and 3. |
| `damageByLevel` | `0.4, 0.6, 0.8` | Share of the Corpse Explosion damage each replay deals, at levels 1, 2 and 3. |
| `explosionsByLevel` | `3, 5, 8` | Most explosions one recall replays, newest kills first, at levels 1, 2 and 3. |

### Frozen Tithe

<div class="adapt-demo">
<video aria-label="First-person demonstration of Frozen Tithe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/2-frozen-tithe.4479da2cd382-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Frozen Tithe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/2-frozen-tithe.636d8e058aa3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Frozen Tithe, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/2-frozen-tithe-pack.cce420ea048c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Frozen Tithe, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/2-frozen-tithe-pack.80ef37b0c4af-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Frozen Tithe, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/2-frozen-tithe-plain.3ea42de121ed-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Frozen Tithe, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/2-frozen-tithe-plain.65bfc99ed54a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Stasis Field](/adapt/16-skill-chronos#stasis-field-chronos-stasis-field).

Passive: every second while your Frozen Moment stasis field (thrown with an amethyst shard) lasts, a few mobs held inside it lose health and you gain the same amount.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainPerSecondByLevel` | `1, 1.5, 2` | Health drained from each pinned mob every second at levels 1, 2 and 3. |
| `maxMobsByLevel` | `4, 6, 8` | Most pinned mobs drained at once at levels 1, 2 and 3. |

### Remembered Death

<div class="adapt-demo">
<video aria-label="First-person demonstration of Remembered Death" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/3-remembered-death.09272d8537a1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Remembered Death" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/3-remembered-death.56b177f444b3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Remembered Death, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/3-remembered-death-pack.861d7f20a55c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Remembered Death, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/3-remembered-death-pack.376802a91934-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Remembered Death, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/3-remembered-death-plain.da86ceb3b203-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Remembered Death, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/3-remembered-death-plain.e93c552df202-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Last Rites](/adapt/32-skill-tragoul#last-rites-tragoul-last-rites).

Passive: when Deathless saves you from a killing blow, damage of the same kind as that blow (fire, falling, a mob's attack and so on) hurts you much less for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutByLevel` | `0.4, 0.55, 0.7` | Share of that damage taken away at levels 1, 2 and 3. |
| `memoryMillisByLevel` | `20000, 35000, 50000` | How long the memory lasts at levels 1, 2 and 3, in milliseconds. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Chronos leading Unarmed makes the **Iron-Fisted Timekeeper**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#chronos)

[← Previous](/adapt/mutation-abilities/chronos#tragoul "Sanguine Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#agility "Fleet Artisan")

### Held Combo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Held Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/1-held-combo.c46bdadd0852-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Held Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/1-held-combo.fd7b98bdb106-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Held Combo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/1-held-combo-pack.7c6fa3767d53-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Held Combo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/1-held-combo-pack.1b452b5b6bfb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Held Combo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/1-held-combo-plain.c5fdccd0720d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Held Combo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/1-held-combo-plain.6b43a3a06363-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 18 s, 15 s, 12 s at levels 1, 2 and 3.

Sneak and click with a clock in either hand while you have Unbroken Combo stacks (each hit without a weapon adds one) to hold the combo: its stacks do not time out for a few seconds while you walk to the next target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `18000, 15000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heldMillisByLevel` | `8000, 12000, 18000` | How long the combo is held, in milliseconds, at levels 1, 2 and 3. |

### Recall Grip

<div class="adapt-demo">
<video aria-label="First-person demonstration of Recall Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/2-recall-grip.c4e1c2d89f8d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Recall Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/2-recall-grip.fe269d7d1962-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Recall Grip, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/2-recall-grip-pack.915397113099-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Recall Grip, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/2-recall-grip-pack.919c389ba307-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Recall Grip, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/2-recall-grip-plain.20f9eaefe593-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Recall Grip, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/2-recall-grip-plain.13291839cb3d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Second Chance](/adapt/upgrades/chronos#second-chance-upgraded-chronos-second-chance).

Rewind with Second Chance and the mob you hold, or the last enemy you punched, comes back with you and lands in front of you at your mark. Your death save only brings a mob you are holding.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `punchMemoryMillis` | `3000` | How long after a bare-hand hit on an enemy a manual rewind still takes it along, in milliseconds. |
| `sizeByLevel` | `1, 1.5, 2` | Largest mob that comes along, as a multiple of your height and width, at levels 1, 2 and 3. |

### Punch Interest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Punch Interest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/3-punch-interest.e19442f9e6a2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Punch Interest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/3-punch-interest.05f9734a0be5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Punch Interest, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/3-punch-interest-pack.e2595a205d84-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Punch Interest, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/3-punch-interest-pack.a409d2a7b81c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Punch Interest, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/3-punch-interest-plain.14572c3b4e27-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Punch Interest, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/3-punch-interest-plain.03580ef9050e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you owe delayed damage from Second Chance or Borrowed Time (part of each hit you took, dealt to you over the next seconds), each punch you land with an empty main hand clears some of it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `paidByLevel` | `0.5, 1, 1.5` | Debt cleared per punch at levels 1, 2 and 3, in health points. |

## Fuel

An upgrade that overcharges with Chronos's Fuel takes a 20 s cooldown on your clock. The settings are in `adaptations/adapt/chronos/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillis` | `20000` | How long the clock cools down, in milliseconds. |

## See also

[← Brewing](/adapt/mutation-abilities/brewing) · [All mutations](/adapt/mutation-abilities) · [Crafting →](/adapt/mutation-abilities/crafting)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Chronos upgrades](/adapt/upgrades/chronos). Skill: [Chronos](/adapt/16-skill-chronos).
