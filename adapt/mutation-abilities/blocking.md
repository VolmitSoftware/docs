---
title: "Mutation Abilities - Blocking"
description: "The abilities of every mutation Blocking leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) Blocking leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When Blocking is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/blocking/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/blocking/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

Blocking leading Agility makes the Fleet Bulwark.

### Shield Hop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shield Hop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/1-shield-hop.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A hit your raised shield stops springs you back, the way Kip-Up does after a hit. Sprint soon after and Wind Up starts at full speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hopBlocksByLevel` | `3, 4, 5` | Blocks the hop carries you at levels 1, 2 and 3. |
| `speedPerBlock` | `0.18` | Hop speed per block. |
| `lift` | `0.42` | Upward speed of the hop. |
| `sprintWindowMillis` | `3000` | Time after the hop that sprinting starts at full speed, in milliseconds. |
| `windUpTicks` | `60` | Ticks of the full-speed sprint, as Wind Up at its peak. |
| `windUpAmplifier` | `1` | Speed amplifier of the full-speed sprint. |

### Guarded Stride

<div class="adapt-demo">
<video aria-label="First-person demonstration of Guarded Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/2-guarded-stride.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A raised shield no longer slows you to a crawl. You walk at a steady pace behind it and still step up single blocks the way Vault clears fences.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `paceByLevel` | `0.4, 0.55, 0.7` | Share of your walking speed kept while blocking at levels 1, 2 and 3; vanilla keeps a fifth. |
| `extraStep` | `0.45` | Extra step height while blocking, in blocks. |

### Rush to Cover

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rush to Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/3-rush-to-cover.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 12 s at levels 1, 2 and 3.

Sneak while blocking and facing an ally who is in reach, and you dash to their side to cover them with Interpose. A running start carries you farther.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 9, 12` | Blocks to the farthest ally you can rush to at levels 1, 2 and 3. |
| `speedPerBlock` | `0.3` | Dash speed per block of distance to cover. |
| `maxSpeed` | `2.2` | Fastest dash before a running start. |
| `runningStart` | `1.3` | Dash speed multiplier when you were sprinting, as Wind Up builds speed. |
| `lift` | `0.25` | Upward push that keeps the dash off the ground. |
| `stopShort` | `1.5` | Blocks short of the ally the dash aims to stop. |

## Architect

Blocking leading Architect makes the Stonewrought Bulwark.

### Field Parapet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Parapet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/1-field-parapet.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Hold Bastion Stance with a block stack in your main hand and a wall of that block rises in front of you, stopping shots and mobs. It folds back into your stack when the stance drops.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `2, 3, 3` | Wall width at levels 1, 2 and 3. |
| `heightByLevel` | `2, 2, 3` | Wall height at levels 1, 2 and 3. |
| `foldCooldownMillisByLevel` | `20000, 16000, 12000` | Time after the wall folds before it can rise again at levels 1, 2 and 3, in milliseconds. |
| `longestMillis` | `60000` | Longest a wall stands before it folds on its own, in milliseconds. |

### Wall Slam

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wall Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/2-wall-slam.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Bulwark Bash that drives a mob into a block you placed pins it against the wall, stunned, and deals extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stunTicksByLevel` | `20, 30, 40` | Ticks the slammed mob is stunned at levels 1, 2 and 3. |
| `damageByLevel` | `2, 3, 4` | Extra bash damage against the wall at levels 1, 2 and 3. |

### Rampart Counter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rampart Counter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/3-rampart-counter.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Standing within 2 blocks of a wall you built, you hold more Counter Guard stacks, and a blocked shot gives two stacks instead of one.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraStacksByLevel` | `1, 2, 3` | Extra counter stacks you can hold beside a wall at levels 1, 2 and 3. |
| `wallReach` | `2` | Blocks from you a placed block counts toward the wall. |
| `wallBlocks` | `3` | Placed blocks within reach that make a wall. |

## Axes

Blocking leading Axes makes the Cleaving Bulwark.

### Splitting Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splitting Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/1-splitting-guard.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A hit you block while holding an axe strips armor from the attacker as a Sunder stack. A Perfect Guard parry with an axe in hand also knocks the attacker's shield out for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `armorPerBlockByLevel` | `1, 1.5, 2` | Armor each sunder stack strips at levels 1, 2 and 3. |
| `maxStacks` | `5` | Most sunder stacks on one attacker. |
| `toughnessRatio` | `0.5` | Share of the armor strip also taken from armor toughness. |
| `sunderTicks` | `100` | Ticks a sunder stack lasts. |
| `shieldOutTicksByLevel` | `60, 80, 120` | Ticks a parried player's shield is knocked out at levels 1, 2 and 3. |

### Splitting Bash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splitting Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/2-splitting-bash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Bulwark Bash with an axe in your main hand carries through in Cleave's cone, so the creatures beside your target take part of the bash too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.4, 0.6, 0.8` | Share of the bash dealt to each other creature at levels 1, 2 and 3. |
| `extraTargetsByLevel` | `2, 3, 4` | Most other creatures struck at levels 1, 2 and 3. |
| `radius` | `3` | Blocks around the target the cone reaches. |
| `halfArcDegrees` | `60` | Half the cone's width in degrees, from your look. |

### Heartwood Stance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heartwood Stance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/3-heartwood-stance.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Hits you take in Bastion Stance with an axe in hand harden into Bark Hide stacks, so holding the line pays you back in absorption when you step out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsPerStackByLevel` | `3, 2, 2` | Hits taken in the stance per Bark Hide stack at levels 1, 2 and 3. |
| `maxStacksByLevel` | `2, 3, 4` | Most Bark Hide stacks held this way at levels 1, 2 and 3; each is two hearts of absorption. |

## Brewing

Blocking leading Brewing makes the Distilled Bulwark.

### Splash Catch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splash Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/1-splash-catch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 9 s, 6 s at levels 1, 2 and 3.

A splash or lingering potion that hits your raised shield does not break on you. A helpful one is taken in at part of its length, and from level 2 a harmful one flies back at whoever threw it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 9000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `takenShareByLevel` | `0.5, 0.75, 1` | Share of a caught helpful potion's length you take in at levels 1, 2 and 3. |
| `sendBackLevel` | `2` | Level from which harmful potions fly back at their thrower. |

### Parry Tonic

Second slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

A Perfect Guard parry gives you a short dose of the last helpful potion you drank.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `doseTicksByLevel` | `80, 120, 160` | Ticks of the dose at levels 1, 2 and 3. |

### Shared Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/3-shared-draught.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Interposing for an ally also shares your helpful potion effects with them for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareTicksByLevel` | `100, 160, 200` | Ticks the shared effects last at levels 1, 2 and 3, never longer than you have left. |
| `perAllyMillis` | `20000` | Time before the same ally can be shared with again, in milliseconds. |

## Chronos

Blocking leading Chronos makes the Timeless Bulwark.

### Held Volley

<div class="adapt-demo">
<video aria-label="First-person demonstration of Held Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/1-held-volley.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Projectiles your shield blocks stop and hang frozen in front of it. Lowering the shield releases them all back the way they came.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mostHeldByLevel` | `3, 5, 8` | Most projectiles held at once at levels 1, 2 and 3. |
| `returnSpeedByLevel` | `0.6, 0.8, 1` | Speed the held projectiles return at, as a share of how fast they came, at levels 1, 2 and 3. |
| `holdMillis` | `10000` | Longest a volley is held before it returns on its own, in milliseconds. |

### Slowed Parry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slowed Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/2-slowed-parry.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Perfect Guard parry on a melee hit lays Aberrant Touch on the attacker. Parry it often enough and it is rooted where it stands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksPerParryByLevel` | `2, 3, 4` | Aberrant Touch stacks one parry lays at levels 1, 2 and 3. |
| `rootAtStacks` | `5` | Stacks at which the attacker is rooted, as Aberrant Touch roots. |
| `stackResetMillis` | `4000` | Time after a parry before the attacker's stacks fade, in milliseconds. |
| `slowTicks` | `80` | Ticks the slowness lasts. |
| `maxAmplifier` | `3` | Highest slowness amplifier the parries reach. |
| `rootTicks` | `20` | Ticks a rooted attacker is held. |
| `rootAmplifier` | `10` | Root strength as a slowness amplifier. |
| `maxTracked` | `256` | Most attackers tracked before old ones are forgotten. |

### Familiar Blows

<div class="adapt-demo">
<video aria-label="First-person demonstration of Familiar Blows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/3-familiar-blows.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While you hold Bastion Stance, Deja Vu remembers the hits you block as well as the ones you take, so an attacker that breaks through deals less each time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutPerHitByLevel` | `0.05, 0.1, 0.15` | Damage cut per remembered hit at levels 1, 2 and 3. |
| `mostCut` | `0.6` | Largest cut, however often the attacker was seen. |
| `memoryMillis` | `15000` | How long an attacker is remembered after its last hit, in milliseconds. |
| `mostRemembered` | `10` | Most hits remembered for one attacker. |

## Crafting

Blocking leading Crafting makes the Forged Bulwark.

### Riveted Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Riveted Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/1-riveted-guard.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

When a blocked hit would cost your shield durability, a plank, iron nugget or ingot from your inventory can be spent instead, like a crafting repair. On a Masterwork shield each spent item also restores some durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.25, 0.4, 0.55` | Chance a material takes the wear at levels 1, 2 and 3. |
| `masterworkRestoreByLevel` | `5, 10, 20` | Durability a Masterwork shield regains per spent material at levels 1, 2 and 3. |

### Arrow Catcher

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrow Catcher" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/2-arrow-catcher.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Arrows your raised shield stops are kept: they drop into your inventory instead of breaking.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keepChanceByLevel` | `0.333, 0.5, 1` | Chance a blocked arrow is kept at levels 1, 2 and 3. |

### Chain Fitter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chain Fitter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/3-chain-fitter.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Every chain armor piece you wear cuts the durability your shield loses to blocked hits.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutPerPieceByLevel` | `0.05, 0.08, 0.1` | Shield wear cut per chain piece worn at levels 1, 2 and 3. |

## Discovery

Blocking leading Discovery makes the Wayfaring Bulwark.

### Known Foe

<div class="adapt-demo">
<video aria-label="First-person demonstration of Known Foe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/1-known-foe.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Blocking a species you have studied in Field Notes grants two Counter Guard stacks a block instead of one. Against a species at its Field Notes cap, Perfect Guard's window is longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `killsForDoubleByLevel` | `10, 7, 4` | Field Notes kills of a species before its blocked hits give two stacks, at levels 1, 2 and 3; the bank holds about twelve kills at its middle level. |
| `longerWindowByLevel` | `0.2, 0.35, 0.5` | How much longer the parry window is against a species at its Field Notes cap, at levels 1, 2 and 3. |
| `bankPerKill` | `0.15` | Field Notes bank per kill, Field Notes' own rate. |
| `fieldNotesCap` | `1.75` | Field Notes bank at which a species counts as capped, its cap at the middle level. |

### Studied Parry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/2-studied-parry.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Each Perfect Guard parry teaches you about the species that swung. It counts toward that species' Field Notes bank as if you had killed one.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `killsPerParryByLevel` | `1, 2, 3` | Kills counted per parry at levels 1, 2 and 3. |
| `dailyCap` | `20` | Most kills a day parries count per species. |
| `bankPerKill` | `0.15` | Field Notes bank per kill, Field Notes' own rate. |
| `fieldNotesCap` | `1.75` | Most a species bank grows from parries, Field Notes' cap at its middle level. |

### Bedrock Stance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bedrock Stance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/3-bedrock-stance.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Bastion Stance draws on World Armor: while you hold it, World Armor's bonus from the stone around you is raised.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `raiseByLevel` | `0.5, 0.75, 1` | Share of World Armor's bonus added on top in the stance at levels 1, 2 and 3. |

## Enchanting

Blocking leading Enchanting makes the Runic Bulwark.

### Turned Enchant

<div class="adapt-demo">
<video aria-label="First-person demonstration of Turned Enchant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/1-turned-enchant.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

When Counter Guard strikes back, it uses the attacker's own weapon enchantments: Fire Aspect burns it, Knockback throws it, and Sharpness or Power adds to the counter damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `enchantmentsByLevel` | `1, 2, 3` | Enchantments of the attacker's weapon used at levels 1, 2 and 3. |
| `sharpnessShareByLevel` | `0.5, 0.75, 1` | Share of Sharpness or Power damage added to the counter at levels 1, 2 and 3. |
| `burnTicksPerLevel` | `80` | Burn ticks per Fire Aspect level. |
| `knockbackPerLevel` | `0.5` | Push per Knockback level. |

### Unbreaking Temper

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unbreaking Temper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/2-unbreaking-temper.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Each Unbreaking level on your shield gives blocked hits a chance to mend it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chancePerUnbreakingByLevel` | `0.1, 0.15, 0.2` | Repair chance per Unbreaking level at levels 1, 2 and 3. |
| `repair` | `5` | Durability each repair mends, Tempered Guard's middle-level amount. |

### Rune Bash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rune Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/3-rune-bash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A Bulwark Bash knocks the enchantments on the struck mob's weapon down a level for a short time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `200, 300, 400` | Ticks the weapon stays weakened at levels 1, 2 and 3. |
| `enchantmentsByLevel` | `1, 1, 2` | Enchantments knocked down, strongest first, at levels 1, 2 and 3. |

## Excavation

Blocking leading Excavation makes the Earthen Bulwark.

### Earthen Rampart

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earthen Rampart" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/1-earthen-rampart.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Raising your shield while standing on dirt, sand or gravel heaps up a wall of that ground in front of you. It stops shots for a few seconds, then crumbles to nothing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `2, 3, 3` | Wall width at levels 1, 2 and 3. |
| `heightByLevel` | `1, 2, 2` | Wall height at levels 1, 2 and 3. |
| `standTicksByLevel` | `60, 80, 100` | Ticks the wall stands at levels 1, 2 and 3. |

### Sand Bash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sand Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/2-sand-bash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Bulwark Bash that lands on sand or gravel throws up a cloud of it, blinding the creatures it struck.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blindTicksByLevel` | `20, 40, 60` | Ticks of blindness at levels 1, 2 and 3. |
| `cloudRadius` | `3` | Blocks around the target the cloud reaches; the bash shockwave strikes about this far. |
| `maxBlinded` | `12` | Most creatures besides the target one cloud blinds. |

### Kicked Clod

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kicked Clod" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/3-kicked-clod.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 4 s.

A Perfect Guard parry while you stand on soft ground kicks a clod of it into the attacker, as Clod Hurler throws one.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 4000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `2, 3, 4` | Clod damage at levels 1, 2 and 3. |

## Golemancy

Blocking leading Golemancy makes the Clockwork Bulwark.

### Iron Counter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Counter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/1-iron-counter.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

When a parry spends your Counter Guard stacks, your nearest golem punches the attacker too, harder for each stack spent.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `8, 10, 12` | Blocks from you the golem may stand at levels 1, 2 and 3. |
| `damagePerStackByLevel` | `1, 1.5, 2` | Extra punch damage per counter stack spent at levels 1, 2 and 3. |
| `fallbackPunch` | `7` | Punch damage when the golem's attack damage cannot be read. |

### Shielded Golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shielded Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/2-shielded-golems.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Interpose also covers your bound golems: while you block, part of the damage they take near you lands on your shield instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.2, 0.3, 0.4` | Share of a golem hit your shield takes at levels 1, 2 and 3. |
| `rangeByLevel` | `6, 8, 10` | Blocks from you a golem is covered at levels 1, 2 and 3. |

### Hammer and Anvil

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hammer and Anvil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/3-hammer-and-anvil.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 15 s, 12 s, 9 s at levels 1, 2 and 3.

A Bulwark Bash that knocks a mob toward your golem has the golem throw it into the air with a punch of its own.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 9000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `6, 8, 10` | Blocks from the bashed mob the golem may stand at levels 1, 2 and 3. |
| `damageByLevel` | `2, 3, 4` | Extra damage of the golem's punch at levels 1, 2 and 3. |
| `launch` | `0.9` | Upward speed of the punch. |

## Herbalism

Blocking leading Herbalism makes the Verdant Bulwark.

### Hive Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hive Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/1-hive-guard.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s, 4 s, 3 s at levels 1, 2 and 3.

Melee hits you block send bees from nearby at the attacker. They sting once and fly home without dying.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 4000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `beesByLevel` | `1, 2, 3` | Bees sent per blocked hit at levels 1, 2 and 3. |
| `beeRadius` | `16` | Blocks around you bees answer from. |
| `stingDelayTicks` | `20` | Ticks a bee flies before it stings. |
| `stingReach` | `3` | Blocks from the attacker a bee must reach to sting. |
| `stingDamage` | `2` | Damage of one sting. |
| `poisonTicks` | `60` | Ticks of poison one sting gives. |
| `flightSpeed` | `1.4` | Speed the bees fly at. |

### Sap Mending

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sap Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/2-sap-mending.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Blocked hits can mend your shield from the farm: when the repair rolls, it eats bone meal or seeds from your inventory and repairs more.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rollChance` | `0.35` | Chance the repair roll happens when a blocked hit wears the shield; Tempered Guard's middle-level odds. |
| `boneMealRepairByLevel` | `10, 15, 20` | Durability one bone meal mends at levels 1, 2 and 3. |
| `seedRepairByLevel` | `2, 3, 4` | Durability one seed mends at levels 1, 2 and 3. |

### Shared Larder

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Larder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/3-shared-larder.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Damage you pull onto your shield with Interpose is paid partly from your food, as Hungry Shield pays for your own hits, sparing the shield.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.2, 0.35, 0.5` | Share of the pulled damage paid from food at levels 1, 2 and 3. |
| `foodPerDamage` | `1` | Food points paid per point of damage. |
| `minFood` | `6` | Food left that the larder never spends. |

## Hunter

Blocking leading Hunter makes the Feral Bulwark.

### Guarded Instinct

<div class="adapt-demo">
<video aria-label="First-person demonstration of Guarded Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/1-guarded-instinct.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

Hits your shield stops count as hits taken for Hunter's Regen, Speed, Strength and Resistance, at reduced duration. The attacker also goes on your Blood Trail.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `instinctTicks` | `100` | Ticks a Hunter's instinct lasts after a hit taken, the base of the shorter burst. |
| `durationShareByLevel` | `0.25, 0.4, 0.5` | Share of that length a blocked hit gives at levels 1, 2 and 3. |
| `trailTicks` | `200` | Ticks the attacker glows on your Blood Trail. |

### Snare Bash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snare Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/2-snare-bash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Bulwark Bash pins the mob it strikes as if it had stepped in your Snare Line. It cannot move for a moment, and the mobs around it are still pushed back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `20, 30, 40` | Ticks the bashed mob is held at levels 1, 2 and 3. |
| `rootAmplifier` | `6` | Root strength as Snare Line's amplifier; 6 or more stops it entirely. |

### Hide Stance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hide Stance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/3-hide-stance.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

Hold Bastion Stance for 2 seconds and mobs that are not close lose track of you, as they do when Vanishing Step turns you unseen.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `closeByLevel` | `8, 6, 4` | Mobs closer than this many blocks keep after you, at levels 1, 2 and 3. |
| `holdMillis` | `2000` | Time in the stance before mobs lose track, in milliseconds. |
| `searchRadius` | `32` | Blocks around you mobs are checked in. |
| `maxMobs` | `32` | Most mobs that lose track at once. |

## Kinetics

Blocking leading Kinetics makes the Kinetic Bulwark.

### Spring Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spring Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/1-spring-shield.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A melee hit you block bounces the attacker back off your shield with Rubber Soul's spring. A blocked arrow flies back faster.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pushBlocksByLevel` | `2, 3, 4` | Blocks a blocked attacker is pushed at levels 1, 2 and 3. |
| `speedPerBlock` | `0.35` | Push speed per block of distance. |
| `arrowSpeedByLevel` | `1.3, 1.6, 2` | Speed of a blocked arrow sent back, as a multiple of how fast it came, at levels 1, 2 and 3. |
| `arrowCooldownMillis` | `2000` | Time between arrows sent back, in milliseconds. |

### Falling Bash

Second slot. No cooldown.

Bulwark Bash gains weight from the drop, as a mace smash does. The further you fell before the strike, the harder the bash lands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerBlockByLevel` | `1, 1.5, 2` | Extra damage per block fallen at levels 1, 2 and 3. |
| `maxExtraDamage` | `8` | Most extra damage one bash gains from a fall. |
| `freeFallBlocks` | `1` | Blocks of fall that add nothing, as a normal jump crit falls this far. |

### Catch the Fall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Catch the Fall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/3-catch-the-fall.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Interpose also covers falls: a nearby ally who lands hard while you block has part of the fall taken on your shield.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.3, 0.5, 0.7` | Share of an ally's fall your shield takes at levels 1, 2 and 3. |
| `rangeByLevel` | `4, 6, 8` | Blocks from you an ally is covered at levels 1, 2 and 3. |

## Nether

Blocking leading Nether makes the Infernal Bulwark.

### Ember Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ember Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/1-ember-guard.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Ghast fireballs, blaze shots and wither skulls you block can go back at their shooter. While you burn, melee hits you block set the attacker on fire.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reflectChanceByLevel` | `0.4, 0.7, 1` | Chance a blocked fireball, blaze shot or wither skull flies back, at levels 1, 2 and 3. |
| `burnTicksByLevel` | `40, 60, 80` | Ticks a melee attacker burns when you block it while on fire, at levels 1, 2 and 3. |

### Ash Stance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ash Stance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/2-ash-stance.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While you hold Bastion Stance, fire and lava hurt you less, and from level 2 you stop burning sooner.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reductionByLevel` | `0.3, 0.45, 0.6` | Share of fire and lava damage taken away in the stance at levels 1, 2 and 3. |
| `quickBurnLevel` | `2` | Level from which burning ends twice as fast in the stance. |
| `extraBurnTicksSpent` | `20` | Extra burn ticks spent each time burning hurts you in the stance; vanilla burns once a second. |

### Withering Bash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Withering Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/3-withering-bash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A Bulwark Bash while you wear netherite gives the target Wither, longer for each piece you wear.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksPerPieceByLevel` | `20, 30, 40` | Ticks of Wither I per netherite piece worn at levels 1, 2 and 3. |

## Pickaxes

Blocking leading Pickaxes makes the Deep Bulwark.

### Cobble Patch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cobble Patch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/1-cobble-patch.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your shield mends itself from the stone you carry. A blocked hit that would cost durability can eat one cobblestone or cobbled deepslate instead, and each stone spent restores durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.33, 0.66, 1` | Chance a stone pays the wear at levels 1, 2 and 3. |
| `repairPerStoneByLevel` | `4, 7, 10` | Durability each spent stone mends at levels 1, 2 and 3. |

### Breach Bash

Second slot. No cooldown.

A Bulwark Bash into a stone wall instead of a creature breaks a face of stone ahead of you as Tunnel Bore does, and the stone goes to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `faceWidthByLevel` | `1, 2, 3` | Width of the face broken at levels 1, 2 and 3. |
| `faceHeightByLevel` | `2, 2, 3` | Height of the face broken at levels 1, 2 and 3. |
| `shieldCooldownTicks` | `160` | Ticks the shield waits after a breach, as after a Bulwark Bash. |
| `recentSprintMillis` | `900` | How long after sprinting a breach still counts as a sprinting one, in milliseconds. |

### Splinter Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splinter Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/3-splinter-guard.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 5 s.

Blocking a melee hit while you stand on stone chips the floor and flings the shards at the attacker.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `2, 3, 4` | Shard damage at levels 1, 2 and 3. |

## Ranged

Blocking leading Ranged makes the Far-Sighted Bulwark.

### Caught Volley

<div class="adapt-demo">
<video aria-label="First-person demonstration of Caught Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/1-caught-volley.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Arrows your shield blocks can go into your inventory with their tipped effects kept. Your next arrow soon after a block flies as a full draw critical hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keepChanceByLevel` | `0.333, 0.5, 1` | Chance a blocked arrow is kept at levels 1, 2 and 3. |
| `critWindowMillisByLevel` | `2000, 3000, 4000` | Time after a blocked arrow your next shot is a critical hit, at levels 1, 2 and 3, in milliseconds. |

### Ricochet Mirror

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ricochet Mirror" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/2-ricochet-mirror.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Shots you parry fly back at their shooter, pin what they hit as Pinning Shot does, and bounce on to nearby enemies as Ricochet Bolt does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bouncesByLevel` | `1, 2, 3` | Enemies the sent-back shot bounces on to at levels 1, 2 and 3. |
| `bounceShare` | `0.5` | Share of the shot's damage each bounce deals. |
| `bounceRadius` | `6` | Blocks a bounce reaches to the next enemy. |
| `pinTicks` | `30` | Ticks a struck enemy is pinned in place. |

### Read the Arc

<div class="adapt-demo">
<video aria-label="First-person demonstration of Read the Arc" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/3-read-the-arc.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

With your shield up you see the path of shots coming at you, and Perfect Guard's window is wider against them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowFactorByLevel` | `1.25, 1.5, 2` | Parry window against shots, as a multiple of the usual one, at levels 1, 2 and 3. |
| `previewRange` | `24` | Blocks from a fired shot within which its path is shown to you. |

## Rift

Blocking leading Rift makes the Rifted Bulwark.

### Rift Parry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/1-rift-parry.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

A Perfect Guard parry on a projectile blinks you to the shooter's side, facing it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `12, 18, 24` | Blocks to the farthest shooter you can blink to at levels 1, 2 and 3. |

### Far Interpose

<div class="adapt-demo">
<video aria-label="First-person demonstration of Far Interpose" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/2-far-interpose.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Interpose reaches allies through the rift. You can take a share of a hit for a wounded ally you can see well beyond the normal range.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraRangeByLevel` | `4, 8, 12` | Extra blocks of Interpose reach at levels 1, 2 and 3. |

### Pearl Bulwark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pearl Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/3-pearl-bulwark.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 2 min.

When a hit would kill you while your shield is raised, the shield takes the blow instead, as Void Skin would save you, and you keep your pearls.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `120000, 120000, 120000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durabilityShareByLevel` | `0.3, 0.2, 0.1` | Share of the shield's full durability spent to stop the killing hit at levels 1, 2 and 3. |

## Seaborne

Blocking leading Seaborne makes the Tidal Bulwark.

### Breakwater

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breakwater" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/1-breakwater.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you are wet, your raised shield sends tridents back, Drowned throws included. Hits blocked while wet add Tidal Ward absorption.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wardPerBlock` | `1` | Absorption each blocked hit adds while wet. |
| `mostWardByLevel` | `4, 6, 8` | Most absorption gathered this way at levels 1, 2 and 3; it resets once your absorption is gone. |

### Ink Parry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ink Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/2-ink-parry.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

A Perfect Guard parry while you are wet bursts ink in the attacker's face, blinding it and the monsters near it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blindTicksByLevel` | `40, 60, 80` | Ticks of blindness at levels 1, 2 and 3. |
| `cloudRadius` | `3` | Blocks around the attacker the ink reaches. |
| `maxInked` | `12` | Most monsters besides the attacker one burst can blind. |

### Drenched Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drenched Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/3-drenched-shield.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While you are wet, blocked hits that wear your shield get a second repair roll. A shield used at sea wears far slower.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareOfChanceByLevel` | `0.5, 0.75, 1` | Share of Tempered Guard's middle-level repair chance the wet roll gets at levels 1, 2 and 3. |
| `repair` | `5` | Durability the wet roll mends, Tempered Guard's middle-level amount. |

## Stealth

Blocking leading Stealth makes the Silent Bulwark.

### Hunkered Down

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hunkered Down" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/1-hunkered-down.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you hold Bastion Stance, mobs that are not already hitting you lose track of you as with Silent Step, and arrows from behind can miss.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hideMillisByLevel` | `1000, 750, 500` | Time in the stance before mobs lose track of you at levels 1, 2 and 3, in milliseconds. |
| `rearMissByLevel` | `0.4, 0.7, 1` | Chance an arrow from behind misses you in the stance at levels 1, 2 and 3. |
| `loseTrackRadius` | `24` | Blocks around you in which mobs lose track of you. |
| `maxMobs` | `24` | Most mobs that lose track of you at once. |
| `hittingMillis` | `3000` | How recently a mob must have hit you to keep tracking you, in milliseconds. |

### Parry Fade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Parry Fade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/2-parry-fade.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

A Perfect Guard parry leaves a shadow where you stood and slips you a step aside. The attacker goes for the shadow instead of you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stepBlocksByLevel` | `1, 2, 2` | Blocks you slip aside at levels 1, 2 and 3. |
| `decoyTicksByLevel` | `40, 60, 80` | Ticks the shadow holds the attacker at levels 1, 2 and 3. |

### Ghost Board

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ghost Board" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/3-ghost-board.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A ghostly buffer of absorption, as Ghost's Armor gives, refills while your shield is up. Hits you block never reset it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `refillPerSecondByLevel` | `0.5, 0.75, 1` | Absorption refilled each second while blocking at levels 1, 2 and 3. |
| `maxBuffer` | `6` | Most absorption the buffer holds. |
| `pauseMillis` | `4000` | Time an unblocked hit pauses the refill, in milliseconds. |

## Swords

Blocking leading Swords makes the Bladed Bulwark.

### Parry Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Parry Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/1-parry-cut.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

A Perfect Guard parry with a sword in your main hand cuts the attacker at once and makes it bleed, without a swing. From level 3 the cut also hamstrings.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitShareByLevel` | `0.6, 0.8, 1` | Share of your sword hit the cut deals at levels 1, 2 and 3. |
| `fallbackSwordDamage` | `6` | Sword hit used when the attack damage attribute cannot be read. |
| `bleedPerPulse` | `0.5` | Bleed damage per pulse, as Bloody Blade deals. |
| `bleedMillis` | `1000` | How long the bleed lasts, in milliseconds. |
| `hamstringLevel` | `3` | Level from which the cut also hamstrings. |
| `hamstringSlow` | `0.3` | Share of movement speed the hamstring takes away. |
| `hamstringTicks` | `40` | Ticks the hamstring lasts. |

### Interposed Mark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Interposed Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/2-interposed-mark.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

When Interpose takes a hit for an ally, you mark the attacker. Your sword hits on it deal more for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.15, 0.25, 0.35` | Extra sword damage on the marked attacker at levels 1, 2 and 3. |
| `markMillis` | `5000` | How long a mark lasts, in milliseconds. |

### Steady Flow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steady Flow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/3-steady-flow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Hits you block no longer break your Blade Flow, and blocking with a sword in hand builds it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerStackByLevel` | `3, 2, 1` | Blocked hits with a sword in hand that build one flow stack at levels 1, 2 and 3. |
| `stackCap` | `5` | Most flow stacks, each giving ten percent attack speed. |
| `windowMillis` | `4000` | How long the flow lasts after the last hit that built it, in milliseconds. |

## Taming

Blocking leading Taming makes the Wild Bulwark.

### Shieldbearer's Pack

First slot. No cooldown.

Your own pets behind your raised shield or your Planted Bulwark take no projectile damage and slowly heal.

| Key | Default | What it does |
|---|---|---|
| `depthAtFirstLevel` | `3` | How far behind you or the wall a pet is covered at level 1, in blocks. |
| `depthAtTopLevel` | `6` | How far behind you or the wall a pet is covered at the top level, in blocks. |
| `halfWidthAtFirstLevel` | `1.5` | How far to either side a pet is covered at level 1, in blocks. |
| `halfWidthAtTopLevel` | `2.5` | How far to either side a pet is covered at the top level, in blocks. |
| `healPerSecondAtFirstLevel` | `0.5` | Health a covered pet regains each second at level 1. |
| `healPerSecondAtTopLevel` | `1.5` | Health a covered pet regains each second at the top level. |
| `cooldownMillis` | `0` | Cooldown after a stopped shot, in milliseconds. |

### Pet Interpose

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Interpose" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/2-pet-interpose.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Interpose covers your pets too: sneak while blocking and part of the damage your nearby pets take lands on your shield instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.3, 0.4, 0.5` | Share of a pet's hit your shield takes at levels 1, 2 and 3. |
| `rangeByLevel` | `8, 8, 8` | Blocks from you a pet is covered at levels 1, 2 and 3. |

### Pack Counter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Counter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/3-pack-counter.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your Counter Guard stacks also guard your pets. When a pet near you is hit, one stack is spent and the attacker takes the counter.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `6, 8, 10` | Blocks from you a pet is guarded at levels 1, 2 and 3. |

## TragOul

Blocking leading TragOul makes the Sanguine Bulwark.

### Leeching Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Leeching Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/1-leeching-guard.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1.5 s, 1.25 s, 1 s at levels 1, 2 and 3.

Each hit your shield blocks drains the attacker for part of Will of Pain's amount and heals you for it. Counter Guard's strikes also heal you for a share of what they deal.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1250, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `willOfPainDrain` | `1.25` | Will of Pain's drain at its middle level, the base of the blocked-hit drain. |
| `drainShareByLevel` | `0.5, 0.75, 1` | Share of that drain each blocked hit takes at levels 1, 2 and 3. |
| `counterHealByLevel` | `0.15, 0.25, 0.35` | Share of a counter strike's damage healed at levels 1, 2 and 3. |

### Marrow Rim

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marrow Rim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/2-marrow-rim.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

When a blocked hit would wear your shield, a bone from your inventory can take the wear instead, as Marrow Armor spends bones.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.333, 0.5, 1` | Chance a bone takes the wear at levels 1, 2 and 3. |

### Final Parry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Final Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/3-final-parry.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

A Perfect Guard parry against a mob at low health kills it outright, setting off Corpse Explosion around it. Bosses and players are never killed this way.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthShareByLevel` | `0.2, 0.25, 0.3` | Share of its health at or below which a parried mob dies, at levels 1, 2 and 3. |
| `overkill` | `1000` | Damage dealt beyond the mob's health and absorption, to get past its armor. |
| `novaRadius` | `4` | Blocks around the finished mob the blood nova reaches. |
| `novaBaseDamage` | `3` | Flat blood nova damage to each enemy it reaches. |
| `novaHealthShare` | `0.2` | Share of the finished mob's most health added to the nova damage. |
| `novaMaxDamage` | `16` | Most blood nova damage to one enemy. |
| `novaMaxTargets` | `8` | Most enemies one blood nova damages. |

## Unarmed

Blocking leading Unarmed makes the Iron-Fisted Bulwark.

### Catch and Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Catch and Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/1-catch-and-throw.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Perfect Guard parry against a melee attacker grabs it with your free hand, as Grapple does. Punch or release sneak to throw it along your look, and a thrown mob that hits a wall takes your Counter Guard stacks as damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `20, 30, 40` | Ticks you can hold the grabbed attacker at levels 1, 2 and 3. |
| `stacksSpentByLevel` | `2, 3, 4` | Most counter stacks a wall hit spends at levels 1, 2 and 3. |
| `holdDistance` | `1.8` | Blocks in front of your eyes the attacker is held. |
| `throwSpeed` | `1.6` | Speed of the throw. |
| `throwLift` | `0.3` | Upward speed added to the throw. |
| `flightTicks` | `20` | Ticks a thrown mob is watched for a wall hit. |
| `wallStop` | `0.3` | Share of its throw speed below which a thrown mob counts as stopped by a wall. |

### Bash Combo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bash Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/2-bash-combo.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Bulwark Bash with your main hand empty opens a Combo Chain on the struck creature, so the punches after it start strong.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `openingStacksByLevel` | `2, 3, 4` | Combo stacks the chain opens with at levels 1, 2 and 3. |
| `damagePerStack` | `0.6` | Extra punch damage per combo stack, as Combo Chain adds at its middle level. |
| `maxStacks` | `10` | Most combo stacks the chain reaches. |
| `windowMillis` | `2000` | Time to land the next punch before the chain breaks, in milliseconds. |

### Pressure Counter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pressure Counter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/3-pressure-counter.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Counter Guard stacks spent on an attacker also press on it as Pressure Point does, one step of slowness and weakness per stack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxStepsByLevel` | `1, 2, 3` | Most slowness and weakness steps one counter presses at levels 1, 2 and 3. |
| `durationTicks` | `80` | Ticks the pressed slowness and weakness last. |

## Fuel

An upgrade that overcharges with Blocking's Fuel takes 10 shield durability. The settings are in `adaptations/adapt/blocking/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `durability` | `10` | Durability taken from the shield. |

## See also

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Blocking upgrades](/adapt/upgrades/blocking). Skill: [Blocking](/adapt/14-skill-blocking).
