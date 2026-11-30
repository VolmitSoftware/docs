---
title: "Mutation Abilities - Architect"
description: "The abilities of every mutation Architect leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) Architect leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When Architect is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/architect/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/architect/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

Architect leading Agility makes the Fleet Mason.

### Handhold Masonry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Handhold Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/1-handhold-masonry.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Blocks you placed recently are handholds: a Wall Jump kick off one launches harder, and your own blocks give extra kicks once Wall Jump runs out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `30000, 60000, 120000` | How long a placed block counts as a handhold at levels 1, 2 and 3, in milliseconds. |
| `refillsByLevel` | `1, 2, 3` | Extra kicks your own blocks give per airtime once Wall Jump has none left, at levels 1, 2 and 3. |
| `launchBonusByLevel` | `0.15, 0.25, 0.35` | Share added to each kick off your own block at levels 1, 2 and 3. |
| `launchSpeed` | `0.625` | Upward speed of an extra kick before the bonus, in blocks per tick. |
| `kickedSpeed` | `0.3` | Upward speed above which the kick counts as Wall Jump's own and is only made stronger. |
| `maxLaunchSpeed` | `1.2` | Most upward speed a kick can reach, in blocks per tick. |

### Running Brickbat

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Brickbat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/2-running-brickbat.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Brickbat throws carry your run: a block thrown while Wind Up carries you hits harder the closer you are to top speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `1, 2, 3` | Damage added at full Wind Up speed at levels 1, 2 and 3. |
| `sprintSpeed` | `0.28` | Sprint speed in blocks per tick where the bonus starts. |
| `topSpeed` | `0.42` | Speed in blocks per tick that counts as Wind Up's top speed and gives the full bonus. |

### Demolition Slide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Demolition Slide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/3-demolition-slide.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Slipstream Slide into blocks you placed and they break straight back into your inventory as you pass through.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `3, 6, 10` | Most blocks one slide breaks at levels 1, 2 and 3. |
| `windowMillis` | `300000` | How long a placed block can be slid through, in milliseconds. |
| `reach` | `3` | Blocks ahead of you the slide looks for your blocks. |
| `slideSpeed` | `0.35` | Least ground speed in blocks per tick that counts as a slide. |

## Axes

Architect leading Axes makes the Cleaving Mason.

### Sawyer's Fill

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sawyer&#x27;s Fill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/1-sawyers-fill.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Builder's Wand fill of planks that runs short cuts the matching logs you carry into planks. From level 2 it strips logs for stripped log fills.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `logsByLevel` | `16, 32, 64` | Most logs cut per fill at levels 1, 2 and 3. |

### Log Toss

<div class="adapt-demo">
<video aria-label="First-person demonstration of Log Toss" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/2-log-toss.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Brickbat can throw a log, and it lands like an axe blow, adding damage to what it hits.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `1, 2, 3` | Damage a thrown log adds at levels 1, 2 and 3. |

### Timber Brace

<div class="adapt-demo">
<video aria-label="First-person demonstration of Timber Brace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/3-timber-brace.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Logs you sneak-place over open air grow your Bark Hide, one stack of absorption for every few logs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `logsPerStackByLevel` | `4, 3, 2` | Logs placed per stack at levels 1, 2 and 3. |
| `absorptionPerStack` | `2` | Absorption health each stack gives. |
| `maxStacks` | `2` | Most stacks kept at once. |

## Blocking

Architect leading Blocking makes the Shielded Mason.

### Mirrored Masonry

First slot. No cooldown.

Glass you placed recently can send shots back: a projectile that hits it may fly back at its shooter, and the glass holds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `120000, 300000, 600000` | How long placed glass mirrors shots at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.3, 0.45, 0.6` | Chance per shot to send it back at levels 1, 2 and 3. |
| `minSpeed` | `1.2` | Least speed a sent back shot flies at, in blocks per tick. |

### Gate Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gate Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/2-gate-guard.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3.

Take Bastion Stance and your Redstone Remote pulses its bound block, so planting your shield can slam a gate shut or light a signal.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 32, 64` | Farthest the remote's bound block may be at levels 1, 2 and 3, in blocks. |

### Return Brick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Return Brick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/3-return-brick.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

After your shield blocks a hit, your next Brickbat throw within 3 seconds spends your Counter Guard stacks for damage and knocks its target back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerStackByLevel` | `1, 1.5, 2` | Damage each spent Counter Guard stack adds at levels 1, 2 and 3. |
| `windowMillis` | `3000` | How long after a block the next throw spends the stacks, and how long stacks last between blocks, in milliseconds. |
| `maxStacks` | `5` | Most guard stacks blocked hits build. |
| `knockback` | `0.6` | Knockback speed the returned brick adds, in blocks per tick. |

## Brewing

Architect leading Brewing makes the Distilled Mason.

### Tinctured Mortar

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tinctured Mortar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/1-tinctured-mortar.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak-place blocks with a splash or lingering potion in your off hand and the brew sets into them. Each creature standing on one gets its effect.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `4, 6, 8` | Blocks one potion sets into at levels 1, 2 and 3. |
| `lastsMillisByLevel` | `20000, 40000, 60000` | How long a block keeps the brew at levels 1, 2 and 3, in milliseconds. |
| `refreshMillis` | `2000` | How often creatures on a block get its effect again, in milliseconds. |
| `maxBlocks` | `256` | Most brewed blocks on the server at once. |

### Potion Supply Line

<div class="adapt-demo">
<video aria-label="First-person demonstration of Potion Supply Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/2-potion-supply-line.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Drink or throw the last potion of a kind in your hand and the same brew refills it from your bundles, backpacks and shulker boxes.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `refillsPerMinuteByLevel` | `4, 8, 12` | Most potion refills a minute at levels 1, 2 and 3. |

### Sealed Stillroom

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sealed Stillroom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/3-sealed-stillroom.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A brewing stand inside a room you built yourself, walls, floor and roof, brews faster and its potions last longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `roomSizeByLevel` | `6, 8, 10` | Widest room that counts at levels 1, 2 and 3, in blocks. |
| `fasterByLevel` | `0.15, 0.25, 0.35` | Share faster the stand brews at levels 1, 2 and 3. |
| `durationMultiplier` | `1.25` | Times longer the potions from a sealed room last. |
| `recheckMillis` | `10000` | How long a room found sealed is trusted before it is checked again, in milliseconds. |
| `maxStands` | `256` | Most brewing stands tracked on the server. |

## Chronos

Architect leading Chronos makes the Timeless Mason.

### Build Memory

<div class="adapt-demo">
<video aria-label="First-person demonstration of Build Memory" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/1-build-memory.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Blocks you placed remember themselves. One broken by an explosion, fire or another player comes back after a delay at no cost, so a creeper hole closes by itself.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rememberMillisByLevel` | `300000, 600000, 900000` | How long a placed block is remembered at levels 1, 2 and 3, in milliseconds. |
| `delayMillisByLevel` | `30000, 20000, 15000` | Delay before a lost block comes back at levels 1, 2 and 3, in milliseconds. |
| `blocksPerBlastByLevel` | `16, 32, 64` | Most blocks one blast restores at levels 1, 2 and 3. |

### Delay Fuse

Second slot. Cooldown: 2 s.

Use a Redstone Remote with a clock in your off hand to send its pulse later instead of now. At the top level it pulses again and again for a short run.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `delayMillisByLevel` | `5000, 10000, 20000` | Delay before the pulse at levels 1, 2 and 3, in milliseconds. |
| `repeatsByLevel` | `0, 0, 5` | Extra pulses after the first at levels 1, 2 and 3. |
| `repeatEveryMillis` | `2000` | Time between repeated pulses, in milliseconds. |

### Echo Fill

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Fill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/3-echo-fill.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 4 s.

A Builder's Wand fill echoes: a couple of seconds later the same fill runs again one layer further out, paid from your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 4000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `layersByLevel` | `1, 2, 3` | Echo layers after each fill at levels 1, 2 and 3. |
| `layerDelayMillis` | `2000` | Time between echo layers, in milliseconds. |

## Crafting

Architect leading Crafting makes the Forged Mason.

### Cutting on the Fly

First slot. No cooldown.

When a chalk fill or template build runs short of stairs, slabs, walls or other shapes, more are cut from the base blocks you carry at the stonecutter's or table's yield.

| Key | Default | What it does |
|---|---|---|
| `piecesAtFirstLevel` | `64` | Pieces one build may cut at level 1. |
| `piecesAtTopLevel` | `512` | Pieces one build may cut at the top level. |
| `containerLevel` | `3` | Level from which base blocks are also taken from carried bundles, backpacks and shulker boxes. |
| `stockPerShape` | `16` | Pieces of each shape kept in the inventory while a build runs; keep it at or above the fastest build pace. |
| `maxShapes` | `16` | Most different shapes one build cuts. |
| `previewSeconds` | `30` | Seconds a template preview counts as waiting for its second right-click. |
| `idleTicks` | `3` | Ticks without a running build before cutting stops. |
| `cooldownMillis` | `0` | Cooldown after a build starts cutting, in milliseconds. |

### Recut in Place

<div class="adapt-demo">
<video aria-label="First-person demonstration of Recut in Place" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-crafting/2-recut-in-place.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak-punch a placed stair, slab or wall with a block in hand to swap it for another shape of the same family. A bigger shape takes a slab from you, a smaller one gives one back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |

### Offcut Refund

<div class="adapt-demo">
<video aria-label="First-person demonstration of Offcut Refund" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-crafting/3-offcut-refund.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Mason's Eraser works on your older placements too: stairs, slabs and walls you placed long ago come straight back to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ageMillisByLevel` | `3600000, 21600000, 86400000` | Oldest placement refunded at levels 1, 2 and 3, in milliseconds. |
| `eraserWindowMillis` | `60000` | Age below which Mason's Eraser handles a placement itself, in milliseconds. |

## Discovery

Architect leading Discovery makes the Wayfaring Mason.

### Built Bulwark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Built Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/1-built-bulwark.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Blocks you placed nearby give armor by their hardness. At the top level, standing in a room you built with a roof and four walls gives the most.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hardnessByLevel` | `1.25, 1.5, 2` | How much harder your blocks count at levels 1, 2 and 3. |
| `radiusByLevel` | `6, 7, 8` | Reach in blocks for counting your blocks at levels 1, 2 and 3. |
| `armorPerHardness` | `0.05` | Armor each point of block hardness gives before the level factor. |
| `maxArmor` | `6` | Most armor this gives, also the room bonus. |
| `roomReach` | `6` | How far a wall or roof may be from you to make a room, in blocks. |

### Lookout Tower

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lookout Tower" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/2-lookout-tower.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Stand on top of a tall scaffolding column and Keen Eye looks all the way around you and farther than usual, lighting up hostiles.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heightByLevel` | `12, 10, 8` | Scaffolds tall the column must be at levels 1, 2 and 3. |
| `rangeByLevel` | `36, 48, 60` | How far you see from the tower at levels 1, 2 and 3, in blocks. |
| `glowTicks` | `60` | Ticks a seen hostile stays lit. |
| `maxMarked` | `24` | Most hostiles lit each look. |

### Studied Brickbat

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Brickbat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/3-studied-brickbat.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A Brickbat kill of a species new to your Field Notes drops extra rolls of its loot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraRollsByLevel` | `0.5, 1, 1.5` | Extra loot rolls at levels 1, 2 and 3; a fraction is the chance of one more. |

## Enchanting

Architect leading Enchanting makes the Runic Mason.

### Library Wing

First slot. No cooldown.

Bookshelves you placed near an enchanting table power it, not only the ring two blocks out. It still counts at most 15 shelves.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 12, 16` | How far your shelves may be from the table at levels 1, 2 and 3, in blocks. |

### Lapis Footing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lapis Footing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/2-lapis-footing.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Magic Foundation keeps going past its budget by burning lapis lazuli from your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerLapisByLevel` | `8, 12, 16` | Extra glass blocks per lapis at levels 1, 2 and 3. |
| `lastsMillis` | `10000` | How long each extra glass block stands, in milliseconds. |

### Efficient Eraser

<div class="adapt-demo">
<video aria-label="First-person demonstration of Efficient Eraser" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/3-efficient-eraser.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Mason's Eraser with an Efficiency tool takes back several of your placements at once: the block you hit and the matching ones touching it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `3, 5, 9` | Blocks one hit takes, the one you hit included, at levels 1, 2 and 3. |
| `efficiencyByLevel` | `1, 2, 3` | Efficiency level the tool needs at levels 1, 2 and 3. |
| `windowMillis` | `60000` | How long a placement can be erased this way, in milliseconds. |

## Excavation

Architect leading Excavation makes the Earthen Mason.

### Ground Sourced

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ground Sourced" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/1-ground-sourced.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Placing your last dirt, sand, gravel, clay or mud refills your hand from matching ground nearby, dug with the shovel on your hotbar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `4, 6, 8` | How far from you the ground is searched at levels 1, 2 and 3, in blocks. |
| `blocksPerMinuteByLevel` | `16, 32, 64` | Most blocks dug a minute at levels 1, 2 and 3. |

### Wide Eraser

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wide Eraser" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/2-wide-eraser.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Mason's Eraser on one of your placed blocks also takes the matching placed blocks touching it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraBlocksByLevel` | `2, 4, 8` | Extra touching blocks taken per erase at levels 1, 2 and 3. |
| `windowMillis` | `60000` | How long a placement can be erased this way, in milliseconds. |

### Survey Chalk

<div class="adapt-demo">
<video aria-label="First-person demonstration of Survey Chalk" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/3-survey-chalk.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 2 s.

A Chalk Line guide you finish lights up the ore near its path, so you can plan a road or tunnel around what is in the rock.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 2, 3` | Blocks either side of the guide searched for ore at levels 1, 2 and 3. |
| `shownMillisByLevel` | `10000, 20000, 30000` | How long ore stays lit at levels 1, 2 and 3, in milliseconds. |
| `maxMarkers` | `48` | Most ore blocks lit by one survey. |
| `maxGuideCells` | `96` | Most guide cells searched; longer guides are sampled evenly. |

## Golemancy

Architect leading Golemancy makes the Clockwork Mason.

### Mason's Golem

First slot. No cooldown.

Build a frost, iron or copper golem from blocks you placed and it wakes bound to you. A golem you built takes less damage and is repaired by right clicking it with its body block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageReductionByLevel` | `0.1, 0.15, 0.25` | Share of damage a golem you built ignores at levels 1, 2 and 3. |
| `repairByLevel` | `0.15, 0.25, 0.35` | Share of its health one body block repairs at levels 1, 2 and 3. |
| `buildWindowMillis` | `5000` | How soon after you place the head the golem must form to count as yours, in milliseconds. |

### Golem Stairwell

Second slot. No cooldown.

Your golems ride the Elevators you built toward their home floor, so they can work every floor of your tower.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `8, 16, 24` | Farthest apart two of your elevators can be for a golem ride at levels 1, 2 and 3, in blocks. |
| `golemsByLevel` | `1, 2, 3` | Golems carried per round at levels 1, 2 and 3. |

### Catch Scaffold

<div class="adapt-demo">
<video aria-label="First-person demonstration of Catch Scaffold" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/3-catch-scaffold.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When one of your golems falls 4 blocks or more, or drops toward lava or the void, a scaffold of glass appears under it and holds it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `catchEveryMillisByLevel` | `60000, 40000, 20000` | Time between catches for one golem at levels 1, 2 and 3, in milliseconds. |
| `holdMillisByLevel` | `10000, 15000, 20000` | How long the scaffold holds at levels 1, 2 and 3, in milliseconds. |
| `fallBlocks` | `4` | Fall height in blocks that counts as a fall worth catching. |

## Herbalism

Architect leading Herbalism makes the Verdant Mason.

### Garden Wand

<div class="adapt-demo">
<video aria-label="First-person demonstration of Garden Wand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/1-garden-wand.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Builder's Wand also plants. Aim at farmland, grass or dirt with seeds, saplings or flowers in hand and the wand fills the flat ground, one item per spot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spotsByLevel` | `9, 25, 49` | Most spots one fill plants at levels 1, 2 and 3. |

### Bramble Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bramble Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/2-bramble-throw.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 3 s, 2.5 s, 2 s at levels 1, 2 and 3.

With Brickbat, sweet berries and cobwebs can be thrown. The throw plants a berry bush or a web at the creature's feet, holding it in place.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 2500, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdMillisByLevel` | `2000, 3000, 4000` | How long the planted bush or web holds at levels 1, 2 and 3, in milliseconds. |
| `throwSpeed` | `1.4` | Throw speed in blocks per tick. |

### Hand Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hand Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/3-hand-pick.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

With an empty hand or a non-tool, breaking leaves, grass, ferns, vines and other plants drops them whole, so you can gather plants without shears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |

## Hunter

Architect leading Hunter makes the Feral Mason.

### Pitfall Scaffolds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pitfall Scaffolds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-hunter/1-pitfall-scaffolds.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Scaffolds you sneak-place give way under hostile mobs. The mob drops through and is held as if caught in a snare, and the scaffold comes back to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdMillisByLevel` | `1500, 2000, 3000` | How long a fallen mob is held at levels 1, 2 and 3, in milliseconds. |
| `armedByLevel` | `3, 4, 5` | Most armed scaffolds you keep at once at levels 1, 2 and 3. |
| `holdAmplifier` | `6` | Slowness amplifier that holds the fallen mob, as a snare root. |

### Snare Fence

Second slot. No cooldown.

Set a Hunter's Snare with Builder's Wand ready and a line of snares is laid ahead of you from your inventory, each armed as if set by hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `snaresByLevel` | `3, 5, 8` | Most snares one line lays, the one you set included, at levels 1, 2 and 3. |
| `spacing` | `2` | Blocks between snares in a line. |

### Stoning the Quarry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stoning the Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-hunter/3-stoning-the-quarry.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Brickbat hits build Predator Focus on their target and mark it with Blood Trail, so you can wear down prey before you close in.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `2, 3, 4` | Most focus stacks bricks build on one target at levels 1, 2 and 3. |
| `perStackBonus` | `0.1` | Damage share each focus stack adds to the next brick. |
| `decayMillis` | `6000` | How long focus lasts between hits, in milliseconds. |
| `markTicks` | `100` | Ticks a brick-wounded mob stays marked with Blood Trail. |

## Kinetics

Architect leading Kinetics makes the Kinetic Mason.

### Bounce Pad

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bounce Pad" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/1-bounce-pad.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Magic Foundation glass bounces you like slime and takes the fall. From level 2, mobs bounce too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bounceByLevel` | `0.6, 0.8, 1` | Share of the fall height bounced back at levels 1, 2 and 3. |
| `mobReach` | `16` | How near you a mob must land on glass to bounce, in blocks. |
| `maxSpeed` | `2.5` | Most upward speed a bounce gives, in blocks per tick. |

### Momentum Brick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Momentum Brick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/2-momentum-brick.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Brickbat thrown while you move fast hits harder, the faster the harder. Standing throws are unchanged.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedPerDamageByLevel` | `2, 1.5, 1` | Blocks a second of your speed per point of damage at levels 1, 2 and 3. |
| `maxDamageByLevel` | `3, 4, 5` | Most damage speed adds at levels 1, 2 and 3. |

### Braced Block

Third slot. No cooldown.

For a few seconds after a landed mace smash, the blocks you place are braced: explosions and pistons cannot move them for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `2, 3, 4` | Blocks braced after a smash at levels 1, 2 and 3. |
| `bracedMillisByLevel` | `20000, 30000, 40000` | How long a braced block holds at levels 1, 2 and 3, in milliseconds. |
| `windowMillis` | `3000` | How long after a smash placed blocks are braced, in milliseconds. |

## Nether

Architect leading Nether makes the Infernal Mason.

### Lava Footing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Footing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/1-lava-footing.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Magic Foundation over lava lays smooth basalt drawn from the lava itself, and you never catch fire standing on it. It melts back after you step off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `8, 16, 24` | Most basalt blocks laid per foundation use at levels 1, 2 and 3. |
| `meltMillis` | `20000` | How long after you step off the basalt melts back, in milliseconds. |

### Magma Brick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Magma Brick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/2-magma-brick.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Brickbat can throw magma blocks and netherrack. Magma sets what it hits alight, and netherrack lights a small fire where it lands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `burnMillisByLevel` | `2000, 3000, 4000` | How long a magma hit burns at levels 1, 2 and 3, in milliseconds. |

### Ghast Bulwark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ghast Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/3-ghast-bulwark.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Ghast Ward softens a fireball aimed at you, blocks you place in the next 2 seconds are blast proof for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `4, 6, 9` | Most blocks set blast proof per fireball at levels 1, 2 and 3. |
| `proofMillisByLevel` | `10000, 15000, 20000` | How long the blocks stay blast proof at levels 1, 2 and 3, in milliseconds. |
| `windowMillis` | `2000` | How long after the fireball your placements count, in milliseconds. |

## Pickaxes

Architect leading Pickaxes makes the Deep Mason.

### Face Carver

<div class="adapt-demo">
<video aria-label="First-person demonstration of Face Carver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-pickaxe/1-face-carver.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Hold a pickaxe in your off hand and Builder's Wand works in reverse: swing at a face of the block you hold and it is mined one block deep, drops to your inventory, Autosmelt applied.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `4, 9, 16` | Most blocks one carve mines at levels 1, 2 and 3. |
| `durabilityByLevel` | `2, 2, 1` | Pickaxe durability spent per block at levels 1, 2 and 3. |

### Cobble Foundation

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cobble Foundation" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-pickaxe/2-cobble-foundation.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Magic Foundation lays cobblestone or cobbled deepslate from your inventory before its glass, a real floor that costs none of its budget.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `8, 16, 32` | Most stone blocks laid per foundation use at levels 1, 2 and 3. |

### Kiln Eraser

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kiln Eraser" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-pickaxe/3-kiln-eraser.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Mason's Eraser with a pickaxe in hand gives your placed sand back as glass, cobblestone as stone and clay as terracotta.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerMinuteByLevel` | `16, 32, 64` | Most blocks fired a minute at levels 1, 2 and 3. |
| `windowMillis` | `60000` | How long a placement counts for the kiln, in milliseconds; keep it near Mason's Eraser's window. |

## Ranged

Architect leading Ranged makes the Far-Sighted Mason.

### Masonry Bolt

First slot. Cooldown: 3 s, 2 s, 1 s at levels 1, 2 and 3.

With a placeable block in your off hand, a fully drawn bow fires the block instead of an arrow, and it is placed where it lands if you could build there.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 2000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `20, 30, 40` | Farthest a fired block can be placed at levels 1, 2 and 3, in blocks. |
| `fullDraw` | `0.95` | Least bow draw, 0 to 1, that fires a block. |

### Arrow Slit

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrow Slit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-ranged/2-arrow-slit.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Shots you fire through a one block gap in a wall you built hit harder and show their path.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageBonusByLevel` | `0.15, 0.25, 0.35` | Damage added to a shot through a slit at levels 1, 2 and 3. |
| `reach` | `2` | How far from the bow the slit may be, in blocks. |
| `pathLength` | `16` | Length of the shown shot path, in blocks. |

### Signal Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Signal Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-ranged/3-signal-arrow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 s.

An arrow that hits a target block you placed fires your Redstone Remotes, so a shot can open a far gate or start a machine.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `32, 64, 96` | Farthest a remote's bound block may be from you at levels 1, 2 and 3, in blocks. |
| `remotesByLevel` | `1, 2, 3` | Most remotes one hit fires at levels 1, 2 and 3. |

## Rift

Architect leading Rift makes the Rifted Mason.

### Far Elevator

<div class="adapt-demo">
<video aria-label="First-person demonstration of Far Elevator" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/1-far-elevator.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 2 s.

Your two newest Elevators that do not share a column link, however far apart, and sneaking on one blinks you to the other, keeping your facing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `32, 64, 128` | Farthest apart a linked pair can be at levels 1, 2 and 3, in blocks. |

### Pocket Wand

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Wand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/2-pocket-wand.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

When Builder's Wand is short of the block you fill with, it tops up your hand from the same stack in your ender chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `16, 32, 64` | Most blocks pulled from the ender chest per fill at levels 1, 2 and 3. |

### Rift Placement

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Placement" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/3-rift-placement.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

With an ender pearl in your off hand, placing a block while you look at a face beyond your reach puts it there through a small rift.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `12, 16, 20` | Farthest a rift placement reaches at levels 1, 2 and 3, in blocks. |
| `blocksPerPearlByLevel` | `16, 32, 64` | Blocks placed per ender pearl at levels 1, 2 and 3. |

## Seaborne

Architect leading Seaborne makes the Tidal Mason.

### Dry Caisson

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dry Caisson" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/1-dry-caisson.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 30 s, 20 s, 10 s at levels 1, 2 and 3.

A Builder's Wand fill underwater pumps out the water it closes in around you, so a sealed box becomes a dry room. From level 2 you dig faster inside.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 20000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `waterByLevel` | `24, 48, 64` | Most water blocks pumped out at levels 1, 2 and 3; a bigger body of water is left alone. |
| `settleTicks` | `20` | Ticks after the fill before the room is pumped, so the wand can finish. |
| `hasteTicks` | `400` | Ticks of Turtle Miner's haste given inside the dried room from level 2. |

### Breathing Scaffold

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breathing Scaffold" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/2-breathing-scaffold.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A scaffold you sneak-place underwater holds a pocket of air. Swimming next to one refills your air a little at a time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bubblesByLevel` | `1, 2, 3` | Air bubbles refilled each second at levels 1, 2 and 3. |
| `pocketsByLevel` | `2, 3, 4` | Most air pockets at once at levels 1, 2 and 3. |
| `lastsMillis` | `120000` | How long a pocket holds air, in milliseconds. |
| `reach` | `2` | How near a pocket you must swim, in blocks. |

### Sea Elevator

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sea Elevator" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/3-sea-elevator.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

An Elevator ride through water ends with a full air bar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `waterByLevel` | `16, 24, 32` | Longest water ride that refills your air at levels 1, 2 and 3, in blocks. |

## Stealth

Architect leading Stealth makes the Silent Mason.

### Hide Wall

First slot. Cooldown: 15 s, 12 s, 9 s at levels 1, 2 and 3.

A block you sneak-place between yourself and a mob hunting you breaks its sight: it loses you, and your first hit on it lands as from hiding.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 9000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hiddenMillisByLevel` | `1000, 2000, 3000` | How long the mob cannot find you again at levels 1, 2 and 3, in milliseconds. |
| `hiddenHitBonus` | `0.5` | Share added to your first hit on a mob that lost you. |
| `reach` | `16` | How far from you hunting mobs are checked, in blocks. |

### Mortar Dust

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mortar Dust" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/2-mortar-dust.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Erasing one of your blocks with Mason's Eraser leaves a puff of mortar dust. Mobs inside it that were after you lose you and cannot target you again until it settles, as if a Smoke Pellet had hit them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lostMillisByLevel` | `2000, 3000, 4000` | How long a mob in the dust cannot target you again at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2.5, 3.5, 4.5` | Blocks around the erased block the dust reaches at levels 1, 2 and 3. |
| `mostMobs` | `8` | Most mobs one puff of dust can catch. |
| `windowMillis` | `60000` | How long a placement counts as yours to erase, in milliseconds. Keep it near Mason's Eraser's window. |

### Thrown Distraction

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thrown Distraction" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/3-thrown-distraction.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A Brickbat that lands without hitting anything makes a noise where it falls, and nearby hostiles not after you walk over to look.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lureByLevel` | `6, 8, 10` | How far the noise lures hostiles at levels 1, 2 and 3, in blocks. |
| `maxLured` | `8` | Most hostiles one throw lures. |

## Swords

Architect leading Swords makes the Bladed Mason.

### Sharp Masonry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sharp Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/1-sharp-masonry.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Blocks you throw with Brickbat bleed what they hit. A thrown glass block shatters and bleeds every creature near it too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bleedMillisByLevel` | `1000, 2000, 3000` | How long the bleed lasts at levels 1, 2 and 3, in milliseconds. |
| `shatterRadiusByLevel` | `1, 1.5, 2` | How far glass shatters at levels 1, 2 and 3, in blocks. |
| `damagePerProc` | `0.5` | Damage each half second of bleeding. |

### High Ground

<div class="adapt-demo">
<video aria-label="First-person demonstration of High Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/2-high-ground.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3.

From a pillar you sneak-placed, your sword hits on mobs below you land as falling cyclone swings, hitting harder and cutting the mobs around.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.3, 0.4, 0.5` | Share added to a hit from your pillar at levels 1, 2 and 3. |
| `heightAbove` | `2` | How far below you the target must be, in blocks. |
| `sweepShare` | `0.4` | Share of the hit dealt to each mob around the target. |
| `sweepRadius` | `2.5` | Blocks around the target the swing cuts. |

### Iron Bar Pikes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Bar Pikes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/3-iron-bar-pikes.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Iron bars you place cut any hostile pushed or walking into them, with a short bleed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `2, 3, 4` | Damage a cut deals at levels 1, 2 and 3. |
| `bleedMillis` | `2000` | How long the bleed after a cut lasts, in milliseconds. |
| `bleedPerProc` | `0.5` | Damage each half second of bleeding. |
| `perMobMillis` | `3000` | Time before the same mob can be cut again, in milliseconds. |
| `maxBarsChecked` | `64` | Most of your newest bars checked each round. |

## Taming

Architect leading Taming makes the Wild Mason.

### Hod Carrier

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hod Carrier" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/1-hod-carrier.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s.

When Supply Line has nothing left to refill your last block, your nearest donkey, mule or llama walks over so you can restock from its packs. Chested animals answer first.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 16, 24` | Blocks to the farthest pack animal that answers at levels 1, 2 and 3. |
| `besideDistance` | `3` | Blocks within which an animal already counts as beside you, so none is called. |
| `walkSpeed` | `1.3` | Walking speed of the called animal, as a pathfinding multiplier. |
| `waitTicks` | `3` | Ticks to wait after the placement, so Supply Line refills first. Keep it above Supply Line's 1 tick. |

### Kennel Yard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kennel Yard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/2-kennel-yard.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Pets sitting near a bed you placed heal over time while you are away, and they stand up with Speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `1, 2, 3` | Health each resting pet regains per round at levels 1, 2 and 3. |
| `speedMillisByLevel` | `10000, 20000, 30000` | Speed a pet gets on standing up at levels 1, 2 and 3, in milliseconds. |
| `healEveryMillis` | `5000` | Time between healing rounds, in milliseconds. |
| `radius` | `6` | Blocks around the bed a pet may sit. |
| `awayDistance` | `24` | Blocks from the bed you must be for it to count as away. |

### Chalk Leash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chalk Leash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/3-chalk-leash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your standing pets inside a Chalk Line circle you drew stay inside it and go after hostiles that cross the line.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `diameterByLevel` | `6, 10, 16` | Widest circle that holds pets at levels 1, 2 and 3, in blocks across. |
| `strayReach` | `12` | How far outside the circle a stray pet is still brought back, in blocks. |

## TragOul

Architect leading TragOul makes the Sanguine Mason.

### Thorned Masonry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thorned Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/1-thorned-masonry.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Blocks you placed recently carry thorns. A hostile touching one takes damage every second, and you heal part of what it loses.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `30000, 45000, 60000` | How long a placed block carries thorns at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `1, 1.5, 2` | Damage a second to a touching hostile at levels 1, 2 and 3. |
| `healShareByLevel` | `0.25, 0.4, 0.5` | Share of the damage you heal at levels 1, 2 and 3. |
| `maxBlocksChecked` | `48` | Most of your newest blocks checked each second. |

### Marrow Masonry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marrow Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/2-marrow-masonry.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

When Magic Foundation runs out and leaves you over the drop, it keeps going on your health and lays bone blocks instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerHealthByLevel` | `4, 6, 8` | Bone blocks laid for each point of health at levels 1, 2 and 3. |
| `stopHeartsByLevel` | `3, 2, 1` | Hearts left at which it stops at levels 1, 2 and 3. |

### Splintering Brick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splintering Brick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/3-splintering-brick.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A Brickbat block that hits a creature splinters, and part of the hit is shared with the hostiles around it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mobsByLevel` | `2, 3, 4` | Most nearby hostiles sharing the hit at levels 1, 2 and 3. |
| `damageByLevel` | `1, 1.5, 2` | Damage added to each shared splinter at levels 1, 2 and 3. |
| `sharedRatio` | `0.3` | Share of the brick's own hit each splinter carries. |
| `radius` | `4` | Blocks around the struck creature splinters reach. |

## Unarmed

Architect leading Unarmed makes the Iron-Fisted Mason.

### Knuckle Eraser

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knuckle Eraser" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/1-knuckle-eraser.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Blocks you placed recently break in one sneaking punch without a tool and go back to your inventory, and clearing them builds Combo Chain stacks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerStackByLevel` | `4, 3, 2` | Blocks cleared per Combo Chain stack at levels 1, 2 and 3. |
| `maxStacksByLevel` | `3, 4, 5` | Most stacks clearing can build at levels 1, 2 and 3. |
| `windowMillis` | `120000` | How long a placement can be punched out, in milliseconds. |

### Brick Fists

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brick Fists" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/2-brick-fists.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Brickbat hits count as punches for Combo Chain and carry Pressure Point's Slowness. A stack of cobblestone becomes ranged knuckles.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pressureEveryByLevel` | `3, 2, 1` | Brickbat hits per Pressure Point Slowness at levels 1, 2 and 3. |
| `maxSlownessAmplifier` | `2` | Highest Slowness amplifier brick hits stack to. |
| `slownessTicks` | `60` | Ticks the Slowness lasts. |

### Hand Chisel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hand Chisel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/3-hand-chisel.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Punch a stone block you placed and it turns into its next stonecutter shape in place: stone to bricks, bricks to chiseled, and so on.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stepsByLevel` | `1, 2, 3` | Shapes deep a punched block can go from what you placed at levels 1, 2 and 3. |

## Fuel

An upgrade that overcharges with Architect's Fuel takes 4 blocks from your hand. The settings are in `adaptations/adapt/architect/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `amount` | `4` | Blocks taken from the held stack per use. |

## See also

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Architect upgrades](/adapt/upgrades/architect). Skill: [Architect](/adapt/12-skill-architect).
