---
title: "Mutation Abilities - Golemancy"
description: "The abilities of every mutation Golemancy leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) Golemancy leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When Golemancy is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/golemancy/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/golemancy/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

Golemancy leading Agility makes the Fleet Artificer.

### Running Frames

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Frames" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/1-running-frames.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Golems following you match part of your sprint speed and hop fences and one block walls, so they keep up on a run. From level 2, frost golems lay snow as they go.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedShareByLevel` | `0.7, 0.85, 1` | Share of your sprint speed bonus following golems get at levels 1, 2 and 3. |
| `snowTrailLevel` | `2` | Level from which frost golems lay a snow trail while they run with you. |
| `followRadius` | `24` | Blocks from you within which following golems run with you. |
| `hop` | `0.5` | Upward speed of a golem's hop over a fence or wall. |

### Sidestep Frames

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sidestep Frames" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/2-sidestep-frames.971daf9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your golems that follow you or stand guard can slide aside from arrows and tridents, turning toward the shooter.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dodgeChanceByLevel` | `0.15, 0.25, 0.35` | Chance a golem slips a shot at levels 1, 2 and 3. 0.15 is 15%. |
| `golemCooldownMillisByLevel` | `3000, 2000, 1000` | Time each golem waits between two dodges at levels 1, 2 and 3, in milliseconds. |
| `nudge` | `0.35` | Sideways speed of the dodge. |

### Climbing Frames

Third slot. No cooldown.

Your golems climb ladders, vines and scaffolding at Ladder Slide's speed and step down short drops without harm.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `safeDropByLevel` | `3, 6, 10` | Blocks of fall a golem takes no harm from at levels 1, 2 and 3; longer falls hurt that much less. |
| `climbShareByLevel` | `0.6, 0.8, 1` | Share of the climbing speed golems climb at, at levels 1, 2 and 3. |
| `climbSpeed` | `0.2` | Upward speed of a full speed climb, about Ladder Slide's. |
| `vanillaSafeDrop` | `3` | Blocks of fall that never hurt, on top of the safe drop. |
| `radius` | `48` | Blocks from you within which your golems get climbing help. |

## Architect

Golemancy leading Architect makes the Stonewrought Artificer.

### Builder Golem

First slot. Cooldown: 45 s.

Preview a template stamp, then right-click one of your golems with the template: it builds the stamp from your nearest Deposit Node while you stay within 32 blocks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillis` | `45000` | Cooldown after the ability fires, in milliseconds. |
| `blocksAtFirstLevel` | `216` | Most blocks one golem lays for one order at level 1. |
| `blocksAtTopLevel` | `2744` | Most blocks one golem lays for one order at the top level. |
| `blocksPerSecondAtFirstLevel` | `1` | Blocks a golem lays per second at level 1. |
| `blocksPerSecondAtTopLevel` | `4` | Blocks a golem lays per second at the top level. |
| `nodeRadius` | `16` | Blocks around the golem searched for your Deposit Node. |
| `golemReach` | `24` | Blocks from the golem a placement may be. |
| `leashBlocks` | `32` | Blocks you may move from the golem before it stops building. |
| `orderSeconds` | `60` | Seconds after a template preview during which a golem can be given that stamp. |

### Demolition Golem

Second slot. No cooldown.

Sneak and right click your Breaker golem with an empty hand to have it take down your build around it, as Mason's Eraser does. It removes only blocks you placed and carries them home.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `areaByLevel` | `4, 6, 8` | Blocks out from the golem it clears at levels 1, 2 and 3. |
| `blocksPerSecondByLevel` | `1, 2, 3` | Placed blocks removed each second at levels 1, 2 and 3. |
| `height` | `8` | Blocks above the golem's feet it reaches. |
| `maxBlocks` | `512` | Most blocks one demolition queues. |
| `maxJobMillis` | `600000` | Longest a demolition runs, in milliseconds. |

### Runner Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Runner Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/3-runner-golem.971daf9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 12 s, 6 s at levels 1, 2 and 3.

When the stack in your hand runs out while you build, a nearby Gatherer golem brings a matching stack from its home chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 12000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `16, 24, 32` | Blocks from you within which a Gatherer answers at levels 1, 2 and 3. |

## Axes

Golemancy leading Axes makes the Cleaving Artificer.

### Woodsman Golem

First slot. No cooldown.

Lumber golems fell the whole tree at once, as Wood-Miner does. From level 2 they clear the crown as Leaf-Miner does, and at level 3 they throw their axe at hostile mobs between jobs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `logsByLevel` | `16, 32, 64` | Most logs felled after each chop at levels 1, 2 and 3. |
| `leafLevel` | `2` | Level from which the crown's leaves are cleared too. |
| `maxLeaves` | `64` | Most leaves cleared after each felling. |
| `throwLevel` | `3` | Level from which Lumber golems throw their axe at hostiles. |
| `throwMillis` | `4000` | Time between two axe throws of your golems, in milliseconds. |
| `throwDamage` | `6` | Damage of a thrown axe. |
| `throwRange` | `10` | Blocks from a golem it throws at. |
| `reach` | `96` | Blocks from you within which Lumber golems throw. |

### Golem Cleave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/2-golem-cleave.971daf9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Iron golem punches leave Sunder on what they hit and, with your Cleave, sweep through a share of your Cleave cone.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sunderCapByLevel` | `2, 3, 4` | Most Sunder stacks golem punches build on one target at levels 1, 2 and 3. |
| `coneShareByLevel` | `0.5, 0.75, 1` | Share of your Cleave cone's reach, targets and damage the golem uses at levels 1, 2 and 3. |
| `shredPerStack` | `1` | Armor removed per Sunder stack when you have not learned Sunder; with Sunder your own value is used. |
| `toughnessShredRatio` | `0.5` | Share of the armor shred also taken from armor toughness. |
| `sunderTicks` | `120` | Ticks the golem's Sunder stacks last. |

### Timber Mending

<div class="adapt-demo">
<video aria-label="First-person demonstration of Timber Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/3-timber-mending.971daf9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your golems mend a little for every log you break with an axe near them. Chopping beside a hurt golem patches it up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `2, 3, 4` | Health each hurt golem nearby heals per log at levels 1, 2 and 3. |
| `radius` | `12` | Blocks from the log within which golems mend. |
| `maxGolems` | `8` | Most golems one log mends. |

## Blocking

Golemancy leading Blocking makes the Shielded Artificer.

### Shieldbearing Golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shieldbearing Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/1-shieldbearing-golems.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Guardian golem with a shield in its home chest catches shots aimed at you near it and sends them back at the shooter, as Mirror Block does. Each one wears the shield.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 6, 8` | Blocks from you within which a shield-bearing Guardian covers you at levels 1, 2 and 3. |
| `chanceByLevel` | `0.333, 0.5, 1` | Chance a shot at you is caught and sent back at levels 1, 2 and 3. 1 is every shot. |
| `wearPerShot` | `1` | Durability a shield loses for each shot it returns. |
| `returnSpeed` | `1.2` | Smallest speed a returned shot flies back at. |

### Formation Wall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Formation Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/2-formation-wall.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Golems following you cut the damage of shots that pass them on the way to you, as Shield Wall does for players behind a shield.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reductionByLevel` | `0.15, 0.25, 0.35` | Share of a shot's damage taken away when it passes a golem at levels 1, 2 and 3. |
| `formationRadius` | `8` | Blocks from you within which following golems form the wall. |
| `wallWidth` | `1.2` | Sideways distance from a shot's path within which a golem blocks it, in blocks. |
| `wallHeight` | `2.5` | Height distance from a shot's path within which a golem blocks it, in blocks. |

### Bastion Rally

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bastion Rally" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/3-bastion-rally.971daf9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While you hold Bastion Stance, your golems nearby heal as they would at home and take less knockback.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 10, 12` | Blocks from you within which golems rally at levels 1, 2 and 3. |
| `knockbackCutByLevel` | `0.15, 0.2, 0.25` | Share of knockback rallied golems ignore at levels 1, 2 and 3. |
| `healPerSecond` | `1` | Health each rallied golem heals per second, the rate golems heal at home. |

## Brewing

Golemancy leading Brewing makes the Distilled Artificer.

### Alchemist Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Alchemist Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/1-alchemist-golem.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Sorter golem beside a brewing stand keeps it running from its home chest: it adds blaze powder, water bottles and nether wart, and carries finished potions home.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `standsByLevel` | `1, 2, 3` | Most brewing stands one golem tends at levels 1, 2 and 3. |
| `standReach` | `3` | Blocks from the golem a stand may stand. |
| `radius` | `96` | Blocks from you within which Sorters tend stands. |

### Medic Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Medic Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/2-medic-golem.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

A Guardian golem with splash potions in its home chest throws healing at you when you drop low and harmful brews at what it is fighting.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `8, 10, 12` | Blocks within which a Guardian throws at levels 1, 2 and 3. |
| `lowHealthShare` | `0.4` | Share of your maximum health at or below which the Guardian throws healing. |
| `heal` | `4` | Health a splash of Healing gives. |
| `strongHeal` | `8` | Health a splash of Healing II gives. |
| `harm` | `6` | Damage a splash of Harming deals. |
| `strongHarm` | `12` | Damage a splash of Harming II deals. |
| `effectTicks` | `400` | Ticks a thrown lasting effect such as Poison or Regeneration lasts. |

### Brewed Rune

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brewed Rune" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/3-brewed-rune.971daf9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and give one of your golems a potion to brew it into the golem. The golem keeps that effect while it is near you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `brewsByLevel` | `1, 2, 2` | Most brews one golem keeps at levels 1, 2 and 3. |
| `amplifierByLevel` | `0, 0, 1` | Effect amplifier of the brews at levels 1, 2 and 3; 0 is level I. |
| `effectTicks` | `100` | Ticks each refresh of a brew lasts. |
| `radius` | `24` | Blocks from you within which brewed golems keep their effects. |

## Chronos

Golemancy leading Chronos makes the Timeless Artificer.

### Tick Keeper

First slot. No cooldown.

Your golems at work carry a small Accelerate aura: crops, furnaces, smokers and brewing stands near a working golem advance as if you stood there.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 3, 4` | Blocks around a working golem its aura reaches at levels 1, 2 and 3. |
| `rateByLevel` | `0.4, 0.7, 1` | Share of the aura's full rate at levels 1, 2 and 3. |
| `growChance` | `0.35` | Chance at the full rate that a sampled crop grows a stage. |
| `cookBoost` | `0.1` | Share of a furnace's cook time, or of a brew, skipped per sample at the full rate. |
| `samplesPerGolem` | `4` | Blocks sampled around each working golem per second. |
| `maxGolems` | `8` | Most working golems that carry the aura at once. |
| `radius` | `64` | Blocks from you within which working golems carry the aura. |

### Dormant Hours

Second slot. No cooldown.

Each Dormant Golem you carry banks the time it sleeps into the Time in a Bottle you carry.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bankedMillisPerHourByLevel` | `10000, 20000, 30000` | Time banked per hour a Dormant Golem sleeps at levels 1, 2 and 3, in milliseconds. |
| `capMillisByLevel` | `300000, 600000, 900000` | Most time the bottle fills to from sleeping golems at levels 1, 2 and 3, in milliseconds. |

### Golem Collateral

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Collateral" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/3-golem-collateral.971daf9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While one of your golems is close, part of the debt Borrowed Time holds back is paid from its health instead of yours.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.2, 0.35, 0.5` | Share of the debt Borrowed Time would hold back that the golem pays instead, at levels 1, 2 and 3. |
| `golemFloor` | `0.25` | Share of its maximum health a golem always keeps. |
| `radius` | `8` | Blocks from you within which a golem pays. |

## Crafting

Golemancy leading Crafting makes the Forged Artificer.

### Bench Golem

First slot. No cooldown.

A Sorter golem working beside a crafting table runs Compactor on its home chest: full stacks of a supported item become blocks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `1, 2, 4` | Most stacks compacted after each job at levels 1, 2 and 3. |
| `tableReach` | `3` | Blocks from the golem a crafting table may stand. |

### Scrapper Golem

Second slot. No cooldown.

A Gatherer golem with shears in its home chest takes apart damaged tools and armor it picks up, as Deconstruction does, and delivers the materials home.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsPerMinuteByLevel` | `1, 2, 3` | Most items one golem takes apart a minute at levels 1, 2 and 3. |
| `returnByLevel` | `0.5, 0.5, 0.75` | Share of the materials left in the item that comes back at levels 1, 2 and 3. |

### Tinkered Repairs

Third slot. No cooldown.

Golem Mending heals more when the ingot or block you mend with was crafted by you. What you craft carries your stamp.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healMultiplierByLevel` | `1.25, 1.5, 2` | Heal multiplier for a mend with an item you crafted, at levels 1, 2 and 3. |
| `windowMillis` | `250` | How long after the click the mend counts, in milliseconds. |

## Discovery

Golemancy leading Discovery makes the Wayfaring Artificer.

### Scout Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scout Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/1-scout-golem.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A golem following you outlines chests and spawners all around itself, as Keen Eye does. At level 3 it waits at the first chest it finds until you catch up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `12, 18, 24` | Blocks around the golem it searches at levels 1, 2 and 3. |
| `waitLevel` | `3` | Level from which the golem waits at the first chest it finds. |
| `catchUpRadius` | `6` | Blocks from the chest at which you count as caught up. |
| `glimmerTicks` | `60` | Ticks each outline lasts. |
| `maxHighlights` | `8` | Most outlines shown per scan. |
| `followRadius` | `32` | Blocks from you within which following golems scout. |

### Dig Site Golem

Second slot. No cooldown.

A Breaker golem with a brush in its home chest works the suspicious sand and gravel near it, rolling your Archaeologist bonus once for each one. The block is left for you to brush.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Archaeologist bonus chance the golem rolls at levels 1, 2 and 3. |
| `reach` | `4` | Blocks around the golem searched for suspicious sand and gravel. |
| `rememberedSites` | `4096` | Most worked sites remembered so each pays only once. |

### Stoneset Golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stoneset Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/3-stoneset-golems.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Golems standing among stone and deepslate gain World Armor from the blocks around them, as you do.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the World Armor you would get at the golem's spot that the golem gets, at levels 1, 2 and 3. |
| `radius` | `48` | Blocks from you within which your golems are armored. |
| `maxGolems` | `16` | Most golems armored in one pulse. |

## Enchanting

Golemancy leading Enchanting makes the Runic Artificer.

### Essence Shelves

<div class="adapt-demo">
<video aria-label="First-person demonstration of Essence Shelves" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/1-essence-shelves.971daf9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Gatherer golem holding essence near your enchanting table counts as bookshelves.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `essencePerPowerByLevel` | `3, 2, 2` | Essence levels a golem needs for one point of table power at levels 1, 2 and 3. |
| `maxPowerByLevel` | `6, 10, 15` | Most table power golems give at levels 1, 2 and 3. |
| `radius` | `8` | Blocks from the table within which Gatherers count. |

### Bookbound Runes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bookbound Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/2-bookbound-runes.971daf9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and use a golem rune with an enchanted book in your off hand. The book is used up and the rune comes out a tier higher.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `tiersByLevel` | `1, 1, 2` | Tiers a rune rises at levels 1, 2 and 3. |
| `bookLevelByLevel` | `3, 2, 1` | Lowest enchantment level the book must hold at levels 1, 2 and 3. |

### Orb Collector

Third slot. No cooldown.

Gatherer golems pick up experience orbs too and hand the experience to you when you come near.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 8, 10` | Blocks around a Gatherer it collects orbs from at levels 1, 2 and 3. |
| `capacityByLevel` | `100, 250, 500` | Most experience one Gatherer holds at levels 1, 2 and 3. |
| `handOffRadius` | `4` | Blocks from a Gatherer at which it hands you what it holds. |
| `reach` | `96` | Blocks from you within which Gatherers collect orbs. |

## Excavation

Golemancy leading Excavation makes the Earthen Artificer.

### Digger Golem

First slot. No cooldown.

A Breaker golem with a shovel in its home chest digs the soft ground around each block it breaks, as Tunneler spreads, and rolls Treasure Hunter finds on sand and gravel.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spreadByLevel` | `3, 5, 9` | Soft blocks dug around each break at levels 1, 2 and 3. |
| `treasureShareByLevel` | `0.5, 0.75, 1` | Share of your Treasure Hunter chance the golem rolls at levels 1, 2 and 3. |

### Golem Stomp

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Stomp" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/2-golem-stomp.971daf9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

When your iron golems slam a mob, the ground heaves like an Earth Mover: the mob is thrown up and slowed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slowMillisByLevel` | `1000, 2000, 3000` | How long the slammed mob is slowed at levels 1, 2 and 3, in milliseconds. |
| `golemCooldownMillisByLevel` | `8000, 6000, 4000` | Time each golem waits between two stomps at levels 1, 2 and 3, in milliseconds. |
| `lift` | `0.6` | Upward speed given to the slammed mob. |
| `slowAmplifier` | `1` | Slowness amplifier; 0 is Slowness I. |

### Sinkhole Retreat

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sinkhole Retreat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/3-sinkhole-retreat.971daf9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A golem of yours that drops low on health on soft ground burrows in, heals there safely, then climbs back out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `buriedMillisByLevel` | `8000, 6000, 5000` | How long the golem stays buried at levels 1, 2 and 3, in milliseconds. |
| `healPerSecondByLevel` | `2, 3, 4` | Health the buried golem heals each second at levels 1, 2 and 3. |
| `lowHealthShare` | `0.25` | Share of its maximum health below which a hit sends the golem under. |
| `golemCooldownMillis` | `60000` | Time each golem waits before it can burrow again, in milliseconds. |
| `depth` | `1.5` | Blocks below the surface the golem sinks. |

## Herbalism

Golemancy leading Herbalism makes the Verdant Artificer.

### Green Hands

<div class="adapt-demo">
<video aria-label="First-person demonstration of Green Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/1-green-hands.971daf9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your Harvester golems carry your Growth Aura while they work. From level 2, spare seeds in their home chest are composted into bone meal.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Growth Aura a working Harvester carries at levels 1, 2 and 3. |
| `growChancePerAuraLevel` | `0.06` | Chance per Growth Aura level that a sampled crop grows a stage. |
| `auraRadius` | `4` | Blocks around the Harvester the aura reaches. |
| `samplesPerGolem` | `6` | Blocks sampled around each Harvester per pulse. |
| `compostLevel` | `2` | Level from which spare seeds are composted. |
| `seedReserve` | `64` | Seeds of a kind always kept in the chest for replanting. |
| `seedsPerBoneMeal` | `8` | Spare seeds turned into one bone meal. |
| `maxGolems` | `8` | Most Harvesters that carry the aura at once. |
| `radius` | `96` | Blocks from you within which Harvesters carry the aura. |

### Sowing Golems

Second slot. No cooldown.

Harvester golems use Seed Sower: they plant empty farmland near their work with seeds from their home chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `tilesByLevel` | `4, 8, 12` | Most farmland tiles planted after each task at levels 1, 2 and 3. |
| `reach` | `4` | Blocks around the worked crop searched for empty farmland. |

### Mossy Frame

Third slot. No cooldown.

Your golems standing on grass or moss draw from the ground and slowly heal, as Rooted Footing roots you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `1, 2, 3` | Health each rooted golem heals every five seconds at levels 1, 2 and 3. |
| `radius` | `48` | Blocks from you within which your golems are checked. |
| `maxGolems` | `16` | Most golems healed in one pulse. |

## Hunter

Golemancy leading Hunter makes the Feral Artificer.

### Trail Golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trail Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/1-trail-golems.971daf9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A mob you wound into a Blood Trail is chased by your Guardian golems nearby until the trail ends or the mob dies.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `12, 18, 24` | Blocks from you within which Guardians join the chase at levels 1, 2 and 3. |
| `golemsByLevel` | `1, 2, 64` | Most Guardians sent after one wounded mob at levels 1, 2 and 3. |
| `woundShare` | `0.5` | Share of its health left at which a mob counts as wounded into a trail. |
| `chaseMillis` | `10000` | How long Guardians follow the trail before they return, in milliseconds. |

### Clean Cull

Second slot. No cooldown.

Animals your Rancher golems cull count as clean Trophy Skinner kills, so a pen pays out trophies and the odd head.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Trophy Skinner chances a cull rolls at levels 1, 2 and 3. |

### Giant Killers

<div class="adapt-demo">
<video aria-label="First-person demonstration of Giant Killers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/3-giant-killers.971daf9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your golems deal part of your Big Game Hunter bonus against ravagers, wardens, iron golems and other big game.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Big Game Hunter damage bonus your golems deal, at levels 1, 2 and 3. 1 is all of it. |

## Kinetics

Golemancy leading Kinetics makes the Kinetic Artificer.

### Golem Springboard

First slot. No cooldown.

Your own golem counts as a slime block for you: land on it to bounce back up with no fall damage. A mace smash from that bounce counts the arc as fall.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bounceByLevel` | `1.25, 1.5, 2` | Bounce height as a multiple of the fall at levels 1, 2 and 3. |
| `arcByLevel` | `0.5, 0.75, 1` | Share of the bounce height a mace smash counts as fall at levels 1, 2 and 3. |
| `maxBounceHeight` | `24` | Highest bounce, in blocks. |
| `maxBounceSpeed` | `2.2` | Highest upward speed a bounce gives. |
| `gravity` | `0.08` | Downward speed gained per tick in a fall, used to turn a height into a launch speed. |
| `arcMillis` | `4000` | How long after a bounce a mace smash still counts the arc, in milliseconds. |
| `smashFall` | `1.5` | Fall distance from which a smash counts as a mace smash. |
| `searchRadius` | `4` | Blocks around you searched for your golem. |
| `topMargin` | `0.6` | How far above or below the golem's top your feet may be, in blocks. |
| `edgeMargin` | `0.4` | How far past the golem's edge you may land, in blocks. |

### Ground Pound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ground Pound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/2-golem-ground-pound.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your iron golems' punches throw what they hit, and the pack around it, away from you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `2, 3, 4` | About how far a punched mob is thrown at levels 1, 2 and 3, in blocks. |
| `golemCooldownMillisByLevel` | `6000, 5000, 4000` | Time each golem waits between two throwing punches at levels 1, 2 and 3, in milliseconds. |
| `speedPerBlock` | `0.16` | Sideways speed given per block of throw. |
| `lift` | `0.35` | Upward speed given to each thrown mob. |
| `packRadius` | `2.5` | Blocks around the punched mob within which its pack is thrown too. |
| `maxNeighbours` | `3` | Most other mobs thrown with the punched one. |

### Pocket Rider

Third slot. No cooldown.

In Mass Shift's Pocket form you can ride your copper golem. It keeps working and moves faster with you aboard.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `0.1, 0.2, 0.3` | Extra speed share your copper golem gets with you aboard at levels 1, 2 and 3. |
| `pocketScale` | `0.75` | Largest size at which you count as in Pocket form, as your scale. |

## Nether

Golemancy leading Nether makes the Infernal Artificer.

### Golem Barterer

First slot. No cooldown.

A golem with gold ingots in its home chest tosses one to a piglin near it now and then, as if you had thrown it, so Piglin Broker credits you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `tossMillisByLevel` | `10000, 8000, 5000` | Time each golem waits between two tosses at levels 1, 2 and 3, in milliseconds. |
| `piglinsByLevel` | `1, 2, 3` | Most piglins one golem tosses to at a time at levels 1, 2 and 3. |
| `piglinRadius` | `8` | Blocks around the golem it looks for piglins. |
| `radius` | `96` | Blocks from you within which golems barter. |

### Basalt Breakers

Second slot. No cooldown.

Your Breaker golems break basalt, blackstone and netherrack faster in the Nether.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fasterByLevel` | `0.25, 0.5, 0.75` | How much faster Breakers work in the Nether at levels 1, 2 and 3. 0.25 is 25% faster. |

### Ghast Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ghast Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/3-ghast-guard.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Guardian golems near you knock ghast fireballs back toward the ghast before they reach you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | Blocks from you within which a Guardian knocks fireballs back at levels 1, 2 and 3. |
| `golemCooldownMillisByLevel` | `10000, 8000, 6000` | Time each Guardian waits between two knocks at levels 1, 2 and 3, in milliseconds. |
| `returnSpeed` | `1.2` | Speed of a knocked back fireball. |

## Pickaxes

Golemancy leading Pickaxes makes the Deep Artificer.

### Miner's Core

First slot. No cooldown.

A Breaker golem with a pickaxe in its home chest vein-mines connected ore. From level 2 it smelts iron, gold and copper, and at level 3 its pickaxe never drops below 1 durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `veinByLevel` | `4, 8, 16` | Most connected ore blocks mined after each break at levels 1, 2 and 3. |
| `smeltLevel` | `2` | Level from which iron, gold and copper come out smelted. |
| `durabilityFloorLevel` | `3` | Level from which the golem's pickaxe never drops below 1 durability. |

### Golem Survey

Second slot. No cooldown.

When a Breaker golem finishes a break, it runs a Quarry Sense scan from where it stands and the ore it finds glows for you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 9, 12` | Blocks around the golem the scan reaches at levels 1, 2 and 3; half of it up and down. |
| `glowMillisByLevel` | `10000, 15000, 20000` | How long found ore glows at levels 1, 2 and 3, in milliseconds. |
| `golemCooldownMillisByLevel` | `60000, 45000, 30000` | Time each golem waits between two scans at levels 1, 2 and 3, in milliseconds. |
| `maxChecked` | `8000` | Most blocks one scan looks at. |
| `maxShown` | `24` | Most ore blocks one scan shows. |

### Tempered Frames

Third slot. No cooldown.

Breaker golems harden as they mine, gaining Stone Skin stacks and the Resistance that comes with them while they keep working.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxStacksByLevel` | `2, 3, 4` | Most Stone Skin stacks one golem builds at levels 1, 2 and 3. |
| `decayMillis` | `10000` | Time without a break after which a golem's stacks are lost, in milliseconds. |
| `stacksPerAmplifier` | `2` | Stacks needed for each Resistance level above the first. |
| `maxAmplifier` | `1` | Highest Resistance amplifier; 1 is Resistance II. |

## Ranged

Golemancy leading Ranged makes the Far-Sighted Artificer.

### Archer Golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Archer Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/1-archer-golems.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your Guardian and iron golems shoot arrows from your inventory at hostile mobs, with your Force Shot and Arrow Piercing. Arrow Recovery sends some spent arrows back to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `1, 2, 3` | Most golems that shoot in one volley at levels 1, 2 and 3. |
| `rangeByLevel` | `8, 12, 16` | Blocks from each golem it shoots at, at levels 1, 2 and 3. |
| `shotMillisByLevel` | `3000, 2500, 2000` | Time between two volleys at levels 1, 2 and 3, in milliseconds. |
| `escortRadius` | `24` | Blocks from you within which golems join a volley. |
| `arrowDamage` | `4` | Damage of one golem arrow before Force Shot. |
| `forceBonusPerLevel` | `0.15` | Extra damage share per level of Force Shot you have. |
| `maxPierced` | `3` | Most extra mobs one arrow passes through with Arrow Piercing. |
| `pierceReach` | `3` | Blocks past the target a pierced mob can stand. |
| `recoveryChancePerLevel` | `0.15` | Chance per level of Arrow Recovery that a spent arrow comes back to you. |
| `maxScanned` | `48` | Most nearby entities a golem looks through for a target. |

### Pinning Snow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pinning Snow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/2-pinning-snow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your frost golems' snowballs carry your Pinning Shot slow.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Pinning Shot slow time the snowballs carry, at levels 1, 2 and 3. |
| `reapplyMillis` | `1000` | Time before snowballs can pin the same target again, in milliseconds. |

### Returned Fire

<div class="adapt-demo">
<video aria-label="First-person demonstration of Returned Fire" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/3-returned-fire.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

An arrow a Guardian golem takes for you is thrown back into the shooter.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnedByLevel` | `0.3, 0.45, 0.6` | Share of the arrow's damage the shooter takes back, at levels 1, 2 and 3. |
| `maxRange` | `32` | Farthest shooter the golem can send an arrow back to, in blocks. |

## Rift

Golemancy leading Rift makes the Rifted Artificer.

### Void Deposit

First slot. No cooldown.

A golem whose home chest is an ender chest delivers what it carries into your own ender chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `1, 2, 3` | Most golems that deliver into your ender chest at levels 1, 2 and 3. |

### Pocket Stasis

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Stasis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/2-pocket-stasis.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A golem you pack with Stasis goes straight into your ender chest. Take its Dormant Golem out anywhere and wake it there.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heldByLevel` | `1, 2, 3` | Most Dormant Golems your ender chest holds this way at levels 1, 2 and 3. |

### Magnet Gatherers

<div class="adapt-demo">
<video aria-label="First-person demonstration of Magnet Gatherers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/3-magnet-gatherers.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Gatherer golems pull nearby drops to them on a pulse, as Void Magnet pulls drops to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 6, 8` | Blocks around a Gatherer its pull reaches at levels 1, 2 and 3. |
| `pullSpeed` | `0.4` | Speed drops are pulled at. |
| `closeEnough` | `1` | Blocks from the golem at which a drop is left alone. |
| `maxItems` | `16` | Most drops one Gatherer pulls per pulse. |
| `maxGolems` | `8` | Most Gatherers that pull at once. |
| `reach` | `96` | Blocks from you within which Gatherers pull. |

## Seaborne

Golemancy leading Seaborne makes the Tidal Artificer.

### Fortune Anglers

First slot. No cooldown.

Angler golems roll Fisher's Fantasy on their catches at part of your chance, and with Fish Whisperer fish come to their bobbers sooner.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Fisher's Fantasy chance the golem rolls at levels 1, 2 and 3. |
| `shorterWaitByLevel` | `0.1, 0.2, 0.3` | How much shorter the golem waits for a bite with Fish Whisperer at levels 1, 2 and 3. |
| `chancePerFantasyLevel` | `0.08` | Chance per Fisher's Fantasy level of one extra catch. |

### Swimming Gatherers

<div class="adapt-demo">
<video aria-label="First-person demonstration of Swimming Gatherers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/2-swimming-gatherers.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Gatherer golems wade out for drops floating in water or sunk on the bottom near them, moving as Dolphin's Grace moves you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 9, 12` | Blocks around a Gatherer it reaches drops in water at levels 1, 2 and 3. |
| `pullSpeed` | `0.3` | Speed drops in water are drawn in at. |
| `graceTicks` | `40` | Ticks of Dolphin's Grace a Gatherer in water gets each pulse. |
| `maxItems` | `16` | Most drops one Gatherer draws in per pulse. |
| `maxGolems` | `8` | Most Gatherers that wade at once. |
| `radius` | `96` | Blocks from you within which Gatherers wade. |

### Brine Golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brine Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/3-brine-golems.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your golems standing in water or rain heal as Brine Skin heals you and take less damage. Frost golems are left out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `regenerationByLevel` | `0, 0, 1` | Regeneration amplifier given to wet golems at levels 1, 2 and 3; 0 is Regeneration I. |
| `reductionByLevel` | `0.05, 0.1, 0.15` | Share of damage wet golems ignore at levels 1, 2 and 3. |
| `regenerationTicks` | `60` | Ticks each Regeneration lasts; it is renewed while the golem stays wet. |
| `radius` | `48` | Blocks from you within which your golems are checked. |
| `maxGolems` | `16` | Most golems given Regeneration in one pulse. |

## Stealth

Golemancy leading Stealth makes the Silent Artificer.

### Silent Sentry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silent Sentry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/1-silent-sentry.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Guardian golems stay invisible and silent until a mob targets you. Then one appears behind it, and its first hit lands with part of your Assassinate.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the ambush bonus the first hit deals at levels 1, 2 and 3. |
| `golemCooldownMillisByLevel` | `30000, 20000, 15000` | Time each Guardian waits before it hides again after an ambush at levels 1, 2 and 3, in milliseconds. |
| `ambushBonusPerAssassinateLevel` | `0.5` | Extra damage share of the first hit per level of Assassinate you have, before the level share. |
| `hideRadius` | `24` | Blocks from you within which Guardians hide. |
| `ambushRadius` | `16` | Blocks from you within which a hidden Guardian answers a mob targeting you. |
| `behindDistance` | `1.5` | Blocks behind the mob the Guardian appears. |
| `commandMillis` | `10000` | How long the Guardian stays on the ambushed mob, in milliseconds. |

### Smoking Frame

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smoking Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/2-smoking-frame.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A golem that takes a heavy hit puffs out a smoke cloud. Mobs around it go blind, and you are hidden if you stand close.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cloudMillisByLevel` | `2000, 3000, 4000` | How long the cloud blinds and hides at levels 1, 2 and 3, in milliseconds. |
| `golemCooldownMillisByLevel` | `40000, 30000, 20000` | Time each golem waits between two clouds at levels 1, 2 and 3, in milliseconds. |
| `heavyHitShare` | `0.1` | Share of the golem's maximum health one hit must take to count as heavy. |
| `heavyHitMinimum` | `4` | Smallest hit that counts as heavy, in health. |
| `cloudRadius` | `3` | Blocks around the golem the cloud covers. |
| `maxBlinded` | `8` | Most mobs one cloud blinds. |

### Shared Shadow

Third slot. No cooldown.

While you are Shadowmelded, golems that follow you are hidden too, and mobs do not target them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `1, 2, 3` | Most following golems hidden with you at levels 1, 2 and 3. |
| `followRadius` | `16` | Blocks from you within which a following golem is hidden. |

## Swords

Golemancy leading Swords makes the Bladed Artificer.

### Drilled Skeletons

First slot. No cooldown.

Bone golems that hold a sword fight with your sword skills: Bloody Blade bleeds, Poisoned Blade poisons and Hamstring slows.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.7, 1` | Share of your own level of each sword adaptation the golem fights with, at levels 1, 2 and 3. |
| `golemCooldownMillis` | `3000` | Time each golem waits between two hits that carry your sword effects, in milliseconds. |
| `bleedDamagePerPulse` | `1` | Bleed damage dealt each second while a bleed lasts. |
| `bleedPulsesPerLevel` | `1` | Seconds a bleed lasts per level of Bloody Blade the golem fights with. |
| `poisonTicksPerLevel` | `40` | Poison ticks per level of Poisoned Blade the golem fights with. |
| `slowTicksPerLevel` | `30` | Slowness ticks per level of Hamstring the golem fights with. |
| `strongSlowLevel` | `3` | Hamstring level, after the share, from which the slow is Slowness II. |

### Golem Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/2-golem-riposte.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

When a Guardian golem near you takes a hit, your Riposte Window opens on the attacker as if you had blocked it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `coverRadius` | `8` | Blocks from you within which a Guardian's hit counts as meant for you. |

### Golem Whetstone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Whetstone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/3-golem-whetstone.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Copper golems at home with a grindstone in reach sharpen swords in their home chest, as Whetstone Ritual does, so your spare blades are ready when you pick them up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sharpMillisByLevel` | `1200000, 1800000, 2400000` | How long a sharpened sword stays sharp at levels 1, 2 and 3, in milliseconds. |
| `golemCooldownMillis` | `60000` | Time each golem waits between two swords, in milliseconds. |
| `bonusDamage` | `1.5` | Extra damage a sharp sword deals per hit. |
| `homeReach` | `6` | Blocks from its home chest a golem counts as at home. |
| `grindstoneReach` | `3` | Blocks from the golem a grindstone may stand. |
| `radius` | `96` | Blocks from you within which golems sharpen. |

## Taming

Golemancy leading Taming makes the Wild Artificer.

### Kennel Core

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Your Rancher golems become keepers: each round they heal your pets and the animals you fed or bred around their home and lead strays back.

| Key | Default | What it does |
|---|---|---|
| `radiusAtFirstLevel` | `10` | Keeper reach around its home at level 1, in blocks. |
| `radiusAtTopLevel` | `18` | Keeper reach around its home at the top level, in blocks. |
| `strayReach` | `16` | How far past its reach a keeper still finds its strays, in blocks. |
| `healAtFirstLevel` | `3` | Health each tended animal regains per round at level 1. |
| `healAtTopLevel` | `6` | Health each tended animal regains per round at the top level. |
| `animalsAtFirstLevel` | `6` | Most animals each keeper tends per round at level 1. |
| `animalsAtTopLevel` | `16` | Most animals each keeper tends per round at the top level. |
| `roundMillisAtFirstLevel` | `20000` | Time between keeper rounds at level 1, in milliseconds. |
| `roundMillisAtTopLevel` | `10000` | Time between keeper rounds at the top level, in milliseconds. |

### Pet Warden

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Warden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-taming/2-pet-warden.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Guardian golems watch over your pets too. A mob that hurts one of your pets near a Guardian becomes that golem's target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `16, 20, 24` | Blocks from the hurt pet within which a Guardian takes up its defence at levels 1, 2 and 3. |
| `commandMillis` | `15000` | How long the Guardian stays on the attacker before it returns, in milliseconds. |

### Stasis Kennel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stasis Kennel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-taming/3-stasis-kennel.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Right-click one of your pets with the Artificer's Crook to hold it in stasis where it stands, the way Stasis holds a golem: it cannot move, be hurt or wander off until you wake it the same way.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petsByLevel` | `1, 2, 3` | Pets held in stasis at once at levels 1, 2 and 3. |

## TragOul

Golemancy leading TragOul makes the Sanguine Artificer.

### Bone Legion

First slot. No cooldown.

Hand a golem core to one of your skeletal servants and it works as a bone golem. Its lifetime only runs while it is idle; then it crumbles and drops the core. Legionnaires still count toward your servant cap.

| Key | Default | What it does |
|---|---|---|
| `capAtFirstLevel` | `1` | Most legionnaires at level 1. They still count toward your servant cap. |
| `capAtTopLevel` | `3` | Most legionnaires at the top level. They still count toward your servant cap. |
| `lifeMillisAtFirstLevel` | `30000` | Idle lifetime of a legionnaire at level 1, in milliseconds. |
| `lifeMillisAtTopLevel` | `60000` | Idle lifetime of a legionnaire at the top level, in milliseconds. |
| `surveyMillis` | `10000` | Time between searches for legionnaires loaded from disk, in milliseconds. |
| `cooldownMillis` | `0` | Cooldown between two enlistments, in milliseconds. |

### Bone Shift

Second slot. No cooldown.

When one of your golems falls, a skeletal servant climbs out of the wreck and takes over its shift, fighting there for a while. It counts toward your servant cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shiftTicksByLevel` | `200, 400, 600` | How long the servant fights at levels 1, 2 and 3, in ticks. |
| `ownerReach` | `64` | Farthest you can be from the fallen golem for a servant to rise, in blocks. |

### Painful Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Painful Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/3-painful-guard.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A mob that hits one of your Guardian golems loses health, and the golem heals for what it lost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainByLevel` | `1, 1.5, 2` | Health drained from the attacker and given to the golem per hit, at levels 1, 2 and 3. |

## Unarmed

Golemancy leading Unarmed makes the Iron-Fisted Artificer.

### Brawler Frame

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brawler Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/1-brawler-frame.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your iron golems build a combo of their own punches, and the last punch of a run hurls the target as Grapple does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `punchesByLevel` | `6, 5, 4` | Golem punches in a run before the last one hurls the target, at levels 1, 2 and 3. |
| `comboWindowMillis` | `4000` | Longest pause between two punches that keeps the run going, in milliseconds. |
| `hurlSpeed` | `1.1` | Sideways speed of the hurl. |
| `hurlLift` | `0.5` | Upward speed of the hurl. |

### Golem Clap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/2-golem-clap.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

When three or more hostiles close in on you, a Guardian golem near you claps them back, as Shockwave Clap does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `swarmSize` | `3` | Hostiles that must be close around you before the golem claps. |
| `swarmRadius` | `4` | Blocks around you that count as close. |
| `guardianRadius` | `10` | Blocks from you within which a Guardian can clap. |
| `force` | `1.1` | Sideways speed of the clap. |
| `upwardForce` | `0.35` | Upward speed of the clap. |
| `maxPushed` | `12` | Most hostiles one clap pushes. |

### Opening Bell

<div class="adapt-demo">
<video aria-label="First-person demonstration of Opening Bell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/3-opening-bell.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

When your iron golem takes a hit beside you, your next bare hand hit lands as a Sucker Punch without the sprint.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `armedMillis` | `3000` | How long after the golem's hit your bare hand punch counts, in milliseconds. |
| `besideRadius` | `4` | Blocks from you within which the golem counts as beside you. |

## Fuel

An upgrade that overcharges with Golemancy's Fuel takes 1 copper or iron nugget. The settings are in `adaptations/adapt/golemancy/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `amount` | `1` | Nuggets taken per use. |

## See also

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Golemancy upgrades](/adapt/upgrades/golemancy). Skill: [Golemancy](/adapt/34-skill-golemancy).
