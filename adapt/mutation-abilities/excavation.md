---
title: "Mutation Abilities - Excavation"
description: "The abilities of every mutation Excavation leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) Excavation leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When Excavation is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/excavation/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/excavation/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

Excavation leading Agility makes the Fleet Dredger.

### Shaft Spring

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shaft Spring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/1-shaft-spring.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

After Burrow digs a shaft, jump at the bottom within 5 s to shoot back up to the top, one block of lift for each block dug. The landing is cushioned as Roll Landing does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxLiftByLevel` | `6, 9, 12` | Most blocks of lift at levels 1, 2 and 3. |
| `windowMillis` | `5000` | Milliseconds after the dig that a jump still springs. |
| `cushionMillis` | `5000` | Milliseconds after the spring that a fall is cushioned. |

### Digging Stride

<div class="adapt-demo">
<video aria-label="First-person demonstration of Digging Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/2-digging-stride.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Breaking soft blocks in front of you with a shovel while sprinting keeps your sprint and a burst of speed, so you come out of a dune still running.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keptByLevel` | `0.6, 0.8, 1` | Share of the full speed burst a forward dig keeps at levels 1, 2 and 3. |
| `burstTicks` | `30` | Ticks of Speed a forward dig gives at the full share. |

### Ground Heave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ground Heave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/3-ground-heave.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 16 s, 12 s, 10 s at levels 1, 2 and 3.

Aim Earth Mover at the ground under your own feet and it throws you up and forward like a Super Jump. Soft Fall covers the landing if you come down on soft ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `16000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heightByLevel` | `4, 6, 8` | Height of the launch at levels 1, 2 and 3, in blocks. |
| `forwardSpeed` | `0.6` | Forward speed of the launch. |
| `minPitch` | `70` | Least downward look, in degrees, that counts as aiming at your feet. |

## Architect

Excavation leading Architect makes the Stonewrought Dredger.

### Foundation Pour

First slot. No cooldown.

Left-click with Grading Stakes to dig your chalk guide's line or circle and fill it with your off-hand block as a foundation, one block deeper per level.

| Key | Default | What it does |
|---|---|---|
| `blocksAtFirstLevel` | `64` | Most blocks one pour lays at level 1; the depth is the level. |
| `blocksAtTopLevel` | `320` | Most blocks one pour lays at the top level. |
| `durabilityPerBlock` | `1` | Extra shovel durability lost per block dug for a pour. |
| `blocksPerTick` | `8` | Blocks dug or poured per tick, before the server-wide cap. |
| `cooldownMillis` | `0` | Cooldown after a pour starts, in milliseconds. |

### Laddered Burrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Laddered Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/2-laddered-burrow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Burrow shaft is lined with ladders from your inventory up one wall, so you can climb back out. At the top level a trapdoor from your inventory caps the hole.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `laddersByLevel` | `4, 8, 12` | Most ladders placed up one shaft at levels 1, 2 and 3. |
| `trapdoorLevel` | `3` | Level from which a trapdoor from your inventory caps the shaft. |

### Chalked Path

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chalked Path" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/3-chalked-path.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Right-click one of your Chalk Line guides with a shovel and the whole guide is pressed into path blocks at once, each costing shovel durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `16, 32, 64` | Most path blocks one press makes at levels 1, 2 and 3. |
| `durabilityPerBlock` | `1` | Shovel durability per path block. |

## Axes

Excavation leading Axes makes the Cleaving Dredger.

### Root Spade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Root Spade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/1-root-spade.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your shovel digs logs and roots at near axe speed, and from level 2 the dig spreads through the wood around it. Mangrove roots you dig out drop as mangrove logs.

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
<video aria-label="First-person demonstration of Undercut Trunk" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/2-undercut-trunk.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Burrow beside a tree trunk digs out its footing and the tree comes down as if felled by Timberfall, logs into your inventory and the stump left in the pit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxLogsByLevel` | `16, 32, 64` | Most logs one undercut fells at levels 1, 2 and 3. |

### Barbed Clods

<div class="adapt-demo">
<video aria-label="First-person demonstration of Barbed Clods" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/3-barbed-clods.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Clods from Clod Hurler carry splinters. Clod hits strip armor as Sunder stacks, so a few clods soften a mob before you close in.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsPerStackByLevel` | `2, 1, 1` | Clod hits needed for one Sunder stack at levels 1, 2 and 3. |
| `maxStacksByLevel` | `2, 3, 4` | Most Sunder stacks clods can put on one mob at levels 1, 2 and 3. |
| `shredPerStack` | `1.5` | Armor points stripped per stack. |
| `toughnessShredRatio` | `0.5` | Share of the armor shred also taken from armor toughness. |
| `durationTicks` | `120` | Ticks the stacks last after the last clod. |

## Blocking

Excavation leading Blocking makes the Shielded Dredger.

### Trench Counter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trench Counter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/1-trench-counter.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Digging soft ground with a shield in your off hand banks counter stacks. The next Clod Hurler clod spends them all for extra damage and a shove per stack.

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
<video aria-label="First-person demonstration of Grave Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/2-grave-guard.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Earthen digs can open a grave. The first swing its dead makes at you is always caught as a Perfect Guard while your shield is in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `graveChance` | `0.03` | Chance an earthen shovel dig opens a grave. |
| `graveCooldownMillis` | `20000` | Milliseconds between graves for one player. |
| `slowTicksByLevel` | `20, 30, 40` | Ticks the parried mob is slowed at levels 1, 2 and 3. |
| `knockback` | `0.8` | Speed the parry throws the mob back with. |

### Shield Foxhole

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shield Foxhole" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/3-shield-foxhole.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Burrow with a shield in your off hand makes the shaft a foxhole. While you stand in it, shots from above are blocked as if your shield were raised.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lastsMillisByLevel` | `6000, 9000, 12000` | Milliseconds the foxhole holds at levels 1, 2 and 3. |

## Brewing

Excavation leading Brewing makes the Distilled Dredger.

### Potion Clods

<div class="adapt-demo">
<video aria-label="First-person demonstration of Potion Clods" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/1-potion-clods.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

With a splash potion in your off hand, clods from Clod Hurler carry it to what they hit. One potion coats a few clods.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `clodsPerPotionByLevel` | `1, 2, 3` | Clods one splash potion coats at levels 1, 2 and 3. |
| `lengthByLevel` | `0.5, 0.75, 1` | Share of the potion's normal effect length a clod gives at levels 1, 2 and 3. |

### Brewed Spelunker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brewed Spelunker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/2-brewed-spelunker.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Drinking a Night Vision potion burns it as Super-Seeing Spelunker's fuel, and the ores around you stay outlined while it lasts.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `outlineSecondsByLevel` | `10, 20, 30` | Seconds of ore outline at levels 1, 2 and 3. |
| `radius` | `8` | Blocks around you swept for ores; the sweep caps its reads. |
| `maxMarks` | `16` | Most ores outlined at once. |

### Lucky Sieve

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lucky Sieve" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/3-lucky-sieve.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

With a potion you brewed on you, Treasure Hunter rolls more often, and a rare roll can turn up glowstone, nether wart or blaze powder.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `treasureChance` | `0.05` | Base chance a loose soft-ground dig rolls a find, before the level multiplier. |
| `chanceMultiplierByLevel` | `1.25, 1.5, 2` | Find chance multiplier at levels 1, 2 and 3. |
| `brewingShare` | `0.2` | Share of finds that are a brewing ingredient instead of treasure. |
| `brewingFinds` | `"glowstone_dust", "nether_wart", "blaze_powder"` | Brewing ingredients a find can be. |
| `lootTable` | `"BONE:30:1:2", "FLINT:30:1:2", "CLAY_BALL:15:1:3", "ANGLER_POTTERY_SHERD:6:1:1", "ARMS_UP_POTTERY_SHERD:6:1:1", "SKULL_POTTERY_SHERD:4:1:1", "EMERALD:3:1:1"` | Weighted treasure formatted as MATERIAL:weight:min:max. |

## Chronos

Excavation leading Chronos makes the Timeless Dredger.

### Held Gravel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Held Gravel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/1-held-gravel.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sand, gravel and concrete powder next to a block you dig with a shovel hang frozen for a while instead of falling, so you can tunnel under a dune before it caves in.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `40, 80, 120` | Ticks the loose blocks hang at levels 1, 2 and 3. |
| `columnHeight` | `8` | Blocks up each column above and beside the dig that are held. |

### Rooted Launch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rooted Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/2-rooted-launch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Mobs Earth Mover throws come down rooted in place.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rootTicksByLevel` | `20, 30, 40` | Root length on landing at levels 1, 2 and 3, in ticks. |
| `slownessAmplifier` | `6` | Slowness amplifier of the root. |
| `checkTicks` | `2` | Ticks between checks for the thrown mob touching the ground. |
| `maxFallTicks` | `60` | Most ticks to wait for a thrown mob to land before giving up. |

### Unbroken Dig

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unbroken Dig" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/3-unbroken-dig.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Digging with a shovel without a pause keeps building break speed, the way Overtime stretches an effect. A short pause resets it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedPerBlock` | `0.05` | Break speed added per block dug in a row. |
| `maxSpeedByLevel` | `0.2, 0.3, 0.4` | Most break speed the streak adds at levels 1, 2 and 3. |
| `pauseMillis` | `2000` | Milliseconds without a dig that end the streak. |

## Crafting

Excavation leading Crafting makes the Forged Dredger.

### Packed Spoil

<div class="adapt-demo">
<video aria-label="First-person demonstration of Packed Spoil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/1-packed-spoil.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your shovel's drops arrive already worked: four sand as sandstone, four clay balls as clay, mud as packed mud with a wheat from level 2, and gravel sometimes as flint.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mudLevel` | `2` | Level from which mud packs with a wheat from your inventory. |
| `flintOneInByLevel` | `4, 3, 2` | One gravel drop in this many comes out as flint at levels 1, 2 and 3. |

### Masterwork Merge

Second slot. No cooldown.

OMNI T.O.O.L. makes room for more tools, and each merged tool keeps its own Masterwork bonus.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraSlotsByLevel` | `1, 2, 3` | Extra tool slots at levels 1, 2 and 3. |

### Brick Lobber

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brick Lobber" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/3-brick-lobber.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Clod Hurler packs a brick or clay ball from your inventory into a clod's hit. Bricks hit hardest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `brickMultiplierByLevel` | `1.25, 1.5, 1.75` | Clod damage multiplier with a brick at levels 1, 2 and 3. |
| `clayShare` | `0.5` | Share of the brick bonus a clay ball gives. |

## Discovery

Excavation leading Discovery makes the Wayfaring Dredger.

### Dig Site

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dig Site" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-discovery/1-dig-site.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Dirt, sand and gravel you dig near a structure can roll Archaeologist's rewards, sherds included, as if they were suspicious blocks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 16, 32` | Blocks from a structure a dig still counts at levels 1, 2 and 3. |
| `suspiciousChance` | `0.25` | Chance a suspicious block would turn up a reward, before the level share. |
| `shareByLevel` | `0.1, 0.2, 0.3` | Share of that chance a dig gets at levels 1, 2 and 3. |
| `lootTable` | `"BONE:30:1:2", "FLINT:30:1:2", "CLAY_BALL:15:1:3", "ANGLER_POTTERY_SHERD:6:1:1", "ARMS_UP_POTTERY_SHERD:6:1:1", "SKULL_POTTERY_SHERD:4:1:1", "EMERALD:3:1:1"` | Weighted rewards formatted as MATERIAL:weight:min:max. |

### Fossil Find

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fossil Find" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-discovery/2-fossil-find.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Digging soft ground can turn up skulls, bone blocks and pottery sherds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.02, 0.04, 0.06` | Chance a soft-ground dig turns up a fossil at levels 1, 2 and 3. |
| `fossils` | `"skeleton_skull", "bone_block", "skull_pottery_sherd", "archer_pottery_sherd", "prize_pottery_sherd", "danger_pottery_sherd"` | Fossils a find can be. |

### Survey Burrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Survey Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-discovery/3-survey-burrow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 20 s, 15 s at levels 1, 2 and 3.

Burrow near an underground structure and the shaft runs on as a sloping tunnel toward it instead of stopping.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 20000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `6, 10, 16` | Length of the sloping tunnel at levels 1, 2 and 3, in blocks. |
| `chunkRadius` | `3` | Chunks around the shaft searched for structures. |
| `safeFloorMargin` | `16` | Blocks above the world floor the tunnel never cuts below. |

## Enchanting

Excavation leading Enchanting makes the Runic Dredger.

### Buried Library

First slot. No cooldown.

Digging sand, gravel, mud or clay can turn up an enchanted book. Standing in water or rain, as Mudlark counts it, doubles the chance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bookChance` | `0.01` | Chance a loose soft-ground dig turns up a book. |
| `maxBookLevelByLevel` | `1, 2, 3` | Highest enchantment level a found book can carry at levels 1, 2 and 3. |
| `enchantments` | `"efficiency", "unbreaking", "fortune", "protection", "sharpness", "power", "feather_falling", "respiration"` | Enchantments a found book can carry. |

### Enchanted Clods

<div class="adapt-demo">
<video aria-label="First-person demonstration of Enchanted Clods" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-enchanting/2-enchanted-clods.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Clods from Clod Hurler hit harder for each Efficiency level on your shovel.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerLevelByLevel` | `0.5, 0.75, 1` | Damage added per Efficiency level on the shovel at levels 1, 2 and 3. |

### Buried Curse

<div class="adapt-demo">
<video aria-label="First-person demonstration of Buried Curse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-enchanting/3-buried-curse.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Drop a cursed item into a hole you dug and fill it in. After a while it works its way back up cleansed, as Curse Cleansing cleans it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minutesByLevel` | `3, 2, 1` | Minutes an item stays buried at levels 1, 2 and 3. |
| `itemsByLevel` | `1, 2, 3` | Cursed items one filled hole cleanses at levels 1, 2 and 3. |
| `holeMillis` | `120000` | Milliseconds a dug hole stays yours to bury in. |

## Golemancy

Excavation leading Golemancy makes the Clockwork Dredger.

### Spoil Cart

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spoil Cart" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/1-spoil-cart.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Near one of your Gatherer golems, what you dig with a shovel goes to it instead of you and ends up in its home chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | Blocks from the Gatherer golem the dig may be at levels 1, 2 and 3. |

### Pitch to the Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pitch to the Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/2-pitch-to-the-guard.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Earth Mover throws the mobs it launches toward your nearest Guardian golem, which strikes them as they land.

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
<video aria-label="First-person demonstration of Rune Dirt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/3-rune-dirt.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Digging sand and gravel can turn up blank runes for Runic Augments, so digging feeds your workshop.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.02, 0.04, 0.06` | Chance a sand or gravel dig turns up a blank rune at levels 1, 2 and 3. |

## Herbalism

Excavation leading Herbalism makes the Verdant Dredger.

### Furrow Digger

<div class="adapt-demo">
<video aria-label="First-person demonstration of Furrow Digger" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-herbalism/1-furrow-digger.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Shovel digs in dirt and grass leave the floor below as farmland. From level 2 they plant seeds from your inventory as Seed Sower does, and at level 3 the farmland starts watered.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cellsByLevel` | `1, 2, 3` | Cells tilled per swing at levels 1, 2 and 3. |
| `seedLevel` | `2` | Level from which tilled cells are planted from your inventory. |
| `wetLevel` | `3` | Level from which the farmland starts watered. |

### Sifted Seeds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sifted Seeds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-herbalism/2-sifted-seeds.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Breaking grass blocks and dirt with a shovel rolls Herbalist's Luck, as breaking grass does, turning up seeds and saplings.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `luckChance` | `0.1` | Herbalist's Luck chance a dig rolls against, before the level share. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of that chance at levels 1, 2 and 3. |
| `finds` | `"wheat_seeds", "beetroot_seeds", "pumpkin_seeds", "melon_seeds", "oak_sapling", "birch_sapling"` | Seeds and saplings a find can be. |

### Mud Planter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mud Planter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-herbalism/3-mud-planter.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Mudlark rolls on mud and clay can also turn up sugar cane, kelp or a lily pad.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mudlarkChance` | `0.25` | Mudlark's bonus roll chance on a mud or clay dig. |
| `shareByLevel` | `0.2, 0.3, 0.4` | Share of those rolls that turn up a plant at levels 1, 2 and 3. |
| `plants` | `"sugar_cane", "kelp", "lily_pad"` | Plants a find can be. |

## Hunter

Excavation leading Hunter makes the Feral Dredger.

### Pit Snare

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pit Snare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-hunter/1-pit-snare.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A block you dig with a shovel while a hostile is near becomes a pit. The first hostile to step in is held for a moment and glows with a Blood Trail.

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
<video aria-label="First-person demonstration of Ground Listener" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-hunter/2-ground-listener.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 3 s.

Seismic Ping also shows hostile mobs hidden in the rock and caves near you for 2 s.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | Blocks around you searched at levels 1, 2 and 3. |
| `glowTicks` | `40` | Ticks a heard mob stays outlined. |
| `maxMarks` | `12` | Most mobs one listen outlines. |

### Mud Clod

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mud Clod" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-hunter/3-mud-clod.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Clods of mud or clay from Clod Hurler stick to what they hit, slowing it and giving you Predator Focus stacks your next melee hit on it spends.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slowTicksByLevel` | `20, 40, 60` | Slowness from a mud or clay clod at levels 1, 2 and 3, in ticks. |
| `slowAmplifier` | `1` | Slowness amplifier of the sticking clod. |
| `stacksByLevel` | `1, 1, 2` | Predator Focus stacks a clod puts on its target at levels 1, 2 and 3. |
| `focusPerStack` | `0.15` | Extra melee damage share per stack spent. |
| `focusMillis` | `6000` | Milliseconds the stacks wait for your melee hit. |

## Kinetics

Excavation leading Kinetics makes the Kinetic Dredger.

### Heavy Landing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heavy Landing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/1-heavy-landing.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Mobs Earth Mover launches come down hard, taking fall damage as if from higher up. From level 2 they land with a Windburst that throws the mobs around them.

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
<video aria-label="First-person demonstration of Titan Digger" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/2-titan-digger.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

In Mass Shift's Titan form, a shovel dig takes more of the cells around it, and at level 3 it cuts one row deeper.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cellsByLevel` | `5, 7, 8` | Cells around the dug block taken in Titan form at levels 1, 2 and 3. |
| `deeperLevel` | `3` | Level from which the dig also takes the face one row deeper. |
| `durabilityPerBlock` | `1` | Shovel durability spent per extra block. |

### Dive Burrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dive Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/3-dive-burrow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 24 s, 18 s at levels 1, 2 and 3.

A dive into dirt, sand or gravel from 8 or more blocks up digs a shaft where you land and takes the fall damage away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 24000, 18000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `2, 3, 4` | Blocks the landing digs down at levels 1, 2 and 3. |
| `minFallBlocks` | `8` | Least fall height in blocks that counts as a dive. |

## Nether

Excavation leading Nether makes the Infernal Dredger.

### Burning Clods

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burning Clods" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-nether/1-burning-clods.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Clods of soul sand and soul soil from Clod Hurler burn and set what they hit on fire.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fireTicksByLevel` | `40, 60, 80` | Fire on the hit mob at levels 1, 2 and 3, in ticks. |

### Soul Burrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soul Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-nether/2-soul-burrow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Burrowing into soul sand or soul soil hides you in the ground. You take no fire damage there and ghasts lose track of you until you dig out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lastsMillisByLevel` | `5000, 10000, 15000` | Milliseconds the soul shaft hides you at levels 1, 2 and 3. |

### Ashen Landing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ashen Landing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-nether/3-ashen-landing.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Landings on soul sand, soul soil and magma are cut further, on top of what Soft Fall already takes from soul ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutByLevel` | `0.1, 0.2, 0.3` | Share of the fall damage cut on those blocks at levels 1, 2 and 3. |

## Pickaxes

Excavation leading Pickaxes makes the Deep Dredger.

### Mixed Face

First slot. No cooldown.

After Earthshaker bores or Landshaper digs, the rest of the 3 by 3 face, stone and soft ground alike, breaks with the right tool from your hotbar; each level reaches one face deeper.

| Key | Default | What it does |
|---|---|---|
| `depthLevelOffset` | `0` | Levels subtracted from the level to get the face depth; at 0 the depth equals the level. |
| `durabilityPerBlock` | `1` | Extra durability each tool loses per block it breaks for the face. |
| `blocksPerTick` | `8` | Face blocks broken per tick, before the server-wide cap. |
| `delayTicks` | `2` | Ticks after the swing before the rest of the face breaks, once the upgrade has bored or dug. |
| `cooldownMillis` | `0` | Cooldown after a face is cleared, in milliseconds. |

### Deep Ping

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Ping" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-pickaxe/2-deep-ping.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 3 s.

Shovel digs ping the ground around them and color each ore they find the way Quarry Sense does, so you know iron from diamond before you dig.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseRange` | `0` | Ping range in blocks before the level bonus. |
| `extraRangeByLevel` | `4, 6, 8` | Blocks of range at levels 1, 2 and 3; the sweep caps at 8. |
| `maxMarks` | `8` | Most ores one ping outlines. |
| `pulses` | `3` | Times the outline flashes, a second apart. |

### Deep Burrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-pickaxe/3-deep-burrow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Burrow keeps digging when it hits stone, using the pickaxe in your hotbar, so a shaft does not stop at the first rock.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stoneByLevel` | `2, 3, 4` | Most stone blocks a shaft cuts past its soft ground at levels 1, 2 and 3. |
| `durabilityPerBlock` | `1` | Pickaxe durability spent per stone block. |
| `safeFloorMargin` | `16` | Blocks above the world floor the shaft never cuts below. |

## Ranged

Excavation leading Ranged makes the Far-Sighted Dredger.

### Loaded Clods

<div class="adapt-demo">
<video aria-label="First-person demonstration of Loaded Clods" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-ranged/1-loaded-clods.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Clods from Clod Hurler hit like loaded shots: Force Shot's punch, then Pinning Shot's slow from level 2, then a Ricochet Bolt bounce onto the next hostile at level 3.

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
<video aria-label="First-person demonstration of Hanging Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-ranged/2-hanging-launch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Mobs thrown by Earth Mover hang at the top of the arc with Floaters' levitation, so they make easy targets for your bow.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hangTicksByLevel` | `20, 30, 40` | Ticks a thrown mob hangs at levels 1, 2 and 3. |
| `mobsByLevel` | `2, 3, 4` | Most mobs of one wave that hang at levels 1, 2 and 3. |
| `apexTicks` | `6` | Ticks after the launch the hang starts, near the top of the arc. |

### Foxhole Draw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Foxhole Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-ranged/3-foxhole-draw.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Standing in a shaft you dug with Burrow, your shots fly as if drawn further, and they do not give you away to mobs that cannot see you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drawByLevel` | `0.15, 0.25, 0.35` | Share of the missing draw a shot from the shaft makes up at levels 1, 2 and 3. |
| `shaftMillis` | `300000` | Milliseconds a dug shaft counts as your foxhole. |

## Rift

Excavation leading Rift makes the Rifted Dredger.

### Ender Spoil

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ender Spoil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-rift/1-ender-spoil.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

What your shovel digs that does not fit in your inventory goes into your ender chest. From level 2, sneak at the bottom of a deep Burrow shaft for one free blink back to the top.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blinkLevel` | `2` | Level from which a deep shaft gives a blink back to its top. |
| `blinkDepthByLevel` | `8, 8, 6` | Shaft depth that must be passed for the blink at levels 1, 2 and 3. |
| `blinkMillis` | `120000` | Milliseconds after the dig that the blink waits at the bottom. |

### Sinkhole Clod

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sinkhole Clod" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-rift/2-sinkhole-clod.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 9 s, 6 s at levels 1, 2 and 3.

A Clod Hurler clod that hits a mob blinks it back to the hole the clod came out of.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 9000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 24, 32` | Farthest a mob may be from the hole to be pulled in at levels 1, 2 and 3, in blocks. |

### Dirt Ballast

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dirt Ballast" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-rift/3-dirt-ballast.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 min.

With no ender pearl on you, a killing hit spends dirt from your ender chest to blink you clear of it, as Void Skin does with a pearl.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 60000, 60000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dirtByLevel` | `64, 48, 32` | Dirt from the ender chest one save costs at levels 1, 2 and 3. |
| `blinkBlocks` | `8` | Blocks the blink carries you. |

## Seaborne

Excavation leading Seaborne makes the Tidal Dredger.

### Dry Dig

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dry Dig" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-seaborne/1-dry-dig.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Blocks you dig with a shovel under water leave dry air the water cannot fill for a while, so a tunnel carves a breathable passage through a riverbed. Treasure Hunter rolls at level 3.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dryTicksByLevel` | `200, 400, 600` | Ticks the dug cell stays dry at levels 1, 2 and 3. |
| `treasureLevel` | `3` | Level from which dry digs of loose ground roll treasure. |
| `treasureChance` | `0.06` | Chance a dry dig of loose ground rolls treasure. |
| `lootTable` | `"BONE:30:1:2", "FLINT:30:1:2", "CLAY_BALL:15:1:3", "ANGLER_POTTERY_SHERD:6:1:1", "ARMS_UP_POTTERY_SHERD:6:1:1", "SKULL_POTTERY_SHERD:4:1:1", "EMERALD:3:1:1"` | Weighted treasure formatted as MATERIAL:weight:min:max. |

### Silt Cloud

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silt Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-seaborne/2-silt-cloud.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s.

Digging sand or mud under water stirs up silt that blinds nearby monsters, as Ink Veil does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blindTicksByLevel` | `40, 60, 80` | Blindness on nearby monsters at levels 1, 2 and 3, in ticks. |
| `radius` | `6` | Blocks around you the silt reaches. |
| `maxTargets` | `8` | Most monsters one cloud blinds. |

### Riverbed Burrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Riverbed Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-seaborne/3-riverbed-burrow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Burrow under water marks the chests and barrels buried around the shaft for you, as Deep Salvager marks them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | Blocks around the shaft searched at levels 1, 2 and 3. |
| `maxMarks` | `8` | Most containers marked by one shaft. |
| `markTicks` | `200` | Ticks the marks stay up. |

## Stealth

Excavation leading Stealth makes the Silent Dredger.

### Shaft Foxhole

First slot. No cooldown.

While you sneak at the bottom of a Burrow shaft you dug, hunting mobs lose you and you meld into the dark after a moment. Climb out and it ends.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `meldDelayTicksByLevel` | `40, 20, 0` | Ticks of sneaking at the bottom before you meld at levels 1, 2 and 3. |
| `meldTicks` | `600` | Most ticks one meld lasts while you keep still. |
| `loseRadius` | `16` | Blocks around you in which hunting mobs lose you when you meld. |
| `shaftMillis` | `300000` | Milliseconds a dug shaft counts as your foxhole. |

### Quiet Digging

Second slot. No cooldown.

Shovel digs made while you sneak do not draw mobs onto you, for a few digs each time you crouch.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `digsByLevel` | `4, 8, 16` | Quiet digs per crouch at levels 1, 2 and 3. |
| `quietMillis` | `2000` | Milliseconds after a quiet dig that mobs do not turn on you. |

### Ambush Launch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ambush Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-stealth/3-ambush-launch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

Earth Mover used while you are undetected hits every mob it throws with Assassinate's multiplier.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `assassinateMultiplier` | `2.3` | Assassinate damage multiplier the ambush draws on. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of that multiplier an ambush launch applies at levels 1, 2 and 3. |
| `maxDamage` | `30` | Most damage one ambushed mob can take from the launch. |

## Swords

Excavation leading Swords makes the Bladed Dredger.

### Barrow Blade

First slot. No cooldown.

Earthen digs can open a grave. A sword kill on its dead can turn up a Treasure Hunter find and sharpens that sword as a Whetstone Ritual does, without a grindstone.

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
<video aria-label="First-person demonstration of Dirt in the Eyes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-swords/2-dirt-in-the-eyes.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Clod Hurler clods blind what they hit for a moment. Your next sword hit on a blinded creature lands as a focused duel strike, even in a crowd.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blindTicksByLevel` | `20, 30, 40` | Blindness on the hit mob at levels 1, 2 and 3, in ticks. |
| `focusBonus` | `0.3` | Extra damage share of the focused sword hit on a blinded mob. |

### Mud Coated Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mud Coated Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-swords/3-mud-coated-edge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Breaking mud or clay with a shovel coats your sword. Your next few sword hits poison as Poisoned Blade does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsByLevel` | `3, 4, 5` | Sword hits one coat lasts at levels 1, 2 and 3. |
| `poisonTicksByLevel` | `40, 60, 80` | Poison per coated hit at levels 1, 2 and 3, in ticks. |

## Taming

Excavation leading Taming makes the Wild Dredger.

### Clod Call

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clod Call" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/1-clod-call.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A clod thrown by Clod Hurler marks the mob it hits for your pets, as Alpha's Command does, with no bone spent.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `markTicksByLevel` | `60, 80, 100` | Ticks the hit mob stays marked at levels 1, 2 and 3. |
| `petsByLevel` | `1, 2, 3` | Pets that answer the mark at levels 1, 2 and 3. |
| `petRadius` | `24` | Blocks around you to look for pets. |

### Graveyard Dogs

Second slot. No cooldown.

Earthen digs can open a grave, and your pets go for its zombie or skeleton at once. A kill they make there pays Grave Digger's bone loot as if you had made it.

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
<video aria-label="First-person demonstration of Soft Landing Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/3-soft-landing-pack.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Soft Fall covers your pets too, and a pet near you that falls onto dirt, grass, sand or mud takes less damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Soft Fall cut your pets get at levels 1, 2 and 3. |
| `ownerRadius` | `32` | Blocks from you a pet can be and still be covered. |

## TragOul

Excavation leading TragOul makes the Sanguine Dredger.

### Risen Graves

First slot. No cooldown.

Earthen digs can open a grave that rises on your side instead of against you, while you are under your limit of risen dead. It crumbles after a while.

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
<video aria-label="First-person demonstration of Plague Clods" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/2-plague-clods.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Clods from Clod Hurler carry rot. A clod that hits poisons the mob, and if it dies the poison jumps to the nearest hostile, as Plague Bearer spreads it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `poisonTicksByLevel` | `40, 60, 80` | Poison from a clod at levels 1, 2 and 3, in ticks. |
| `jumpRadius` | `4` | Blocks the poison looks for its next host when a poisoned mob dies. |

### Bone Dirt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Dirt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/3-bone-dirt.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Digging dirt, soul sand and soul soil turns up old bones, feeding Marrow Armor and your Skeletal Servants.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.15, 0.2` | Chance a dig turns up bones at levels 1, 2 and 3. |
| `bonesByLevel` | `1, 1, 2` | Bones per find at levels 1, 2 and 3. |

## Unarmed

Excavation leading Unarmed makes the Iron-Fisted Dredger.

### Mole Hands

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mole Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/1-mole-hands.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

With both hands empty, dirt, sand, gravel and clay break at near a shovel's speed. From level 2 the dig spreads through the face around it, and at level 3 it rolls treasure and drops into your inventory.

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
<video aria-label="First-person demonstration of Clod Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/2-clod-combo.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Each Clod Hurler clod that lands on a mob builds a combo stack on it. Your first bare-handed punch on that mob cashes them in, so you open from range and close in built up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxStacksByLevel` | `2, 3, 4` | Most combo stacks clods build on one mob at levels 1, 2 and 3. |
| `damagePerStack` | `1` | Extra punch damage per stack cashed in. |
| `holdMillis` | `8000` | Milliseconds the stacks wait for your punch after the last clod. |

### Fistful of Dirt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fistful of Dirt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/3-fistful-of-dirt.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

If a mob hits you while you dig soft ground, your next punch throws a fistful of dirt in its face and blinds it.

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

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Excavation upgrades](/adapt/upgrades/excavation). Skill: [Excavation](/adapt/20-skill-excavation).
