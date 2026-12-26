---
title: "Mutation Abilities - Kinetics"
description: "The abilities of every mutation Kinetics leads"
published: true
date: 2026-12-23T18:48:43.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Hunter](/adapt/mutation-abilities/hunter) · [All mutations](/adapt/mutation-abilities) · [Nether →](/adapt/mutation-abilities/nether)

Choose a partner below to see the three abilities you get when **Kinetics** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/kinetics/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/kinetics/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Kinetics leading Agility makes the **Fleet Meteor**. [Swap lead to Agility](/adapt/mutation-abilities/agility#kinetics)

[← Previous](/adapt/mutation-abilities/hunter#unarmed "Iron-Fisted Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#architect "Stonewrought Meteor")

### Breakfall Quake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breakfall Quake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/1-breakfall-quake.c6e271ae7840-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Breakfall Quake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/1-breakfall-quake.68d789914043-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Breakfall Quake, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/1-breakfall-quake-pack.7647efc4fe62-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Breakfall Quake, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/1-breakfall-quake-pack.5b1fc7baebec-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Breakfall Quake, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/1-breakfall-quake-plain.2a10d3d089b6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Breakfall Quake, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/1-breakfall-quake-plain.2eab6a98a13a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 5 s at levels 1, 2 and 3. Requires [Roll Landing](/adapt/11-skill-agility#roll-landing-agility-roll-landing).

Crouch as you land a mace fall that missed: the smash bursts from the ground around you and you roll out unhurt. Every creature in the ring takes a share of the smash, is thrown back and slowed; players take at most 6.

How to use: Fall more than 1.5 blocks with a mace after a jump or a launch, hit nothing, and crouch just before you land.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | Reach of the ground burst at levels 1, 2 and 3, in blocks. |
| `shareByLevel` | `0.5, 0.7, 0.9` | Share of the missed smash each creature in the ring takes at levels 1, 2 and 3. |
| `maxFall` | `16` | Most fall the burst counts, in blocks. |
| `slowTicksByLevel` | `20, 30, 40` | Slowness on creatures in the ring at levels 1, 2 and 3, in ticks. |
| `slowAmplifier` | `1` | Slowness amplifier; 1 is Slowness II. |
| `playerCap` | `6` | Most damage a player in the ring takes. |
| `pushForce` | `1` | Windburst's push on each creature in the ring. |
| `pushLift` | `0.35` | Upward speed added to the push, in blocks per tick. |
| `rollBlocks` | `3` | About how far you roll forward out of the landing, in blocks. |
| `rollDust` | `10` | Dust thrown by the roll. |

### Wall Run

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wall Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/2-wall-run.664c304b51ab-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wall Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/2-wall-run.9329cb18fe39-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Wall Run, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/2-wall-run-pack.cbef7ae7224a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Wall Run, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/2-wall-run-pack.67d9fc7b3987-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wall Run, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/2-wall-run-plain.5492adadba51-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Wall Run, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/2-wall-run-plain.5c26f89c06c5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sprint-jump beside a wall to run along it. Jump to kick off with your speed; a spear hit off a wall run lands at full charge.

How to use: Sprint-jump with a wall at your left or right, then jump to kick off; sneak to drop.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durationTicksByLevel` | `30, 50, 70` | Longest wall run at levels 1, 2 and 3, in ticks. |
| `runsPerAirtimeByLevel` | `2, 2, 3` | Wall runs per airtime at levels 1, 2 and 3. |
| `gravity` | `0.02` | Gravity while running, in blocks per tick squared; vanilla is 0.08. |
| `kickMultiplier` | `1.3` | Kick-off speed as a multiple of the run speed. |
| `kickLift` | `0.42` | Upward speed of the kick-off, in blocks per tick. |
| `buildPerSecond` | `0.05` | Share of speed gained each second of running. |
| `speedCap` | `0.75` | Highest speed a run or a kick reaches, in blocks per tick. |
| `minSpeed` | `0.25` | Least speed along the wall that starts a run, in blocks per tick. |
| `reach` | `0.6` | Farthest a wall may be from your side, in blocks. |
| `maxSink` | `0.1` | Fastest fall while running without a gravity attribute, in blocks per tick. |
| `topUpTicks` | `4` | Ticks between speed top-ups for clients without the Adapt mod. |
| `lanceWindowMillis` | `1500` | Time a spear hit still counts at full charge after the run, in milliseconds. |

### Skewer Slide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skewer Slide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/3-skewer-slide.225b7fd40e67-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Skewer Slide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/3-skewer-slide.7f28d22df6c4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Skewer Slide, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/3-skewer-slide-pack.aafefa42eb29-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Skewer Slide, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/3-skewer-slide-pack.58aad739640e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Skewer Slide, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/3-skewer-slide-plain.77217b6afc64-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Skewer Slide, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/3-skewer-slide-plain.8062a0523f6a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 6 s. Requires [Slipstream Slide](/adapt/11-skill-agility#slipstream-slide-agility-slipstream-slide).

Slide into a creature with a spear and you carry it with you, then drive it home with a full charge hit. A wall at the end stuns it.

How to use: Sprint, then Slipstream Slide into a creature with a spear in your main hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 6000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `carryBlocksByLevel` | `6, 8, 10` | Farthest a skewered creature is carried at levels 1, 2 and 3, in blocks. |
| `wallBonusByLevel` | `4, 6, 8` | Extra damage when the creature is driven into a wall or another creature at levels 1, 2 and 3. |
| `stunTicksByLevel` | `10, 15, 20` | Stun after a wall or creature slam at levels 1, 2 and 3, in ticks. |
| `stunAmplifier` | `4` | Slowness amplifier of the stun; 4 is Slowness V. |
| `throughDamage` | `3` | Damage to each creature the skewered one is driven through. |
| `asideSpeed` | `0.6` | Sideways speed given to creatures it is driven through, in blocks per tick. |
| `minSpeed` | `0.18` | Charge Lance's least speed for a bonus, in blocks per tick. |
| `speedFactor` | `2` | Charge Lance bonus per block per tick of entry speed. |
| `bonusCap` | `1.25` | Most Charge Lance bonus, as a share of the spear's damage. |
| `endKnockback` | `0.4` | Knockback of the end hit, in blocks per tick. |
| `contactReach` | `1.5` | Gap between your box and a creature's that counts as touching, in blocks. |
| `contactRadius` | `3.5` | Search reach for creatures near the slide, in blocks. |
| `wallReach` | `0.35` | How far ahead of the creature a wall or another creature counts as met, in blocks. |

## Architect {#architect .pt-4 .pt-md-0}

Kinetics leading Architect makes the **Stonewrought Meteor**. [Swap lead to Architect](/adapt/mutation-abilities/architect#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#agility "Fleet Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#axes "Cleaving Meteor")

### Shrapnel Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shrapnel Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/1-shrapnel-smash.c30969251524-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shrapnel Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/1-shrapnel-smash.e329704f209a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shrapnel Smash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/1-shrapnel-smash-pack.9673c8d56dc9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shrapnel Smash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/1-shrapnel-smash-pack.7ad349cdf63a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shrapnel Smash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/1-shrapnel-smash-plain.643aabeb4869-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shrapnel Smash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/1-shrapnel-smash-plain.6de06804a3c5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A landed smash throws blocks from your hotbar at the creatures around you, harder the farther you fell.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `foesByLevel` | `3, 5, 8` | Most foes hit, one block each, at levels 1, 2 and 3. |
| `baseByLevel` | `4, 5, 6` | Damage each block deals at levels 1, 2 and 3, before the fall adds to it. |
| `perBlockFallen` | `0.5` | Extra damage per block of fall. |
| `fallCap` | `8` | Most blocks of fall that add damage. |
| `playerCap` | `4` | Most damage one block deals to a player. |
| `radius` | `8` | Reach of the volley around you, in blocks. |
| `smashFall` | `1.5` | Fall distance a smash needs before it throws, in blocks. |
| `knockback` | `0.4` | Horizontal shove each block gives, in blocks per tick. |
| `blockList` | `"minecraft:stone", "minecraft:cobblestone", "minecraft:deepslate", "minecraft:cobbled_deepslate", "minecraft:dirt", "minecraft:coarse_dirt", "minecraft:andesite", "minecraft:diorite", "minecraft:granite", "minecraft:tuff", "minecraft:netherrack", "minecraft:blackstone", "minecraft:sandstone", "minecraft:bricks", "minecraft:stone_bricks", "minecraft:deepslate_bricks", "minecraft:mud_bricks", "minecraft:nether_bricks", "minecraft:oak_planks", "minecraft:spruce_planks", "minecraft:birch_planks", "minecraft:jungle_planks", "minecraft:acacia_planks", "minecraft:dark_oak_planks", "minecraft:mangrove_planks", "minecraft:cherry_planks", "minecraft:bamboo_planks", "minecraft:crimson_planks", "minecraft:warped_planks", "minecraft:pale_oak_planks"` | Block items the hotbar may spend, as ids. |

### Pillar Launch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pillar Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/2-pillar-launch.72d477746002-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pillar Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/2-pillar-launch.3c9556125b30-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pillar Launch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/2-pillar-launch-pack.035d17672b58-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pillar Launch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/2-pillar-launch-pack.ed66034aceed-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pillar Launch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/2-pillar-launch-plain.0b15b4028171-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pillar Launch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/2-pillar-launch-plain.2e96bd5f8842-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Use your mace on the ground to raise a pillar of your blocks and launch off it. The pillar crumbles and the blocks come back.

How to use: Right-click with a mace on the ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heightByLevel` | `4, 6, 8` | Pillar height in blocks at levels 1, 2 and 3; the launch carries you two blocks past the top. |
| `chargesByLevel` | `2, 2, 3` | Launches held at once at levels 1, 2 and 3. |
| `regenMillisByLevel` | `8000, 6000, 5000` | Milliseconds for one spent charge to come back at levels 1, 2 and 3. |
| `crumbleTicks` | `80` | Ticks after the launch before the pillar crumbles and the blocks come back. |
| `overshoot` | `2` | Blocks past the top of the pillar the launch carries you when the air above is clear. |
| `minHeight` | `3` | Fewest pillar blocks that can be raised; open air below this refuses the launch and keeps the charge. |
| `placeTicks` | `14` | Ticks the pillar keeps building behind the rise before the rest is dropped. |
| `guardMillis` | `15000` | Longest time the launch's own fall takes no damage, in milliseconds. |
| `leaseMarginTicks` | `100` | Ticks the placed blocks are kept past the crumble if it fails to run. |

### Palisade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Palisade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/3-palisade.d5351f773db3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Palisade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/3-palisade.a42192ee2468-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Palisade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/3-palisade-pack.96bb19fb73ab-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Palisade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/3-palisade-pack.8c7dba5ed05f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Palisade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/3-palisade-plain.7eefaf55ca34-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Palisade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/3-palisade-plain.1bc4b961acd5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3. Requires [Heavy Frame](/adapt/23-skill-kinetics#heavy-frame-kinetics-heavy-frame).

Brace with a spear to raise a wall of your blocks in front of you. Your spear reaches over it, and pins harder from behind it.

How to use: Hold sneak with a spear for half a second.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `3, 5, 5` | Wall width in blocks at levels 1, 2 and 3; keep odd. |
| `heightByLevel` | `2, 2, 3` | Wall height in blocks at levels 1, 2 and 3. |
| `durationTicksByLevel` | `120, 160, 200` | Ticks the wall stands at levels 1, 2 and 3. |
| `ahead` | `2` | Blocks in front of you the middle of the wall rises. |
| `holdTicks` | `10` | Ticks the brace is held before the wall rises. |
| `reachBonus` | `1` | Extra reach your spear has while the wall stands, in blocks. |
| `pinTierBonus` | `1` | Extra Impale Pin slowness tiers on creatures beyond the wall. |
| `coverRadius` | `4` | Blocks from the wall's middle in which you count as behind it. |
| `leaseMarginTicks` | `100` | Ticks the placed blocks are kept past the duration if the fold fails to run. |

## Axes {#axes .pt-4 .pt-md-0}

Kinetics leading Axes makes the **Cleaving Meteor**. [Swap lead to Axes](/adapt/mutation-abilities/axes#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#architect "Stonewrought Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#blocking "Shielded Meteor")

### Hurled Maul

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hurled Maul" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/1-hurled-maul.2ced3caabc33-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hurled Maul" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/1-hurled-maul.2cb1a5351301-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hurled Maul, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/1-hurled-maul-pack.e6c6059d9028-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hurled Maul, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/1-hurled-maul-pack.d1109b262540-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hurled Maul, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/1-hurled-maul-plain.3372fe3f61b1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hurled Maul, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/1-hurled-maul-plain.4033cca0938e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

Use your mace while airborne or sprinting to throw it. It smashes where it lands, as hard as its arc, and returns to your hand. The drop from the top of the arc counts as the smash, up to 8, 9 or 10 blocks, with your Density and Breach; players take at most 60 percent. The slot stays locked until the mace is back.

How to use: Right-click with a mace while in the air or sprinting; aim sets the arc.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 20, 24` | How far the throw carries on flat ground at levels 1, 2 and 3, in blocks. |
| `radiusByLevel` | `3, 3.5, 4` | Reach of the smash where the mace lands at levels 1, 2 and 3, in blocks. |
| `shareByLevel` | `0.7, 0.85, 1` | Share of a full smash each creature takes at levels 1, 2 and 3. |
| `dropCapByLevel` | `8, 9, 10` | Most drop the smash counts at levels 1, 2 and 3, from the top of the arc to the impact, in blocks. |
| `playerShare` | `0.6` | Share of the impact a player takes. |
| `gravity` | `0.05` | Gravity on the flying mace, in blocks per tick per tick. |
| `hitRadius` | `0.8` | How close a creature must come to the flying mace to stop it, in blocks. |
| `maxFlightTicks` | `100` | Most ticks the mace flies before it gives up and comes home. |
| `returnTicks` | `20` | Ticks the mace takes to fly back to your hand after it lands. |
| `spin` | `30` | Spin of the flying mace, in degrees per tick. |
| `knockback` | `0.6` | Outward push on each creature struck, in blocks per tick. |
| `lift` | `0.4` | Upward push on each creature struck, in blocks per tick. |

### Hew and Hammer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hew and Hammer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/2-hew-and-hammer.92998e8dc055-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hew and Hammer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/2-hew-and-hammer.42cc453561ef-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hew and Hammer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/2-hew-and-hammer-pack.88a273bbc6f2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hew and Hammer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/2-hew-and-hammer-pack.a058aee3ada7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hew and Hammer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/2-hew-and-hammer-plain.95f45a0dd16e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hew and Hammer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/2-hew-and-hammer-plain.1ae17e193bff-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot.

Hit with an axe, then switch to your mace: the next mace hit on that target within 1.5 seconds is a smash, no fall needed. Each Sunder stack on it adds a block of height, up to 4. If the axe hit knocked a shield down, a mob is stunned and a player's shield stays down 2 seconds longer.

How to use: Hit a creature with an axe, swap to your mace and hit it again within 1.5 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `30` | Ticks after the axe hit the mace hit must land in. |
| `heightByLevel` | `4, 6, 8` | Smash height the mace hit counts at levels 1, 2 and 3, in blocks. |
| `perSunderBlocks` | `1` | Extra smash height per Sunder stack on the target, in blocks. |
| `maxSunderStacks` | `4` | Most Sunder stacks that add height. |
| `targetCooldownMillisByLevel` | `5000, 4000, 3000` | Time before the same creature can be smashed this way again at levels 1, 2 and 3, in milliseconds. |
| `stunTicks` | `10` | Stun on a mob whose shield the axe hit knocked down, in ticks. |
| `playerShieldTicks` | `40` | Extra shield cooldown on a player whose shield the axe hit knocked down, in ticks. |

### Cleaving Lance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cleaving Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/3-cleaving-lance.dfed48152bf4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cleaving Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/3-cleaving-lance.543a16e16243-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cleaving Lance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/3-cleaving-lance-pack.8ad8ae6021ec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Cleaving Lance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/3-cleaving-lance-pack.ebcf1e42429a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cleaving Lance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/3-cleaving-lance-plain.2a6c0f986c23-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Cleaving Lance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/3-cleaving-lance-plain.ffb74631dfff-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Running spear hits cleave: creatures in front of you share the hit and lose armor. Every other creature in a 90 degree cone in front of you takes a share of the charge hit and one Sunder stack.

How to use: Hit with a spear while running.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `3, 4, 5` | How far in front of you the cleave reaches at levels 1, 2 and 3, in blocks. |
| `shareByLevel` | `0.5, 0.65, 0.8` | Share of the charge hit each other creature in the cone takes at levels 1, 2 and 3. |
| `coneDegrees` | `90` | Width of the cone, in degrees. |
| `sunderStacks` | `1` | Sunder stacks each creature in the cone takes. |
| `minSpeed` | `0.12` | Least run speed for a charge hit, in blocks per tick. |

## Blocking {#blocking .pt-4 .pt-md-0}

Kinetics leading Blocking makes the **Shielded Meteor**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#axes "Cleaving Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#brewing "Distilled Meteor")

### Landing Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Landing Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/1-landing-guard.72a489ee803e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Landing Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/1-landing-guard.bbee75ed9029-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Landing Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/1-landing-guard-pack.f2b0c9c118b2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Landing Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/1-landing-guard-pack.8c4466085bd4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Landing Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/1-landing-guard-plain.eb3c3fbcacaf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Landing Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/1-landing-guard-plain.165f7fde17a1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

After a landed mace smash with a shield in your off hand, your shield guards your front for a moment by itself. Hits from the front are blocked as if you raised it, melee attackers are thrown back 3 blocks, creatures within 5 blocks are slowed and the smash target takes extra damage.

How to use: Land a mace smash with a shield in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `guardTicksByLevel` | `20, 30, 40` | How long the shield guards your front after the smash at levels 1, 2 and 3, in ticks. |
| `slowTicksByLevel` | `40, 60, 80` | Slowness length on creatures around the landing at levels 1, 2 and 3, in ticks. |
| `bonusByLevel` | `0.15, 0.22, 0.3` | Extra damage the smash target takes at levels 1, 2 and 3, as a share of the hit. |
| `slowRadius` | `5` | Reach of the slow around the landing, in blocks. |
| `maxSlowed` | `16` | Most creatures slowed by one landing. |
| `slowAmplifier` | `1` | Slowness strength, 0 for Slowness I. |
| `guardConeDegrees` | `180` | Width of the guarded front, in degrees. |
| `knockbackBlocks` | `3` | How far a blocked melee attacker is thrown back, in blocks. |
| `axeDisableTicks` | `100` | How long an axe hit on the guard disables the shield, in ticks; vanilla's 5 seconds. |
| `bonusWaitTicks` | `10` | Ticks after a smash attempt its hit must land in to take the extra damage. |

### Shielded Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shielded Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/2-shielded-charge.f18b15126486-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shielded Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/2-shielded-charge.1a9988595353-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shielded Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/2-shielded-charge-pack.1e41c366201d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shielded Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/2-shielded-charge-pack.cabb4473691a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shielded Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/2-shielded-charge-plain.9312667b2619-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shielded Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/2-shielded-charge-plain.5e4507049319-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot.

Sprinting with a spear and a shield in your off hand keeps your full charge speed. A shot from the front is sent back at its shooter, one every few seconds, and the first creature you run into is knocked down.

How to use: Sprint with a spear in your main hand and a shield in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reflectCooldownMillisByLevel` | `3000, 2500, 2000` | Time before the guard sends another shot back at levels 1, 2 and 3, in milliseconds; one timer for every kind of shot. |
| `knockBlocksByLevel` | `3, 4, 5` | How far the first creature run into is thrown at levels 1, 2 and 3, in blocks. |
| `stunTicks` | `10` | How long a knocked down mob cannot act, in ticks. |
| `contactRadius` | `1.2` | How close a creature must be to count as run into, in blocks. |
| `contactCandidates` | `4` | Most creatures looked at for a collision on each move. |

### Phalanx Jab

<div class="adapt-demo">
<video aria-label="First-person demonstration of Phalanx Jab" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/3-phalanx-jab.ab0027b6a019-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Phalanx Jab" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/3-phalanx-jab.e16f4701496c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Phalanx Jab, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/3-phalanx-jab-pack.82b02a15d1bd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Phalanx Jab, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/3-phalanx-jab-pack.d0067f493afc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Phalanx Jab, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/3-phalanx-jab-plain.948bc08a62cd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Phalanx Jab, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/3-phalanx-jab-plain.417110fddaab-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Hold your spear couched with a shield in your off hand. The shield guards your front by itself and the spear jabs the nearest foe in reach, once per attack cooldown. A landed jab widens your next Perfect Guard window.

How to use: Hold right click with a spear and a shield in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.6, 0.8, 1` | Jab damage as a share of a full spear hit at levels 1, 2 and 3. |
| `playerShare` | `0.5` | Most share of a full spear hit a jab deals to a player. |
| `guardBoost` | `0.5` | How much a landed jab widens your next Perfect Guard window, as a share of it. |
| `guardBoostTicks` | `20` | How long the widened Perfect Guard window lasts after a jab, in ticks. |
| `jabConeDegrees` | `90` | Width of the cone the spear jabs into, in degrees. |
| `spearReach` | `4.5` | Spear reach for a jab, in blocks; a longer interaction reach counts instead. |
| `fullCharge` | `0.95` | Attack charge the spear must reach before it jabs, from 0 to 1; 1 is a full attack cooldown. |
| `minJabTicks` | `10` | Fewest ticks between two jabs, so a server that cannot read the attack charge still waits. |
| `recentAttackerMillis` | `10000` | How long a player who hit you stays a jab target, in milliseconds. |
| `axeDisableTicks` | `100` | How long an axe hit on the guard disables the shield, in ticks; vanilla's 5 seconds. |
| `graceTicks` | `4` | Ticks the stance may lapse before it ends, so a slipped tick does not drop it. |
| `candidates` | `8` | Most creatures looked at for a jab target each tick. |

## Brewing {#brewing .pt-4 .pt-md-0}

Kinetics leading Brewing makes the **Distilled Meteor**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#blocking "Shielded Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#chronos "Timeless Meteor")

### Brewed Impact

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brewed Impact" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/1-brewed-impact.1d397b892b7a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brewed Impact" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/1-brewed-impact.9f072aa08442-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brewed Impact, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/1-brewed-impact-pack.2ea42b8cae55-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Brewed Impact, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/1-brewed-impact-pack.79b96ac92085-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brewed Impact, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/1-brewed-impact-plain.717761819c3a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Brewed Impact, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/1-brewed-impact-plain.9a6f30f48e45-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Each level of a helpful effect on you adds damage to your mace smashes and spear hits. Swiftness speeds your charge and Jump Boost raises your smash.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perLevelByLevel` | `0.06, 0.09, 0.12` | Damage added per level of a beneficial effect at levels 1, 2 and 3, as a share (Strength II is two levels). |
| `capByLevel` | `0.36, 0.54, 0.72` | Most damage the effects add at levels 1, 2 and 3, as a share. |
| `swiftnessShareByLevel` | `0.5, 0.75, 1` | Share of Swiftness speed Charge Lance counts at levels 1, 2 and 3. |
| `blocksPerJumpLevelByLevel` | `1, 2, 3` | Smash height added per Jump Boost level at levels 1, 2 and 3, in blocks. |
| `sprintSpeed` | `0.28` | Sprint speed Swiftness builds on, in blocks per tick. |
| `swiftnessPerLevel` | `0.2` | Speed each Swiftness level adds, as a share. |
| `speedFactor` | `2` | Speed bonus per block per tick, as Charge Lance counts it. |
| `bonusCap` | `0.5` | Most bonus from Swiftness, as a share of damage. |

### Shattered Flask

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shattered Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/2-shattered-flask.51593f4f315c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shattered Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/2-shattered-flask.51ef98029da0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shattered Flask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/2-shattered-flask-pack.0c7bb9699fbe-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shattered Flask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/2-shattered-flask-pack.80bf564375a8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shattered Flask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/2-shattered-flask-plain.4300eb75e868-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shattered Flask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/2-shattered-flask-plain.041f83e89026-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2 s.

A landed mace smash shatters the first splash or lingering potion in your hotbar at the impact, at full strength over a wider area the farther you fell.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseRadius` | `4` | Radius of the burst before any fall counts, in blocks. Matches a vanilla splash at 4. |
| `blocksPerRadius` | `2` | Blocks fallen for each extra block of radius. |
| `radiusCapByLevel` | `6, 8, 10` | Largest radius at levels 1, 2 and 3, in blocks. |
| `maxCreatures` | `48` | Most creatures one burst gives its effect to, nearest first. |

### Battle Brew

<div class="adapt-demo">
<video aria-label="First-person demonstration of Battle Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/3-battle-brew.b399e8345cff-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Battle Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/3-battle-brew.0354f428bb03-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Battle Brew, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/3-battle-brew-pack.984b759c5496-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Battle Brew, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/3-battle-brew-pack.e6a24923c6c8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Battle Brew, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/3-battle-brew-plain.6bc017402b0b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Battle Brew, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/3-battle-brew-plain.6f7d9bf24317-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each kill with your mace or spear raises one of the potion effects you drank, splashed or stood in by a level for a short while. Ending it brings back the brewed level.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusCapByLevel` | `1, 1, 2` | Most levels above the brewed one an effect can be driven to at levels 1, 2 and 3. |
| `overlayTicks` | `200` | How long a driven level lasts after the kill that set or refreshed it, in ticks. |
| `refreshSecondsByLevel` | `0, 60, 60` | Seconds a kill tops the brewed effect's remaining time up to at levels 1, 2 and 3; 0 leaves it alone. |
| `excludedEffects` | `"minecraft:resistance", "minecraft:absorption", "minecraft:health_boost", "minecraft:regeneration", "minecraft:instant_health", "minecraft:instant_damage", "minecraft:fire_resistance", "minecraft:water_breathing", "minecraft:night_vision", "minecraft:invisibility", "minecraft:slow_falling", "minecraft:saturation"` | Effects that are never raised: ones with no levels to gain and ones that already carry the fight. |

## Chronos {#chronos .pt-4 .pt-md-0}

Kinetics leading Chronos makes the **Timeless Meteor**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#brewing "Distilled Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#crafting "Forged Meteor")

### Stopped Impact

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stopped Impact" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/1-stopped-impact.440ef7c4a8a0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stopped Impact" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/1-stopped-impact.c09a792ddad4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stopped Impact, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/1-stopped-impact-pack.795053e8428f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stopped Impact, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/1-stopped-impact-pack.095038971628-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stopped Impact, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/1-stopped-impact-plain.ac77999504f2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stopped Impact, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/1-stopped-impact-plain.f470776268b6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

A landed mace smash freezes the creatures around it mid-air and holds shots in the crater. Damage they take while frozen lands all at once, raised, when time resumes. Players and bosses are only slowed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 5, 6` | Radius of the freeze around the struck creature at levels 1, 2 and 3, in blocks. |
| `freezeTicksByLevel` | `20, 30, 40` | How long creatures stay frozen at levels 1, 2 and 3, in ticks. |
| `bonusByLevel` | `0.2, 0.3, 0.4` | Extra share of the held damage dealt at the thaw at levels 1, 2 and 3. |
| `maxTargets` | `16` | Most creatures one smash freezes, nearest first. |
| `playerSlowAmplifier` | `3` | Slowness amplifier players inside the radius get; 3 is Slowness IV. |
| `playerSlowTicks` | `10` | How long players inside the radius stay slowed, in ticks. |
| `bossSlowAmplifier` | `3` | Slowness amplifier bosses get instead of a freeze. |
| `bossSlowTicks` | `20` | How long each refresh of a boss's slowness lasts, in ticks. |
| `slownessAmplifier` | `6` | Slowness amplifier the bubble gives other creatures where ticks cannot be stopped. |
| `jumpLockAmplifier` | `-6` | Jump lock on those creatures, from 0 (none) to -6 (no jumping). |

### Aftershock

<div class="adapt-demo">
<video aria-label="First-person demonstration of Aftershock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/2-aftershock.d807f60c5551-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Aftershock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/2-aftershock.05c5f8537fd7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Aftershock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/2-aftershock-pack.93ebfa72ff4b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Aftershock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/2-aftershock-pack.0cda79d1d30b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Aftershock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/2-aftershock-plain.7834443a9ab6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Aftershock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/2-aftershock-plain.cd366b557acd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Half a second after a landed mace smash, an echo of it strikes the same ground again, hurting and throwing everything in reach. The echo counts the fall as at most 10 blocks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `delayTicks` | `10` | Ticks between the smash and its echo. |
| `shareByLevel` | `0.4, 0.55, 0.7` | Share of the smash damage the echo deals at levels 1, 2 and 3. |
| `radiusByLevel` | `3, 3.5, 4` | Radius of the echo at levels 1, 2 and 3, in blocks; a wider smash radius from Comet or Windburst replaces it. |
| `fallCap` | `10` | Most blocks of fall the echo counts the smash from. |
| `playerShare` | `0.5` | Share of the echo players take. |
| `playerCap` | `8` | Most damage the echo deals to a player. |
| `throwForce` | `0.7` | Horizontal speed the echo throws creatures away from the impact, in blocks per tick. |
| `throwLift` | `0.45` | Upward speed the echo adds to a thrown creature, in blocks per tick. |

### Recoiled Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Recoiled Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/3-recoiled-charge.da0b8199204e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Recoiled Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/3-recoiled-charge.ebb5a92913e7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Recoiled Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/3-recoiled-charge-pack.4c3ec8113b25-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Recoiled Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/3-recoiled-charge-pack.bd102b11b40b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Recoiled Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/3-recoiled-charge-plain.d4d15c85a6d5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Recoiled Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/3-recoiled-charge-plain.2a703089751a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3. Requires [Charge Lance](/adapt/23-skill-kinetics#charge-lance-kinetics-charge-lance).

After a running spear hit, you snap back to where the run began, facing the target and keeping your speed, and your next spear hit within 3 seconds counts as a full charge.

How to use: Double tap sneak after the hit, before the window ends.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicksByLevel` | `40, 60, 80` | Time after the hit the double tap still works at levels 1, 2 and 3, in ticks. |
| `maxDistance` | `16` | Farthest the rewind carries you, in blocks. |
| `historyMillis` | `4000` | How much of the run is remembered, in milliseconds. |
| `sampleMillis` | `100` | Time between remembered points of the run, in milliseconds. |
| `doubleTapMillis` | `350` | Most time between the two sneak presses, in milliseconds. |
| `minSpeed` | `0.18` | Run speed that counts as a charge, in blocks per tick; as Charge Lance counts it. |
| `followUpMillis` | `3000` | How long after the rewind the next spear hit counts as a full charge, in milliseconds. |
| `grantedSpeed` | `2` | Speed the next spear hit is scored at, in blocks per tick; high enough to reach Charge Lance's cap. |

## Crafting {#crafting .pt-4 .pt-md-0}

Kinetics leading Crafting makes the **Forged Meteor**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#chronos "Timeless Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#discovery "Wayfaring Meteor")

### Scrap Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scrap Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/1-scrap-smash.6b91688c1d60-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Scrap Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/1-scrap-smash.35ff1319f5bb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Scrap Smash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/1-scrap-smash-pack.f4a454fa6e01-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Scrap Smash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/1-scrap-smash-pack.294a1f3a0a5e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Scrap Smash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/1-scrap-smash-plain.52479894c819-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Scrap Smash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/1-scrap-smash-plain.bed8af49dc1e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Deconstruction](/adapt/17-skill-crafting#deconstruction-crafting-deconstruction).

A landed mace smash knocks armor off the mobs around you and breaks it into materials.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `piecesByLevel` | `1, 2, 4` | Armor pieces stripped from each mob at levels 1, 2 and 3; 4 or more is all of them. |
| `shareByLevel` | `0.25, 0.4, 0.5` | Share of each piece's Deconstruction materials dropped at levels 1, 2 and 3. |
| `defaultRadius` | `3` | Reach of the strip in blocks when the player has neither Comet nor Windburst smash radius. |
| `maxCues` | `6` | Most mobs that show the strip effect for one smash. |

### Anvil Drop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Anvil Drop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/2-anvil-drop.ee136331f25a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Anvil Drop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/2-anvil-drop.b759a2b7f18a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Anvil Drop, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/2-anvil-drop-pack.113af5c7617a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Anvil Drop, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/2-anvil-drop-pack.51df3ae8ae75-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Anvil Drop, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/2-anvil-drop-plain.a2b56cb12e73-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Anvil Drop, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/2-anvil-drop-plain.b71f1299f174-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Sneak and use your mace at a target to drop an anvil from your inventory on it. The anvil comes back a little more worn each time.

How to use: Sneak and right-click with a mace at a creature or block in sight, with an anvil in your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `24, 32, 40` | How far away the target spot can be at levels 1, 2 and 3, in blocks. |
| `heightByLevel` | `8, 10, 12` | How high above the spot the anvil starts at levels 1, 2 and 3, in blocks. |
| `damagePerBlock` | `2` | Damage for each block the anvil falls, the vanilla falling anvil value. |
| `damageCap` | `40` | Most damage one anvil does, the vanilla falling anvil cap. |
| `splashShare` | `0.5` | Share of the damage creatures near the landing take. |
| `shockRadius` | `2.5` | Blocks around the landing that take the splash. |
| `minFallBlocks` | `3` | Least open air above the spot the anvil needs, in blocks. |
| `aimWidth` | `0.4` | How wide the aim ray is when it looks for a creature, in blocks. |
| `gravity` | `0.08` | Blocks per tick squared the anvil speeds up by while falling. |
| `drag` | `0.02` | Share of its speed the anvil loses each tick. |
| `maxFallTicks` | `60` | Most ticks a fall may take. |
| `shadowRadius` | `0.9` | Radius of the dark circle shown on the ground, in blocks. |

### Overbuilt Charges

<div class="adapt-demo">
<video aria-label="First-person demonstration of Overbuilt Charges" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/3-overbuilt-charges.3820e8af4f0a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Overbuilt Charges" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/3-overbuilt-charges.194b598b5b63-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Overbuilt Charges, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/3-overbuilt-charges-pack.76bbff43cba0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Overbuilt Charges, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/3-overbuilt-charges-pack.72489c494fe0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Overbuilt Charges, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/3-overbuilt-charges-plain.d6d7500c1caf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Overbuilt Charges, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/3-overbuilt-charges-plain.28ecff03aa23-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Wind charges you craft launch you much higher and hurt what they hit. Throw your last one and your packs craft more.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchByLevel` | `1.4, 1.7, 2` | How much higher the burst throws you than a plain wind charge, at levels 1, 2 and 3. |
| `burstDamageByLevel` | `3, 4, 5` | Damage to creatures caught in the burst at levels 1, 2 and 3, on top of the usual knockback. |
| `vanillaLaunchBlocks` | `7` | How high a plain wind charge launches you, in blocks, used for the shown launch height. |
| `burstRadius` | `2.5` | Blocks around the charge's burst that hurt creatures. |
| `selfRadius` | `2` | Blocks from you within which a burst boosts your launch. |
| `minLaunchSpeed` | `0.2` | Upward speed below which a burst is not read as a launch. |
| `rodsPerRestock` | `1` | Breeze rods spent for each restock. |
| `chargesPerRod` | `4` | Overbuilt wind charges crafted from one restock. |

## Discovery {#discovery .pt-4 .pt-md-0}

Kinetics leading Discovery makes the **Wayfaring Meteor**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#crafting "Forged Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#enchanting "Runic Meteor")

### Sounding Slam

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sounding Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/1-sounding-slam.1129121411e4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sounding Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/1-sounding-slam.7876f4c545ec-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sounding Slam, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/1-sounding-slam-pack.5b14870748b0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sounding Slam, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/1-sounding-slam-pack.d6dab4819307-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sounding Slam, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/1-sounding-slam-plain.e0ea9772ca73-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sounding Slam, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/1-sounding-slam-plain.cbe06818bd51-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Sneak and use your mace on the ground to outline unopened loot chests, spawners, vaults, suspicious sand and gravel and nearby structures through walls. Only you see them, ores never show, and a chest anyone has opened drops out.

How to use: Sneak and right-click the ground with a mace.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `32, 48, 64` | Reach of the pulse at levels 1, 2 and 3, in blocks. |
| `durationTicks` | `200` | Time the outlines stay, in ticks. |
| `chunksPerTick` | `8` | Chunks read per tick while the pulse spreads. |
| `maxShown` | `96` | Most blocks outlined per pulse. |
| `maxStructures` | `6` | Most structures boxed per pulse. |
| `cacheMillis` | `60000` | How long a chunk's read is reused, in milliseconds. |
| `maxCachedChunks` | `4096` | Most chunk reads kept at once. |
| `edgeBlock` | `gold_block` | Block drawn along structure edges where the client draws no marks. |
| `edgeThickness` | `0.08` | Thickness of the fallback structure edges, in blocks. |

### Studied Strike

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/2-studied-strike.3c4b1ce0d0fc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Studied Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/2-studied-strike.9e9de770b224-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Studied Strike, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/2-studied-strike-pack.a9eb1669c0bb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Studied Strike, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/2-studied-strike-pack.591af7a00406-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Studied Strike, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/2-studied-strike-plain.c3770dd604f3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Studied Strike, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/2-studied-strike-plain.7a5b5a50f3e7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your mace smashes and running spear hits on mobs you have Field Notes on pierce their armor and count your notes twice, and every mob of that kind within 16 blocks is outlined for you for 5 seconds. Players never count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ignoreByLevel` | `0.4, 0.7, 1` | Share of the target's armor the hit ignores at levels 1, 2 and 3. |
| `notesFactor` | `2` | How many times your Field Notes bonus for the species counts on the hit. |
| `minRunSpeed` | `0.12` | Least run speed for a spear hit to count, in blocks per tick. |
| `outlineRadius` | `16` | Reach of the species outline around you, in blocks. |
| `outlineTicks` | `100` | Time the outline stays, in ticks. |
| `maxOutlined` | `24` | Most creatures outlined per hit. |

### Long Haul

<div class="adapt-demo">
<video aria-label="First-person demonstration of Long Haul" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/3-long-haul.a9709f5777b8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Long Haul" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/3-long-haul.27cc305234bd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Long Haul, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/3-long-haul-pack.997ba89962fa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Long Haul, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/3-long-haul-pack.806e6cdd59c4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Long Haul, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/3-long-haul-plain.15cbd8f5935e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Long Haul, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/3-long-haul-plain.ff9acd34586e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Out of combat, your Surface Skate keeps building speed for as long as you hold the sprint on natural ground. Biomes and structures Trailblazer had not logged build it twice as fast. A hit, a hostile mob taking aim, sneaking, stopping, mounting or gliding resets it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `0.6, 0.9, 1.2` | Top extra movement speed at levels 1, 2 and 3, as a share. |
| `buildPerSecond` | `0.1` | Extra speed gained each second of skating, as a share. |
| `newBiomeFactor` | `2` | How much faster the speed builds in a biome or structure Trailblazer had not logged. |
| `combatWindowMillis` | `5000` | A hit dealt or taken, or a hostile mob taking aim, within this time stops the build, in milliseconds. |
| `maxStepTicks` | `10` | Most ticks counted between two moves. |
| `applyStep` | `0.02` | Change in built speed before the modifier is updated, as a share. |
| `cueTicks` | `5` | Ticks between two dust trails. |
| `trailParticles` | `6` | Extra dust kicked up at top speed in the plain view. |
| `structureCheckTicks` | `20` | Ticks between checks for a structure not yet logged. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Kinetics leading Enchanting makes the **Runic Meteor**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#discovery "Wayfaring Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#excavation "Earthen Meteor")

### Torn Folio

<div class="adapt-demo">
<video aria-label="First-person demonstration of Torn Folio" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/1-torn-folio.1edd335cc41a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Torn Folio" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/1-torn-folio.d8f3a7e0451b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Torn Folio, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/1-torn-folio-pack.50e0d2a15979-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Torn Folio, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/1-torn-folio-pack.8070be1b10ee-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Torn Folio, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/1-torn-folio-plain.1d7f7a3bf41c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Torn Folio, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/1-torn-folio-plain.b8b127f788f3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A landed mace smash or running spear hit tears the leftmost enchanted book in your hotbar apart and writes it into the ground as a rune circle. Foes inside feel the book's strongest enchantment: damage books make them take more from every source, protection books shield you and your pets, fire books burn them, knockback books throw them out, frost books slow them, thorns books punish their hits, looting books drop more from kills, curse books root entrants, and anything else weakens them. Players feel half.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | Radius of the rune circle at levels 1, 2 and 3, in blocks. |
| `durationTicksByLevel` | `80, 120, 160` | How long the circle lasts at levels 1, 2 and 3, in ticks. |
| `vulnPerLevel` | `0.08` | Extra damage foes in a damage circle take from every source, per level of the book, as a fraction. |
| `playerScale` | `0.5` | Share of the circle's strength that players feel; players are never rooted. |
| `minSpeed` | `0.18` | Slowest horizontal speed that counts a spear hit as running, in blocks per tick. |
| `pulseTicks` | `10` | Ticks between circle pulses. |
| `strongProtectionBookLevel` | `4` | Book level from which a protection circle gives Resistance II instead of I. |
| `effectTicks` | `30` | Ticks a status from the circle lasts after each pulse. |
| `fireTicks` | `60` | Ticks of fire set on each foe every second in a fire circle. |
| `pushSpeed` | `0.9` | Horizontal speed a push circle throws foes outward each second, in blocks per tick. |
| `pushLift` | `0.25` | Upward speed added to a pushed foe, in blocks per tick. |
| `slowAmplifier` | `1` | Slowness amplifier of a slow circle; players get one less. |
| `rootTicks` | `20` | Ticks a creature is rooted each time it enters a curse circle; players are slowed instead. |
| `thornsPerLevel` | `1` | Damage a foe takes per level of the book when it hits you inside a thorns circle. |
| `lootingLevel` | `3` | Looting level natural creatures killed in a loot circle drop at. |
| `maxFoes` | `16` | Most creatures one circle affects at once. |

### Spell Splash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spell Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/2-spell-splash.ebdc78aaac7a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spell Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/2-spell-splash.778530449bc6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spell Splash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/2-spell-splash-pack.bccf9793dd64-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Spell Splash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/2-spell-splash-pack.7eddb9bde744-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spell Splash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/2-spell-splash-plain.a5a6177f870b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Spell Splash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/2-spell-splash-plain.c6d6460670dc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A landed mace smash carries the mace's Fire Aspect, Smite, Bane of Arthropods and Knockback to every other creature in the smash's area, adds bonus damage for each weapon enchantment on the mace, and applies the mace's Looting to the kills.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.6, 0.8, 1` | Share of the mace's Fire Aspect, Smite, Bane of Arthropods and Knockback the area feels at levels 1, 2 and 3. |
| `perEnchantByLevel` | `2, 3, 4` | Bonus damage per weapon enchantment on the mace at levels 1, 2 and 3. |
| `baseRadius` | `3` | Radius of the splash when no Windburst or Comet wave is wider, in blocks. |
| `maxEnchantments` | `6` | Most weapon enchantments that add bonus damage. |
| `maxFoes` | `16` | Most creatures one smash splashes. |
| `fireTicksPerLevel` | `80` | Burn ticks per Fire Aspect level at full strength; vanilla gives 80. |
| `knockbackPerLevel` | `0.5` | Horizontal speed per Knockback level at full strength, in blocks per tick. |
| `knockbackLift` | `0.3` | Upward speed of the Knockback throw, in blocks per tick. |
| `playerShare` | `0.5` | Share of the splash players take. |
| `creditTicks` | `100` | Ticks a splashed creature stays credited to you for Looting. |

### Borrowed Weight

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Weight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/3-borrowed-weight.513f9b474390-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Borrowed Weight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/3-borrowed-weight.ec4cc3a77178-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Borrowed Weight, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/3-borrowed-weight-pack.cff9bf32e80c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Borrowed Weight, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/3-borrowed-weight-pack.b51c2a58a24c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Borrowed Weight, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/3-borrowed-weight-plain.d808b9d37915-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Borrowed Weight, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/3-borrowed-weight-plain.93f587d81ecc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Spear hits on the run use the Density and Breach of the mace in your hotbar, with your speed counting as the fall. A sprint is enough. Against players only half the Density applies and Breach does not.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.6, 0.8, 1` | Share of the mace's Density and Breach the spear borrows at levels 1, 2 and 3. |
| `speedCap` | `10` | Most blocks per second of speed that count as blocks fallen. |
| `minSpeed` | `0.25` | Slowest speed that counts, in blocks per tick; a sprint clears it, a walk does not. |
| `playerDensityShare` | `0.5` | Share of the borrowed Density players take. |

## Excavation {#excavation .pt-4 .pt-md-0}

Kinetics leading Excavation makes the **Earthen Meteor**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#enchanting "Runic Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#golemancy "Clockwork Meteor")

### Fault Line

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fault Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/1-fault-line.809b2b5d2e32-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fault Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/1-fault-line.8872319d60b1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fault Line, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/1-fault-line-pack.0b2a5bd826e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Fault Line, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/1-fault-line-pack.21b123106088-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fault Line, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/1-fault-line-plain.d9e8a4a97c31-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Fault Line, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/1-fault-line-plain.8fad640f5213-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A landed smash on natural ground spends a little dirt, sand or gravel to send a fault line ahead that throws up everything on it. Each creature on the line takes a share of the smash, counted from at most 10 blocks of fall; soft ground throws twice as high. Players take at most 40 percent and never more than 8. No blocks change.

How to use: Land a mace smash on natural ground with dirt, sand or gravel in your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `6, 9, 12` | Fault length at levels 1, 2 and 3, in blocks. |
| `width` | `3` | Fault width, in blocks. |
| `fuelByLevel` | `2, 3, 4` | Dirt, sand or gravel spent per fault at levels 1, 2 and 3. |
| `shareByLevel` | `0.5, 0.65, 0.8` | Share of the smash damage each creature on the fault takes at levels 1, 2 and 3. |
| `fallCap` | `10` | Most blocks of fall the fault's damage counts. |
| `playerShare` | `0.4` | Most share of the smash a player on the fault takes. |
| `playerCap` | `8` | Most damage a player on the fault takes. |
| `liftBlocks` | `1.5` | How high the fault throws creatures, in blocks. |
| `softLiftMultiplier` | `2` | How many times as high soft ground throws. |
| `blocksPerTick` | `2` | How fast the fault runs, in blocks per tick. |

### Mole Strike

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mole Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/2-mole-strike.65c7137fc2b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mole Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/2-mole-strike.1a5a203686b9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mole Strike, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/2-mole-strike-pack.f14841f844db-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Mole Strike, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/2-mole-strike-pack.d42e89e99fde-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mole Strike, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/2-mole-strike-plain.69dd4df264f9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Mole Strike, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/2-mole-strike-plain.d84b6ecc2dd8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Sneak and use your mace on soft ground to tunnel a short way and burst up as a smash under whatever stands there. The whole path must be natural soft ground; the eruption leaves you with no fall damage.

How to use: Sneak and right-click with a mace while standing on soft ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `6, 8, 10` | Tunnel length at levels 1, 2 and 3, in blocks. |
| `eruptionFallByLevel` | `6, 8, 10` | Fall the eruption counts as a smash from at levels 1, 2 and 3, in blocks. |
| `radius` | `2.5` | Reach of the eruption, in blocks. |
| `throwBlocks` | `2` | How high the eruption throws creatures, in blocks. |
| `travelTicks` | `12` | Ticks the tunnel takes. |
| `fallbackStepTicks` | `2` | Ticks between the stepped teleports for clients without motion kernels. |

### Earthen Mantle

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earthen Mantle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/3-earthen-mantle.b86c86f6f0d6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Earthen Mantle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/3-earthen-mantle.0b75104c43f6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Earthen Mantle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/3-earthen-mantle-pack.309c1680bf63-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Earthen Mantle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/3-earthen-mantle-pack.48476e5355b0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Earthen Mantle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/3-earthen-mantle-plain.cf9ba038877a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Earthen Mantle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/3-earthen-mantle-plain.ca7259f615f1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 5 s at levels 1, 2 and 3.

A landed smash packs dirt, sand or gravel from your inventory onto you as extra hearts for 10 seconds. A new smash while it holds tops it back up instead of stacking.

How to use: Land a mace smash with dirt, sand or gravel in your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `absorptionByLevel` | `4, 6, 8` | Absorption the mantle tops you up to at levels 1, 2 and 3, in half hearts. |
| `fuel` | `4` | Dirt, sand or gravel spent per mantle. |
| `durationTicks` | `200` | How long the mantle lasts, in ticks. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Kinetics leading Golemancy makes the **Clockwork Meteor**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#excavation "Earthen Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#herbalism "Verdant Meteor")

### Lance Rally

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lance Rally" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/1-lance-rally.0771e7d6b4cd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lance Rally" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/1-lance-rally.b85a6221a3a8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lance Rally, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/1-lance-rally-pack.2a04b7966cd4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lance Rally, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/1-lance-rally-pack.63a5e1ce3216-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lance Rally, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/1-lance-rally-plain.032d5a0c03f0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lance Rally, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/1-lance-rally-plain.403bba52f03b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s. Requires [Charge Lance](/adapt/23-skill-kinetics#charge-lance-kinetics-charge-lance).

Passive: with Lancer, a spear hit while you sprint at full speed sends your golems near you after the target for a few seconds. Each golem's first hit on it deals bonus damage based on how fast you were running. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 6000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRangeByLevel` | `8, 12, 16` | Reach to your golems at levels 1, 2 and 3, in blocks. |
| `shareByLevel` | `0.3, 0.5, 0.7` | Share of your speed bonus each golem's first hit carries at levels 1, 2 and 3. |
| `fullSpeed` | `0.26` | Least run speed for the rally, in blocks per tick. |
| `speedFactor` | `2` | Speed bonus per block per tick of run speed, as Charge Lance counts it. |
| `bonusCap` | `1.25` | Most speed bonus, as a share of damage. |
| `commandMillis` | `6000` | Time the golems stay on the target and the bonus waits, in milliseconds. |

### Bulwark Call

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bulwark Call" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/2-bulwark-call.1d678ebcf2b1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bulwark Call" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/2-bulwark-call.855e2f2e72ca-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bulwark Call, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/2-bulwark-call-pack.de2e24722db3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bulwark Call, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/2-bulwark-call-pack.ad6300cbde7f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bulwark Call, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/2-bulwark-call-plain.480e4e628b25-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bulwark Call, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/2-bulwark-call-plain.6d00cb12c38f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot.

A landed mace smash or a running spear hit makes each of your golems within 16 blocks call. Hostile mobs near a calling golem turn on it instead of you, and the golem takes less damage while the call holds. Each golem calls once every 10 seconds. Players and bosses are never pulled.

How to use: Smash with a mace or hit with a running spear near your golems.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `callRange` | `16` | How far from you a golem still hears the call, in blocks. |
| `tauntRadiusByLevel` | `6, 8, 10` | Radius around each golem in which hostile mobs turn on it at levels 1, 2 and 3, in blocks. |
| `tauntTicksByLevel` | `80, 120, 160` | How long the call holds at levels 1, 2 and 3, in ticks. |
| `reductionByLevel` | `0.2, 0.3, 0.4` | Share of damage a calling golem does not take at levels 1, 2 and 3. |
| `perGolemCooldownMillis` | `10000` | Time before the same golem can call again, in milliseconds. |
| `spearSpeed` | `0.12` | Least run speed of a spear hit that calls, in blocks per tick. |

### Golem Catapult

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Catapult" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/3-golem-catapult.84bff0984ac8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Catapult" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/3-golem-catapult.e967a9359c8c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Golem Catapult, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/3-golem-catapult-pack.7875f551dd5a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Golem Catapult, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/3-golem-catapult-pack.41466f8dcfea-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Golem Catapult, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/3-golem-catapult-plain.87b83b5b7498-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Golem Catapult, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/3-golem-catapult-plain.98c295236ec9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Windburst](/adapt/23-skill-kinetics#windburst-kinetics-windburst).

Passive: with Comet, a mace smash (a mace hit while falling) from a few blocks up throws your golems near you toward the nearest mob or player each one can reach. A golem that lands next to its target deals it a share of the smash's damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `1, 2, 3` | Golems thrown at levels 1, 2 and 3. |
| `shareByLevel` | `0.3, 0.45, 0.6` | Share of the smash a landing golem deals at levels 1, 2 and 3. |
| `radius` | `5` | Reach of the burst to your golems, in blocks; matches Windburst. |
| `throwRange` | `10` | Reach from each golem to the creature it is thrown at, in blocks. |
| `minFallDistance` | `3` | Least fall distance for Windburst to throw golems, in blocks. |
| `maxLaunch` | `1.4` | Fastest throw speed, in blocks per tick. |
| `lift` | `0.5` | Upward speed of a throw, in blocks per tick. |
| `landingTicks` | `15` | Ticks after the throw that the landing is checked. |
| `landingReach` | `2.5` | How close the golem must land to the creature, in blocks. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Kinetics leading Herbalism makes the **Verdant Meteor**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#golemancy "Clockwork Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#hunter "Feral Meteor")

### Bramble Crater

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bramble Crater" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/1-bramble-crater.0e0d3e602d70-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bramble Crater" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/1-bramble-crater.17609d103d85-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bramble Crater, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/1-bramble-crater-pack.0131b26b5bce-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bramble Crater, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/1-bramble-crater-pack.7c0d15e70e26-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bramble Crater, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/1-bramble-crater-plain.9972e0dfe364-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bramble Crater, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/1-bramble-crater-plain.d9a96266c090-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s.

A landed mace smash spends one seed or crop from your inventory for each creature near it and roots them in thorns. Rooted creatures cannot walk or jump, take 1 damage a second, and take extra damage from your mace and spear. A natural creature that dies in the roots gives you 1 hunger and 1 saturation. Players and bosses are only slowed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 6000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 5, 6` | Reach of the roots around the smashed creature at levels 1, 2 and 3, in blocks. |
| `rootTicksByLevel` | `30, 40, 50` | How long a creature stays rooted at levels 1, 2 and 3, in ticks. |
| `bonusByLevel` | `0.2, 0.25, 0.3` | Extra damage your mace and spear deal to a rooted creature at levels 1, 2 and 3, as a fraction. |
| `maxTargets` | `8` | Most creatures one smash roots; each costs one seed or crop. |
| `thornDamagePerSecond` | `1` | Thorn damage each second to a rooted creature. |
| `playerSlowTicks` | `20` | Slowness on a player caught in the thorns, in ticks; players are never rooted. |
| `slowAmplifier` | `1` | Slowness amplifier on players and bosses, which are slowed instead of rooted. |
| `feedFood` | `1` | Hunger restored when a natural creature dies in your roots. |
| `feedSaturation` | `1` | Saturation restored when a natural creature dies in your roots. |

### Hearty Blow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hearty Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/2-hearty-blow.5c3e2800757a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hearty Blow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/2-hearty-blow-pack.3669f82de4dc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hearty Blow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/2-hearty-blow-plain.fe0d68deccac-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A full-strength mace or spear hit spends up to a few food points, saturation first and then hunger, never taking hunger below six. Each point adds 2 damage against creatures, or 1 against players up to 3, and a landed smash grows its Comet shockwave by the same share.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pointsByLevel` | `2, 3, 4` | Most food points one hit spends at levels 1, 2 and 3. |
| `perPoint` | `2` | Damage each food point adds against creatures. |
| `playerPerPoint` | `1` | Damage each food point adds against players. |
| `playerCap` | `3` | Most extra damage one hit deals to a player. |
| `hungerFloor` | `6` | Hunger the bonus never takes you below, so you can still sprint. |
| `strengthGate` | `0.9` | Attack charge a swing needs, from 0 to 1. |

### Threshing Wind

<div class="adapt-demo">
<video aria-label="First-person demonstration of Threshing Wind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/3-threshing-wind.472d4a3fa9d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Threshing Wind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/3-threshing-wind.3cee6956d47a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Threshing Wind, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/3-threshing-wind-pack.d11900ec9c83-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Threshing Wind, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/3-threshing-wind-pack.46df467017fc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Threshing Wind, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/3-threshing-wind-plain.89405b2a2af7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Threshing Wind, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/3-threshing-wind-plain.e7b5df29a342-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 3 s, 2.5 s, 2 s at levels 1, 2 and 3.

Your harvest is your wind charge: crush a handful of produce and the gust throws you straight up and pushes creatures within 3 blocks back. Your next landing takes no fall damage whether your smash connects or not. Seeds count as half.

How to use: Sneak and right-click with a mace while carrying crops or seeds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 2500, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `costByLevel` | `8, 6, 4` | Produce spent per launch at levels 1, 2 and 3; seeds count as half. |
| `launchHeightByLevel` | `7, 9, 11` | How high the gust throws you at levels 1, 2 and 3, in blocks. |
| `pushRadius` | `3` | Reach of the gust's push around you, in blocks. |
| `pushBlocks` | `3` | About how far the gust pushes a creature along the ground, in blocks. |
| `waiverWindowMillis` | `8000` | Time after the launch in which your landing takes no fall damage, in milliseconds. |
| `produce` | `"minecraft:wheat", "minecraft:carrot", "minecraft:potato", "minecraft:beetroot", "minecraft:melon_slice", "minecraft:sweet_berries", "minecraft:nether_wart"` | Items that count as one point of produce. |
| `seeds` | `"minecraft:wheat_seeds", "minecraft:beetroot_seeds", "minecraft:melon_seeds", "minecraft:pumpkin_seeds", "minecraft:torchflower_seeds", "minecraft:pitcher_pod"` | Items that count as half a point of produce. |

## Hunter {#hunter .pt-4 .pt-md-0}

Kinetics leading Hunter makes the **Feral Meteor**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#herbalism "Verdant Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#nether "Infernal Meteor")

### Brought to Bay

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brought to Bay" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/1-brought-to-bay.fb27a499564b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brought to Bay" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/1-brought-to-bay.9cc2cbe28c10-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brought to Bay, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/1-brought-to-bay-pack.83a2bfbb2788-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Brought to Bay, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/1-brought-to-bay-pack.bacb984498f0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brought to Bay, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/1-brought-to-bay-plain.257646fa76c0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Brought to Bay, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/1-brought-to-bay-plain.ceed2f63459c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Requires [Blood Trail](/adapt/22-skill-hunter#blood-trail-hunter-blood-trail).

Smashes and running spear hits on prey leaving your Blood Trail hurl it. Hitting a wall or another creature hurts and pins it, and the creature it hits takes half and is knocked down. Bosses move 2 blocks, players 3 and take at most 6. Once per target every 6 seconds.

How to use: Land a mace smash or a running spear hit on a creature leaving your Blood Trail.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `throwByLevel` | `4, 6, 8` | How far a creature is thrown at levels 1, 2 and 3, in blocks. |
| `impactShareByLevel` | `0.4, 0.6, 0.8` | Impact damage as a share of the throwing hit at levels 1, 2 and 3. |
| `pinTicksByLevel` | `30, 40, 50` | Time a creature that hits something stays pinned at levels 1, 2 and 3, in ticks. |
| `pinTier` | `2` | Slowness amplifier of the pin, as Impale Pin's top tier. |
| `struckShare` | `0.5` | Share of the impact a creature the thrown one runs into takes. |
| `knockdownTicks` | `10` | Time a struck mob is knocked down, in ticks. |
| `bigHealth` | `100` | Max health above which a creature counts as big and is thrown only the big distance. |
| `bigThrow` | `2` | How far a boss or big creature is thrown, in blocks; it takes the impact only from a wall. |
| `playerThrow` | `3` | How far a player is thrown, in blocks. |
| `playerCap` | `6` | Most impact damage a player takes. |
| `perTargetCooldownTicks` | `120` | Time before the same creature can be thrown again, in ticks. |
| `speedPerBlock` | `0.17` | Launch speed per block of throw, in blocks per tick. |
| `lift` | `0.3` | Upward speed of the throw, in blocks per tick. |
| `watchTicks` | `20` | Ticks the thrown creature is watched for an impact. |
| `settleTicks` | `3` | Ticks before a creature that has stopped on the ground ends its flight. |
| `reach` | `0.3` | How far ahead of the creature's face a wall counts as hit, in blocks. |
| `contactRadius` | `0.8` | Distance at which the thrown creature strikes another, in blocks. |
| `minRunSpeed` | `0.12` | Least run speed for a spear hit to count, in blocks per tick. |

### Pounce

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pounce" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/2-pounce.ca6e7088aa4d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pounce" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/2-pounce.846a09cf0ab4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pounce, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/2-pounce-pack.2c96c6d68ea5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pounce, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/2-pounce-pack.41a0d29d47b0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pounce, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/2-pounce-plain.4f5350781cb4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pounce, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/2-pounce-plain.1a42f6295dd9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3. Requires [Heavy Frame](/adapt/23-skill-kinetics#heavy-frame-kinetics-heavy-frame).

Brace with a mace while looking at a creature, then jump to leap onto it and land as a smash. The leap never deals you fall damage.

How to use: Sneak with a mace for half a second looking at a creature, then jump.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `12, 16, 20` | How far away the creature may be at levels 1, 2 and 3, in blocks. |
| `minFallByLevel` | `6, 8, 10` | Least fall the landing counts as at levels 1, 2 and 3, in blocks. |
| `steer` | `3` | How far the arc is re-aimed after a creature that moves, in blocks. |
| `braceTicks` | `10` | Ticks the brace must be held before a jump leaps. |
| `guardMillis` | `8000` | Longest time the leap's fall guard waits for a landing, in milliseconds. |

### Staked Snare

<div class="adapt-demo">
<video aria-label="First-person demonstration of Staked Snare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/3-staked-snare.6ed815910377-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Staked Snare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/3-staked-snare.f242cb8c19e2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Staked Snare, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/3-staked-snare-pack.c8b2cbada4ee-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Staked Snare, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/3-staked-snare-pack.6510d07233b4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Staked Snare, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/3-staked-snare-plain.7b18b1c5139f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Staked Snare, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/3-staked-snare-plain.8feef2583f01-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Impale Pin](/adapt/23-skill-kinetics#impale-pin-kinetics-impale-pin).

Spear hits that pin also stake one of your snares under the target, rooting it and the next creatures to cross. Rooted targets take a full charge. At most 2 stakes; players are slowed, never rooted.

How to use: Land an Impale Pin spear hit with a snare in your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rootTicksByLevel` | `40, 60, 80` | Root on the staked target at levels 1, 2 and 3, in ticks. |
| `stakeTicksByLevel` | `120, 160, 200` | Time the stake stays at levels 1, 2 and 3, in ticks. |
| `catchesByLevel` | `1, 2, 3` | Creatures the stake roots after the target at levels 1, 2 and 3. |
| `crossRootTicks` | `30` | Root on each creature that crosses the stake, in ticks. |
| `maxStakes` | `2` | Most stakes one player keeps at once. |
| `playerSlowTicksByLevel` | `20, 30, 40` | Slowness on a player target at levels 1, 2 and 3, in ticks. |
| `playerSlowAmplifier` | `2` | Amplifier of the slowness on a player target; 2 is Slowness III. |
| `fullChargeSpeed` | `4` | Charge Lance speed the next spear hit on a rooted creature counts, in blocks per tick. |
| `chargeGraceMillis` | `500` | Time after a root ends that its full charge may still be used, in milliseconds. |
| `stakeRadius` | `2` | Distance from a stake at which a caught creature counts as caught by it, in blocks. |

## Nether {#nether .pt-4 .pt-md-0}

Kinetics leading Nether makes the **Infernal Meteor**. [Swap lead to Nether](/adapt/mutation-abilities/nether#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#hunter "Feral Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#pickaxes "Deep Meteor")

### Withering Crater

<div class="adapt-demo">
<video aria-label="First-person demonstration of Withering Crater" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/1-withering-crater.858be5289f0c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Withering Crater" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/1-withering-crater.7b4e230b9a70-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Withering Crater, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/1-withering-crater-pack.2bff17d3dfca-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Withering Crater, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/1-withering-crater-pack.8eed1c8e68b1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Withering Crater, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/1-withering-crater-plain.0d880a20cbfe-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Withering Crater, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/1-withering-crater-plain.5ba1f4bdeb13-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A landed smash withers the creatures around you and leaves the crater withering anything that walks in. Withering creatures take more from your mace and spear and cannot heal. Wither skeletons are immune and players only get Wither I.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 5, 6` | Reach of the wither around the smash at levels 1, 2 and 3, in blocks. |
| `ticksByLevel` | `80, 100, 120` | How long the smash withers a creature at levels 1, 2 and 3, in ticks. |
| `zoneTicksByLevel` | `60, 80, 100` | How long the crater keeps withering what enters at levels 1, 2 and 3, in ticks. |
| `bonusByLevel` | `0.2, 0.25, 0.3` | Extra damage your mace and spear deal to a withering creature at levels 1, 2 and 3, as a fraction. |
| `playerTicks` | `60` | How long the smash withers a player, in ticks. |
| `amplifier` | `1` | Wither amplifier on creatures; 1 is Wither II. |
| `playerAmplifier` | `0` | Wither amplifier on players; 0 is Wither I. |
| `zoneTicks` | `60` | How long a creature that walks into the crater withers, in ticks. |
| `zonePlayerTicks` | `40` | How long a player that walks into the crater withers, once per crater, in ticks. |
| `zonePeriodTicks` | `10` | Ticks between the crater's area checks. |
| `maxTargets` | `32` | Most creatures one smash withers. |

### Soulfire Brand

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soulfire Brand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/2-soulfire-brand.64b576dcab52-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Soulfire Brand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/2-soulfire-brand.4159cedfb658-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Soulfire Brand, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/2-soulfire-brand-pack.0c150e2d2139-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Soulfire Brand, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/2-soulfire-brand-pack.f55ea6e17336-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Soulfire Brand, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/2-soulfire-brand-plain.477247cf3146-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Soulfire Brand, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/2-soulfire-brand-plain.52a318f4e4c2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Running spear hits and smashes set the target ablaze with soul fire that burns even fire-immune mobs. Your mace and spear hit burning targets harder. Players burn normally and take at most 15 percent more.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `burnTicksByLevel` | `80, 120, 160` | How long the brand burns at levels 1, 2 and 3, in ticks. |
| `soulDamageByLevel` | `1, 1.5, 2` | Soul burn damage each second on fire-immune creatures at levels 1, 2 and 3. |
| `bonusByLevel` | `0.2, 0.3, 0.4` | Extra damage your mace and spear deal to a burning target at levels 1, 2 and 3, as a fraction. |
| `playerBonusCap` | `0.15` | Most extra damage against a burning player, as a fraction. |
| `minSpeed` | `0.18` | Least run speed for a spear hit to brand, in blocks per tick; as Charge Lance counts it. |
| `trailPeriodTicks` | `4` | Ticks between the flame trail draws on the spear tip while running. |

### Blast Rider

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blast Rider" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/3-blast-rider.9045752dccb2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blast Rider" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/3-blast-rider.d92b6316d3be-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blast Rider, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/3-blast-rider-pack.9d202c1538f6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blast Rider, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/3-blast-rider-pack.897aa19dce30-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blast Rider, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/3-blast-rider-plain.6e464678ad38-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blast Rider, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/3-blast-rider-plain.436e1ad44459-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot.

Explosions near you throw you high instead of hurting you, and your next smash hits harder and sets its target alight. Hit blaze or ghast fireballs with your mace or spear to send them back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchByLevel` | `1.5, 2, 2.5` | Launch strength at levels 1, 2 and 3, as a multiple of vanilla explosion knockback. |
| `minHeightByLevel` | `6, 8, 10` | Least height of a ride at levels 1, 2 and 3, in blocks. |
| `maxHeightByLevel` | `10, 14, 18` | Most height of a ride at levels 1, 2 and 3, in blocks. |
| `launchCooldownTicks` | `40` | Ticks between launches. |
| `sideShare` | `1` | Share of vanilla sideways push you keep; never above 1. |
| `smashPerPower` | `4` | Smash damage added for each point of blast power. |
| `chargeTicks` | `100` | How long the boosted smash stays ready after a ride, in ticks. |
| `igniteTicks` | `80` | How long the boosted smash sets its target alight, in ticks. |
| `playerBlastShare` | `0.5` | Share of damage you still take from blasts a player caused. |
| `creeperPower` | `3` | Blast power of a creeper. |
| `tntPower` | `4` | Blast power of primed TNT. |
| `crystalPower` | `6` | Blast power of an end crystal. |
| `bedPower` | `5` | Blast power of a bed or respawn anchor. |
| `fireballPower` | `1` | Blast power of a ghast or blaze fireball. |
| `defaultPower` | `3` | Blast power of any other explosion. |
| `swingReach` | `4` | Reach of a swing that sends a fireball back, in blocks. |
| `swingRaySize` | `0.6` | Width of the swing's ray, in blocks. |
| `homingDegrees` | `30` | How far off the shooter your look may be for a returned fireball to home on it, in degrees. |
| `maxTracked` | `256` | Most returned fireballs tracked for their block rules at once. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Kinetics leading Pickaxes makes the **Deep Meteor**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#nether "Infernal Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#ranged "Far-Sighted Meteor")

### Drill Lance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drill Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/1-drill-lance.21855137046b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Drill Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/1-drill-lance.c711ffcbdef9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Drill Lance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/1-drill-lance-pack.b24fdf10d3a8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Drill Lance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/1-drill-lance-pack.2e3ca56101fd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Drill Lance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/1-drill-lance-plain.0a7b85560834-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Drill Lance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/1-drill-lance-plain.93d63896792a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A spear lunge into stone, deepslate, netherrack, basalt, tuff or ore bores a tunnel ahead, mined with your hotbar pickaxe, its tier and its enchantments. It is 2 blocks tall and 2 wide at level 3. It stops before fluids, chests and anything the pickaxe cannot mine.

How to use: Lunge with a spear into stone with a pickaxe in your hotbar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `6, 9, 12` | Tunnel length at levels 1, 2 and 3, in blocks. |
| `widthByLevel` | `1, 1, 2` | Tunnel width at levels 1, 2 and 3, in blocks; it is always 2 tall. |
| `perTick` | `4` | Blocks cut each tick. |
| `wearPerBlock` | `1` | Pickaxe durability spent per block cut. |

### Shed Stone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shed Stone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/2-shed-stone.a7963b6291de-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shed Stone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/2-shed-stone.18b52cc638c2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shed Stone, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/2-shed-stone-pack.abf4b6174a6d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shed Stone, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/2-shed-stone-pack.6ae92b68aee7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shed Stone, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/2-shed-stone-plain.e5b78eeb2cfc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shed Stone, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/2-shed-stone-plain.6d31a0c79f4d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3. Requires [Stone Skin](/adapt/25-skill-pickaxes#stone-skin-pickaxe-stone-skin).

Hold Heavy Frame's stance for half a second with Stone Skin on you, then release it. Every tier is spent: foes in reach take damage per tier and are thrown out 3 blocks, and each tier leaves you 2 absorption for 8 seconds. Players take half, at most 8.

How to use: Sneak with a mace or spear for half a second with Stone Skin on you, then release.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | Shockwave radius at levels 1, 2 and 3, in blocks. |
| `perTierByLevel` | `3, 4, 5` | Damage per Stone Skin tier spent at levels 1, 2 and 3. |
| `absorbPerTier` | `2` | Absorption each spent tier gives, in half hearts. |
| `absorbCapByLevel` | `4, 6, 8` | Most absorption the burst leaves at levels 1, 2 and 3, in half hearts. |
| `absorbTicks` | `160` | How long the absorption lasts, in ticks. |
| `playerScale` | `0.5` | Share of the damage a player takes. |
| `playerCap` | `8` | Most damage a player takes from one burst. |
| `holdTicks` | `10` | Ticks the stance must be held before release. |
| `pushBlocks` | `3` | How far foes are thrown, in blocks. |
| `speedPerBlock` | `0.18` | Horizontal speed per block of throw. |
| `lift` | `0.25` | Upward speed of the throw. |

### Struck Rock

<div class="adapt-demo">
<video aria-label="First-person demonstration of Struck Rock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/3-struck-rock.b399a7cfcf7e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Struck Rock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/3-struck-rock.54a7b25135aa-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Struck Rock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/3-struck-rock-pack.8bce598e9dd0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Struck Rock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/3-struck-rock-pack.c85b4cd09d68-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Struck Rock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/3-struck-rock-plain.fb7d46c617c1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Struck Rock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/3-struck-rock-plain.c96627136128-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each natural block you mine with a pickaxe stores 1 block of smash height. Your next mace hit spends it all as a smash from that height, even on the ground. It is held for 30 seconds after the last block.

How to use: Mine natural blocks with a pickaxe, then hit with a mace.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `6, 9, 12` | Most smash height stored at levels 1, 2 and 3, in blocks. |
| `holdTicks` | `600` | How long stored weight is held after the last block mined, in ticks. |

## Ranged {#ranged .pt-4 .pt-md-0}

Kinetics leading Ranged makes the **Far-Sighted Meteor**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#pickaxes "Deep Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#rift "Rifted Meteor")

### Smash Volley

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smash Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/1-smash-volley.1dac32d62bb1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Smash Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/1-smash-volley.612f59e3390d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Smash Volley, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/1-smash-volley-pack.5d036c95b573-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Smash Volley, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/1-smash-volley-pack.8a03407b7be1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Smash Volley, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/1-smash-volley-plain.aa19bd0ac356-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Smash Volley, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/1-smash-volley-plain.0d46659478f8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A landed smash fires arrows from your inventory at the nearest creatures, carrying your bow's enchantments.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arrowsByLevel` | `3, 5, 8` | Arrows fired from one smash at levels 1, 2 and 3, one per creature. |
| `range` | `16` | How far from the impact a creature may be to draw an arrow, in blocks. |
| `homing` | `0.15` | Radians a volley arrow turns toward its creature each tick, where homing arrows fly. |
| `speed` | `2.4` | Speed of a volley arrow, in blocks per tick. |
| `damage` | `2` | Base damage of a volley arrow before speed, as a bow arrow's. |
| `powerPerLevel` | `0.5` | Base damage Power adds per level, plus once more for having Power, as vanilla. |
| `flameTicks` | `100` | Ticks a Flame bow's volley arrow burns, and sets alight what it hits. |
| `punchPerLevel` | `0.6` | Knockback per Punch level, in blocks per tick. |
| `punchLift` | `0.1` | Upward push of a Punch hit, in blocks per tick. |
| `rise` | `0.6` | Height above the impact the arrows leave from, in blocks. |

### Tether Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tether Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/2-tether-shot.5b431be113ab-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tether Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/2-tether-shot.8b266e89f23c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tether Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/2-tether-shot-pack.58ee63a95f3f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tether Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/2-tether-shot-pack.c3bdcabf91a2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tether Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/2-tether-shot-plain.f64c00359529-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tether Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/2-tether-shot-plain.9ef37cd5cde4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

After an arrow hits a creature, use your mace to be pulled onto it and land as a smash. The pull never deals you fall damage.

How to use: Hit a creature with an arrow, then use a mace within 3 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `24, 32, 40` | How far away the marked creature may be at levels 1, 2 and 3, in blocks. |
| `minFallByLevel` | `6, 8, 10` | Least fall the landing counts as at levels 1, 2 and 3, in blocks. |
| `markTicks` | `60` | How long an arrow's mark lasts, in ticks. |
| `steer` | `6` | How far the arc is re-aimed after a creature that moves, in blocks. |
| `guardMillis` | `10000` | Longest time the pull's fall guard waits for a landing, in milliseconds. |

### Sky Juggle

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sky Juggle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/3-sky-juggle.aa4f103c1211-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sky Juggle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/3-sky-juggle.f738f7954384-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sky Juggle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/3-sky-juggle-pack.ed29fe4bc94c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sky Juggle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/3-sky-juggle-pack.efa32a8f1a90-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sky Juggle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/3-sky-juggle-plain.a270e0142a24-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sky Juggle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/3-sky-juggle-plain.63ce991c4138-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your arrows hit harder on creatures your smash threw into the air, and keep them up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.4, 0.6, 0.8` | Extra arrow damage on a thrown creature at levels 1, 2 and 3, as a share. |
| `lift` | `1` | How high a juggle hit lifts a creature, in blocks. Players are never lifted. |
| `markTicks` | `40` | Ticks after the throw, or after the last juggle hit, an arrow still counts. |
| `maxJuggleTicks` | `80` | Longest a creature can be juggled after the throw, in ticks. |

## Rift {#rift .pt-4 .pt-md-0}

Kinetics leading Rift makes the **Rifted Meteor**. [Swap lead to Rift](/adapt/mutation-abilities/rift#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#ranged "Far-Sighted Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#seaborne "Tidal Meteor")

### Blink Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/1-blink-smash.fe6209e4bb6a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blink Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/1-blink-smash.073b50068611-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blink Smash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/1-blink-smash-pack.568e1c2d7a75-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blink Smash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/1-blink-smash-pack.2a27f2ec1ad0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blink Smash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/1-blink-smash-plain.e6c431345801-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blink Smash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/1-blink-smash-plain.28ffedb27ae8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 5 s at levels 1, 2 and 3.

Rift Blink at a creature while holding a mace to arrive right above it, diving. Your next hit lands as a smash from a minimum fall.

How to use: Blink toward a creature in sight with a mace in your main hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 20, 24` | Farthest creature the blink targets at levels 1, 2 and 3, in blocks. |
| `minFallByLevel` | `6, 8, 10` | Least fall the next mace hit counts as at levels 1, 2 and 3, in blocks. |
| `arrivalHeight` | `3` | How far above the creature's feet the blink lands, in blocks. |
| `headroom` | `1` | Least room kept above the creature's head for tall creatures, in blocks. |
| `diveSpeed` | `1.1` | Downward speed given on arrival, in blocks per tick. |
| `maxSteer` | `2` | Farthest the dive follows a moving creature, in blocks. |
| `steerTicks` | `20` | Longest the dive steers, in ticks. |
| `windowTicks` | `20` | Time the mace hit counts as a smash after arriving, in ticks. |
| `landingTolerance` | `1.5` | How far a predicted blink may land from the aimed spot and still count, in blocks. |

### Void Shove

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Shove" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/2-void-shove.9fd00682d98f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void Shove" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/2-void-shove.03ec92ee52d4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Void Shove, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/2-void-shove-pack.bcac9e078e80-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Void Shove, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/2-void-shove-pack.ba13d4cb04c6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Void Shove, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/2-void-shove-plain.ae14e80b7f4a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Void Shove, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/2-void-shove-plain.e681936d2256-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Creatures your mace smash or Dead Zone shove throws blink away along the throw instead of sliding, as far as the way is clear, and arrive slowed. Players are thrown as usual.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `4, 6, 8` | Farthest a thrown creature blinks at levels 1, 2 and 3, in blocks. |
| `slowTicks` | `20` | How long the arrival slows the creature, in ticks. |
| `slowAmplifier` | `1` | Slowness amplifier on arrival, 1 being Slowness II. |
| `stepBlocks` | `0.5` | Distance between the points tested along the line, in blocks. |
| `settleTicks` | `2` | Ticks the throw gets to set the creature's speed before the blink, so the blink replaces the slide. |
| `sweepRadius` | `16` | Reach around a smash that is searched for thrown creatures, in blocks. |
| `minThrowSpeed` | `0.05` | Slowest level speed that still counts as a throw direction, in blocks per tick. |

### Phase Lunge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Phase Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/3-phase-lunge.f330f31bdeae-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Phase Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/3-phase-lunge.585df1871e9b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Phase Lunge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/3-phase-lunge-pack.0f049471b028-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Phase Lunge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/3-phase-lunge-pack.97943b87fce2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Phase Lunge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/3-phase-lunge-plain.43e59a40e1ad-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Phase Lunge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/3-phase-lunge-plain.8724ac66ba61-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 14 s, 11 s, 8 s at levels 1, 2 and 3.

A spear lunge at a mob out of reach blinks you to it, and Charge Lance counts the distance you crossed as speed.

How to use: Lunge with a spear at a creature beyond your reach.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `14000, 11000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `6, 8, 10` | Farthest mob the lunge blinks to at levels 1, 2 and 3, in blocks. |
| `reach` | `3.5` | Distance a mob must be beyond to blink, in blocks. |
| `standOff` | `1` | Gap left in front of the mob after the blink, in blocks. |
| `creditTicks` | `8` | Ticks the blink counts as for Charge Lance's speed. |
| `speedFactor` | `2` | Speed bonus per block per tick, as Charge Lance counts it. |
| `bonusCap` | `1.25` | Most speed bonus, as a share of damage. |
| `creditMillis` | `1500` | Time the speed credit waits for the hit, in milliseconds. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Kinetics leading Seaborne makes the **Tidal Meteor**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#rift "Rifted Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#stealth "Silent Meteor")

### Depth Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Depth Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/1-depth-charge.6864d9eebfa9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Depth Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/1-depth-charge.deb1e8ce136e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Depth Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/1-depth-charge-pack.c8894e1b9dd7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Depth Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/1-depth-charge-pack.4b995fc44b2c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Depth Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/1-depth-charge-plain.e50599604ac3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Depth Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/1-depth-charge-plain.f93bc8e9110c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Windburst](/adapt/23-skill-kinetics#windburst-kinetics-windburst).

Sneak while swimming down with a mace to sink fast. A mace hit after sinking a few blocks counts as a smash (a mace hit while falling) with the depth as its fall, and any smash underwater throws every mob and player around you away in a wide burst. Needs Comet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusScaleByLevel` | `1.25, 1.5, 1.75` | How many times as wide the underwater burst is at levels 1, 2 and 3. |
| `burstRadius` | `4` | Burst reach before scaling, in blocks; Windburst's reach. |
| `force` | `1` | Push of the underwater burst. |
| `diveSpeed` | `0.6` | Downward speed a dive keeps in water, in blocks per tick. |
| `smashDepth` | `2` | Least depth a dive must sink before its smash lands underwater, in blocks. |

### Water Skim

<div class="adapt-demo">
<video aria-label="First-person demonstration of Water Skim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/2-water-skim.3d0e2b7e9dfc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Water Skim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/2-water-skim.a2d2d6da2051-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Water Skim, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/2-water-skim-pack.e33e20482f49-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Water Skim, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/2-water-skim-pack.1d64797d95a5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Water Skim, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/2-water-skim-plain.3e66542941e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Water Skim, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/2-water-skim-plain.fec4bb113bc9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 13 s, 10 s, 7 s at levels 1, 2 and 3. Requires [Surface Skate](/adapt/23-skill-kinetics#surface-skate-kinetics-surface-skate).

Sprint off land onto water to skim across the surface for a few seconds instead of sinking, as long as you keep sprinting.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `13000, 10000, 7000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `skimTicksByLevel` | `80, 140, 200` | Time you skim at levels 1, 2 and 3, in ticks. |
| `glide` | `1.02` | Share of your speed kept each step while skimming. |

### Thunder Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thunder Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/3-thunder-smash.bdd3cecd7066-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thunder Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/3-thunder-smash.5d7ea36bf6e6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Thunder Smash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/3-thunder-smash-pack.56190fbce510-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Thunder Smash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/3-thunder-smash-pack.727358c77d61-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Thunder Smash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/3-thunder-smash-plain.ec9fefde5c27-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Thunder Smash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/3-thunder-smash-plain.2a734811a16e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 15 s, 10 s, 6 s at levels 1, 2 and 3. Requires [Storm Strike](/adapt/28-skill-seaborne#storm-strike-seaborne-storm-strike).

Passive: with Maelstrom, a mace smash (a mace hit while falling) while you are in water or rain calls lightning down on its target, dealing extra damage to it alone.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 10000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damage` | `6` | Lightning damage on the target. |

## Stealth {#stealth .pt-4 .pt-md-0}

Kinetics leading Stealth makes the **Silent Meteor**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#seaborne "Tidal Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#swords "Bladed Meteor")

### Shadow Drop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shadow Drop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/1-shadow-drop.3e6687a5cb4b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shadow Drop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/1-shadow-drop.8b2bff719b20-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shadow Drop, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/1-shadow-drop-pack.a71fb0db92b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shadow Drop, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/1-shadow-drop-pack.5194fc348f71-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shadow Drop, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/1-shadow-drop-plain.964cb9096b05-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shadow Drop, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/1-shadow-drop-plain.6e86d3c869dc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Assassinate](/adapt/29-skill-stealth#assassinate-stealth-assassinate).

Passive: with Death Mark, a mace smash (a mace hit while falling) on a mob that is not targeting you deals bonus damage, a share of what a sneak attack would add.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.75, 0.9, 1` | Share of Assassinate's multiplier the smash adds at levels 1, 2 and 3. |
| `assassinateMultiplier` | `1.7` | Assassinate's damage multiplier this draws on; its first level by default. |

### Lunge Shade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lunge Shade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/2-lunge-shade.c0100e8c3772-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lunge Shade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/2-lunge-shade.ad358010d4d8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lunge Shade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/2-lunge-shade-pack.ff6d2f2c56d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lunge Shade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/2-lunge-shade-pack.b4ca7d979caf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lunge Shade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/2-lunge-shade-plain.8ba7b101610b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lunge Shade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/2-lunge-shade-plain.e3d0fff7cd9f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3. Requires [Shadow Decoy](/adapt/29-skill-stealth#shadow-decoy-stealth-shadow-decoy).

With Phantom Decoy, jab with a spear enchanted with Lunge. A moving double stays at the start of your lunge. Nearby mobs that were chasing you turn toward it and cannot target you again for a few seconds. Your standing Phantom Decoy remains available for a swap. This ability requires a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `decoyTicksByLevel` | `60, 90, 120` | Time the mobs chase the shadow at levels 1, 2 and 3, in ticks. |
| `radius` | `10` | Reach of the shadow around where the lunge began, in blocks. |

### Pocket Hush

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Hush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/3-pocket-hush.f251d5689e98-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pocket Hush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/3-pocket-hush.5667429621ff-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pocket Hush, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/3-pocket-hush-pack.d84cf273d5ee-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pocket Hush, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/3-pocket-hush-pack.908ab28f362f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pocket Hush, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/3-pocket-hush-plain.8d5bfecfdd23-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pocket Hush, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/3-pocket-hush-plain.5b9bd05d8e6a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: in Pocket form (sneak and press swap hands while looking down), mobs only notice and target you from a shorter distance, unless you attack them first.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shorterByLevel` | `0.45, 0.6, 0.75` | How much shorter mobs notice you from at levels 1, 2 and 3, as a share of their follow range. |

## Swords {#swords .pt-4 .pt-md-0}

Kinetics leading Swords makes the **Bladed Meteor**. [Swap lead to Swords](/adapt/mutation-abilities/swords#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#stealth "Silent Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#taming "Wild Meteor")

### Running Wound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Wound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/1-running-wound.18d783e552d8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Running Wound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/1-running-wound-pack.3eb402468215-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Running Wound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/1-running-wound-plain.689d56b022ff-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Charge Lance](/adapt/23-skill-kinetics#charge-lance-kinetics-charge-lance) and [Bloody Blade](/adapt/30-skill-swords#bloody-blade-sword-bloody-blade).

A running spear strike opens a wound that ignores armor and deals one damage each second. Faster charges bleed longer.

How to use: Learn Lancer and Witherblade, then sprint and strike with a spear.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `jogSecondsByLevel` | `1, 2, 3` | Bleed seconds at a jog at levels 1, 2 and 3. |
| `fullSecondsByLevel` | `3, 4, 5` | Bleed seconds at full charge at levels 1, 2 and 3. |
| `damagePerSecond` | `1` | Damage the bleed deals each second. |
| `jogSpeed` | `0.18` | Run speed that counts as a jog, in blocks per tick. |
| `fullSpeed` | `0.3` | Run speed that counts as a full charge, in blocks per tick. |

### Anvil to Blade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Anvil to Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/2-anvil-to-blade.7c14ca540836-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Anvil to Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/2-anvil-to-blade.19a698d05c65-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Anvil to Blade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/2-anvil-to-blade-pack.0954f79f47b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Anvil to Blade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/2-anvil-to-blade-pack.444b55e21539-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Anvil to Blade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/2-anvil-to-blade-plain.7e40aece344d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Anvil to Blade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/2-anvil-to-blade-plain.2daef8222d8e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 7 s, 5.5 s, 4 s at levels 1, 2 and 3. Requires [Executioner's Edge](/adapt/30-skill-swords#executioners-edge-sword-executioners-edge).

Passive: with Duelist's Verdict, your first sword hit within a moment of landing a mace smash (a mace hit while falling) deals extra damage, whatever the target's health. Swap to a sword fast to use it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `7000, 5500, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `2500, 4000, 6000` | Time after the smash the sword hit still counts at levels 1, 2 and 3, in milliseconds. |
| `bonus` | `0.3` | Executioner's Edge bonus the hit gets, as a share of its damage. |

### Pinned Stride

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pinned Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/3-pinned-stride.761361fb46ea-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pinned Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/3-pinned-stride.f506997be971-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pinned Stride, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/3-pinned-stride-pack.8894e7fa97cb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pinned Stride, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/3-pinned-stride-pack.a0ff82debd5e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pinned Stride, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/3-pinned-stride-plain.3fa0451b505a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pinned Stride, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/3-pinned-stride-plain.c9b1b3319b4e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Impale Pin](/adapt/23-skill-kinetics#impale-pin-kinetics-impale-pin).

Passive: with Lancer, a spear hit from a few blocks away hamstrings the target for a few seconds: a player cannot sprint, and a mob moves slower. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `60, 90, 120` | Hamstring length at levels 1, 2 and 3, in ticks. |
| `mobSlow` | `0.3` | Speed a hamstrung mob loses, as a share, since mobs do not sprint. |

## Taming {#taming .pt-4 .pt-md-0}

Kinetics leading Taming makes the **Wild Meteor**. [Swap lead to Taming](/adapt/mutation-abilities/taming#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#swords "Bladed Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#tragoul "Sanguine Meteor")

### Pack Launch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/1-pack-launch.d55cf8581c3b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/1-pack-launch.fb2e3ede107a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Launch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/1-pack-launch-pack.7a146be48e83-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pack Launch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/1-pack-launch-pack.4d92b1365551-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Launch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/1-pack-launch-plain.c172f4a18624-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pack Launch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/1-pack-launch-plain.7bba6437c47f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 9 s, 6 s at levels 1, 2 and 3.

Passive: a mace smash (a mace hit while falling) throws your pets near you toward the nearest mob or player you can hurt. From level 2, each thrown pet lands with a gust that knocks back the targets around it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 9000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petsByLevel` | `2, 3, 5` | Pets thrown at levels 1, 2 and 3. |
| `petRange` | `6` | Reach to your pets, in blocks. |
| `enemyRange` | `12` | Reach to the enemy pets are thrown at, in blocks. |
| `maxLaunch` | `1.4` | Fastest throw speed, in blocks per tick. |
| `lift` | `0.45` | Upward speed of a throw, in blocks per tick. |
| `burstDelayTicks` | `12` | Ticks after the throw that the landing burst goes off. |
| `burstRadius` | `2.5` | Reach of the landing burst, in blocks. |
| `burstForce` | `0.6` | Push of the landing burst. |

### Mounted Lunge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mounted Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/2-mounted-lunge.81a1b1dfeace-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mounted Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/2-mounted-lunge.f301f082a317-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mounted Lunge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/2-mounted-lunge-pack.65773bb1da11-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Mounted Lunge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/2-mounted-lunge-pack.8ea1bbb94d1c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mounted Lunge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/2-mounted-lunge-plain.15980653d720-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Mounted Lunge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/2-mounted-lunge-plain.615ef5594582-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s, 6 s, 4.5 s at levels 1, 2 and 3.

Swing a spear enchanted with Lunge while riding a mount you tamed to dash the mount forward the way you look. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dashBlocksByLevel` | `6, 8, 10` | Dash length at levels 1, 2 and 3, in blocks. |

### Pack Brace

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Brace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/3-pack-brace.073d0442c4d5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Brace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/3-pack-brace.6737309ee43e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Brace, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/3-pack-brace-pack.ae95e298afac-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pack Brace, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/3-pack-brace-pack.ac3c1b5393df-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Brace, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/3-pack-brace-plain.158f62439ceb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pack Brace, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/3-pack-brace-plain.0e6ce4995a58-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each mace smash (a mace hit while falling) also gives your pets near you a share of Quake Guard's brace (knockback resistance and armor toughness for a moment after a smash).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | Reach to your pets at levels 1, 2 and 3, in blocks. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the brace your pets get at levels 1, 2 and 3. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Kinetics leading TragOul makes the **Sanguine Meteor**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#taming "Wild Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#unarmed "Iron-Fisted Meteor")

### Grave Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/1-grave-smash.bce4e6cbc32f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grave Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/1-grave-smash.5b7666d40cac-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Grave Smash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/1-grave-smash-pack.51514454d857-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Grave Smash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/1-grave-smash-pack.8c1641a2d406-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Grave Smash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/1-grave-smash-plain.d149a55383b2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Grave Smash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/1-grave-smash-plain.f1b2253b3c94-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a target you mace smash (a mace hit while falling) may drop a bone globe only you can pick up, which gives you random buffs like Bone Harvest's globes. With Plague Nova, a smash from high up that kills a mob widens that mob's blood nova, hitting hostile mobs just past its usual edge.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `globeChanceByLevel` | `0.45, 0.75, 1` | Chance a smashed mob drops a bone globe at levels 1, 2 and 3. |
| `blastScaleByLevel` | `1.25, 1.5, 2` | How many times as wide as your corpse blast or nova the blast reaches at levels 1, 2 and 3. |
| `blastFallDistance` | `8` | Least fall distance for a smash kill to blast, in blocks. |
| `blastDamage` | `4` | Damage the blast deals to each hostile mob past the edge of your corpse blast or nova. |
| `globeLifeTicks` | `200` | Ticks a dropped globe lasts. |

### Lance Drain

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lance Drain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/2-lance-drain.d513854906be-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lance Drain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/2-lance-drain.2607eec3bb27-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lance Drain, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/2-lance-drain-pack.bbafd59ed040-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lance Drain, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/2-lance-drain-pack.d009b573bf60-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lance Drain, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/2-lance-drain-plain.9e8d896905b2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lance Drain, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/2-lance-drain-plain.3c51a49945fc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 3 s. Requires [Charge Lance](/adapt/23-skill-kinetics#charge-lance-kinetics-charge-lance).

Passive: with Lancer, a spear hit while you run, when you are missing health, deals extra damage and heals you by the same amount, more the faster you ran. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainByLevel` | `1.5, 2, 3` | Health drained at full speed at levels 1, 2 and 3. |
| `minSpeed` | `0.18` | Least run speed for any drain, in blocks per tick. |
| `fullSpeed` | `0.3` | Run speed that drains the full amount, in blocks per tick. |

### Braced Marrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Braced Marrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/3-braced-marrow.18a8f867bd3c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Braced Marrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/3-braced-marrow.4b1362fa5434-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Braced Marrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/3-braced-marrow-pack.01d26c9663d9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Braced Marrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/3-braced-marrow-pack.8cbb215028c5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Braced Marrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/3-braced-marrow-plain.94c8fea89db4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Braced Marrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/3-braced-marrow-plain.e8a1d078a21c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Marrow Armor](/adapt/32-skill-tragoul#marrow-armor-tragoul-marrow-armor).

Passive: after a mace smash (a mace hit while falling), while Quake Guard's brace is on, a bone that Deathless uses to absorb a hit is given back, up to a cap per smash. The brace gives knockback resistance and armor toughness for a moment after each smash.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `freeAbsorbsByLevel` | `1, 2, 3` | Free Marrow Armor absorbs per brace at levels 1, 2 and 3. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Kinetics leading Unarmed makes the **Iron-Fisted Meteor**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#tragoul "Sanguine Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#agility "Fleet Ashwalker")

### Titan Grip

<div class="adapt-demo">
<video aria-label="First-person demonstration of Titan Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/1-titan-grip.ed5f41c3ed69-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Titan Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/1-titan-grip.3bee38100fe5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Titan Grip, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/1-titan-grip-pack.5827acef3e82-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Titan Grip, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/1-titan-grip-pack.0535954c9a4a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Titan Grip, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/1-titan-grip-plain.49a5a5f6c275-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Titan Grip, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/1-titan-grip-plain.b8ae2e40f36d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: in Titan form (sneak and press swap hands while looking up), a mob or player you throw with Seismic Throw (sneak and punch it bare-handed, then punch again or stop sneaking) flies farther.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hurlByLevel` | `1.25, 1.5, 2` | How many times as far the hurl flies at levels 1, 2 and 3. |

### Small Fists

<div class="adapt-demo">
<video aria-label="First-person demonstration of Small Fists" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/2-small-fists.86e83b7adce7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Small Fists" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/2-small-fists.9107d4b44f9b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Small Fists, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/2-small-fists-pack.e2e576897719-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Small Fists, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/2-small-fists-pack.3589726580ce-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Small Fists, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/2-small-fists-plain.7f9b18ea09eb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Small Fists, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/2-small-fists-plain.75c182bcd1ad-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: in Pocket form (sneak and press swap hands while looking down), your Unbroken Combo (stacks from hits in a row without a weapon) waits longer between hits before it ends, so you can dart in and out without losing it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `graceByLevel` | `1.5, 1.75, 2` | How many times as long the combo grace lasts at levels 1, 2 and 3. |

### Air Catch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Air Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/3-air-catch.3e6de5ebcc0c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Air Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/3-air-catch.465b3d027c01-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Air Catch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/3-air-catch-pack.b7d3d63601bc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Air Catch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/3-air-catch-pack.f72b477602f8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Air Catch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/3-air-catch-plain.0dde524a9a0f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Air Catch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/3-air-catch-plain.50d354b56d29-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Windburst](/adapt/23-skill-kinetics#windburst-kinetics-windburst) and [Grapple](/adapt/33-skill-unarmed#grapple-unarmed-grapple).

After a mace smash (a mace hit while falling) from a few blocks up, left-click the air within a moment at a mob or player that was near the impact to yank it toward you from beyond arm's reach. Needs Comet and Seismic Throw.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `5, 7, 9` | Reach of the catch at levels 1, 2 and 3, in blocks. |
| `windowMillis` | `2000` | Time after the burst that thrown mobs can be caught, in milliseconds. |
| `burstRadius` | `5` | Reach of the burst that marks thrown mobs, in blocks; matches Windburst. |
| `minFallDistance` | `3` | Least fall distance for Windburst to throw, in blocks. |
| `pull` | `0.9` | Speed the caught mob is pulled to you at, in blocks per tick. |
| `maxHoldMass` | `60` | Heaviest mob the catch can hold, where real holds exist. |
| `holdTicks` | `60` | Ticks a caught mob stays in your hand before it drops, where real holds exist. |
| `throwForce` | `1.4` | Force of the throw that the next empty-hand click gives a caught mob. |
| `throwLift` | `0.35` | Upward part of that throw. |

## Fuel

An upgrade that overcharges with Kinetics's Fuel takes your fall height and 2 points of hunger (the landing is cancelled). The settings are in `adaptations/adapt/kinetics/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `minFallDistance` | `2` | Fall distance needed before it can be spent, in blocks. |
| `hunger` | `2` | Hunger points taken per use. |

## See also

[← Hunter](/adapt/mutation-abilities/hunter) · [All mutations](/adapt/mutation-abilities) · [Nether →](/adapt/mutation-abilities/nether)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Kinetics upgrades](/adapt/upgrades/kinetics). Skill: [Kinetics](/adapt/23-skill-kinetics).
