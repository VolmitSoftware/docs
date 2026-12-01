---
title: "Mutation Abilities - Chronos"
description: "The abilities of every mutation Chronos leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) Chronos leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When Chronos is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/chronos/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/chronos/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

Chronos leading Agility makes the Fleet Timekeeper.

### Borrowed Airtime

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Airtime" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/1-borrowed-airtime.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Pocket Watch pulse that slows your fall rearms a spent Air Dash charge. A dash taken while the slow holds travels farther.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rearmsByLevel` | `1, 1, 2` | Air Dash charges rearmed per airtime at levels 1, 2 and 3. |
| `fartherByLevel` | `0.25, 0.4, 0.6` | Extra dash distance while the slow fall holds at levels 1, 2 and 3. |

### Rewound Stride

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rewound Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/2-rewound-stride.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Second Chance rewind puts back the Slipstream speed you had built at your mark, so you sprint off at speed, and refills your Skyrunner charges.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `restoredByLevel` | `0.5, 0.75, 1` | Share of the Slipstream run-up you had at the mark that comes back, at levels 1, 2 and 3. |
| `sampleIntervalMillis` | `250` | How often your Slipstream run-up is sampled while you move, in milliseconds. |

### Escape Hour

<div class="adapt-demo">
<video aria-label="First-person demonstration of Escape Hour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/3-escape-hour.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Second Chance saves you, Wind Up jumps toward its top speed and Armor-Up gives you sprint armor at once. The slowed enemies around you get a clear look at your back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fillByLevel` | `0.5, 0.75, 1` | Share of the top speed reached at once at levels 1, 2 and 3. |
| `topSpeedBonus` | `0.5` | Movement speed bonus at a full Wind Up, as a share of base speed. |
| `armorByLevel` | `2, 4, 6` | Armor points granted at levels 1, 2 and 3. |
| `durationTicks` | `80` | Ticks the speed and armor last. |

## Architect

Chronos leading Architect makes the Stonewrought Timekeeper.

### Long Undo

First slot. Cooldown: 45 s.

Sneak and swap hands with a clock to undo your newest chalk fill, stamp, wand face or replace, reaching back tenfold further than Wrecking Hand. Each block still standing returns what it cost. Within 10 minutes, Time Lord's restoration near the spot puts the build back, paid again.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillis` | `45000` | Cooldown after the ability fires, in milliseconds. |
| `windowMinutesLevel1` | `10` | How old a build may be and still be undone at level 1, in minutes. |
| `windowMinutesLevel2` | `20` | How old a build may be and still be undone at level 2, in minutes. |
| `windowMinutesLevel3` | `40` | How old a build may be and still be undone at level 3, in minutes. |
| `redoMinutes` | `10` | How long Time Lord's restoration can still place an undone build back, in minutes. |
| `blocksPerTick` | `8` | Blocks the undo takes back per tick, before the server-wide cap. |

### Hourglass Shelter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hourglass Shelter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/2-hourglass-shelter.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

When Second Chance saves you, the last blocks you placed are pulled back through time into a ring around you. The ring holds for a few seconds, then the blocks return to where they were.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `8, 12, 16` | Most blocks pulled into the ring at levels 1, 2 and 3. |
| `holdMillisByLevel` | `3000, 4000, 5000` | How long the ring holds at levels 1, 2 and 3, in milliseconds. |
| `recordSize` | `16` | How many recent placements are remembered per player. |
| `recordMillis` | `120000` | How old a placement may be and still be pulled, in milliseconds. |
| `reach` | `16` | How far from you a placed block may be and still be pulled, in blocks. |

### Patina Clock

<div class="adapt-demo">
<video aria-label="First-person demonstration of Patina Clock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/3-patina-clock.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your time aura ages copper blocks around you one oxidation stage at a time, and a chrono bottle used on copper ages it a stage at once. Weathered roofs no longer take weeks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.2, 0.3` | Chance per pulse that a sampled copper block ages a stage at levels 1, 2 and 3. |
| `bottleSeconds` | `20` | Stored bottle seconds one bottle use on copper costs. |
| `samples` | `24` | Blocks sampled around you per pulse. |

## Axes

Chronos leading Axes makes the Cleaving Timekeeper.

### Rewound Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rewound Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/1-rewound-throw.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

Sneak and click a clock to rewind your last thrown axe: its throw cooldown clears, and an axe still lying where it fell comes back to your hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 32, 48` | How far the fallen axe may be from you, in blocks, at levels 1, 2 and 3. |

### Echo Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/2-echo-throw.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Temporal Echo replays your axe throws: an after image strikes the same mob a second later for part of the damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.4, 0.5, 0.6` | Share of the throw's damage the echo deals at levels 1, 2 and 3. |
| `delayTicks` | `20` | Ticks between the throw's hit and its echo. |

### Petrified Bark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Petrified Bark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/3-petrified-bark.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Second Chance saves you, your Bark Hide hardens at once and the enemies around you each take one Sunder stack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `2, 3, 4` | Bark Hide stacks granted at levels 1, 2 and 3; each stack is two hearts of absorption. |
| `barkTicks` | `200` | Ticks the hardened bark lasts. |
| `radius` | `5` | Radius in blocks around you in which enemies take a Sunder stack. |
| `maxTargets` | `16` | Most enemies one save can sunder. |
| `sunderShred` | `2` | Armor points the Sunder stack removes. |
| `sunderToughnessRatio` | `0.5` | Share of the shred also taken from armor toughness. |
| `sunderTicks` | `120` | Ticks the Sunder stack lasts. |

## Blocking

Chronos leading Blocking makes the Shielded Timekeeper.

### Guarded Debt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Guarded Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/1-guarded-debt.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While Borrowed Time holds damage over you, each hit you block with a shield erases some of that debt. A long guarded fight can leave you owing nothing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `erasedByLevel` | `0.5, 1, 2` | Debt erased per blocked hit at levels 1, 2 and 3, in health points. |

### Unworn Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unworn Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/2-unworn-shield.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Second Chance rewind also undoes the wear your shield took in the rewound window and clears a shield cooldown an axe put on it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `restoredByLevel` | `0.5, 0.75, 1` | Share of the shield durability lost in the rewound window that comes back, at levels 1, 2 and 3. |

### Shield Bubble

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shield Bubble" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/3-shield-bubble.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A Stasis Field thrown with a shield in your off hand also raises a small bubble on the shield that walks with you, carrying the shots it stopped.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `followTicksByLevel` | `80, 120, 160` | Ticks the shield bubble follows you at levels 1, 2 and 3. |
| `radiusByLevel` | `4, 5, 6` | Shield bubble radius in blocks at levels 1, 2 and 3. |

## Brewing

Chronos leading Brewing makes the Distilled Timekeeper.

### Paused Potions

First slot. Cooldown: 45 s.

Sneak and swap hands with a clock to pause your beneficial potion effects. They come back with the time they had left when you swap again or the pause runs out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillis` | `45000` | Cooldown after the ability fires, in milliseconds. |
| `pauseSecondsAtFirstLevel` | `20` | Longest pause at level 1, in seconds. |
| `pauseSecondsAtTopLevel` | `60` | Longest pause at the top level, in seconds. |
| `minimumDurationTicks` | `100` | Shortest effect that can be paused, in ticks. |

### Steeped Bomb

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steeped Bomb" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/2-steeped-bomb.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Throw your Stasis Field with a brewed potion in your off hand and it is steeped in: harmful effects hold on the mobs it pins, helpful ones on you while you stand inside.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `strengthByLevel` | `0.5, 0.75, 1` | Share of the potion's level the field gives at levels 1, 2 and 3; never below level I. |

### Learned Antidote

<div class="adapt-demo">
<video aria-label="First-person demonstration of Learned Antidote" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/3-learned-antidote.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A harmful effect that already hit you in the last minute is shorter the next time, as Deja Vu dulls a repeated hurt. A second witch potion bothers you less than the first.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shorterByLevel` | `0.25, 0.35, 0.5` | How much shorter a repeated harmful effect is at levels 1, 2 and 3. |
| `memoryMillis` | `60000` | How long an effect is remembered, in milliseconds. |

## Crafting

Chronos leading Crafting makes the Forged Timekeeper.

### Unworn Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unworn Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/1-unworn-edge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Use a chrono bottle while a worn tool or armor piece is in your off hand to rewind its wear with stored time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perSecondByLevel` | `0.04, 0.06, 0.08` | Share of full durability restored per stored second at levels 1, 2 and 3. |
| `perUseByLevel` | `0.5, 0.75, 1` | Most of full durability one use restores at levels 1, 2 and 3. |

### Pocket Hours

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Hours" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/2-pocket-hours.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Furnaces and smokers you opened lately keep cooking faster while you stay near them, carried along by your time aura.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `paceByLevel` | `1.5, 2, 3` | How many times the aura's usual pace those stations cook at for levels 1, 2 and 3. |
| `cookShare` | `0.1` | Share of a smelt moved ahead per pulse at a pace of 1. |
| `maxStations` | `6` | Most stations remembered per player. |
| `memoryMillis` | `300000` | How long an opened station is remembered, in milliseconds. |
| `reach` | `32` | How near you must stay to a station, in blocks. |

### Mended Moment

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mended Moment" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/3-mended-moment.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Second Chance saves you from a killing blow, it also rewinds the wear your armor took in the moments before.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `5000, 10000, 15000` | How far back the wear is rewound at levels 1, 2 and 3, in milliseconds. |

## Discovery

Chronos leading Discovery makes the Wayfaring Timekeeper.

### Remembered Foe

<div class="adapt-demo">
<video aria-label="First-person demonstration of Remembered Foe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/1-remembered-foe.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Deja Vu remembers the species in your Field Notes: their first hit on you is already dulled as if you had felt it before, and dulled harder.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `killsNeededByLevel` | `3, 2, 1` | Field Notes kills of a species needed at levels 1, 2 and 3. |
| `strongerByLevel` | `0.2, 0.35, 0.5` | How much stronger than Deja Vu's own cut the reduction is at levels 1, 2 and 3. |
| `bonusPerKill` | `0.15` | Field Notes bonus banked per kill, used to count kills. |
| `upgradeBonusPerKill` | `0.25` | Explorer's Luck bonus banked per kill, used to count kills once Discovery is mutated. |
| `firstHitWindowMillis` | `8000` | Time without a hit from a species before its next hit counts as a first hit again, in milliseconds. |
| `maxCut` | `0.85` | Largest share of the hit taken away. |

### Patient Brush

Second slot. No cooldown.

A suspicious block you finish brushing inside your time aura may give up a second find. At level 3 it always does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `secondFindChanceByLevel` | `0.25, 0.4, 1` | Chance of a second find at levels 1, 2 and 3. |
| `maxPending` | `64` | Most finished brushes waiting for their find at once. |

### Second Look

<div class="adapt-demo">
<video aria-label="First-person demonstration of Second Look" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/3-second-look.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A Second Chance save makes every mob nearby glow through walls, and the one that hit you takes your Field Notes bonus twice while it glows.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radius` | `12` | Radius in blocks of mobs made to glow. |
| `maxMobs` | `32` | Most mobs one save lights up. |
| `glowMillisByLevel` | `5000, 7000, 10000` | How long the mobs glow and the attacker stays marked at levels 1, 2 and 3, in milliseconds. |

## Enchanting

Chronos leading Enchanting makes the Runic Timekeeper.

### Unworn Gear

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unworn Gear" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/1-unworn-gear.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Second Chance rewind turns back your enchanted gear: durability lost since the mark comes back, and at the top level an enchanted item that broke in that time returns.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `restoredByLevel` | `0.33, 0.66, 1` | Share of the durability enchanted gear lost since the mark that comes back, at levels 1, 2 and 3. |
| `brokenReturnLevel` | `3` | First level at which an enchanted item that broke since the mark comes back. |

### Unworked Iron

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unworked Iron" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/2-unworked-iron.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Spend bottled time on an anvil and for a minute your anvil work costs as if the item had never been worked.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `costSecondsByLevel` | `60, 45, 30` | Stored bottle seconds the wipe costs at levels 1, 2 and 3. |
| `windowMillis` | `60000` | How long the wipe holds, in milliseconds. |
| `freshCostCap` | `5` | Highest level cost an anvil job may show during the wipe, standing in for an unworked item. |

### Second Thoughts

<div class="adapt-demo">
<video aria-label="First-person demonstration of Second Thoughts" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/3-second-thoughts.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A Second Chance rewind soon after you enchant undoes the enchant: the item comes back plain and your levels and lapis return.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `5000, 8000, 10000` | How long after enchanting a rewind still undoes it at levels 1, 2 and 3, in milliseconds. |

## Excavation

Chronos leading Excavation makes the Earthen Timekeeper.

### Echo Clod

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Clod" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/1-echo-clod.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Temporal Echo replays Clod Hurler: a clod that hits a mob hits it again a second later, if the mob still stands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the throw's damage the echo deals at levels 1, 2 and 3. |
| `delayTicks` | `20` | Ticks between the throw's hit and its echo. |

### Rewound Earth

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rewound Earth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/2-rewound-earth.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Second Chance rewind also puts back the soft ground you dug just before, and each block leaves your inventory as it returns.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `16, 32, 64` | Most blocks put back at levels 1, 2 and 3. |
| `windowMillis` | `10000` | How far back digging is put back, in milliseconds. |

### Stalled Graves

Third slot. Cooldown: 45 s.

Shovel digs in grave soil can disturb a grave, and whatever rises comes up held in time, so your first hits land before it can fight back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `45000, 45000, 45000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `graveChance` | `0.01` | Chance a shovel dig in grave soil disturbs a grave. |
| `heldTicksByLevel` | `80, 120, 160` | Ticks a risen mob is held at levels 1, 2 and 3. |

## Golemancy

Chronos leading Golemancy makes the Clockwork Timekeeper.

### Overclock

First slot. Cooldown: 3 min.

Sneak and swap hands with a clock near your golems to run them at triple speed, for 60 s of stored chrono bottle time.

| Key | Default | What it does |
|---|---|---|
| `speedMultiplier` | `3` | How many times faster overclocked golems work. |
| `secondsAtFirstLevel` | `10` | How long golems stay overclocked at level 1, in seconds. |
| `secondsAtTopLevel` | `20` | How long golems stay overclocked at the top level, in seconds. |
| `golemRadius` | `16` | How far from you a golem may be to be overclocked, in blocks. |
| `bottleSeconds` | `60` | Stored chrono bottle seconds one overclock costs. |
| `cooldownMillis` | `180000` | Cooldown after an overclock, in milliseconds. |

### Recall Roster

<div class="adapt-demo">
<video aria-label="First-person demonstration of Recall Roster" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/2-recall-roster.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Second Chance rewind takes your nearby golems back with you in time: they return to where they stood and get back health they lost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | How far from you a golem may be to come back with you, in blocks, at levels 1, 2 and 3. |
| `healthByLevel` | `0.5, 0.75, 1` | Share of the health a golem lost since the mark that it gets back, at levels 1, 2 and 3. |
| `sampleIntervalMillis` | `500` | How often your nearby golems are sampled while you move, in milliseconds. |

### Golem Hourglass

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Hourglass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/3-golem-hourglass.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A hit that would shatter one of your golems near you leaves it at low health instead and slows its attacker, as Hourglass Guard does for you. Each golem can be saved once per cooldown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemCooldownMillisByLevel` | `180000, 120000, 90000` | Time before the same golem can be saved again at levels 1, 2 and 3, in milliseconds. |
| `radius` | `24` | How close to you the golem must be, in blocks. |
| `survivalHealth` | `4` | Health the golem is left with. |
| `invulnerabilityTicks` | `40` | Ticks the golem cannot be hurt after a save. |
| `slowTicks` | `50` | Ticks of slowness on the attacker. |
| `slowAmplifier` | `2` | Slowness amplifier on the attacker. |

## Herbalism

Chronos leading Herbalism makes the Verdant Timekeeper.

### Season Turn

First slot. No cooldown.

Once per in-game day, sneak and swap hands with a clock to age every crop around you one stage. The growth counts as bone meal.

| Key | Default | What it does |
|---|---|---|
| `radiusAtFirstLevel` | `8` | Radius of the field at level 1, in blocks. |
| `radiusAtTopLevel` | `16` | Radius of the field at the top level, in blocks. |
| `verticalReach` | `2` | Blocks above and below your feet that are searched for crops. |
| `searchGapMillis` | `2000` | Least time between two field searches, in milliseconds. |
| `cropsPerTick` | `32` | Crops aged per tick. |

### Bottled Season

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Season" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-herbalism/2-bottled-season.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A chrono bottle spends stored time on composters, which fill, from level 2 on beehives, which come up full of honey, and from level 3 on saplings, which grow into trees.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargeSeconds` | `60` | Stored seconds that make one bottle charge. |
| `usesPerChargeByLevel` | `1, 2, 3` | Uses one bottle charge pays for at levels 1, 2 and 3. |
| `hiveLevel` | `2` | Lowest level that works on beehives. |
| `saplingLevel` | `3` | Lowest level that works on saplings. |
| `saplingTries` | `12` | Bone meal tries spent growing one sapling. |

### Borrowed Harvest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-herbalism/3-borrowed-harvest.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Borrowed Time's debt is paid from your food bar before your health, as Hungry Shield would. A full stomach soaks the slow pulses.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `foodShareByLevel` | `0.4, 0.6, 0.8` | Share of each payback pulse paid from food at levels 1, 2 and 3. |
| `foodFloor` | `2` | Food and saturation always left untouched. |

## Hunter

Chronos leading Hunter makes the Feral Timekeeper.

### Back to the Wound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Back to the Wound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/1-back-to-the-wound.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

Click a clock while one of your Stalker's Trail blood trails is live to pull that mob back to where you first struck it, once per trail. Its health stays as it is.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | How far the trailed mob may be from you, in blocks, at levels 1, 2 and 3. |

### Rooted Prey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rooted Prey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/2-rooted-prey.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Aberrant Touch roots a wounded mob on your Blood Trail with fewer stacks.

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
<video aria-label="First-person demonstration of Overtime Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/3-overtime-instinct.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Overtime stretches the buffs your hunter's instincts give you when hit, so the Regeneration and Strength from a hit stay with you through the rest of the fight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of Overtime's extension given to Hunter's on hit effects at levels 1, 2 and 3. |
| `maxBonusTicks` | `600` | Most ticks one effect is lengthened by. |

## Kinetics

Chronos leading Kinetics makes the Kinetic Timekeeper.

### Suspended Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Suspended Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/1-suspended-smash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Pocket Watch slowing no longer costs a mace its fall: you keep the height you had, and hovering adds to the smash.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keptByLevel` | `0.5, 0.75, 1` | Share of the fall height kept when the slow begins at levels 1, 2 and 3. |
| `millisPerBlockByLevel` | `1000, 750, 500` | Milliseconds of hovering per extra block of smash at levels 1, 2 and 3. |
| `maxBonusBlocksByLevel` | `6, 9, 12` | Most extra blocks hovering adds at levels 1, 2 and 3. |

### Long Touch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Long Touch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/2-long-touch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Spear hits add extra Aberrant Touch stacks, so a spear can root a target before it reaches you.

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
<video aria-label="First-person demonstration of Shattered Stillness" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/3-shattered-stillness.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A mace smash inside your own Stasis Field ends the field at once, and every other mob pinned in it takes part of the smash.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.3, 0.45, 0.6` | Share of the smash dealt to every other pinned mob at levels 1, 2 and 3. |

## Nether

Chronos leading Nether makes the Infernal Timekeeper.

### Held Fireballs

<div class="adapt-demo">
<video aria-label="First-person demonstration of Held Fireballs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/1-held-fireballs.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your Stasis Field catches ghast fireballs, blaze fireballs and wither skulls. When it ends, they fly back at whoever fired them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxReturnedByLevel` | `2, 3, 4` | Most fireballs or skulls held and thrown back per field at levels 1, 2 and 3. |
| `speedByLevel` | `0.5, 0.75, 1` | Share of a shot's speed it flies back at, at levels 1, 2 and 3. |

### Lava Hover

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Hover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/2-lava-hover.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Pocket Watch over lava lets you hang in place instead of only slowing your fall, long enough to throw a block or turn back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hoverMillisByLevel` | `1000, 2000, 3000` | How long you hang over lava at levels 1, 2 and 3, in milliseconds. |
| `lavaDepth` | `6` | How many blocks below you lava may be. |

### Long Ember

<div class="adapt-demo">
<video aria-label="First-person demonstration of Long Ember" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/3-long-ember.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

In the Nether, Overtime gives Fire Resistance twice its usual extra time, and Fire Resistance from food or drink, such as Crimson Feast's, lasts longer still.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `longerByLevel` | `0.5, 0.75, 1` | Extra Fire Resistance time beyond Overtime's own at levels 1, 2 and 3, as a share of the effect. |
| `maxBonusTicks` | `6000` | Most ticks one Fire Resistance is lengthened by. |

## Pickaxes

Chronos leading Pickaxes makes the Deep Timekeeper.

### Fast Hours

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fast Hours" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/1-fast-hours.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Inside your own Stasis Field you mine with Haste. Each block you break inside keeps the field up a little longer, for one amethyst shard.

When the field would end, the time it earned opens again on the same spot and takes one amethyst shard from your inventory. Without a shard the field ends on time and the action bar says so. Your next Frozen Moment throw waits until 3 seconds after the added time runs out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hasteAmplifierByLevel` | `0, 1, 2` | Haste amplifier inside the field at levels 1, 2 and 3; 0 is Haste I. |
| `extendTicksPerBlock` | `10` | Ticks each block broken inside the field adds to it. |
| `maxTimeByLevel` | `1.25, 1.5, 2` | Longest a field can last with its added time, as a multiple of its own time, at levels 1, 2 and 3. |

### Stilled Flow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stilled Flow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/2-stilled-flow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Lava and water near the middle of your Stasis Field stop flowing until it ends, so you can cut through a lava pocket and wall it off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 8, 10` | Blocks from the field's middle where fluids hold at levels 1, 2 and 3; never past the field. |

### Ore Furnace

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ore Furnace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/3-ore-furnace.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your time aura works harder on furnaces and blast furnaces that are smelting ore.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedupByLevel` | `1.5, 2, 2.5` | How many times the aura's usual speedup ore smelting gets at levels 1, 2 and 3. |
| `cookShare` | `0.1` | Share of a smelt moved ahead per pulse at a speedup of 1. |
| `samples` | `24` | Blocks sampled around you per pulse. |

## Ranged

Chronos leading Ranged makes the Far-Sighted Timekeeper.

### Arrow Stop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrow Stop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/1-arrow-stop.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Sneak and right click air with a clock to freeze the enemy arrows, tridents and fireballs near you. When they resume they fly back at their shooters as your own shots, with your Stormshot pierce and Hunter's Web snare.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 9, 12` | How far from you enemy shots are frozen, in blocks, at levels 1, 2 and 3. |
| `frozenTicksByLevel` | `20, 40, 60` | How long shots stay frozen before they fly back, in ticks, at levels 1, 2 and 3. |
| `maxShots` | `24` | Most shots one use freezes. |

### Hanging Draw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hanging Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/2-hanging-draw.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While Pocket Watch slows your fall, your bow draws faster, so you can loose a full shot on the way down.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fasterByLevel` | `0.25, 0.4, 0.6` | How much faster the bow draws at levels 1, 2 and 3. |

### Seen This Shot

Third slot. No cooldown.

Deja Vu learns arrows. Each repeat hit from the same shooter makes its next shots crawl as they near you, so you can step out of them.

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

## Rift

Chronos leading Rift makes the Rifted Timekeeper.

### Recall the Blink

First slot. Cooldown: 30 s.

Within 3 to 5 s of a pearl, chorus fruit or blink, sneak and swap hands with a clock to go back to where you left, with at least the health you had there. Never into a place you cannot enter.

| Key | Default | What it does |
|---|---|---|
| `windowSecondsAtFirstLevel` | `3` | Seconds after a rift teleport you can still go back, at level 1. |
| `windowSecondsAtTopLevel` | `5` | Seconds after a rift teleport you can still go back, at the top level. |
| `cooldownMillis` | `30000` | Cooldown after a recall, in milliseconds. |

### Pearl Stasis

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pearl Stasis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/2-pearl-stasis.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

An ender pearl you throw into your Stasis Field hangs frozen inside it until the bubble ends, then flies on. Throw now and arrive later.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `120, 200, 320` | Longest a pearl is held, in ticks, at levels 1, 2 and 3. |

### Void Watch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Watch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/3-void-watch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 2 min, 90 s, 1 min at levels 1, 2 and 3.

Fall below the floor of the world while sneaking and Pocket Watch blinks you back to the last solid block you stood on. The End's edge stops being a death sentence.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `120000, 90000, 60000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthBelowFloor` | `2` | Blocks below the floor of the world you must fall before the blink. |

## Seaborne

Chronos leading Seaborne makes the Tidal Timekeeper.

### Stopped Tide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stopped Tide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/1-stopped-tide.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Stasis Field in water stops the water: it stops flowing, mobs inside cannot swim or ride its currents, and tridents hang in place while it holds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heldShareByLevel` | `0.5, 0.75, 1` | Share of the field's time the water is held at levels 1, 2 and 3. |

### Tide Accelerate

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tide Accelerate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/2-tide-accelerate.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your time aura also works on the sea: kelp, seagrass and sea pickles grow near you, and from level 2 turtle eggs hatch sooner.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `growChanceByLevel` | `0.15, 0.225, 0.3` | Chance per pulse that a sampled sea plant grows at levels 1, 2 and 3. |
| `turtleEggLevel` | `2` | Lowest level at which turtle eggs crack toward hatching. |
| `samples` | `24` | Blocks sampled around you per pulse. |

### Borrowed Breath

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Breath" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/3-borrowed-breath.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Borrowed Time also defers part of your drowning damage. Whatever of it you still owe when you reach air is forgiven, so a long dive costs less.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `deferShareByLevel` | `0.25, 0.4, 0.6` | Share of each drowning hit deferred at levels 1, 2 and 3. |
| `paybackPulses` | `10` | Borrowed Time pulses the deferred drowning damage is spread over. |

## Stealth

Chronos leading Stealth makes the Silent Timekeeper.

### Recall Decoy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Recall Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/1-recall-decoy.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Second Chance rewind leaves a Shadow Decoy where you stood. You stay invisible while it lasts and the hunters go for the decoy.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `decoyTicksByLevel` | `60, 80, 100` | How long the decoy lasts and keeps you invisible, in ticks, at levels 1, 2 and 3. |
| `aggroRadius` | `12` | How far the decoy pulls hostile mobs onto itself, in blocks. |

### Hidden Debt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hidden Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/2-hidden-debt.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While Shadowmeld or Umbral Form hides you, Borrowed Time stops collecting and your debt shrinks every second you stay hidden.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `decayShareByLevel` | `0.05, 0.1, 0.15` | Share of the debt that fades each second while hidden at levels 1, 2 and 3. |

### Frozen Prey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Frozen Prey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/3-frozen-prey.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Mobs pinned in your Stasis Field have not seen you, so your hits on them carry part of Assassinate's multiplier and count as unseen for Death Mark.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.4, 0.6, 0.8` | Share of Assassinate's extra damage your hits on pinned mobs carry at levels 1, 2 and 3. |

## Swords

Chronos leading Swords makes the Bladed Timekeeper.

### Echo Strike

First slot. No cooldown.

Every third sword hit strikes again 1 s later as an after-image, which cannot crit or set off other effects.

| Key | Default | What it does |
|---|---|---|
| `damageShareAtFirstLevel` | `0.35` | Share of the third hit's damage the echo deals at level 1. |
| `damageShareAtTopLevel` | `0.5` | Share of the third hit's damage the echo deals at the top level. |
| `hitsPerEcho` | `3` | Sword hits needed for each echo. |
| `delayTicks` | `20` | Ticks between the hit and its echo. |
| `cooldownMillis` | `0` | Cooldown after an echo, in milliseconds. |

### Held Bleed

<div class="adapt-demo">
<video aria-label="First-person demonstration of Held Bleed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/2-held-bleed.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Bleed on a mob pinned in your Stasis Field is held back. Every held tick lands at once when the field lets it go.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `releaseMultiplierByLevel` | `1, 1.25, 1.5` | Multiplier on the held bleed when it lands at levels 1, 2 and 3. |

### Last Second Parry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Last Second Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/3-last-second-parry.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Second Chance saves you, a riposte arms at once, and your next sword hit carries both Riposte Window's and Executioner's Edge's bonus.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `1000, 1500, 2000` | How long the riposte stays armed after a save at levels 1, 2 and 3, in milliseconds. |
| `riposteBonus` | `0.4` | Extra damage share of the riposte, as Riposte Window gives. |
| `executionBonus` | `0.35` | Further damage share of the riposte, as Executioner's Edge gives. |

## Taming

Chronos leading Taming makes the Wild Timekeeper.

### Rewound Companion

First slot. No cooldown.

A pet that would die rewinds 4 s instead, back to where it stood with the health it had. Each pet rewinds at most once per 5 to 10 minutes.

| Key | Default | What it does |
|---|---|---|
| `rewindMillis` | `4000` | How far back a dying pet rewinds, in milliseconds. |
| `petCooldownMinutesAtFirstLevel` | `10` | Minutes before the same pet can rewind again, at level 1. |
| `petCooldownMinutesAtTopLevel` | `5` | Minutes before the same pet can rewind again, at the top level. |

### Pack in Stasis

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack in Stasis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/2-pack-in-stasis.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your pets move freely inside your Stasis Field and bite the mobs it pins harder.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `biteDamageByLevel` | `2, 3, 4` | Damage added to a pet's bite on a pinned mob at levels 1, 2 and 3. |

### Bottled Recovery

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Recovery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/3-bottled-recovery.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Right-click your pet with a chrono bottle to spend stored time healing it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `secondsPerHealthByLevel` | `5, 4, 3` | Stored seconds spent per point of health at levels 1, 2 and 3. |

## TragOul

Chronos leading TragOul makes the Sanguine Timekeeper.

### Echoed Deaths

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echoed Deaths" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/1-echoed-deaths.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Second Chance rewind replays the kills you made just before it: each corpse's Corpse Explosion goes off again where it fell, the moment you return.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `3000, 4000, 5000` | How far back before the recall kills are replayed, in milliseconds, at levels 1, 2 and 3. |
| `damageByLevel` | `0.4, 0.6, 0.8` | Share of the Corpse Explosion damage each replay deals, at levels 1, 2 and 3. |
| `explosionsByLevel` | `3, 5, 8` | Most explosions one recall replays, newest kills first, at levels 1, 2 and 3. |

### Frozen Tithe

<div class="adapt-demo">
<video aria-label="First-person demonstration of Frozen Tithe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/2-frozen-tithe.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Mobs pinned in your Stasis Field are drained into your health every second, from anywhere inside the bubble.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainPerSecondByLevel` | `1, 1.5, 2` | Health drained from each pinned mob every second at levels 1, 2 and 3. |
| `maxMobsByLevel` | `3, 4, 5` | Most pinned mobs drained at once at levels 1, 2 and 3. |

### Remembered Death

Third slot. No cooldown.

After Last Rites saves you, Deja Vu holds on to the hit that nearly killed you. That kind of damage hurts you far less for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutByLevel` | `0.4, 0.55, 0.7` | Share of that damage taken away at levels 1, 2 and 3. |
| `memoryMillisByLevel` | `10000, 15000, 20000` | How long the memory lasts at levels 1, 2 and 3, in milliseconds. |

## Unarmed

Chronos leading Unarmed makes the Iron-Fisted Timekeeper.

### Held Combo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Held Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/1-held-combo.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s.

Sneak and click a clock to stop your Unbroken Combo's clock: the stacks hold with no grace timer, so you can walk to the next mob without losing them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 20000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heldMillisByLevel` | `4000, 7000, 10000` | How long the combo is held, in milliseconds, at levels 1, 2 and 3. |

### Recall Grip

<div class="adapt-demo">
<video aria-label="First-person demonstration of Recall Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/2-recall-grip.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Second Chance rewind while you hold a mob in Seismic Throw's grab takes the mob back with you. Drag a creeper to where you were a few seconds ago, then throw it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sizeByLevel` | `1, 1.5, 2` | Largest mob that comes along, as a multiple of your height and width, at levels 1, 2 and 3. |

### Punch Interest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Punch Interest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/3-punch-interest.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each bare hand punch you land while you owe Borrowed Time debt pays some of it off. Keep swinging and the bill shrinks.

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

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Chronos upgrades](/adapt/upgrades/chronos). Skill: [Chronos](/adapt/16-skill-chronos).
