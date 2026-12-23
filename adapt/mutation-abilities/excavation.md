---
title: "Mutation Abilities - Excavation"
description: "The abilities of every mutation Excavation leads"
published: true
date: 2026-12-23T15:39:17.177Z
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

**Claw Up**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Claw Up" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/1-claw-up.7f1c51ea9083-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Claw Up" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/1-claw-up.429fca7da3fd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Plough Run**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Plough Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/2-plough-run.1b60b7403179-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Plough Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/2-plough-run.6086d4d1f8a9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Slide Slam**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slide Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/3-slide-slam.70f8ab970488-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slide Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/3-slide-slam.68cfdab71d87-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Shaft Spring

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shaft Spring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/1-shaft-spring.c6076ea99315-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

Sneak and dig soft ground with a shovel to sink a Landshaper shaft, then jump at its bottom within a few seconds to spring back up to the top. You take no fall damage on the landing after the spring.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxLiftByLevel` | `6, 9, 12` | Most blocks of lift at levels 1, 2 and 3. |
| `windowMillis` | `5000` | Milliseconds after the dig that a jump still springs. |
| `cushionMillis` | `5000` | Milliseconds after the spring that a fall is cushioned. |

### Digging Stride

<div class="adapt-demo">
<video aria-label="First-person demonstration of Digging Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/2-digging-stride.53628dd3759c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sprint and dig soft ground in front of you with a shovel to keep sprinting through it, with a short burst of Speed after each block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keptByLevel` | `0.6, 0.8, 1` | Share of the full speed burst a forward dig keeps at levels 1, 2 and 3. |
| `burstTicks` | `30` | Ticks of Speed a forward dig gives at the full share. |

### Ground Heave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ground Heave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/3-ground-heave.7e33d3dce784-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 16 s, 12 s, 10 s at levels 1, 2 and 3.

Look down at your feet and sneak and right-click the ground under you with a shovel to launch yourself up and forward, while the usual Earth Mover wave or Landshaper slam goes off. The landing still deals fall damage, cut by Soft Fall on soft ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `16000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heightByLevel` | `4, 6, 8` | Height of the launch at levels 1, 2 and 3, in blocks. |
| `forwardSpeed` | `0.6` | Forward speed of the launch. |
| `minPitch` | `70` | Least downward look, in degrees, that counts as aiming at your feet. |

## Architect {#architect .pt-4 .pt-md-0}

Excavation leading Architect makes the **Stonewrought Dredger**. [Swap lead to Architect](/adapt/mutation-abilities/architect#excavation)

[← Previous](/adapt/mutation-abilities/excavation#agility "Fleet Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#axes "Cleaving Dredger")

**Room Cut**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Room Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/3-room-cut.fd7942244ebb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Room Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/3-room-cut.600eb20c79c5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Lift Shaft**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lift Shaft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/2-lift-shaft.af7f5c7e3726-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lift Shaft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/2-lift-shaft.a787775eff42-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Foundation Pour

<div class="adapt-demo">
<video aria-label="First-person demonstration of Foundation Pour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/1-foundation-pour.21608dbd5191-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Foundation Pour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/1-foundation-pour.bbe7764cde2f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Hold Landshaper's Grading Stakes with a block in your off hand and left-click to pour a foundation along your chalk guide (the line or circle you draw with a Chalk Wand). Soft ground along it is dug with the shovel from your hotbar and filled with that block from your inventory, one block deeper per level.

| Key | Default | What it does |
|---|---|---|
| `blocksAtFirstLevel` | `64` | Most blocks one pour lays at level 1; the depth is the level. |
| `blocksAtTopLevel` | `320` | Most blocks one pour lays at the top level. |
| `durabilityPerBlock` | `1` | Extra shovel durability lost per block dug for a pour. |
| `blocksPerTick` | `8` | Blocks dug or poured per tick, before the server-wide cap. |
| `cooldownMillis` | `0` | Cooldown after a pour starts, in milliseconds. |

### Laddered Burrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Laddered Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/2-laddered-burrow.c4fa6fbfad17-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and dig soft ground with a shovel to sink a Landshaper shaft, and ladders from your inventory go up one wall of it from the bottom so you can climb back out. At level 3 a trapdoor from your inventory, any but iron, also closes the top.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `laddersByLevel` | `4, 8, 12` | Most ladders placed up one shaft at levels 1, 2 and 3. |
| `trapdoorLevel` | `3` | Level from which a trapdoor from your inventory caps the shaft. |

### Chalked Path

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chalked Path" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/3-chalked-path.a4d718e679d3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Right-click a block on your chalk guide (the line or circle you draw with a Chalk Wand) with a shovel, without sneaking, to turn the grass and dirt all along the guide into path blocks. Each block costs shovel durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `16, 32, 64` | Most path blocks one press makes at levels 1, 2 and 3. |
| `durabilityPerBlock` | `1` | Shovel durability per path block. |

## Axes {#axes .pt-4 .pt-md-0}

Excavation leading Axes makes the **Cleaving Dredger**. [Swap lead to Axes](/adapt/mutation-abilities/axes#excavation)

[← Previous](/adapt/mutation-abilities/excavation#architect "Stonewrought Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#blocking "Shielded Dredger")

**Felling Slam**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felling Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/3-felling-slam.e06fb9e7955f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Felling Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/3-felling-slam.e973a607cfea-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Widowmaker**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Widowmaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/2-widowmaker.c277316ef3aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Widowmaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/2-widowmaker.dfe05533cb32-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Thrown Spade**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thrown Spade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/1-thrown-spade.e5aeed18b328-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thrown Spade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/1-thrown-spade.f603e7af3c85-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Root Spade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Root Spade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/1-root-spade.e0ae1b8bc0ff-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: your shovel breaks logs and mangrove roots almost as fast as an axe, and mangrove roots dug with it drop as mangrove logs. From level 2 each log you dig with it also breaks a few wood blocks around it in the face you dig into, for shovel durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `axeSpeedByLevel` | `0.6, 0.8, 1` | Share of axe speed a shovel reaches on wood at levels 1, 2 and 3. |
| `axeSpeedMultiplier` | `6` | How much faster an axe cuts wood than a bare shovel. |
| `spreadLevel` | `2` | Level from which a wood dig spreads to the wood around it. |
| `spreadBlocks` | `4` | Most wood blocks one dig spreads to. |
| `durabilityPerBlock` | `1` | Shovel durability spent per extra wood block. |

### Undercut Trunk

<div class="adapt-demo">
<video aria-label="First-person demonstration of Undercut Trunk" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/2-undercut-trunk.a87822ab87a2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Sneak and dig the soft ground right beside a tree trunk with a shovel to sink a Landshaper shaft, and the logs above the trunk's bottom log go straight into your inventory. The bottom log is left as a stump, and the leaves stay.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxLogsByLevel` | `16, 32, 64` | Most logs one undercut fells at levels 1, 2 and 3. |

### Barbed Clods

<div class="adapt-demo">
<video aria-label="First-person demonstration of Barbed Clods" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/3-barbed-clods.a02da93db319-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: Clod Hurler clods (blocks your shovel digs and flings at a hostile mob in sight) add shred stacks to the mob they hit, each stack lowering its armor, up to a cap. The stacks fade a few seconds after the last clod.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsPerStackByLevel` | `2, 1, 1` | Clod hits needed for one Sunder stack at levels 1, 2 and 3. |
| `maxStacksByLevel` | `2, 3, 4` | Most Sunder stacks clods can put on one mob at levels 1, 2 and 3. |
| `shredPerStack` | `1.5` | Armor points stripped per stack. |
| `toughnessShredRatio` | `0.5` | Share of the armor shred also taken from armor toughness. |
| `durationTicks` | `120` | Ticks the stacks last after the last clod. |

## Blocking {#blocking .pt-4 .pt-md-0}

Excavation leading Blocking makes the **Shielded Dredger**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#excavation)

[← Previous](/adapt/mutation-abilities/excavation#axes "Cleaving Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#brewing "Distilled Dredger")

**Rampart**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rampart" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/2-rampart.36f8e293f149-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rampart" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/2-rampart.22ac4a2bbfcd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Counter Heave**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Counter Heave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/1-counter-heave.83a0d3549aad-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Counter Heave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/1-counter-heave.e2f8ceffa79e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Dug In**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dug In" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/3-dug-in.0fa20b1533ac-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Dug In" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/3-dug-in.47b6448a9313-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Trench Counter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trench Counter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/1-trench-counter.5622a38a66fe-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Hold a shield in your off hand while you dig soft ground with a shovel to bank counter stacks, one per few blocks, up to a cap. Your next Clod Hurler clod (a block your shovel digs and flings at a hostile mob in sight) that hits spends them all for bonus damage and a shove per stack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerStackByLevel` | `8, 6, 4` | Blocks dug per counter stack at levels 1, 2 and 3. |
| `damagePerStackByLevel` | `1, 1.5, 2` | Extra clod damage per stack spent at levels 1, 2 and 3. |
| `maxStacks` | `5` | Most stacks that can be banked at once. |
| `shovePerStack` | `0.25` | Shove speed added per stack spent. |
| `maxShove` | `1.2` | Strongest shove one clod can give. |

### Grave Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/2-grave-guard.439144bd44e8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: digging dirt or grass with a shovel can open a grave, raising a zombie or skeleton that attacks you. With a shield in your off hand, the first melee hit each one lands on you is blocked, and the mob is knocked back and slowed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `graveChance` | `0.03` | Chance an earthen shovel dig opens a grave. |
| `graveCooldownMillis` | `20000` | Milliseconds between graves for one player. |
| `slowTicksByLevel` | `20, 30, 40` | Ticks the parried mob is slowed at levels 1, 2 and 3. |
| `knockback` | `0.8` | Speed the parry throws the mob back with. |

### Shield Foxhole

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shield Foxhole" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/3-shield-foxhole.1ea5fe21cf0b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Hold a shield in your off hand and sneak and dig soft ground with a shovel to sink a Landshaper shaft. For a few seconds after, while you stand in it, projectiles that come at you from above are blocked.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lastsMillisByLevel` | `6000, 9000, 12000` | Milliseconds the foxhole holds at levels 1, 2 and 3. |

## Brewing {#brewing .pt-4 .pt-md-0}

Excavation leading Brewing makes the **Distilled Dredger**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#excavation)

[← Previous](/adapt/mutation-abilities/excavation#blocking "Shielded Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#chronos "Timeless Dredger")

**Steeped Spoil**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steeped Spoil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/2-steeped-spoil.16c5025b7e8d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Steeped Spoil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/2-steeped-spoil.61396cb72603-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Laced Slam**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Laced Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/1-laced-slam.9102b2c5301e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Laced Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/1-laced-slam.0e6df8607305-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Vitriol**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vitriol" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/3-vitriol.23a9fe1fd357-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Potion Clods

<div class="adapt-demo">
<video aria-label="First-person demonstration of Potion Clods" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/1-potion-clods.7783091afb0f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Hold a splash potion in your off hand, and Clod Hurler clods (blocks your shovel digs and flings at a hostile mob in sight) that hit give the target its effects for part of their usual time. Each potion lasts a set number of clods. Of the vanilla potions only Poison, Slowness, Weakness, Harming, Healing, Slow Falling and Turtle Master work.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `clodsPerPotionByLevel` | `1, 2, 3` | Clods one splash potion coats at levels 1, 2 and 3. |
| `lengthByLevel` | `0.5, 0.75, 1` | Share of the potion's normal effect length a clod gives at levels 1, 2 and 3. |

### Brewed Spelunker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brewed Spelunker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/2-brewed-spelunker.73876a8b81f9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Drink a Night Vision potion to outline the ores near you through blocks for a while, colored by ore type and seen only by you. Only ores close to where you drank are shown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `outlineSecondsByLevel` | `10, 20, 30` | Seconds of ore outline at levels 1, 2 and 3. |
| `radius` | `8` | Blocks around you swept for ores; the sweep caps its reads. |
| `maxMarks` | `16` | Most ores outlined at once. |

### Lucky Sieve

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lucky Sieve" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/3-lucky-sieve.393c8634de08-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you carry any potion, digging sand, gravel, mud or clay with a shovel can turn up a find: usually treasure such as flint, a pottery sherd or an emerald, sometimes glowstone dust, nether wart or blaze powder.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `treasureChance` | `0.05` | Base chance a loose soft-ground dig rolls a find, before the level multiplier. |
| `chanceMultiplierByLevel` | `1.25, 1.5, 2` | Find chance multiplier at levels 1, 2 and 3. |
| `brewingShare` | `0.2` | Share of finds that are a brewing ingredient instead of treasure. |
| `brewingFinds` | `"glowstone_dust", "nether_wart", "blaze_powder"` | Brewing ingredients a find can be. |
| `lootTable` | `"BONE:30:1:2", "FLINT:30:1:2", "CLAY_BALL:15:1:3", "ANGLER_POTTERY_SHERD:6:1:1", "ARMS_UP_POTTERY_SHERD:6:1:1", "SKULL_POTTERY_SHERD:4:1:1", "EMERALD:3:1:1"` | Weighted treasure formatted as MATERIAL:weight:min:max. |

## Chronos {#chronos .pt-4 .pt-md-0}

Excavation leading Chronos makes the **Timeless Dredger**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#excavation)

[← Previous](/adapt/mutation-abilities/excavation#brewing "Distilled Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#crafting "Forged Dredger")

**Echo Dig**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Dig" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/1-echo-dig.6287d3f8aa4f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Echo Dig" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/1-echo-dig.c75bea2d41fc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Still Earth**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Still Earth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/2-still-earth.7893cfab8364-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Still Earth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/2-still-earth.0973349412b8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Deep Time**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Time" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/3-deep-time.79766ee95764-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Held Gravel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Held Gravel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/1-held-gravel.2f04b84b9a79-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you break a block with a shovel, the sand, gravel and concrete powder above and beside it stay in place for a few seconds instead of falling, then drop as usual.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `40, 80, 120` | Ticks the loose blocks hang at levels 1, 2 and 3. |
| `columnHeight` | `8` | Blocks up each column above and beside the dig that are held. |

### Rooted Launch

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Rooted Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/2-rooted-launch.2172f05c4e82-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and right-click with a shovel to launch hostile mobs with Earth Mover's wave or Landshaper's slam, and each mob thrown is rooted (stopped in place) for a moment when it lands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rootTicksByLevel` | `20, 30, 40` | Root length on landing at levels 1, 2 and 3, in ticks. |
| `slownessAmplifier` | `6` | Slowness amplifier of the root. |
| `checkTicks` | `2` | Ticks between checks for the thrown mob touching the ground. |
| `maxFallTicks` | `60` | Most ticks to wait for a thrown mob to land before giving up. |

### Unbroken Dig

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unbroken Dig" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/3-unbroken-dig.8ca0fdb7cfec-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each soft block you dig with a shovel shortly after the last one adds break speed, up to a cap. A short pause resets it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedPerBlock` | `0.05` | Break speed added per block dug in a row. |
| `maxSpeedByLevel` | `0.2, 0.3, 0.4` | Most break speed the streak adds at levels 1, 2 and 3. |
| `pauseMillis` | `2000` | Milliseconds without a dig that end the streak. |

## Crafting {#crafting .pt-4 .pt-md-0}

Excavation leading Crafting makes the **Forged Dredger**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#excavation)

[← Previous](/adapt/mutation-abilities/excavation#chronos "Timeless Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#discovery "Wayfaring Dredger")

**Field Kiln**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Kiln" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/1-field-kiln.fed2c8bcc131-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Field Kiln" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/1-field-kiln.b092e31f974a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Buried Charge**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Buried Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/3-buried-charge.0c8a8d4cf6c2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Buried Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/3-buried-charge.7205d6eec398-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Spoil Satchel**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spoil Satchel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/2-spoil-satchel.beed10297971-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spoil Satchel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/2-spoil-satchel.9b77cfb67a8f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Packed Spoil

<div class="adapt-demo">
<video aria-label="First-person demonstration of Packed Spoil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/1-packed-spoil.5d9da73831a8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: sand you dig with a shovel drops as sandstone, one for every four sand, and clay drops as clay blocks instead of clay balls. Gravel can drop flint instead. From level 2 mud drops as packed mud, using one wheat from your inventory each.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mudLevel` | `2` | Level from which mud packs with a wheat from your inventory. |
| `flintOneInByLevel` | `4, 3, 2` | One gravel drop in this many comes out as flint at levels 1, 2 and 3. |

### Masterwork Merge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Masterwork Merge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/2-masterwork-merge.9163e6762de3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your omni-tool (tools merged into one that swaps to the right tool as you work) holds a few more tools than its level allows. Merge them as usual by holding a tool on your cursor and shift-clicking it onto another.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraSlotsByLevel` | `1, 2, 3` | Extra tool slots at levels 1, 2 and 3. |

### Brick Lobber

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brick Lobber" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/3-brick-lobber.a054c068d905-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each Clod Hurler clod (a block your shovel digs and flings at a hostile mob in sight) that hits uses a brick from your inventory to deal more damage. With no brick, it uses a clay ball for a smaller bonus.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `brickMultiplierByLevel` | `1.25, 1.5, 1.75` | Clod damage multiplier with a brick at levels 1, 2 and 3. |
| `clayShare` | `0.5` | Share of the brick bonus a clay ball gives. |

## Discovery {#discovery .pt-4 .pt-md-0}

Excavation leading Discovery makes the **Wayfaring Dredger**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#excavation)

[← Previous](/adapt/mutation-abilities/excavation#crafting "Forged Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#enchanting "Runic Dredger")

### Dig Site

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dig Site" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-discovery/1-dig-site.cd261896e8bd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Dig Site" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-discovery/1-dig-site.8f4edb83d8bc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: digging dirt, grass, sand or gravel with a shovel near a structure can turn up treasure such as flint, a pottery sherd or an emerald.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 16, 32` | Blocks from a structure a dig still counts at levels 1, 2 and 3. |
| `suspiciousChance` | `0.25` | Chance a suspicious block would turn up a reward, before the level share. |
| `shareByLevel` | `0.1, 0.2, 0.3` | Share of that chance a dig gets at levels 1, 2 and 3. |
| `lootTable` | `"BONE:30:1:2", "FLINT:30:1:2", "CLAY_BALL:15:1:3", "ANGLER_POTTERY_SHERD:6:1:1", "ARMS_UP_POTTERY_SHERD:6:1:1", "SKULL_POTTERY_SHERD:4:1:1", "EMERALD:3:1:1"` | Weighted rewards formatted as MATERIAL:weight:min:max. |

### Fossil Find

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fossil Find" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-discovery/2-fossil-find.efe4febd4be5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: digging dirt, grass, sand, gravel, mud or clay with a shovel can turn up a fossil: a skeleton skull, a bone block or a pottery sherd.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.02, 0.04, 0.06` | Chance a soft-ground dig turns up a fossil at levels 1, 2 and 3. |
| `fossils` | `"skeleton_skull", "bone_block", "skull_pottery_sherd", "archer_pottery_sherd", "prize_pottery_sherd", "danger_pottery_sherd"` | Fossils a find can be. |

### Survey Burrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Survey Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-discovery/3-survey-burrow.f332d783b9ff-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 20 s, 15 s at levels 1, 2 and 3.

Sneak and dig soft ground with a shovel near a structure to sink a Landshaper shaft, and the shaft carries on from its floor as a sloping tunnel toward the structure. The tunnel cuts only soft ground and stops at the first other block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 20000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `6, 10, 16` | Length of the sloping tunnel at levels 1, 2 and 3, in blocks. |
| `chunkRadius` | `3` | Chunks around the shaft searched for structures. |
| `safeFloorMargin` | `16` | Blocks above the world floor the tunnel never cuts below. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Excavation leading Enchanting makes the **Runic Dredger**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#excavation)

[← Previous](/adapt/mutation-abilities/excavation#discovery "Wayfaring Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#golemancy "Clockwork Dredger")

### Buried Library

<div class="adapt-demo">
<video aria-label="First-person demonstration of Buried Library" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-enchanting/1-buried-library.2e426614dcec-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Buried Library" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-enchanting/1-buried-library.10816a9e6dc2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: digging sand, gravel, mud or clay with a shovel can turn up an enchanted book with a common enchantment such as Efficiency or Protection. The chance doubles while you stand in water or rain.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bookChance` | `0.01` | Chance a loose soft-ground dig turns up a book. |
| `maxBookLevelByLevel` | `1, 2, 3` | Highest enchantment level a found book can carry at levels 1, 2 and 3. |
| `enchantments` | `"efficiency", "unbreaking", "fortune", "protection", "sharpness", "power", "feather_falling", "respiration"` | Enchantments a found book can carry. |

### Enchanted Clods

<div class="adapt-demo">
<video aria-label="First-person demonstration of Enchanted Clods" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-enchanting/2-enchanted-clods.1c2c71c4afd3-pov.webm" muted loop playsinline controls preload="none"></video>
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
</div>

Third slot. No cooldown.

Dig a hole with a shovel, drop items with Curse of Binding or Curse of Vanishing into it, and place a block in the hole soon after. A few minutes later they pop back up with those curses removed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minutesByLevel` | `3, 2, 1` | Minutes an item stays buried at levels 1, 2 and 3. |
| `itemsByLevel` | `1, 2, 3` | Cursed items one filled hole cleanses at levels 1, 2 and 3. |
| `holeMillis` | `120000` | Milliseconds a dug hole stays yours to bury in. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Excavation leading Golemancy makes the **Clockwork Dredger**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#excavation)

[← Previous](/adapt/mutation-abilities/excavation#enchanting "Runic Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#herbalism "Verdant Dredger")

**Clay Sentinel**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clay Sentinel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/3-clay-sentinel.3ea83806a843-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Clay Sentinel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/3-clay-sentinel.52989be6fc95-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Earthwork Crew**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earthwork Crew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/1-earthwork-crew.293f44abfab6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Earthwork Crew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/1-earthwork-crew.59f2168fd8ed-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Spoil Cart

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spoil Cart" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/1-spoil-cart.c5d218a63627-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: near one of your golems with a Gatherer core (the role core that collects items), drops from blocks you break with a shovel go straight into that golem's home chest. What does not fit drops as usual.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | Blocks from the Gatherer golem the dig may be at levels 1, 2 and 3. |

### Pitch to the Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pitch to the Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/2-pitch-to-the-guard.a27b5226beb2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pitch to the Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/2-pitch-to-the-guard.e8bfd920b463-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and right-click with a shovel to launch hostile mobs with Earth Mover's wave or Landshaper's slam, and each one is thrown toward your nearest golem with a Guardian core (the role core that fights). The golem strikes each mob that lands near it for extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | Blocks to your Guardian golem it must be within at levels 1, 2 and 3. |
| `strikeByLevel` | `1.2, 1.4, 1.6` | Golem strike as a multiple of its attack at levels 1, 2 and 3. |
| `maxThrowSpeed` | `1.2` | Fastest throw toward the golem. |
| `lift` | `0.4` | Upward speed of the throw. |
| `strikeTicks` | `20` | Ticks after the throw the golem strikes, about when the mob lands. |
| `strikeReach` | `4` | Blocks from the golem a landed mob must be for the strike. |

### Rune Dirt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rune Dirt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/3-rune-dirt.533a96f7a7d7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: digging sand or gravel with a shovel can turn up a blank rune, which you infuse at the Animus Plinth into a rune for your golems.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.02, 0.04, 0.06` | Chance a sand or gravel dig turns up a blank rune at levels 1, 2 and 3. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Excavation leading Herbalism makes the **Verdant Dredger**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#excavation)

[← Previous](/adapt/mutation-abilities/excavation#golemancy "Clockwork Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#hunter "Feral Dredger")

### Furrow Digger

<div class="adapt-demo">
<video aria-label="First-person demonstration of Furrow Digger" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-herbalism/1-furrow-digger.971dcc050058-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: digging dirt or grass with a shovel turns the dirt under the dug block into farmland, a few blocks per swing. From level 2 each one is planted with seeds, a carrot or a potato from your inventory, and at level 3 the farmland starts watered.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cellsByLevel` | `1, 2, 3` | Cells tilled per swing at levels 1, 2 and 3. |
| `seedLevel` | `2` | Level from which tilled cells are planted from your inventory. |
| `wetLevel` | `3` | Level from which the farmland starts watered. |

### Sifted Seeds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sifted Seeds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-herbalism/2-sifted-seeds.52b2ce8487fa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sifted Seeds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-herbalism/2-sifted-seeds.2df003d02ca6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: digging dirt or grass with a shovel can turn up wheat, beetroot, pumpkin or melon seeds, or an oak or birch sapling.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `luckChance` | `0.1` | Herbalist's Luck chance a dig rolls against, before the level share. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of that chance at levels 1, 2 and 3. |
| `finds` | `"wheat_seeds", "beetroot_seeds", "pumpkin_seeds", "melon_seeds", "oak_sapling", "birch_sapling"` | Seeds and saplings a find can be. |

### Mud Planter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mud Planter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-herbalism/3-mud-planter.8cbfb8f575e1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: digging mud or clay with a shovel can turn up sugar cane, kelp or a lily pad.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mudlarkChance` | `0.25` | Mudlark's bonus roll chance on a mud or clay dig. |
| `shareByLevel` | `0.2, 0.3, 0.4` | Share of those rolls that turn up a plant at levels 1, 2 and 3. |
| `plants` | `"sugar_cane", "kelp", "lily_pad"` | Plants a find can be. |

## Hunter {#hunter .pt-4 .pt-md-0}

Excavation leading Hunter makes the **Feral Dredger**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#excavation)

[← Previous](/adapt/mutation-abilities/excavation#herbalism "Verdant Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#kinetics "Kinetic Dredger")

### Pit Snare

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pit Snare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-hunter/1-pit-snare.7b3353eced0b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pit Snare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-hunter/1-pit-snare.a5348abf8f0d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Dig soft ground with a shovel while a hostile mob is nearby to leave a pit in the hole for a while. The first hostile mob to step into it is rooted (stopped in place) for a moment and glows for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `30, 40, 60` | Ticks a caught hostile is held at levels 1, 2 and 3. |
| `pitsByLevel` | `1, 2, 3` | Most open pits at once at levels 1, 2 and 3. |
| `hostileRadius` | `12` | Blocks around you a hostile must be within for a dig to make a pit. |
| `pitTicks` | `1200` | Ticks a pit stays open before it closes unsprung. |
| `checkTicks` | `5` | Ticks between checks of a pit's cell. |
| `trailTicks` | `200` | Ticks the caught hostile glows as its blood trail. |

### Ground Listener

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ground Listener" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-hunter/2-ground-listener.2faec1a849a6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 3 s.

Passive: digging soft ground with a shovel makes hostile mobs near you that are out of your line of sight glow through walls for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | Blocks around you searched at levels 1, 2 and 3. |
| `glowTicks` | `40` | Ticks a heard mob stays outlined. |
| `maxMarks` | `12` | Most mobs one listen outlines. |

### Mud Clod

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mud Clod" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-hunter/3-mud-clod.895048a5e47b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: Clod Hurler clods (blocks your shovel digs and flings at a hostile mob in sight) made of mud or clay give the mob they hit Slowness and focus stacks. Your next melee hit on that mob within a few seconds spends the stacks for bonus damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slowTicksByLevel` | `20, 40, 60` | Slowness from a mud or clay clod at levels 1, 2 and 3, in ticks. |
| `slowAmplifier` | `1` | Slowness amplifier of the sticking clod. |
| `stacksByLevel` | `1, 1, 2` | Predator Focus stacks a clod puts on its target at levels 1, 2 and 3. |
| `focusPerStack` | `0.15` | Extra melee damage share per stack spent. |
| `focusMillis` | `6000` | Milliseconds the stacks wait for your melee hit. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Excavation leading Kinetics makes the **Kinetic Dredger**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#excavation)

[← Previous](/adapt/mutation-abilities/excavation#hunter "Feral Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#nether "Infernal Dredger")

### Heavy Landing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heavy Landing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/1-heavy-landing.dda10df726ac-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Heavy Landing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/1-heavy-landing.b1a12731ecb9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and right-click with a shovel to launch hostile mobs with Earth Mover's wave or Landshaper's slam, and each one takes extra fall damage when it lands, as if it fell from higher up. From level 2 its landing also throws the hostile mobs around it outward.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fallMultiplierByLevel` | `1.25, 1.5, 2` | Fall damage multiplier on launched mobs at levels 1, 2 and 3. |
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
<video aria-label="Third-person demonstration of Dive Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/3-dive-burrow.8cfe402aa1b6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 24 s, 18 s at levels 1, 2 and 3.

Passive: when you fall from high up onto soft ground such as dirt, sand or gravel, the ground under you is dug out a few blocks deep and you take no fall damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 24000, 18000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `2, 3, 4` | Blocks the landing digs down at levels 1, 2 and 3. |
| `minFallBlocks` | `8` | Least fall height in blocks that counts as a dive. |

## Nether {#nether .pt-4 .pt-md-0}

Excavation leading Nether makes the **Infernal Dredger**. [Swap lead to Nether](/adapt/mutation-abilities/nether#excavation)

[← Previous](/adapt/mutation-abilities/excavation#kinetics "Kinetic Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#pickaxes "Deep Dredger")

### Burning Clods

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burning Clods" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-nether/1-burning-clods.ae7455de392c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: Clod Hurler clods (blocks your shovel digs and flings at a hostile mob in sight) made of soul sand or soul soil set the mob they hit on fire for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fireTicksByLevel` | `40, 60, 80` | Fire on the hit mob at levels 1, 2 and 3, in ticks. |

### Soul Burrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soul Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-nether/2-soul-burrow.f3314e8f1b60-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and dig soul sand or soul soil with a shovel to sink a Landshaper shaft. For a few seconds after, while you stay in the shaft, fire does not hurt you and ghasts cannot target you. Lava still hurts you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lastsMillisByLevel` | `5000, 10000, 15000` | Milliseconds the soul shaft hides you at levels 1, 2 and 3. |

### Ashen Landing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ashen Landing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-nether/3-ashen-landing.4f974c5e0deb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ashen Landing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-nether/3-ashen-landing.930ad43314d7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: you take less fall damage when you land on soul sand, soul soil or a magma block. On soul sand and soul soil this comes on top of Soft Fall's cut (less fall damage on soft ground).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutByLevel` | `0.1, 0.2, 0.3` | Share of the fall damage cut on those blocks at levels 1, 2 and 3. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Excavation leading Pickaxes makes the **Deep Dredger**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#excavation)

[← Previous](/adapt/mutation-abilities/excavation#nether "Infernal Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#ranged "Far-Sighted Dredger")

### Mixed Face

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mixed Face" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-pickaxe/1-mixed-face.b753621485a3-pov.webm" muted loop playsinline controls preload="none"></video>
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
</div>

Second slot. Cooldown: 3 s.

Passive: digging soft ground with a shovel outlines the nearest ores around the dug block through the ground, colored by ore type and seen only by you, for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseRange` | `0` | Ping range in blocks before the level bonus. |
| `extraRangeByLevel` | `4, 6, 8` | Blocks of range at levels 1, 2 and 3; the sweep caps at 8. |
| `maxMarks` | `8` | Most ores one ping outlines. |
| `pulses` | `3` | Times the outline flashes, a second apart. |

### Deep Burrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-pickaxe/3-deep-burrow.dd6f77c006ec-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and dig soft ground with a shovel to sink a Landshaper shaft, and when it reaches stone the pickaxe in your hotbar digs on a few blocks deeper. Each block costs that pickaxe durability, and it stops above lava or a drop.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stoneByLevel` | `2, 3, 4` | Most stone blocks a shaft cuts past its soft ground at levels 1, 2 and 3. |
| `durabilityPerBlock` | `1` | Pickaxe durability spent per stone block. |
| `safeFloorMargin` | `16` | Blocks above the world floor the shaft never cuts below. |

## Ranged {#ranged .pt-4 .pt-md-0}

Excavation leading Ranged makes the **Far-Sighted Dredger**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#excavation)

[← Previous](/adapt/mutation-abilities/excavation#pickaxes "Deep Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#rift "Rifted Dredger")

### Loaded Clods

<div class="adapt-demo">
<video aria-label="First-person demonstration of Loaded Clods" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-ranged/1-loaded-clods.34baf8a7a7a2-pov.webm" muted loop playsinline controls preload="none"></video>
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
</div>

Second slot. No cooldown.

Sneak and right-click with a shovel to launch hostile mobs with Earth Mover's wave or Landshaper's slam, and a few of them get Levitation near the top of the arc, hanging in the air for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hangTicksByLevel` | `20, 30, 40` | Ticks a thrown mob hangs at levels 1, 2 and 3. |
| `mobsByLevel` | `2, 3, 4` | Most mobs of one wave that hang at levels 1, 2 and 3. |
| `apexTicks` | `6` | Ticks after the launch the hang starts, near the top of the arc. |

### Foxhole Draw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Foxhole Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-ranged/3-foxhole-draw.b232bf5c0e7f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and dig soft ground with a shovel to sink a Landshaper shaft. While you stand in it, shots from a bow you did not fully draw fly faster, closer to a full draw, and mobs that cannot see you cannot start targeting you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drawByLevel` | `0.15, 0.25, 0.35` | Share of the missing draw a shot from the shaft makes up at levels 1, 2 and 3. |
| `shaftMillis` | `300000` | Milliseconds a dug shaft counts as your foxhole. |

## Rift {#rift .pt-4 .pt-md-0}

Excavation leading Rift makes the **Rifted Dredger**. [Swap lead to Rift](/adapt/mutation-abilities/rift#excavation)

[← Previous](/adapt/mutation-abilities/excavation#ranged "Far-Sighted Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#seaborne "Tidal Dredger")

### Ender Spoil

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ender Spoil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-rift/1-ender-spoil.0f5686cb850b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Passive: drops from blocks you break with a shovel that do not fit in your inventory go into your ender chest. From level 2, after you sink a deep Landshaper shaft (sneak and dig soft ground with a shovel), sneak at its bottom to teleport back to the top.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blinkLevel` | `2` | Level from which a deep shaft gives a blink back to its top. |
| `blinkDepthByLevel` | `8, 8, 6` | Shaft depth that must be passed for the blink at levels 1, 2 and 3. |
| `blinkMillis` | `120000` | Milliseconds after the dig that the blink waits at the bottom. |

### Sinkhole Clod

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sinkhole Clod" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-rift/2-sinkhole-clod.bdd43cd57806-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 9 s, 6 s at levels 1, 2 and 3.

Passive: when a Clod Hurler clod (a block your shovel digs and flings at a hostile mob in sight) hits a mob, the mob is teleported into the last hole you dug with a shovel, as long as that hole is still open and close enough.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 9000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 24, 32` | Farthest a mob may be from the hole to be pulled in at levels 1, 2 and 3, in blocks. |

### Dirt Ballast

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dirt Ballast" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-rift/3-dirt-ballast.d313015bf1cc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Dirt Ballast" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-rift/3-dirt-ballast.13d7220c0f3b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 min.

Passive: when a hit would kill you and you carry no ender pearl, dirt from your ender chest is used instead: the hit is cancelled and you teleport to safe ground a few blocks away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 60000, 60000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dirtByLevel` | `64, 48, 32` | Dirt from the ender chest one save costs at levels 1, 2 and 3. |
| `blinkBlocks` | `8` | Blocks the blink carries you. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Excavation leading Seaborne makes the **Tidal Dredger**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#excavation)

[← Previous](/adapt/mutation-abilities/excavation#rift "Rifted Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#stealth "Silent Dredger")

### Dry Dig

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dry Dig" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-seaborne/1-dry-dig.f3f7df809d8b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: soft ground you dig with a shovel next to water leaves an air pocket the water cannot flow into for a while, so you can tunnel along a riverbed and breathe. At level 3 sand, gravel, mud and clay dug this way can also turn up treasure.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dryTicksByLevel` | `200, 400, 600` | Ticks the dug cell stays dry at levels 1, 2 and 3. |
| `treasureLevel` | `3` | Level from which dry digs of loose ground roll treasure. |
| `treasureChance` | `0.06` | Chance a dry dig of loose ground rolls treasure. |
| `lootTable` | `"BONE:30:1:2", "FLINT:30:1:2", "CLAY_BALL:15:1:3", "ANGLER_POTTERY_SHERD:6:1:1", "ARMS_UP_POTTERY_SHERD:6:1:1", "SKULL_POTTERY_SHERD:4:1:1", "EMERALD:3:1:1"` | Weighted treasure formatted as MATERIAL:weight:min:max. |

### Silt Cloud

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silt Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-seaborne/2-silt-cloud.922b3d247300-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s.

Passive: digging sand, gravel or mud with a shovel in or next to water stirs up silt that gives Blindness to the hostile mobs around you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blindTicksByLevel` | `40, 60, 80` | Blindness on nearby monsters at levels 1, 2 and 3, in ticks. |
| `radius` | `6` | Blocks around you the silt reaches. |
| `maxTargets` | `8` | Most monsters one cloud blinds. |

### Riverbed Burrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Riverbed Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-seaborne/3-riverbed-burrow.0df7fb169bb8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and dig soft ground with a shovel under water to sink a Landshaper shaft, and chests and barrels around the shaft glow through blocks for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | Blocks around the shaft searched at levels 1, 2 and 3. |
| `maxMarks` | `8` | Most containers marked by one shaft. |
| `markTicks` | `200` | Ticks the marks stay up. |

## Stealth {#stealth .pt-4 .pt-md-0}

Excavation leading Stealth makes the **Silent Dredger**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#excavation)

[← Previous](/adapt/mutation-abilities/excavation#seaborne "Tidal Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#swords "Bladed Dredger")

### Shaft Foxhole

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shaft Foxhole" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-stealth/1-shaft-foxhole.ece8b3501a12-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and dig soft ground with a shovel to sink a Landshaper shaft, then stand at its bottom and start sneaking. After a moment you turn invisible, and mobs hunting you lose track of you and cannot target you. Standing up or leaving the shaft ends it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `meldDelayTicksByLevel` | `40, 20, 0` | Ticks of sneaking at the bottom before you meld at levels 1, 2 and 3. |
| `meldTicks` | `600` | Most ticks one meld lasts while you keep still. |
| `loseRadius` | `16` | Blocks around you in which hunting mobs lose you when you meld. |
| `shaftMillis` | `300000` | Milliseconds a dug shaft counts as your foxhole. |

### Quiet Digging

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiet Digging" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-stealth/2-quiet-digging.679ba05eeea0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quiet Digging" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-stealth/2-quiet-digging.4c2ef9fa67fc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and dig soft ground with a shovel, and for a moment after each dig no mob can start targeting you. Each time you start sneaking you get a few such digs, and mobs already chasing you keep chasing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `digsByLevel` | `4, 8, 16` | Quiet digs per crouch at levels 1, 2 and 3. |
| `quietMillis` | `2000` | Milliseconds after a quiet dig that mobs do not turn on you. |

### Ambush Launch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ambush Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-stealth/3-ambush-launch.a31864ccfa49-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

Sneak and right-click with a shovel to launch hostile mobs with Earth Mover's wave or Landshaper's slam. Each mob that cannot see you when it is hit takes multiplied damage, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `assassinateMultiplier` | `2.3` | Assassinate damage multiplier the ambush draws on. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of that multiplier an ambush launch applies at levels 1, 2 and 3. |
| `maxDamage` | `30` | Most damage one ambushed mob can take from the launch. |

## Swords {#swords .pt-4 .pt-md-0}

Excavation leading Swords makes the **Bladed Dredger**. [Swap lead to Swords](/adapt/mutation-abilities/swords#excavation)

[← Previous](/adapt/mutation-abilities/excavation#stealth "Silent Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#taming "Wild Dredger")

### Barrow Blade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Barrow Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-swords/1-barrow-blade.ff27b7a4aa03-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Barrow Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-swords/1-barrow-blade.181c632d315c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: digging dirt or grass with a shovel can open a grave, raising a zombie or skeleton that attacks you. Killing it with a sword can drop a treasure find and gives your sword hits bonus damage for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `graveChance` | `0.03` | Chance an earthen shovel dig opens a grave. |
| `graveCooldownMillis` | `20000` | Milliseconds between graves for one player. |
| `rollChanceByLevel` | `0.3, 0.5, 0.7` | Chance a sword kill on a grave mob turns up a find at levels 1, 2 and 3. |
| `sharpByLevel` | `1, 2, 3` | Damage the sharpened sword adds per hit at levels 1, 2 and 3. |
| `sharpMillisByLevel` | `60000, 90000, 120000` | Milliseconds the edge lasts at levels 1, 2 and 3. |
| `lootTable` | `"BONE:30:1:2", "FLINT:30:1:2", "CLAY_BALL:15:1:3", "ANGLER_POTTERY_SHERD:6:1:1", "ARMS_UP_POTTERY_SHERD:6:1:1", "SKULL_POTTERY_SHERD:4:1:1", "EMERALD:3:1:1"` | Weighted finds formatted as MATERIAL:weight:min:max. |

### Dirt in the Eyes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dirt in the Eyes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-swords/2-dirt-in-the-eyes.222616b4964a-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="Third-person demonstration of Mud Coated Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-swords/3-mud-coated-edge.94967099fc64-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Dig mud or clay with a shovel to coat your sword, and its next few melee hits poison the target. Each mud or clay dig refills the coat.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsByLevel` | `3, 4, 5` | Sword hits one coat lasts at levels 1, 2 and 3. |
| `poisonTicksByLevel` | `40, 60, 80` | Poison per coated hit at levels 1, 2 and 3, in ticks. |

## Taming {#taming .pt-4 .pt-md-0}

Excavation leading Taming makes the **Wild Dredger**. [Swap lead to Taming](/adapt/mutation-abilities/taming#excavation)

[← Previous](/adapt/mutation-abilities/excavation#swords "Bladed Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#tragoul "Sanguine Dredger")

### Clod Call

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clod Call" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/1-clod-call.6220058aef5f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a Clod Hurler clod (a block your shovel digs and flings at a hostile mob in sight) hits a mob, your nearest pets attack it and it glows for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `markTicksByLevel` | `60, 80, 100` | Ticks the hit mob stays marked at levels 1, 2 and 3. |
| `petsByLevel` | `1, 2, 3` | Pets that answer the mark at levels 1, 2 and 3. |
| `petRadius` | `24` | Blocks around you to look for pets. |

### Graveyard Dogs

<div class="adapt-demo">
<video aria-label="First-person demonstration of Graveyard Dogs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/2-graveyard-dogs.b839985c175a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Graveyard Dogs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/2-graveyard-dogs.9930bb8c136c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: digging dirt or grass with a shovel can open a grave, raising a zombie or skeleton that attacks you, and your nearest pets go for it at once. If a pet kills it, it drops bone loot such as bones, bone meal or a skull.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `graveChance` | `0.03` | Chance an earthen shovel dig opens a grave. |
| `graveCooldownMillis` | `20000` | Milliseconds between graves for one player. |
| `petsByLevel` | `1, 2, 3` | Pets sent at the grave mob at levels 1, 2 and 3. |
| `petRadius` | `24` | Blocks around you to look for pets. |
| `lootTable` | `"BONE:40:1:2", "BONE_MEAL:25:2:4", "ROTTEN_FLESH:20:1:2", "BONE_BLOCK:6:1:1", "SKELETON_SKULL:2:1:1"` | Weighted bone loot formatted as MATERIAL:weight:min:max. |

### Soft Landing Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soft Landing Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/3-soft-landing-pack.9b19ee998c62-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Soft Landing Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/3-soft-landing-pack.41cc65c5e3a6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your pets near you that land on soft ground such as dirt, sand or gravel take less fall damage, a share of what Soft Fall cuts from your own falls.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Soft Fall cut your pets get at levels 1, 2 and 3. |
| `ownerRadius` | `32` | Blocks from you a pet can be and still be covered. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Excavation leading TragOul makes the **Sanguine Dredger**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#excavation)

[← Previous](/adapt/mutation-abilities/excavation#taming "Wild Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#unarmed "Iron-Fisted Dredger")

### Risen Graves

<div class="adapt-demo">
<video aria-label="First-person demonstration of Risen Graves" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/1-risen-graves.f15ff5acc09b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Risen Graves" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/1-risen-graves.89dc433be6dc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: digging dirt or grass with a shovel can open a grave, raising a zombie or skeleton that fights hostile mobs for you and crumbles after a while. It never attacks players or pets, and only a few can be up at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `graveChance` | `0.03` | Chance an earthen shovel dig opens a grave. |
| `graveCooldownMillis` | `20000` | Milliseconds between graves for one player. |
| `lastsTicksByLevel` | `600, 900, 1200` | Ticks a risen grave mob stays before it crumbles at levels 1, 2 and 3. |
| `maxRisen` | `2` | Most risen grave mobs one player can have at once. |
| `huntRadius` | `12` | Blocks around the grave a risen mob looks for prey. |

### Plague Clods

<div class="adapt-demo">
<video aria-label="First-person demonstration of Plague Clods" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/2-plague-clods.19073a72562e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: Clod Hurler clods (blocks your shovel digs and flings at a hostile mob in sight) poison the mob they hit. If it dies while still poisoned, the poison jumps once to the nearest hostile mob.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `poisonTicksByLevel` | `40, 60, 80` | Poison from a clod at levels 1, 2 and 3, in ticks. |
| `jumpRadius` | `4` | Blocks the poison looks for its next host when a poisoned mob dies. |

### Bone Dirt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Dirt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/3-bone-dirt.9a66b9487c9c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Dirt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/3-bone-dirt.86a54015140e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: digging dirt, soul sand or soul soil with a shovel can turn up bones, which Deathless uses to absorb hits and raise skeleton servants.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.15, 0.2` | Chance a dig turns up bones at levels 1, 2 and 3. |
| `bonesByLevel` | `1, 1, 2` | Bones per find at levels 1, 2 and 3. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Excavation leading Unarmed makes the **Iron-Fisted Dredger**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#excavation)

[← Previous](/adapt/mutation-abilities/excavation#tragoul "Sanguine Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#agility "Fleet Artificer")

### Mole Hands

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mole Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/1-mole-hands.b91638b2288e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with nothing in either hand, you dig dirt, grass, sand, gravel, clay and mud almost as fast as with a shovel. From level 2 each such block also breaks a few more around it in the face you dig into, and at level 3 their drops go into your inventory and loose ground can turn up treasure.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shovelSpeedByLevel` | `0.6, 0.8, 1` | Share of an iron shovel's speed bare hands reach at levels 1, 2 and 3. |
| `shovelSpeedMultiplier` | `6` | How much faster an iron shovel digs soft ground than a bare hand. |
| `spreadLevel` | `2` | Level from which a bare-hand dig spreads through the face. |
| `spreadBlocks` | `4` | Most extra blocks one bare-hand dig takes. |
| `lootLevel` | `3` | Level from which bare-hand digs roll treasure and drop into your inventory. |
| `treasureChance` | `0.05` | Chance a bare-hand dig of loose ground rolls treasure at the loot level. |
| `lootTable` | `"BONE:30:1:2", "FLINT:30:1:2", "CLAY_BALL:15:1:3", "ANGLER_POTTERY_SHERD:6:1:1", "ARMS_UP_POTTERY_SHERD:6:1:1", "SKULL_POTTERY_SHERD:4:1:1", "EMERALD:3:1:1"` | Weighted treasure formatted as MATERIAL:weight:min:max. |

### Clod Combo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clod Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/2-clod-combo.6581d6e7b1d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Clod Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/2-clod-combo.8f3218f82f17-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each Clod Hurler clod (a block your shovel digs and flings at a hostile mob in sight) that hits a mob adds a combo stack to it, up to a cap, kept for a few seconds after the last clod. Your next punch on that mob with an empty hand spends them all for bonus damage. Stacks build on one mob at a time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxStacksByLevel` | `2, 3, 4` | Most combo stacks clods build on one mob at levels 1, 2 and 3. |
| `damagePerStack` | `1` | Extra punch damage per stack cashed in. |
| `holdMillis` | `8000` | Milliseconds the stacks wait for your punch after the last clod. |

### Fistful of Dirt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fistful of Dirt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/3-fistful-of-dirt.e38d6eb2976a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fistful of Dirt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/3-fistful-of-dirt.16848b4f628d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Passive: if a mob hits you while you are digging soft ground, your next punch on it with an empty hand, within a few seconds, blinds it for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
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
