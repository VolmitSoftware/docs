---
title: "Mutation Abilities - Seaborne"
description: "The abilities of every mutation Seaborne leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) Seaborne leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When Seaborne is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/seaborne/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/seaborne/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

Seaborne leading Agility makes the Fleet Tidecaller.

### Surface Breach

<div class="adapt-demo">
<video aria-label="First-person demonstration of Surface Breach" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/1-surface-breach.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Hydro Jet that bursts out through the surface keeps flying: you get Air Dash charges to spend with a left click in the air, and the landing rolls on its own with no sneak.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dashesByLevel` | `1, 1, 2` | Air Dash charges a breach gives at levels 1, 2 and 3; left click in the air to dash. |
| `rollFallByLevel` | `10, 15, 20` | Longest fall in blocks the landing rolls off at levels 1, 2 and 3. |
| `windowMillis` | `6000` | How long after the breach the dashes and the roll stay ready, in milliseconds. |
| `lift` | `0.4` | Upward push added as you leave the water. |
| `dashSpeed` | `1.1` | Speed of each Air Dash in blocks per tick. |
| `watchTicks` | `20` | Ticks after the jet within which leaving the water counts as a breach. |

### Current Wind

<div class="adapt-demo">
<video aria-label="First-person demonstration of Current Wind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/2-current-wind.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sprint swimming builds your Wind Up as land sprinting does. You climb out of the water already at speed, and the buildup waits a few seconds for you to start running.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `storedShareByLevel` | `0.4, 0.6, 0.8` | Share of Wind Up's top speed sprint swimming can store at levels 1, 2 and 3. |
| `holdMillisByLevel` | `3000, 4000, 5000` | How long the stored speed waits for you to start running, in milliseconds, at levels 1, 2 and 3. |
| `topSpeedBonus` | `0.4` | Movement speed of Wind Up's top speed, as a share of base speed. |
| `buildPerSecond` | `0.2` | Share of top speed built per second of sprint swimming. |
| `carryTicks` | `60` | Ticks the carried speed lasts once you run. |

### Thunder Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thunder Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/3-thunder-dash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 12 s at levels 1, 2 and 3.

In rain, an Air Dash that ends within 2 blocks of a mob calls Storm Strike's lightning down on it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageShareByLevel` | `0.5, 0.75, 1` | Share of Storm Strike's damage the bolt deals at levels 1, 2 and 3. |
| `reach` | `2` | Distance in blocks from the dash's end at which a mob is struck. |
| `watchTicks` | `10` | Ticks after the dash that a mob can still be reached. |
| `dashSpeed` | `0.6` | Speed in blocks per tick that marks the click as a dash. |

## Architect

Seaborne leading Architect makes the Stonewrought Tidecaller.

### Wet Masonry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wet Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/1-wet-masonry.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you are wet, every slab, stair, fence, wall, pane or lantern you place comes waterlogged, and it keeps working for a while after you dry off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lingerMillisByLevel` | `10000, 20000, 30000` | How long after you dry off placements still come waterlogged at levels 1, 2 and 3, in milliseconds. |

### Reef Breaker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reef Breaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/2-reef-breaker.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Turtle Miner mines prismarine, sea lanterns and other ocean monument blocks much faster. From level 2 they drop as themselves.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `1.5, 2, 3` | Times the mining speed on monument blocks at levels 1, 2 and 3. |
| `wholeDropLevel` | `2` | Level from which monument blocks drop as themselves. |
| `boostTicks` | `40` | Ticks each boost lasts after a swing. |

### Built Pond

Third slot. No cooldown.

Fishing in water closed in on all sides by blocks you placed rolls bonus catches more often.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseChance` | `0.1` | Bonus catch chance per catch outside the boost. |
| `bonusByLevel` | `0.05, 0.1, 0.15` | Points of bonus catch chance a built pond adds at levels 1, 2 and 3. |
| `minimumWaterByLevel` | `25, 16, 9` | Fewest water blocks a pond needs at levels 1, 2 and 3. |
| `maximumWater` | `128` | Most water blocks checked; a bigger body of water is open water, not a pond. |
| `vanillaXp` | `2` | Vanilla XP dropped with each bonus catch. |

## Axes

Seaborne leading Axes makes the Cleaving Tidecaller.

### Breaching Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breaching Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/1-breaching-trident.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Thrown trident hits strip armor as Sunder does and keep a raised shield down, as Shield Splitter does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `1, 2, 3` | Most Sunder stacks thrown tridents build on one target at levels 1, 2 and 3. |
| `armorPerStack` | `2` | Armor points each stack takes away. |
| `toughnessRatio` | `0.5` | Armor toughness taken per stack, as a share of the armor taken. |
| `durationTicks` | `120` | Ticks the stripped armor stays off after the last hit. |
| `shieldTicksByLevel` | `20, 40, 60` | Ticks a struck player's raised shield stays disabled at levels 1, 2 and 3. |

### Storm Slam

Second slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

An Axe Ground Smash in rain or water calls Storm Strike lightning on some of the mobs it throws.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mobsByLevel` | `1, 2, 3` | Mobs struck by lightning per smash at levels 1, 2 and 3. |
| `radius` | `4` | Radius around you the smash throws mobs in, in blocks. |

### Mangrove Diver

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mangrove Diver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/3-mangrove-diver.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Turtle Miner's underwater speed also works for an axe on logs, roots and mangrove, and wood you cut underwater floats straight into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of Turtle Miner's underwater bonus axes get on wood at levels 1, 2 and 3. |
| `fullBonus` | `0.8` | Submerged mining speed of the full bonus; 0.8 cancels the underwater penalty. |
| `boostTicks` | `40` | Ticks each boost lasts after a swing. |

## Blocking

Seaborne leading Blocking makes the Shielded Tidecaller.

### Ram Jet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ram Jet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/1-ram-jet.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

A Hydro Jet with a shield in your off hand becomes a ram: the first mob in your path takes Bulwark Bash damage and is shoved and slowed. The shield cools down as after a bash.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `3, 4, 5` | Bash damage of the ram at levels 1, 2 and 3. |
| `reach` | `1.8` | Distance in blocks at which the jet reaches a mob. |
| `watchTicks` | `12` | Ticks after the jet that a mob can still be rammed. |
| `shove` | `1.4` | Shove strength in blocks per tick. |
| `slowTicks` | `60` | Ticks the rammed mob is slowed. |
| `slowAmplifier` | `1` | Slowness amplifier of the ram; 0 is Slowness I. |
| `shieldCooldownTicks` | `20` | Ticks the shield cools down after a ram, as after a bash. |

### Ward Shell

Second slot. No cooldown.

Tidal Ward holds more absorption while a shield rests in your off hand. The extra builds while you stand in the rain behind it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `2, 4, 6` | Extra ward absorption room at levels 1, 2 and 3; 2 points are a heart. |
| `gainPerSecond` | `0.5` | Extra points gained per second in the rain. |
| `drainPerSecond` | `2` | Extra points lost per second without the shield or once dry. |

### Prow Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Prow Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/3-prow-guard.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While you swim with a shield in your off hand, drowned tridents, other mob projectiles and guardian beams that come at you from ahead are blocked by it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arcByLevel` | `60, 90, 120` | Width of the front arc that is guarded at levels 1, 2 and 3, in degrees. |
| `durabilityPerBlock` | `2` | Shield durability each block costs. |

## Brewing

Seaborne leading Brewing makes the Distilled Tidecaller.

### Rain Dilution

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rain Dilution" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/1-rain-dilution.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you are wet, harmful effects on you wear off faster, and your helpful potion effects gain time for each second you stay wet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wearByLevel` | `1.5, 2, 3` | How many times as fast harmful effects wear off while wet at levels 1, 2 and 3. |
| `gainTicksByLevel` | `5, 10, 20` | Ticks helpful effects gain per wet second at levels 1, 2 and 3. |
| `maxTicks` | `9600` | Longest a helpful effect can be stretched to, in ticks. |

### Tipped Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tipped Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/2-tipped-trident.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Throw a trident with a potion you brewed in your off hand and the trident is dipped in it. Its next few hits give the target a short dose of that potion, and the bottle is used up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsByLevel` | `2, 3, 4` | Hits the dipped trident doses at levels 1, 2 and 3. |
| `doseTicksByLevel` | `80, 100, 120` | Ticks of the potion's effect each hit gives at levels 1, 2 and 3. |

### Jet Wake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Jet Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/3-jet-wake.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A Hydro Jet carries your brews with it. Players you jet past get a copy of your beneficial potion effects for a short while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `100, 160, 240` | Ticks the copies last at levels 1, 2 and 3. |
| `effectsByLevel` | `1, 2, 3` | Effects shared at levels 1, 2 and 3, longest first. |
| `reach` | `2.5` | Distance in blocks at which you pass a player. |
| `watchTicks` | `12` | Ticks after the jet that players can still be passed. |
| `maxAllies` | `4` | Most players one jet shares with. |

## Chronos

Seaborne leading Chronos makes the Timeless Tidecaller.

### Echo Trident

First slot. No cooldown.

Your thrown trident leaves a Temporal Echo that hits the same target a moment later for part of the damage. From level 2 the echo can call Storm Strike's lightning.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.3, 0.4, 0.5` | Share of the hit the echo deals at levels 1, 2 and 3. |
| `delayTicks` | `10` | Ticks between the hit and its echo. |
| `stormLevel` | `2` | Level from which the echo calls Storm Strike's lightning while you are wet. |
| `stormGapMillis` | `3000` | Shortest time between two echo bolts on one target, in milliseconds. |

### Frozen Bolt

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Storm Strike's lightning holds what it hits in a small Stasis Field for a moment, so the mob hangs in place for your next throw.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `20, 30, 40` | Ticks the struck mob is held at levels 1, 2 and 3. |

### Breath Bank

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breath Bank" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/3-breath-bank.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Air you have past a full bar while swimming is not wasted. It goes into your Time in a Bottle as stored time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bubblesPerSecondByLevel` | `4, 3, 2` | Spare bubbles, one a second, banked per stored second at levels 1, 2 and 3. |
| `maxStoredSeconds` | `600` | Most seconds a bottle can hold from banked breath. |

## Crafting

Seaborne leading Crafting makes the Forged Tidecaller.

### Gutting Table

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gutting Table" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-crafting/1-gutting-table.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Fish you catch can come with an extra portion, as Provisioner gives, and junk such as boots, bowls and rods comes up already broken into its materials.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `portionChanceByLevel` | `0.25, 0.5, 0.75` | Chance a caught fish brings an extra portion at levels 1, 2 and 3. |

### Tide Mending

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tide Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-crafting/2-tide-mending.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A thrown trident that hits comes back with some durability restored, using a prismarine shard from your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durabilityByLevel` | `3, 6, 10` | Durability restored per prismarine shard at levels 1, 2 and 3. |

### Salvager's Kit

<div class="adapt-demo">
<video aria-label="First-person demonstration of Salvager&#x27;s Kit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-crafting/3-salvagers-kit.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Damaged tools and armor in a sunken chest you open for the first time come out partly repaired, as Tinkerer would fix them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairByLevel` | `0.25, 0.5, 0.75` | Share of the lost durability restored at levels 1, 2 and 3. |

## Discovery

Seaborne leading Discovery makes the Wayfaring Tidecaller.

### Charted Catch

First slot. Cooldown: 1 min.

Some catches come up as a sea chart naming the nearest structure you have not visited yet. Trailblazer pays when you get there.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 60000, 60000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.14, 0.2` | Chance a catch brings up a chart at levels 1, 2 and 3. |
| `structures` | `"minecraft:shipwreck", "minecraft:ocean_ruin_cold", "minecraft:ocean_ruin_warm", "minecraft:buried_treasure", "minecraft:monument"` | Structure types a chart can lead to, one picked at random. |
| `searchChunks` | `32` | How far a chart searches, in chunks. |

### Sunken Relics

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sunken Relics" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/2-sunken-relics.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A sunken chest or barrel you open for the first time can hold a pottery sherd or an armor trim template.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.083, 0.125, 0.2` | Chance a sunken container holds a relic at levels 1, 2 and 3. |

### Studied Waters

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Waters" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/3-studied-waters.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Thrown tridents deal more of your Field Notes bonus against drowned, guardians and other water mobs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `1.5, 2, 2.5` | Times your banked Field Notes bonus a thrown trident deals to water mobs at levels 1, 2 and 3. |

## Enchanting

Seaborne leading Enchanting makes the Runic Tidecaller.

### Deep Tome

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Tome" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/1-deep-tome.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A catch can be an enchanted book holding one enchantment already on your rod or trident, and at level 3 one level above it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.05, 0.1, 0.15` | Chance a catch brings up a book at levels 1, 2 and 3. |
| `extraLevelsByLevel` | `0, 0, 1` | Levels the book holds above your rod's enchantment at levels 1, 2 and 3. |

### Drowned Siphon

Second slot. No cooldown.

A drowned you kill with a trident can give up its own trident, keeping any enchantments on it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.15, 0.25, 0.35` | Chance the drowned drops its trident at levels 1, 2 and 3. |

### Brine Mend

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brine Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/3-brine-mend.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Brine Skin's healing in water also mends your gear with Mending, a little durability for each heart it gives back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durabilityPerHeartByLevel` | `1, 2, 3` | Durability mended per heart healed at levels 1, 2 and 3. |

## Excavation

Seaborne leading Excavation makes the Earthen Tidecaller.

### Seabed Bore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seabed Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/1-seabed-bore.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Hydro Jet aimed into sand, gravel, clay or mud bores straight through, and the dug blocks land in your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `2, 4, 6` | Blocks one jet bores at levels 1, 2 and 3. |
| `reach` | `1.2` | Distance ahead of you checked for soft ground, in blocks. |
| `watchTicks` | `10` | Ticks after the jet that soft ground can still be reached. |

### Muddy Waters

<div class="adapt-demo">
<video aria-label="First-person demonstration of Muddy Waters" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/2-muddy-waters.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Fishing in water with a sand, clay, gravel or mud bottom can hook Treasure Hunter's loot instead of a fish.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.05, 0.08, 0.12` | Chance a catch over a soft bottom is treasure at levels 1, 2 and 3. |

### Trident Spade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trident Spade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/3-trident-spade.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s.

A thrown trident that hits sand, gravel, clay or mud digs a short hole and brings the drops back with it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 8000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `1, 2, 3` | Blocks dug straight down from the hit at levels 1, 2 and 3. |
| `returnTicks` | `10` | Ticks after the hit before the drops reach your inventory. |

## Golemancy

Seaborne leading Golemancy makes the Clockwork Tidecaller.

### Storm Charge

First slot. No cooldown.

Storm Strike lightning arcs to your copper golems nearby and sets off Static Overdrive without hurting them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `1, 2, 3` | Copper golems charged per strike at levels 1, 2 and 3. |
| `radiusByLevel` | `6, 9, 12` | Reach of the arc around you in blocks at levels 1, 2 and 3. |
| `overdriveTicksByLevel` | `100, 200, 300` | Ticks of overdrive speed at levels 1, 2 and 3. |
| `speedAmplifier` | `1` | Speed amplifier of the overdrive; 1 is Speed II as Static Overdrive gives. |

### Diving Bell

Second slot. No cooldown.

Standing within 3 blocks of your iron golem underwater refills your air, as if Organic Oxygen Tank drew it from the golem.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bubblesByLevel` | `1, 2, 3` | Air bubbles refilled each second at levels 1, 2 and 3; a full bar holds 10. |
| `reach` | `3` | Distance to your golem in blocks. |

### Ward Wall

Third slot. Cooldown: 6 s.

When a golem of yours beside you takes a hit for you while you are wet, your Tidal Ward gains absorption, even during its pause after damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 6000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wardByLevel` | `2, 3, 4` | Absorption points added per intercepted hit at levels 1, 2 and 3; 2 points are a heart. |
| `reach` | `4` | Distance in blocks between you and the golem for the hit to count. |

## Herbalism

Seaborne leading Herbalism makes the Verdant Tidecaller.

### Kelp Garden

First slot. Cooldown: 3 s.

While you swim, the kelp, sea pickles and coral fans around you grow as Wildgrowth grows crops, and your Tide Shrines near you count as fields. A hoe on kelp or sea pickles harvests the sea bed around it, leaving each root to grow back.

| Key | Default | What it does |
|---|---|---|
| `growthRadiusAtFirstLevel` | `4` | Radius of the underwater growth pulse at level 1, in blocks. |
| `growthRadiusAtTopLevel` | `8` | Radius of the underwater growth pulse at the top level, in blocks. |
| `samplesAtFirstLevel` | `3` | Spots tried each second at level 1. |
| `samplesAtTopLevel` | `8` | Spots tried each second at the top level. |
| `foodCost` | `0.15` | Hunger spent per growth stage, as Wildgrowth. |
| `foodFloor` | `6` | Food level growth never takes you under. |
| `shrineReach` | `48` | How near you must be for a Tide Shrine to count as a field, in blocks. |
| `fieldRadiusAtFirstLevel` | `3` | Radius of a sea bed harvest at level 1, in blocks. |
| `fieldRadiusAtTopLevel` | `6` | Radius of a sea bed harvest at the top level, in blocks. |
| `maxHarvestedColumns` | `48` | Most kelp stands one harvest cuts. |
| `harvestCooldownMillis` | `3000` | Time between harvests, in milliseconds; Harvest Moon's hoe cooldown. |

### Chummed Water

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chummed Water" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-herbalism/2-chummed-water.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

With seeds, bread or a crop in your off hand, fishing spends one per catch to raise the bonus catch chance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseChance` | `0.25` | Bonus catch chance per baited catch before the multiplier, as Fisher's Fantasy rolls it. |
| `multiplierByLevel` | `1.25, 1.5, 2` | Times the bonus catch chance bait gives at levels 1, 2 and 3. |
| `vanillaXp` | `2` | Vanilla XP dropped with each bonus catch. |

### Air Pockets

<div class="adapt-demo">
<video aria-label="First-person demonstration of Air Pockets" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-herbalism/3-air-pockets.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Breaking seagrass or kelp underwater gives back air, as Organic Oxygen Tank would.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bubblesByLevel` | `1, 2, 3` | Air bubbles given back per sea plant at levels 1, 2 and 3; a full bar holds 10. |

## Hunter

Seaborne leading Hunter makes the Feral Tidecaller.

### Trident Harpoon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trident Harpoon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/1-trident-harpoon.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your thrown trident hooks what it hits: as it recalls, the creature is dragged toward you. In water it is also marked with a glowing blood trail.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `2, 4, 6` | Blocks the hooked creature is dragged at levels 1, 2 and 3. |
| `recallTicks` | `8` | Ticks after the hit before the drag, as the trident recalls. |
| `speedPerBlock` | `0.22` | Pull speed per block of drag, in blocks per tick. |
| `maxSpeed` | `1.4` | Fastest pull in blocks per tick. |
| `lift` | `0.3` | Upward lift of the pull. |
| `trailTicks` | `200` | Ticks a creature hooked in water glows as a blood trail. |

### Ink Escape

Second slot. No cooldown.

Ink Veil's cloud also hides you: monsters it blinds lose track of you completely.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `40, 60, 80` | Ticks the blinded monsters cannot target you at levels 1, 2 and 3. |
| `maxTracked` | `256` | Most monsters kept off you at once. |

### Bitten Luck

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bitten Luck" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/3-bitten-luck.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

For a while after a creature hits you, your Luck doubles, Fish Whisperer's included.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `200, 300, 400` | Ticks the doubled Luck lasts after a hit at levels 1, 2 and 3. |

## Kinetics

Seaborne leading Kinetics makes the Kinetic Tidecaller.

### Jet Lance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Jet Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/1-jet-lance.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Hydro Jet bursts count as running speed for Charge Lance, so a jet into a mob with a spear or trident lands a charged hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargeDamage` | `8` | Damage of a Charge Lance hit at full running speed. |
| `speedShareByLevel` | `0.6, 0.8, 1` | Share of full running speed a jet counts as at levels 1, 2 and 3. |
| `reach` | `1.8` | Distance in blocks at which the jet reaches a mob. |
| `watchTicks` | `12` | Ticks after the jet that a creature can still be reached. |
| `knockback` | `1.2` | Knockback of the lance in blocks per tick. |

### Breach Leap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breach Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/2-breach-leap.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2 s.

Sprint swimming up out of the water throws you clear with Moon Jump's height, so you can clear a dock or a boat.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heightByLevel` | `2, 3, 4` | Extra height of the leap in blocks at levels 1, 2 and 3. |
| `riseSpeed` | `0.1` | Upward speed in blocks per tick that marks you as rising out of the water. |
| `gravity` | `0.08` | Gravity used to turn height into speed, in blocks per tick squared. |

### Gust Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gust Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/3-gust-trident.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A thrown trident that hits pushes the mobs around its target away in a small Windburst.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 3, 4` | Push radius around the target in blocks at levels 1, 2 and 3. |
| `mobsByLevel` | `3, 4, 6` | Most mobs pushed at levels 1, 2 and 3. |
| `strength` | `1.2` | Sideways push strength in blocks per tick. |
| `lift` | `0.4` | Upward push in blocks per tick. |

## Nether

Seaborne leading Nether makes the Infernal Tidecaller.

### Quenching Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quenching Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-nether/1-quenching-trident.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Trident hits on a burning target put the fire out in a burst of steam: the hit deals extra damage and the steam blinds monsters nearby. Fire from Magma Skin and Blaze Leech counts.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `2, 3, 4` | Extra damage of the quenching hit at levels 1, 2 and 3. |
| `radiusByLevel` | `2, 3, 4` | Radius in blocks the steam blinds monsters in at levels 1, 2 and 3. |
| `blindTicks` | `60` | Ticks of blindness the steam gives. |
| `perTargetMillis` | `10000` | Shortest time between two quenches of the same target, in milliseconds. |

### Lava Jet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Jet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-nether/2-lava-jet.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 s.

With Fire Resistance on you, sneaking in lava jets you forward as Hydro Jet does in water, at reduced strength.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `jetForce` | `1.3` | Force of a full jet in lava, as Maelstrom's jet. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the jet's push in lava at levels 1, 2 and 3. |
| `hungerCost` | `1.5` | Hunger exhaustion each lava jet costs. |

### Lava Fishing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Fishing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-nether/3-lava-fishing.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

With Fire Resistance on you, a bobber left in lava and reeled in can bring up quartz, magma cream, blaze rods and other Nether loot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseChance` | `0.5` | Chance a lava cast catches something, before the level multiplier. |
| `multiplierByLevel` | `1, 1.25, 1.5` | Times the catch chance at levels 1, 2 and 3. |
| `waitTicks` | `100` | Ticks the bobber must sit in lava before a reel can catch. |
| `vanillaXp` | `2` | Vanilla XP dropped with each lava catch. |

## Pickaxes

Seaborne leading Pickaxes makes the Deep Tidecaller.

### Deep Line

First slot. No cooldown.

Fishing below Y 0, catches can bring up raw iron, gold or copper, lapis, or rarely a diamond, and Autosmelt turns the raw ores into ingots.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusChance` | `0.5` | Chance of a bonus roll on each deep catch, as Fisher's Fantasy rolls it. |
| `oreShareByLevel` | `0.3, 0.45, 0.6` | Share of bonus rolls that come up as ore at levels 1, 2 and 3. |
| `belowY` | `0` | Height the bobber must be below for ore to bite. |

### Deep Water Core

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Water Core" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-pickaxe/2-deep-water-core.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Deep Core's speed on deepslate also counts under water, stacked with Turtle Miner, so a flooded deepslate cave mines as fast as a dry one.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `coreBonus` | `1` | Extra block break speed of full Deep Core on deepslate underwater, as a share of base speed. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of Deep Core's speed you keep underwater at levels 1, 2 and 3. |
| `boostTicks` | `40` | Ticks each boost lasts after a swing. |

### Prospector's Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Prospector&#x27;s Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-pickaxe/3-prospectors-trident.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 15 s, 10 s, 6 s at levels 1, 2 and 3.

A thrown trident that hits an ore breaks it as your pickaxe would, with Autosmelt, and brings the drop back to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 10000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnTicks` | `10` | Ticks after the hit before the drop reaches your inventory. |

## Ranged

Seaborne leading Ranged makes the Far-Sighted Tidecaller.

### Seeking Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seeking Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-ranged/1-seeking-trident.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Thrown tridents take your arrow tricks: they pierce to the mob behind their target, from level 2 ricochet to another, and at level 3 home on the creature you look at.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pierceShare` | `0.5` | Share of the hit the pierced mob behind the target takes. |
| `pierceReach` | `3` | How far behind the target a mob can be to be pierced, in blocks. |
| `ricochetLevel` | `2` | Level from which the trident ricochets to another nearby mob. |
| `ricochetShare` | `0.5` | Share of the hit a ricochet deals. |
| `ricochetReach` | `6` | Reach of a ricochet in blocks. |
| `homingLevel` | `3` | Level from which thrown tridents home on the creature you look at. |
| `homingRange` | `32` | How far you can lock onto a creature, in blocks. |
| `homingTicks` | `30` | Ticks a thrown trident keeps homing. |
| `homingSpeed` | `2` | Least speed of a homing trident in blocks per tick. |

### Pinning Hook

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pinning Hook" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-ranged/2-pinning-hook.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A mob you hook with your fishing rod gets Pinning Shot's slow while the line holds it, and for a moment after it lets go.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `afterTicksByLevel` | `40, 60, 80` | Ticks the slow lasts after the hook lets go at levels 1, 2 and 3. |
| `amplifier` | `2` | Slowness amplifier; 0 is Slowness I. |
| `checkTicks` | `10` | Ticks between checks that the line still holds. |
| `maxHoldTicks` | `600` | Most ticks one hook keeps a mob slowed. |

### Rain Quiver

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rain Quiver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-ranged/3-rain-quiver.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While you are wet, Arrow Recovery gets your arrows back more often, washed out of the target and back into your quiver.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `recoveryChance` | `0.3` | Arrow Recovery's chance this multiplies, per hit. |
| `multiplierByLevel` | `1.25, 1.5, 2` | Times Arrow Recovery's chance while wet at levels 1, 2 and 3. |

## Rift

Seaborne leading Rift makes the Rifted Tidecaller.

### Rift Hook

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Hook" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/1-rift-hook.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Reel in a mob on your fishing rod and it teleports to your side instead of being dragged.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxHealthByLevel` | `20, 40, 60` | Most max health a hooked mob can have at levels 1, 2 and 3. |

### Pearl Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pearl Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/2-pearl-trident.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Throw a trident with an ender pearl in your off hand and you follow it: where the trident lands, you arrive. The pearl is spent. Works from water at level 1 and anywhere from level 2.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dryLevel` | `2` | Level from which the throw works out of water. |

### Ender Creel

Third slot. No cooldown.

When your inventory is full, your catches go into your ender chest instead of the water: fish first, then treasure, then everything.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |

## Stealth

Seaborne leading Stealth makes the Silent Tidecaller.

### Ink Shroud

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ink Shroud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/1-ink-shroud.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

Ink Veil's cloud works like a Smoke Pellet: you turn invisible inside it, and mobs in it drop their target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `40, 60, 80` | Ticks you stay invisible at levels 1, 2 and 3. |
| `radius` | `6` | Radius of the cloud in which mobs lose you, in blocks. |

### Jet Decoy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Jet Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/2-jet-decoy.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 25 s, 20 s, 15 s at levels 1, 2 and 3.

A Hydro Jet leaves a Shadow Decoy where you started it. Whatever was chasing you keeps on at the decoy while you shoot away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `25000, 20000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `decoyTicksByLevel` | `40, 60, 80` | Ticks the decoy lasts at levels 1, 2 and 3. |
| `radius` | `12` | Radius in blocks in which the decoy pulls mobs off you. |

### Silent Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silent Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/3-silent-trident.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 15 s, 12 s, 10 s at levels 1, 2 and 3.

A trident you throw while sneaking or invisible, with no mob hunting you, lands as an Assassinate hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `assassinateBonus` | `1` | Extra damage of a full Assassinate hit, as a share of the hit. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the Assassinate bonus a silent throw deals at levels 1, 2 and 3. |
| `watchRadius` | `16` | Radius in blocks checked for mobs hunting you when you throw. |

## Swords

Seaborne leading Swords makes the Bladed Tidecaller.

### Riptide Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Riptide Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-swords/1-riptide-cut.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Hydro Jet through mobs with a sword in hand cuts them as sword hits with a Bloody Blade bleed, at Lunge Strike's reach, and the jet keeps going.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your sword's hit each cut deals at levels 1, 2 and 3. |
| `mobsByLevel` | `1, 2, 3` | Most mobs one jet cuts at levels 1, 2 and 3. |
| `reach` | `2.5` | Distance in blocks at which the jet cuts a mob, Lunge Strike's reach. |
| `watchTicks` | `12` | Ticks after the jet that mobs can still be cut. |
| `bleedPerPulse` | `0.5` | Damage of each bleed pulse a cut starts; pulses land every 5 ticks. |
| `bleedMillis` | `2000` | How long the bleed lasts, in milliseconds. |

### Tidal Edge Ward

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tidal Edge Ward" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-swords/2-tidal-edge-ward.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While you are wet, each sword kill puts absorption back into your Tidal Ward, even in the middle of a fight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wardByLevel` | `2, 3, 4` | Absorption points added per kill at levels 1, 2 and 3; 2 points are a heart. |

### Bleeding Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bleeding Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-swords/3-bleeding-trident.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Thrown tridents start a Bloody Blade bleed on what they hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of a full Bloody Blade bleed a thrown hit starts at levels 1, 2 and 3. |
| `damagePerPulse` | `0.5` | Damage of each bleed pulse at full share; pulses land every 5 ticks. |
| `bleedMillis` | `3000` | How long a bleed lasts, in milliseconds. |

## Taming

Seaborne leading Taming makes the Wild Tidecaller.

### Pod Leader

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pod Leader" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/1-pod-leader.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Feed a dolphin raw cod or salmon and it joins you as a pet for a while. It follows you, gets Tame Health and Tame Damage, and goes for whatever hits you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minutesByLevel` | `3, 6, 10` | Minutes the dolphin stays with you at levels 1, 2 and 3. |
| `healthPerLevel` | `4` | Max health the dolphin gains per Tame Health level. |
| `damagePerLevel` | `1` | Attack damage the dolphin gains per Tame Damage level. |
| `followDistance` | `6` | Distance in blocks past which the dolphin swims back to you. |
| `followSpeed` | `1.4` | Speed the dolphin swims back at. |

### Storm Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Storm Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/2-storm-pack.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

In rain, every few bites of your pets call Storm Strike's lightning on what they bite.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `everyByLevel` | `4, 3, 2` | Bites from one bolt to the next at levels 1, 2 and 3. |
| `maxTrackedPets` | `256` | Most pets whose bites are counted at once. |

### Ship's Cat

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ship&#x27;s Cat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/3-ships-cat.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 min, 7 min, 5 min at levels 1, 2 and 3.

A cat you own near you while you fish brings you a catch of its own now and then.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `600000, 420000, 300000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radius` | `8` | How near your cat must be while you fish, in blocks. |

## TragOul

Seaborne leading TragOul makes the Sanguine Tidecaller.

### Leeching Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Leeching Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/1-leeching-trident.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Thrown trident hits heal you for part of their damage, twice as much in rain, and the trident turns home after each heal.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.1, 0.15, 0.25` | Share of a thrown hit's damage healed at levels 1, 2 and 3. |
| `rainMultiplier` | `2` | Healing multiplier while rain falls on you. |
| `maxHealPerHit` | `6` | Most health one hit can heal. |

### Cursed Ink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cursed Ink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/2-cursed-ink.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Monsters blinded by your Ink Veil also get Curse of Frailty.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `60, 80, 100` | Ticks the curse lasts at levels 1, 2 and 3. |

### Thunder Pyre

Third slot. No cooldown.

A mob killed by your Storm Strike lightning sets off a Corpse Explosion with a bigger blast.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radius` | `3` | Blast radius before the multiplier, in blocks, as Corpse Explosion's. |
| `radiusMultiplierByLevel` | `1.25, 1.5, 2` | Times the blast radius at levels 1, 2 and 3. |
| `damageShareOfMaxHealth` | `0.25` | Blast damage as a share of the dead mob's max health. |
| `minimumDamage` | `3` | Least blast damage. |
| `maxTargets` | `8` | Most mobs one blast hits. |

## Unarmed

Seaborne leading Unarmed makes the Iron-Fisted Tidecaller.

### Jet Punch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Jet Punch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/1-jet-punch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Hydro Jet that ends at a creature with your hands empty lands a Sucker Punch at jet speed, with extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `punchDamage` | `4` | Damage of the punch before the jet bonus. |
| `bonusByLevel` | `0.2, 0.35, 0.5` | Extra punch damage at jet speed at levels 1, 2 and 3. |
| `reach` | `1.8` | Distance in blocks at which the jet reaches a creature. |
| `watchTicks` | `12` | Ticks after the jet that a creature can still be reached. |
| `knockback` | `1.2` | Knockback of the punch in blocks per tick. |

### Thunder Knuckle

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thunder Knuckle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/2-thunder-knuckle.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

A bare-handed punch that ends a full Combo Chain in rain or water calls Storm Strike's lightning, even when Storm Strike is waiting.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `comboHits` | `4` | Punches in a row that make a full Combo Chain. |
| `comboGapMillis` | `1500` | Longest gap between two punches of one chain, in milliseconds. |

### Tide Meditation

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tide Meditation" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/3-tide-meditation.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Meditation in water or rain also fills your Tidal Ward, and the ward holds more while you meditate.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `1, 2, 3` | Extra ward absorption room at levels 1, 2 and 3, in hearts doubled: 2 points are a heart. |
| `wardPerSecond` | `1` | Ward points meditation adds per second while you are wet. |
| `gainPerSecond` | `0.5` | Extra points gained per second while you meditate wet. |
| `stillDistance` | `0.15` | Farthest you may drift in half a second and still meditate, in blocks. |
| `drainPerSecond` | `2` | Extra points lost per second once dry. |

## Fuel

An upgrade that overcharges with Seaborne's Fuel takes 3 air bubbles and 2 points of hunger. The settings are in `adaptations/adapt/seaborne/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `bubbles` | `3` | Air bubbles taken per use; a full breath bar holds 10. |
| `hunger` | `2` | Hunger points taken per use. |

## See also

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Seaborne upgrades](/adapt/upgrades/seaborne). Skill: [Seaborne](/adapt/28-skill-seaborne).
