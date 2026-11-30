---
title: "Mutation Abilities - Pickaxes"
description: "The abilities of every mutation Pickaxes leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) Pickaxes leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When Pickaxes is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/pickaxe/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/pickaxe/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

Pickaxes leading Agility makes the Fleet Delver.

### Chimney Climb

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chimney Climb" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/1-chimney-climb.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Mine the block above you while clinging to the shaft wall with Wall Jump and you are lifted a block, so a vertical shaft becomes a ladder you cut as you climb.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `liftsByLevel` | `4, 6, 8` | Lifts given during one climb at levels 1, 2 and 3. |
| `lift` | `0.42` | Upward speed of each lift. |

### Ore Rush

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ore Rush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/2-ore-rush.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Each ore Veinminer breaks banks Wind Up steps. Start sprinting within 5 seconds and they send you running out of the mine.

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
<video aria-label="First-person demonstration of Seam Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/3-seam-leap.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Ore Chisel's right click on an ore out of reach pulls you up to it and holds you against the face, so you can chisel a high seam without building up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `5, 7, 9` | Blocks to the ore you can leap at levels 1, 2 and 3. |
| `nearReach` | `3` | Blocks within which an ore counts as in reach and is left to Ore Chisel alone. |
| `speedPerBlock` | `0.25` | Pull speed per block of distance. |
| `maxSpeed` | `2` | Highest pull speed. |
| `lift` | `0.2` | Extra upward speed so the pull clears the floor. |
| `holdTicks` | `40` | Ticks you hang at the face on arrival. |

## Architect

Pickaxes leading Architect makes the Stonewrought Delver.

### Tunnel Builder

First slot. No cooldown.

While Earthshaker bores a level tunnel, the stone around it becomes your off-hand block, floor first, then walls, then ceiling, with a torch from your inventory every 8 blocks.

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

Second slot. No cooldown.

Sneak-mine stone on one of your Chalk Line guides and Tunnel Bore runs along the guide, cutting a marked line or curve as one passage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `4, 8, 12` | Guide blocks bored by one swing at levels 1, 2 and 3. |
| `durabilityPerBlock` | `1` | Pickaxe durability spent per guide block bored. |

### Backfill Vein

<div class="adapt-demo">
<video aria-label="First-person demonstration of Backfill Vein" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-architect/3-backfill-vein.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

After Veinminer clears a vein, the holes it left are filled with cobblestone or cobbled deepslate from your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holesByLevel` | `8, 16, 32` | Holes filled after one vein at levels 1, 2 and 3. |
| `maxTracked` | `64` | Most holes remembered from one vein. |

## Axes

Pickaxes leading Axes makes the Cleaving Delver.

### Bark Chisel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bark Chisel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/1-bark-chisel.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Ore Chisel works on logs: right-click a log with your pickaxe to chip off a plank and a stick while the log stays put, until its chips are spent. With Bark Hide, chips harden your skin.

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
<video aria-label="First-person demonstration of Mineshaft Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/2-mineshaft-bore.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Tunnel Bore clears planks and fences, then rails and cobwebs, so an old mineshaft opens up as you bore through it. The wood comes to your inventory and chests are left standing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `railsLevel` | `2` | Level from which rails and cobwebs are cleared too. |

### Hafted Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hafted Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/3-hafted-pick.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your pickaxe swings like an axe at cave pests: a hit on a silverfish, cave spider or endermite also strikes the ones beside it in Cleave's cone.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.3, 0.45, 0.6` | Share of the hit dealt to each other pest at levels 1, 2 and 3. |
| `targetsByLevel` | `1, 2, 3` | Other pests struck per hit at levels 1, 2 and 3. |
| `radius` | `3` | Blocks around the target that other pests are struck within. |
| `halfArcDegrees` | `60` | Half the width of the cone in degrees. |

## Blocking

Pickaxes leading Blocking makes the Shielded Delver.

### Miner's Bulwark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Miner&#x27;s Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-blocking/1-miners-bulwark.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you Tunnel Bore with a shield in your off hand, hits from behind are partly caught by the shield. Each face you bore puts durability back on that shield.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reductionByLevel` | `0.4, 0.6, 0.8` | Share of each hit from behind the shield catches at levels 1, 2 and 3. |
| `repairPerFaceByLevel` | `1, 1, 2` | Shield durability restored per bored face at levels 1, 2 and 3. |
| `guardMillis` | `3000` | Milliseconds after a bored face that the shield keeps guarding your back. |

### Shield Prop

Second slot. No cooldown.

Gravel and sand that fall onto you while you mine land on the shield in your off hand and drop as items instead of burying you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `catchesPerMinuteByLevel` | `4, 8, 16` | Falling blocks caught per minute at levels 1, 2 and 3. |

### Stone Steady

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Steady" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-blocking/3-stone-steady.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While you have 2 or more Stone Skin stacks, an axe hit that disables your shield takes it out for less time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shorterTicksByLevel` | `20, 40, 60` | Ticks taken off the shield cooldown at levels 1, 2 and 3. |
| `minimumStacks` | `2` | Stone Skin stacks needed. |

## Brewing

Pickaxes leading Brewing makes the Distilled Delver.

### Bottled Vein

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Vein" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/1-bottled-vein.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Each ore Veinminer breaks adds time to the helpful potion effects on you, up to the length they had when first seen.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksPerOreByLevel` | `20, 40, 60` | Ticks added to each helpful effect per ore at levels 1, 2 and 3. |

### Tempered Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tempered Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/2-tempered-draught.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 min.

Drink a potion with a pickaxe in your other hand and Repair Rhythm restores the pickaxe by a set amount.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 60000, 60000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairByLevel` | `20, 35, 50` | Durability restored per drink at levels 1, 2 and 3. |

### Blazing Smelt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blazing Smelt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/3-blazing-smelt.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Carrying blaze powder raises Autosmelt's extra ingot chance, burning one powder for every few ores smelted this way.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraChanceByLevel` | `0.05, 0.1, 0.15` | Chance of one extra ingot per smelted ore at levels 1, 2 and 3. |
| `oresPerPowder` | `16` | Ores smelted with the bonus for each blaze powder burned. |

## Chronos

Pickaxes leading Chronos makes the Timeless Delver.

### Rewound Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rewound Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/1-rewound-pick.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 min, 15 min, 10 min at levels 1, 2 and 3.

When Unbreakable Pact catches your pickaxe at 1 durability, time winds it back and restores the wear it took recently.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1200000, 900000, 600000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `30000, 60000, 120000` | How far back the wound back wear reaches at levels 1, 2 and 3, in milliseconds. |

### Stone Debt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/2-stone-debt.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While Stone Skin stacks are up, Borrowed Time defers more of each hit you take and pays it back over a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `deferByLevel` | `0.1, 0.15, 0.2` | Extra share of each hit deferred at levels 1, 2 and 3. |
| `pulses` | `5` | One second pulses the deferred share is paid back over. |
| `minimumDamage` | `1` | Smallest hit that is deferred. |

### Lasting Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lasting Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/3-lasting-survey.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Quarry Sense outlines stay up longer, and walking back to a spot you scanned shows its outlines again without a new scan.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseGlowTicks` | `120` | Ticks an outline lasts before the level factor. |
| `glowFactorByLevel` | `2, 3, 4` | How many times the base outline time they last at levels 1, 2 and 3. |
| `memoryMillisByLevel` | `120000, 240000, 360000` | How long a scanned spot is remembered at levels 1, 2 and 3, in milliseconds. |
| `returnRadius` | `3` | Blocks around the scanned spot that count as returning to it. |
| `radius` | `16` | Radius of the remembered scan in blocks. |
| `maxOres` | `16` | Most ores remembered per scan. |

## Crafting

Pickaxes leading Crafting makes the Forged Delver.

### Vein to Block

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vein to Block" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/1-vein-to-block.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Ore a Veinminer run brings in arrives compacted: every 9 ingots, gems or dust become a storage block in your inventory, and each block pays experience.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `experiencePerBlockByLevel` | `2, 3, 4` | Experience paid per storage block made at levels 1, 2 and 3. |

### Maker Mending

<div class="adapt-demo">
<video aria-label="First-person demonstration of Maker Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/2-maker-mending.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Repair Rhythm procs also mend the tool or armor piece held in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairByLevel` | `2, 3, 4` | Durability restored to the off-hand item per repair at levels 1, 2 and 3. |

### Field Mend

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/3-field-mend.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Unbreakable Pact stops your pickaxe at 1 durability, it patches itself with an ingot or gem of its material from your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairByLevel` | `25, 40, 60` | Durability restored per ingot or gem at levels 1, 2 and 3. |

## Discovery

Pickaxes leading Discovery makes the Wayfaring Delver.

### Seam Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seam Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-discovery/1-seam-survey.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Quarry Sense scan also outlines geodes, then mineshafts and dungeons, then other buried structures, inside part of its radius.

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
<video aria-label="First-person demonstration of Polished Relic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-discovery/2-polished-relic.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Heads and skulls you break free with Trophy Polish come out appraised and pay a Relic Appraiser's worth of experience at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `appraisalExperience` | `8` | Experience one appraisal is worth before the level multiplier. |
| `multiplierByLevel` | `1.5, 2, 2.5` | Times an appraisal's experience paid at levels 1, 2 and 3. |

### Assay Chisel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Assay Chisel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-discovery/3-assay-chisel.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 3 s.

An Ore Chisel chip reads the vein behind it: the rest of the vein glows for you for a short time, and the action bar says how many blocks are in it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `glowTicksByLevel` | `200, 300, 400` | Ticks the vein glows at levels 1, 2 and 3. |
| `maxBlocksByLevel` | `16, 32, 64` | Most vein blocks read at levels 1, 2 and 3. |

## Enchanting

Pickaxes leading Enchanting makes the Runic Delver.

### Book Bound Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Book Bound Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/1-book-bound-pick.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Carry an enchanted book of Fortune or Silk Touch and your pickaxe uses it on ore: Silk Touch while you sneak, Fortune otherwise. The book is kept.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fortuneCapByLevel` | `1, 2, 3` | Highest Fortune level a book lends at levels 1, 2 and 3. |

### Mending Pact

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mending Pact" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/2-mending-pact.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

When Unbreakable Pact holds a Mending pickaxe at 1 durability, experience orbs nearby are pulled in to repair it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pullRadiusByLevel` | `6, 8, 10` | Pull radius in blocks at levels 1, 2 and 3. |
| `maxOrbs` | `32` | Most orbs pulled at once. |

### Vein Experience

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vein Experience" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/3-vein-experience.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Veinminer chains drop more experience from ores that give it, such as coal, lapis, redstone, diamond, emerald and quartz.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.25, 0.5, 0.75` | Extra experience share per chained ore at levels 1, 2 and 3. |

## Excavation

Pickaxes leading Excavation makes the Earthen Delver.

### Pick and Sieve

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pick and Sieve" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/1-pick-and-sieve.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your pickaxe digs dirt, sand, gravel and clay near shovel speed, and with Gravekeeper those digs still turn up bones, treasure and bonus drops.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shovelShareByLevel` | `0.7, 0.85, 1` | Share of shovel speed the pickaxe reaches on soft ground at levels 1, 2 and 3. |
| `treasureChance` | `0.05` | Chance a sand, gravel, mud or clay dig turns up treasure. |
| `boneChance` | `0.05` | Chance an earthen dig turns up bone loot. |
| `bonusChance` | `0.15` | Chance a clay, mud or soul block dig gives a bonus drop. |

### Clay Vein

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clay Vein" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/2-clay-vein.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak-mine clay or gravel and Veinminer chains through the connected blocks, sending them to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `8, 16, 24` | Most blocks one chain breaks at levels 1, 2 and 3. |

### Shared Rhythm

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Rhythm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/3-shared-rhythm.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Repair Rhythm fixes your pickaxe, the shovel on your hotbar gets the same repair.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of each pickaxe repair given to the shovel at levels 1, 2 and 3. |

## Golemancy

Pickaxes leading Golemancy makes the Clockwork Delver.

### Ember Smelter

First slot. No cooldown.

Iron, gold and copper you mine smelt in the hands of your nearest golem with an Ember rune, and the ingots come to you, with a better chance at Autosmelt's extra ingot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRadiusByLevel` | `8, 12, 16` | Blocks to the golem at levels 1, 2 and 3. |
| `extraChanceFactorByLevel` | `1.25, 1.5, 2` | Times Autosmelt's extra ingot chance at levels 1, 2 and 3. |

### Chisel Feed

Second slot. Cooldown: 1 s.

Chips you knock off iron and copper ore with Ore Chisel go straight to mending your nearest hurt golem instead of dropping.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRadiusByLevel` | `6, 8, 12` | Blocks to the hurt golem at levels 1, 2 and 3. |
| `healByLevel` | `2, 3, 4` | Health each chip mends at levels 1, 2 and 3. |
| `durability` | `2` | Pickaxe durability spent per chip. |

### Spare Pick

Third slot. Cooldown: 5 min, 4 min, 3 min at levels 1, 2 and 3.

When your pickaxe reaches Unbreakable Pact's last point of durability, your nearest copper or Gatherer golem brings you a spare pickaxe from its home chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `300000, 240000, 180000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRadiusByLevel` | `32, 48, 64` | Blocks to the golem at levels 1, 2 and 3. |
| `minimumDurability` | `16` | Durability a spare pickaxe needs left to be brought. |

## Herbalism

Pickaxes leading Herbalism makes the Verdant Delver.

### Geode Picking

<div class="adapt-demo">
<video aria-label="First-person demonstration of Geode Picking" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-herbalism/1-geode-picking.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Mining an amethyst cluster, glow lichen or cave vines with a pickaxe can replant it like Harvest and Replant, so cave crops regrow where you mined them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `replantChanceByLevel` | `0.5, 0.75, 1` | Chance each cave plant replants at levels 1, 2 and 3. |

### Lush Sense

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lush Sense" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-herbalism/2-lush-sense.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Quarry Sense scan also outlines azalea, rooted dirt and spore blossoms, so you can tell where a lush cave lies under you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusShareByLevel` | `0.5, 0.75, 1` | Share of the survey radius searched at levels 1, 2 and 3. |
| `scanRadius` | `24` | Full survey radius in blocks before the level share. |
| `maxMarks` | `10` | Most lush markers outlined per scan. |
| `glowTicks` | `200` | Ticks the outlines last. |

### Fungus Vein

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fungus Vein" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-herbalism/3-fungus-vein.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak-mine a mushroom or fungus block and Veinminer brings caps, stems, wart blocks and shroomlights down together into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `16, 32, 64` | Most blocks one chain breaks at levels 1, 2 and 3. |

## Hunter

Pickaxes leading Hunter makes the Feral Delver.

### Stone Listener

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Listener" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/1-stone-listener.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s.

Tunnel Bore and Veinminer breaks show you the hostile mobs near you through the rock for a moment, outlined like a Blood Trail mark.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 9, 12` | Blocks around you mobs are shown within at levels 1, 2 and 3. |
| `shownTicksByLevel` | `40, 60, 80` | Ticks the outlines stay at levels 1, 2 and 3. |
| `maxMobs` | `12` | Most mobs outlined at once. |

### Spawner Trophy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spawner Trophy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/2-spawner-trophy.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A spawner you break with a pickaxe also drops its mob's Trophy Skinner materials.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rollsByLevel` | `1, 2, 3` | Trophy rolls per spawner at levels 1, 2 and 3. |
| `maxPerRoll` | `3` | Most items one roll drops. |

### Pit Trap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pit Trap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/3-pit-trap.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Break the block under a hostile mob's feet with your pickaxe and it drops into the hole, is slowed, and starts a Blood Trail at any health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slowTicksByLevel` | `40, 60, 80` | Ticks the trapped mob is slowed at levels 1, 2 and 3. |
| `trailTicks` | `200` | Ticks the Blood Trail on a trapped mob lasts. |
| `trailRange` | `32` | Blocks within which the trail can be followed. |
| `maxTrails` | `8` | Most Blood Trails a hunter keeps at once. |

## Kinetics

Pickaxes leading Kinetics makes the Kinetic Delver.

### Drop Shaft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drop Shaft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-kinetics/1-drop-shaft.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Break the block under your feet with a pickaxe and keep falling: each next block breaks as you reach it, and the landing is soft as hay.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `4, 8, 12` | Blocks broken below the first at levels 1, 2 and 3. |
| `maxTicks` | `80` | Ticks a shaft keeps going before it gives up. |
| `maxHardness` | `5` | Hardest block the shaft breaks through. |
| `fallKept` | `0.2` | Share of fall distance kept each step, so the landing hurts as little as one on hay. |

### Quarry Quake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarry Quake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-kinetics/2-quarry-quake.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Each Stone Skin stack adds armor toughness to Quake Guard's brace after a smash.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `toughnessPerStackByLevel` | `0.5, 0.75, 1` | Armor toughness per Stone Skin stack at levels 1, 2 and 3. |
| `braceTicks` | `60` | Ticks the extra toughness lasts after the smash. |

### Vein Burst

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vein Burst" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-kinetics/3-vein-burst.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

The last ore of a Veinminer chain bursts out like a small Windburst, throwing nearby mobs away from you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 3, 4` | Burst radius in blocks at levels 1, 2 and 3. |
| `strength` | `1.2` | Horizontal speed given to each thrown mob. |
| `lift` | `0.45` | Upward speed given to each thrown mob. |

## Nether

Pickaxes leading Nether makes the Infernal Delver.

### Molten Bore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Molten Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/1-molten-bore.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Tunnel Bore works on netherrack, basalt and blackstone at Netherrack Mason's speed, and from level 2 the lava it opens cools to obsidian before it can flow.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedShareByLevel` | `0.6, 0.8, 1` | Share of Netherrack Mason's speed bonus on nether stone at levels 1, 2 and 3. |
| `masonSpeed` | `0.5` | Break speed Netherrack Mason's full bonus is taken to be. |
| `coolingLevel` | `2` | Level from which lava sources a bore opens cool to obsidian. |

### Piglin Pass

Second slot. No cooldown.

Mining nether gold ore, then gilded blackstone, then gold blocks does not anger piglins that see it, while Piglin Broker has you on its books.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `passMillis` | `10000` | Milliseconds after a gold break that piglins stay calm toward you. |

### Lava Seal

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Seal" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/3-lava-seal.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 45 s, 35 s, 25 s at levels 1, 2 and 3.

When a block you mine lets lava out next to you, Fire Resistance holds off the burn completely for a few seconds and Lava Walker carries you out of the flow.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `45000, 35000, 25000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `immunityTicksByLevel` | `60, 80, 100` | Ticks of fire immunity at levels 1, 2 and 3. |
| `reach` | `3` | Blocks from your body the opened lava must be to count. |
| `escapeSpeed` | `0.3` | Movement speed share added while you escape. |

## Ranged

Pickaxes leading Ranged makes the Far-Sighted Delver.

### Stone Splinters

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Splinters" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-ranged/1-stone-splinters.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Blocks Tunnel Bore breaks can fire a stone shard at the nearest hostile. Shards carry your Arrow Piercing and Pinning Shot.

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
<video aria-label="First-person demonstration of Chisel Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-ranged/2-chisel-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3.

Ore Chisel's air click reaches much farther: a stone chip flies out to the ore and chisels it where it sits.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraReachByLevel` | `5, 10, 15` | Blocks of reach past arm's length at levels 1, 2 and 3. |
| `chipChance` | `0.3` | Chance a far chisel knocks a chip loose. |
| `durability` | `2` | Pickaxe durability spent per far chisel. |

### Quarry Archer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarry Archer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-ranged/3-quarry-archer.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each Stone Skin stack adds arrow damage while you shoot standing on stone or deepslate.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerStackByLevel` | `0.03, 0.04, 0.05` | Extra arrow damage per Stone Skin stack at levels 1, 2 and 3. |

## Rift

Pickaxes leading Rift makes the Rifted Delver.

### Deep Pocket Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Pocket Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/1-deep-pocket-pick.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

With a full inventory, pickaxe drops go to your ender chest. Veinminer chains also pull loose drops near the vein into it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pullRadiusByLevel` | `1, 1.5, 2` | Radius around each vein block that loose drops are pulled from at levels 1, 2 and 3. |

### Spare Pick Pull

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spare Pick Pull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/2-spare-pick-pull.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2 min, 1 min, 30 s at levels 1, 2 and 3.

When Unbreakable Pact stops your pickaxe at 1 durability, the worn pick goes into your ender chest and the best spare pickaxe there comes to your hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `120000, 60000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minimumDurability` | `16` | Durability a spare pickaxe needs left to be brought to your hand. |

### End Stone Rush

<div class="adapt-demo">
<video aria-label="First-person demonstration of End Stone Rush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/3-end-stone-rush.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Obsidian Rush also works on end stone and purpur.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `0.2, 0.35, 0.5` | Extra break speed on end blocks at levels 1, 2 and 3. |
| `durationTicks` | `60` | Ticks the speed lasts after you start on a block. |

## Seaborne

Pickaxes leading Seaborne makes the Tidal Delver.

### Dry Bore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dry Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-seaborne/1-dry-bore.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Tunnel Bore under water pushes the water out of each face it cuts and holds an air pocket there for a while, so you can cut a sea floor tunnel and breathe in it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `200, 400, 600` | Ticks each cut face is kept clear of water at levels 1, 2 and 3. |

### Salvage Scan

<div class="adapt-demo">
<video aria-label="First-person demonstration of Salvage Scan" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-seaborne/2-salvage-scan.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Quarry Sense under water also outlines sunken chests and barrels, the ones Deep Salvager would mark.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `containersByLevel` | `3, 4, 6` | Most containers outlined at levels 1, 2 and 3. |
| `radius` | `24` | Radius of the container scan in blocks. |
| `glowTicks` | `200` | Ticks the container outlines last. |

### Quench Strike

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quench Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-seaborne/3-quench-strike.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Mine a block next to lava while you are wet and the lava it touches is quenched into obsidian or cobblestone before it can flow at you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `quenchesByLevel` | `1, 2, 4` | Lava blocks quenched per mined block at levels 1, 2 and 3. |

## Stealth

Pickaxes leading Stealth makes the Silent Delver.

### Muffled Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Muffled Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/1-muffled-pick.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sculk sensors and shriekers do not hear most of your sneaking mining, and at level 3 none of it, so you can mine an ancient city without waking the Warden.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ignoreChanceByLevel` | `0.5, 0.75, 1` | Share of sneaking mining sculk ignores at levels 1, 2 and 3. |

### Cave Ambush

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cave Ambush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/2-cave-ambush.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 3 s.

A sneaking pickaxe hit on a mob that has not noticed you lands as an Assassinate hit, and the point goes through some of the target's armor.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `armorIgnoredByLevel` | `2, 3, 4` | Armor points the point goes through at levels 1, 2 and 3. |
| `strikeMultiplier` | `1.5` | Damage multiplier of the ambush strike. |
| `reductionPerArmor` | `0.04` | Share of damage one armor point would have stopped, given back by the pierce. |
| `maxPierceShare` | `0.5` | Largest share the pierce can add. |

### Rock Skin Ghost

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rock Skin Ghost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/3-rock-skin-ghost.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your Stone Skin stacks add to Ghost's Armor's buffer, so the next hit after a long dig is soaked up by the rock you carry.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bufferPerStackByLevel` | `1, 1.5, 2` | Damage soaked per Stone Skin stack at levels 1, 2 and 3. |

## Swords

Pickaxes leading Swords makes the Bladed Delver.

### Whetstone Vein

<div class="adapt-demo">
<video aria-label="First-person demonstration of Whetstone Vein" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-swords/1-whetstone-vein.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Ore broken by Veinminer slowly hones your edge by Whetstone Ritual steps while a sword rides your hotbar, up to a cap, at no level cost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `oresPerStepByLevel` | `24, 16, 12` | Ores per honing step at levels 1, 2 and 3. |
| `maxStepsByLevel` | `1, 2, 3` | Most honing steps at levels 1, 2 and 3. |
| `damagePerStep` | `1` | Attack damage each step adds. |
| `edgeTicks` | `2400` | Ticks the honed edge lasts after the last step. |

### Shared Pact

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Pact" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-swords/2-shared-pact.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Unbreakable Pact also guards your sword: a hit that would break it can stop at 1 durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.5, 0.75, 1` | Chance the pact holds the sword at levels 1, 2 and 3. |

### Trophy Notch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trophy Notch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-swords/3-trophy-notch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Breaking a natural skull or head with a pickaxe while an Heirloom Edge sword is on your hotbar adds a kill to the sword.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `killsByLevel` | `1, 1, 2` | Kills added per skull at levels 1, 2 and 3. |

## Taming

Pickaxes leading Taming makes the Wild Delver.

### Ore Hound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ore Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/1-ore-hound.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Breaking an ore sends your nearest wolf to the next block of that ore nearby. It sits beside it and the ore glows for you for 5 seconds.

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
<video aria-label="First-person demonstration of Pack Llama" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/2-pack-llama.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Mining drops that do not fit your inventory are carried to your llama nearby and kept at its side for you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | Blocks to your llama at levels 1, 2 and 3. |

### Rhythm Mend

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rhythm Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/3-rhythm-mend.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each Repair Rhythm proc also heals your nearest pet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `1, 2, 3` | Health healed per repair at levels 1, 2 and 3. |
| `radius` | `16` | Blocks within which a pet is healed. |

## TragOul

Pickaxes leading TragOul makes the Sanguine Delver.

### Blooded Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blooded Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/1-blooded-pick.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you are above half health, a damaged pickaxe drinks 1 health from you every so many blocks and restores durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `16, 12, 8` | Blocks mined between drinks at levels 1, 2 and 3. |
| `repairByLevel` | `4, 6, 8` | Durability restored per drink at levels 1, 2 and 3. |
| `healthCost` | `1` | Health taken per drink. |

### Fossil Raise

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fossil Raise" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/2-fossil-raise.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Breaking a bone block with a pickaxe raises a Skeletal Servant from it at no bone cost, one at a time, for a limited time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lifetimeTicksByLevel` | `600, 1200, 1800` | Ticks the raised servant lasts at levels 1, 2 and 3. |

### Grave Robber

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Robber" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/3-grave-robber.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A head or skull Trophy Polish breaks free can also drop a Bone Harvest globe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.333, 0.5, 1` | Chance of a globe per polished head at levels 1, 2 and 3. |

## Unarmed

Pickaxes leading Unarmed makes the Iron-Fisted Delver.

### Quarry Knuckles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarry Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/1-quarry-knuckles.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Each stone block you mine stores fist damage for 10 seconds. Switch to an empty hand and your next punch spends it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerBlock` | `1` | Fist damage stored per stone block mined. |
| `maxStoredByLevel` | `2, 4, 6` | Most fist damage stored at levels 1, 2 and 3. |
| `storeMillis` | `10000` | Milliseconds stored damage lasts after the last stone block. |

### Last Swing Hands

<div class="adapt-demo">
<video aria-label="First-person demonstration of Last Swing Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/2-last-swing-hands.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

When Unbreakable Pact stops your pickaxe at 1 durability, your hands take over: Iron Fists mine stone close to pickaxe speed for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durationMillisByLevel` | `15000, 30000, 45000` | How long your hands take over at levels 1, 2 and 3, in milliseconds. |
| `speedShareByLevel` | `0.5, 0.75, 1` | Share of the pickaxe's speed your hands reach at levels 1, 2 and 3. |

### Rockslide Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rockslide Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/3-rockslide-charge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A sprinting bare-hand hit spends your Stone Skin stacks on a Battering Charge that throws the target further for each stack.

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

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Pickaxes upgrades](/adapt/upgrades/pickaxe). Skill: [Pickaxes](/adapt/25-skill-pickaxes).
