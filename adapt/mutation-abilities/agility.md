---
title: "Mutation Abilities - Agility"
description: "The abilities of every mutation Agility leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) Agility leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When Agility is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/agility/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/agility/adapt/architect/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Architect

Agility leading Architect makes the Stonewrought Runner.

### Running Bridge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Bridge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/1-running-bridge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 30 s, 24 s, 18 s at levels 1, 2 and 3.

At Slipstream's top speed, running off an edge lays a tinted glass path under each step. Each pane cracks away a few seconds after you pass.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 24000, 18000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `panesByLevel` | `6, 9, 12` | Glass panes one bridge can lay at levels 1, 2 and 3. |
| `paneTicks` | `60` | Ticks each pane stays before it cracks away. |
| `maxBridgeTicks` | `100` | Ticks a bridge keeps laying glass at most. |
| `maxLeaveVelocity` | `0.05` | Most upward speed leaving the edge may have and still count, in blocks per tick. |

### Pocket Handhold

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Handhold" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/2-pocket-handhold.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak in the air with no wall in reach and a block from your hotbar sets beside you for Skyrunner to latch onto. It comes back to your inventory when it expires.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `handholdsByLevel` | `1, 2, 3` | Handholds per airtime at levels 1, 2 and 3. |
| `handholdTicks` | `100` | Ticks a handhold stays before it returns to your inventory. |
| `restTicksByLevel` | `400, 300, 200` | Ticks after landing from a climb that used handholds before new ones can be set, at levels 1, 2 and 3. |

### Scaffold Climber

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scaffold Climber" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/3-scaffold-climber.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Ladder Slide works on scaffolding: look up to climb it fast, look down to slide. Topping out a scaffold column sets more scaffolding above you from your stack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `climbSpeedByLevel` | `1.5, 2, 2.5` | Scaffold climb and slide speed against vanilla climbing at levels 1, 2 and 3. |
| `blocksAddedByLevel` | `1, 2, 3` | Scaffolding set above you when you top out, at levels 1, 2 and 3. |
| `lookDegrees` | `30` | Pitch in degrees past which looking up climbs and looking down slides. |
| `topOutTicks` | `10` | Least ticks between two top-outs. |

## Axes

Agility leading Axes makes the Cleaving Runner.

### Splitting Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splitting Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/1-splitting-dash.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

An air dash with an axe in your main hand carries you through creatures instead of stopping at them. Each one you pass takes a cleave hit and a sunder that cracks its armor.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `creaturesByLevel` | `2, 3, 4` | Creatures one dash cuts through at levels 1, 2 and 3. |
| `damageShareByLevel` | `0.5, 0.75, 1` | Cleave hit as a share of your attack damage at levels 1, 2 and 3. |
| `sunderArmor` | `2` | Armor one sunder takes off a creature. |
| `sunderTicks` | `100` | Ticks a sunder lasts. |
| `sweepTicks` | `10` | Ticks after the dash it still cuts through creatures. |
| `reach` | `1.4` | How close a creature must come to be cut, in blocks. |

### Bark Sprint

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bark Sprint" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/2-bark-sprint.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

With an axe in hand, the Armor-Up you built on a sprint does not drain away when you stop. It hardens into Bark Hide absorption for 10 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `armorPerPointByLevel` | `3, 2, 1` | Armor-Up armor that makes one absorption point at levels 1, 2 and 3. |
| `maxAbsorptionByLevel` | `4, 6, 8` | Most absorption one sprint hardens into at levels 1, 2 and 3. |
| `barkTicks` | `200` | Ticks the hide lasts. |

### Rising Hew

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rising Hew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/3-rising-hew.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 15 s, 12 s, 9 s at levels 1, 2 and 3.

A recovery jump after a hit with an axe in hand makes your next axe hit within 2 seconds a Shield Splitter blow, even if the target is not blocking. A shield it does catch stays down longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 9000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusDamageByLevel` | `2, 3, 4` | Bonus damage of the armed hit at levels 1, 2 and 3. |
| `shieldTicksByLevel` | `60, 80, 100` | Ticks a struck shield stays down at levels 1, 2 and 3. |
| `windowTicks` | `40` | Ticks after the jump the next axe hit is armed. |

## Blocking

Agility leading Blocking makes the Shielded Runner.

### Kite Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kite Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/1-kite-shield.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you sprint with a shield in your off hand, shots from behind hit the shield without you raising it, and some are sent back at the shooter. Each shot caught this way wears the shield as a normal block would.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arcDegreesByLevel` | `90, 120, 150` | Width of the rear arc the shield covers at levels 1, 2 and 3, in degrees. |
| `reflectByLevel` | `0.2, 0.35, 0.5` | Chance a caught shot is sent back at levels 1, 2 and 3. |
| `reflectSpeed` | `1.6` | Speed of a sent back arrow, in blocks per tick. |

### Shield Roll

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shield Roll" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/2-shield-roll.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A roll with a shield in your off hand comes up straight into Bastion Stance, no standing still needed. You keep its knockback resistance and projectile cut for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stanceTicksByLevel` | `40, 60, 80` | Ticks the stance holds at levels 1, 2 and 3. |
| `knockbackResistance` | `0.8` | Knockback resistance in the stance, from 0 to 1. |
| `projectileCut` | `0.4` | Share of projectile damage the stance takes off. |

### Slide Tackle

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slide Tackle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/3-slide-tackle.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Slide into a mob with a shield in your off hand and you hit it as a Bulwark Bash: bonus damage to it, and the mobs around it are pushed back and slowed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bashDamageByLevel` | `3, 4, 5` | Bash damage at levels 1, 2 and 3. |
| `pushRadius` | `3` | Radius around the target pushed back, in blocks. |
| `pushSpeed` | `0.7` | Speed the crowd is pushed back at, in blocks per tick. |
| `slowTicks` | `40` | Ticks the pushed mobs stay slowed. |
| `sweepTicks` | `30` | Ticks of the slide that can tackle. |
| `reach` | `1.4` | How close a mob must come to be tackled, in blocks. |

## Brewing

Agility leading Brewing makes the Distilled Runner.

### Running Dose

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Dose" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/1-running-dose.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Drinking a potion while sprinting keeps you sprinting. A potion drunk at Slipstream's top speed lasts longer, and from level 2 a leaping brew drunk mid sprint banks an extra mid-air charge for your next jump.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `longerByLevel` | `0.2, 0.35, 0.5` | How much longer a potion drunk at top speed lasts at levels 1, 2 and 3, as a share. |
| `bankTicksByLevel` | `0, 600, 400` | Ticks between banked air charges at levels 1, 2 and 3; 0 turns the bank off. |

### Cloud Skimmer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cloud Skimmer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/2-cloud-skimmer.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A slide through a lingering cloud you threw soaks up its effect as you pass. You keep it for a few seconds after leaving the cloud.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keepTicksByLevel` | `120, 160, 200` | Ticks the soaked effects last past the cloud at levels 1, 2 and 3. |
| `freshTicks` | `400` | Longest an effect can be and still count as fresh from the cloud, in ticks. |

### Bottle Dodge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottle Dodge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/3-bottle-dodge.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While you sprint, Untouchable can also make a thrown splash potion miss you, and the bottle bursts behind you instead. With Witch's Shelf, harmful brews are dodged at a better chance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of Untouchable's dodge chance that works on potions at levels 1, 2 and 3. |
| `knownBonusByLevel` | `0.1, 0.15, 0.2` | Extra chance against harmful brews once you hold Witch's Shelf, at levels 1, 2 and 3. |
| `burstBehind` | `3` | How far behind you the dodged bottle bursts, in blocks. |

## Chronos

Agility leading Chronos makes the Timeless Runner.

### Wall Stasis

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wall Stasis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/1-wall-stasis.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 16 s, 13 s, 10 s at levels 1, 2 and 3.

While you hang latched on a wall, projectiles near you stop in the air as in a Stasis Field. They fly on when you let go.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `16000, 13000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 8, 10` | Radius of the stasis at levels 1, 2 and 3, in blocks. |
| `holdTicksByLevel` | `80, 120, 160` | Longest the stasis holds at levels 1, 2 and 3, in ticks. |
| `maxProjectiles` | `16` | Most projectiles one stasis holds. |

### Echo Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/2-echo-dash.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

An Air Dash plays itself again a moment later as a Temporal Echo, a second, shorter push along wherever you aim by then. Once per airtime.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `echoShareByLevel` | `0.4, 0.55, 0.7` | Echo push as a share of the dash at levels 1, 2 and 3. |
| `delayTicksByLevel` | `12, 10, 8` | Ticks between the dash and its echo at levels 1, 2 and 3. |
| `echoLift` | `0.08` | Upward push the echo adds, in blocks per tick. |

### Familiar Volley

<div class="adapt-demo">
<video aria-label="First-person demonstration of Familiar Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/3-familiar-volley.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

After you sidestep a shot, Deja Vu remembers that shooter. Its next shots are more likely to miss too while you keep sprinting.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.15, 0.25, 0.35` | Extra miss chance against a remembered shooter at levels 1, 2 and 3. |
| `memoryTicksByLevel` | `80, 100, 120` | Ticks a shooter is remembered at levels 1, 2 and 3. |
| `maxRemembered` | `16` | Shooters remembered before old ones are forgotten. |

## Crafting

Agility leading Crafting makes the Forged Runner.

### Tailored Stride

First slot. No cooldown.

Each Masterwork piece you wear makes Armor-Up's plating thicker while you sprint, and that extra plating lingers longer once you stop.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fasterPerPieceByLevel` | `0.15, 0.25, 0.35` | Extra plating per Masterwork piece at levels 1, 2 and 3, as a share of Armor-Up's. |
| `lingerTicksPerPieceByLevel` | `20, 30, 40` | Ticks the extra plating lingers per Masterwork piece at levels 1, 2 and 3. |
| `sampleTicks` | `10` | Ticks between checks while you sprint. |

### Runner's Ration

<div class="adapt-demo">
<video aria-label="First-person demonstration of Runner&#x27;s Ration" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/2-runners-ration.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Crafted food eaten at a full sprint keeps you sprinting and gives your stride back with a short burst of Speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedTicksByLevel` | `25, 40, 50` | Ticks of Speed after a meal on the run at levels 1, 2 and 3. |

### Shed Plating

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shed Plating" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/3-shed-plating.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

A recovery jump after a hit burns 50 durability from one worn Masterwork piece to throw up a burst of plating at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `armorByLevel` | `4, 6, 8` | Armor of the burst at levels 1, 2 and 3. |
| `armorTicks` | `100` | Ticks the burst lasts. |
| `durabilityCost` | `50` | Durability burned from the Masterwork piece. |

## Discovery

Agility leading Discovery makes the Wayfaring Runner.

### Bearing Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bearing Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/1-bearing-dash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

An air dash aimed close to the nearest structure Omniscience senses bends onto its bearing and carries farther.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `degreesByLevel` | `15, 20, 30` | Widest angle off the structure's bearing a dash still bends, in degrees, at levels 1, 2 and 3. |
| `extraByLevel` | `0.2, 0.35, 0.5` | Extra dash speed along the bearing at levels 1, 2 and 3, as a share. |
| `scanChunks` | `3` | Chunks around you searched for structures, in each direction. |
| `cacheTicks` | `100` | Ticks a structure search is reused while you stay in the same chunk. |

### Stone Stride

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/2-stone-stride.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Armor-Up reads the ground as World Armor does: sprinting among stone adds armor on top of your plating, and it lingers longer once you stop.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxArmorByLevel` | `2, 3, 4` | Armor added when every sampled block around you is hard, at levels 1, 2 and 3. |
| `slowerDrainByLevel` | `0.2, 0.35, 0.5` | How much longer the added armor lingers after the sprint at levels 1, 2 and 3, as a share. |
| `holdTicks` | `100` | Ticks the added armor lingers after the last sample at no bonus. |
| `sampleTicks` | `10` | Ticks between ground samples while you sprint. |
| `hardness` | `1.5` | Least block hardness that counts as hard; stone is 1.5. |

### Studied Dodge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Dodge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/3-studied-dodge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A creature you studied by looking at it is easier to dodge: its shots slip past even while you walk, and more often while you sprint.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `memoryTicksByLevel` | `400, 600, 800` | Ticks a studied creature is remembered at levels 1, 2 and 3. |
| `chanceFactorByLevel` | `1.25, 1.5, 2` | Untouchable's dodge chance against a studied shooter while sprinting, as a multiple, at levels 1, 2 and 3. |
| `lookTicks` | `5` | Ticks between checks of what you look at. |
| `lookRange` | `24` | Farthest a creature can be and still be studied, in blocks. |
| `maxRemembered` | `32` | Studied creatures remembered before old ones are forgotten. |

## Enchanting

Agility leading Enchanting makes the Runic Runner.

### Roadworn Runes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Roadworn Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/1-roadworn-runes.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sprinting with Slipstream charges your enchanted boots, 1 point per block. At full charge one boot enchantment (Feather Falling, Depth Strider, Soul Speed or Swift Sneak) rises one level past its normal cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerLevelByLevel` | `4000, 3000, 2000` | Blocks of sprinting a full charge takes at levels 1, 2 and 3. |
| `levelsPastCapByLevel` | `1, 1, 2` | Levels a boot enchantment can rise past its cap at levels 1, 2 and 3. |
| `flushBlocks` | `32` | Blocks gathered before they are written onto the boots. |
| `maxStepBlocks` | `2` | Most blocks one move counts, so a teleport does not charge the boots. |

### Studied Roll

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Roll" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/2-studied-roll.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A roll from 12 blocks or more in enchanted boots mends them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mendByLevel` | `10, 20, 30` | Durability mended by one roll at levels 1, 2 and 3. |
| `longFallBlocks` | `12` | Least fall, in blocks, that mends the boots. |

### Warded Reflexes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Warded Reflexes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/3-warded-reflexes.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Projectile Protection on your leggings or boots makes Untouchable slip more shots, and every shot it slips in that gear drops a small experience orb.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chancePerLevelByLevel` | `0.03, 0.05, 0.07` | Extra sidestep chance per Projectile Protection level at levels 1, 2 and 3. |
| `xpByLevel` | `1, 2, 3` | Experience dropped per sidestep at levels 1, 2 and 3. |

## Excavation

Agility leading Excavation makes the Earthen Runner.

### Sand Swimmer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sand Swimmer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/1-sand-swimmer.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Slide into dirt, sand, gravel or clay with a shovel in your hotbar and you dig through it, clearing a one by two hole ahead as you slide. Drops go to your inventory and the shovel takes wear for each block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `4, 5, 6` | Blocks one slide digs at levels 1, 2 and 3. |
| `aheadBlocks` | `0.8` | How far ahead of your feet the dig reaches, in blocks. |

### Dune Runner

Second slot. No cooldown.

Slipstream's run builds faster on sand, gravel, dirt paths and mud, and landings there are cushioned while you sprint. Beaches and deserts become the fastest ground you have.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fasterByLevel` | `0.2, 0.35, 0.5` | How much faster the run builds on soft ground at levels 1, 2 and 3, as a share. |
| `cushion` | `0.5` | Share of fall damage taken off a sprinting landing on soft ground. |
| `sampleTicks` | `5` | Ticks between ground checks while you sprint. |

### Kicked Dirt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kicked Dirt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/3-kicked-dirt.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

When a recovery jump launches you off soft ground, your feet kick a clod out of the block at whoever hit you. The clod blinds the attacker for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blindTicksByLevel` | `20, 30, 40` | Ticks the attacker stays blind at levels 1, 2 and 3. |
| `clodDamage` | `1` | Damage the clod deals. |
| `range` | `10` | Farthest the attacker can be for the clod to reach, in blocks. |

## Golemancy

Agility leading Golemancy makes the Clockwork Runner.

### Iron Springboard

First slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Sprint into one of your own golems and you vault off its shoulders, up and forward. A wall jump made beside one of your golems launches harder as it braces you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `upBlocksByLevel` | `2, 3, 3` | Height of the vault at levels 1, 2 and 3, in blocks. |
| `forwardBlocksByLevel` | `4, 5, 6` | Reach of the vault at levels 1, 2 and 3, in blocks. |
| `releaseByLevel` | `1.3, 1.6, 2` | Wall jump launch beside a golem against a plain one at levels 1, 2 and 3. |
| `forwardSpeedPerBlock` | `0.1` | Forward speed per block of reach, in blocks per tick. |
| `touchBlocks` | `1.6` | How close the golem must be to vault off, in blocks. |
| `braceBlocks` | `2.5` | How close a golem must be to brace a wall jump, in blocks. |

### Fall Back

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

When a hit sets up a recovery jump, the jump carries you toward your nearest Guardian golem instead of along your steering. The golem takes the mob that hit you as its target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemBlocksByLevel` | `12, 16, 20` | Farthest a Guardian golem can be at levels 1, 2 and 3, in blocks. |
| `minSpeed` | `0.6` | Least speed of the jump toward the golem, in blocks per tick. |

### Golem Catch

Third slot. No cooldown.

Landing on one of your own golems ends the fall there. You take no fall damage and the golem takes a small part of it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxFallByLevel` | `10, 20, 30` | Longest fall a golem catches at levels 1, 2 and 3, in blocks. |
| `golemShareByLevel` | `0.3, 0.2, 0.1` | Share of the fall damage the golem takes at levels 1, 2 and 3. |
| `catchBlocks` | `3` | How far above the golem's head you can be and still be caught, in blocks. |

## Herbalism

Agility leading Herbalism makes the Verdant Runner.

### Running Harvest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/1-running-harvest.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sprint through a field with a hoe in either hand and the grown crops along your path are harvested and replanted, with the drops going to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 1, 3` | Width of the harvested path at levels 1, 2 and 3, in blocks. |
| `cropsByLevel` | `8, 16, 24` | Crops one sprint reaps at levels 1, 2 and 3. |

### Haystack Roll

<div class="adapt-demo">
<video aria-label="First-person demonstration of Haystack Roll" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/2-haystack-roll.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

On grass, farmland, hay or crops, Untouchable rolls longer falls than on bare ground, and the crops you land on are not trampled.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `longerByLevel` | `0.25, 0.4, 0.6` | How much longer a fall Untouchable rolls on soft plant ground at levels 1, 2 and 3, as a share. |
| `trampleGuardTicks` | `10` | Ticks after a landing that farmland is kept from trampling. |

### Well Fed Stride

Third slot. No cooldown.

While your food bar is full, Slipstream's run builds faster, so a good meal before a run gets you to top speed sooner.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fasterByLevel` | `0.2, 0.3, 0.4` | How much faster the run builds while fed at levels 1, 2 and 3, as a share. |
| `fullFood` | `20` | Food level that counts as full. |
| `sampleTicks` | `5` | Ticks between checks while you sprint. |

## Hunter

Agility leading Hunter makes the Feral Runner.

### Run It Down

<div class="adapt-demo">
<video aria-label="First-person demonstration of Run It Down" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/1-run-it-down.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you sprint after a creature you wounded, Slipstream's run holds at its top speed for a while, and an air dash aimed at it gives its charge back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `60, 100, 160` | Ticks top speed is held on a trail at levels 1, 2 and 3. |
| `rearmsByLevel` | `1, 1, 2` | Dashes at the quarry given back per trail at levels 1, 2 and 3. |
| `trailTicks` | `200` | Ticks after your hit a trail stays fresh. |
| `trailBlocks` | `24` | Farthest the quarry can be, in blocks. |
| `aimCos` | `0.7` | Cosine of the widest angle between your look and the quarry. |

### Sliding Tackle

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sliding Tackle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/2-sliding-tackle.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s.

A slide into a mob's legs sweeps it: it is held in place as if caught in a snare, and your first hit on it starts with 2 Predator Focus stacks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 8000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `20, 30, 40` | Ticks the mob is held at levels 1, 2 and 3. |
| `holdAmplifier` | `6` | Slowness amplifier that holds the mob. |
| `focusStacks` | `2` | Predator Focus stacks the first hit starts with. |
| `damagePerStack` | `1` | Bonus damage per stack on that hit. |
| `sweepTicks` | `30` | Ticks of the slide that can sweep. |
| `reach` | `1.4` | How close a mob must come to be swept, in blocks. |

### Quarry Pounce

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarry Pounce" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/3-quarry-pounce.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 6 s.

A sprint jump that lands within 2 blocks of a mob you hit in the last 5 seconds pounces on it. Your next hit on it carries several Predator Focus stacks at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 6000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `2, 3, 4` | Predator Focus stacks the pounce gives at levels 1, 2 and 3. |
| `damagePerStack` | `1` | Bonus damage per stack. |
| `memoryTicks` | `100` | Ticks a hit mob stays your quarry. |
| `landingBlocks` | `2` | Farthest from the quarry you can land, in blocks. |

## Kinetics

Agility leading Kinetics makes the Kinetic Runner.

### Sideways Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sideways Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/1-sideways-smash.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

An air dash that ends in a creature while you hold a mace lands as a mace smash from a set height. It throws the crowd around the target and cracks its armor.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fallBlocksByLevel` | `4, 6, 8` | Fall height the smash counts as, in blocks, at levels 1, 2 and 3. |
| `sweepTicks` | `10` | Ticks after the dash a creature can still be hit. |
| `reach` | `1.4` | How close a creature must come to count as hit, in blocks. |
| `throwRadius` | `3.5` | Radius around the target that the smash throws, in blocks. |
| `throwSpeed` | `0.8` | Horizontal speed the crowd is thrown at, in blocks per tick. |
| `throwLift` | `0.45` | Upward speed the crowd is thrown at, in blocks per tick. |
| `armorCracked` | `4` | Armor taken off the target for a while. |
| `crackTicks` | `100` | Ticks the target's armor stays cracked. |

### Slick Slide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slick Slide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/2-slick-slide.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Slipstream's slide keeps a skate's slick under you, so it holds its speed and runs much longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `1.5, 2, 2.5` | Slide length against a plain slide at levels 1, 2 and 3. |
| `keepPerTick` | `0.8` | Share of the slide's starting speed kept under you while it runs. |
| `maxTicks` | `120` | Ticks a slide is followed at most. |

### Dive Roll

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dive Roll" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/3-dive-roll.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Rolling out of a mace dive leaves you braced as if you had landed a smash, with Resistance and knockback resistance for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `braceTicksByLevel` | `40, 60, 80` | Ticks the brace lasts at levels 1, 2 and 3. |
| `diveBlocks` | `4` | Least fall, in blocks, that counts as a dive. |
| `knockbackResistance` | `0.6` | Knockback resistance while braced, from 0 to 1. |

## Nether

Agility leading Nether makes the Infernal Runner.

### Ember Skim

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ember Skim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/1-ember-skim.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

A slide that runs into lava skims across its surface without burning you. An air dash that would come down in lava carries you on to the nearest solid edge.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `skimBlocksByLevel` | `4, 6, 8` | Blocks of lava one slide can skim at levels 1, 2 and 3. |
| `edgeBlocksByLevel` | `3, 4, 5` | Farthest edge a dash looks for at levels 1, 2 and 3, in blocks. |
| `skimLift` | `0.06` | Upward push each tick while skimming, in blocks per tick. |
| `maxSkimTicks` | `60` | Ticks a skim lasts at most. |
| `dashWatchTicks` | `30` | Ticks after a dash a fall into lava is watched for. |
| `lavaDepth` | `3` | Blocks below you checked for lava. |
| `maxCarrySpeed` | `0.9` | Fastest carry toward the edge, in blocks per tick. |
| `carryLift` | `0.35` | Upward push of the carry, in blocks per tick. |

### Gap Vault

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gap Vault" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/2-gap-vault.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Vault reads lava pools and fire lines as fences. Sprinting at one throws a jump long and high enough to clear it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `gapBlocksByLevel` | `2, 3, 4` | Widest gap of lava or fire cleared at levels 1, 2 and 3, in blocks. |
| `forwardBase` | `0.35` | Forward speed of the vault before the gap is added, in blocks per tick. |
| `forwardPerBlock` | `0.12` | Forward speed added per block of gap, in blocks per tick. |
| `liftBase` | `0.42` | Upward speed of the vault before the gap is added, in blocks per tick. |
| `liftPerBlock` | `0.04` | Upward speed added per block of gap, in blocks per tick. |
| `debounceTicks` | `10` | Least ticks between two vaults. |

### Blast Rider

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blast Rider" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/3-blast-rider.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

When a ghast fireball or other explosion throws you, a jump soon after rides the blast further and you land without fall damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `throwByLevel` | `1.4, 1.7, 2` | How much the jump multiplies the throw at levels 1, 2 and 3. |
| `windowTicks` | `15` | Ticks after the blast a jump still rides it. |
| `jumpVelocity` | `0.2` | Least upward speed leaving the ground that counts as a jump, in blocks per tick. |

## Pickaxes

Agility leading Pickaxes makes the Deep Runner.

### Breaching Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breaching Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/1-breaching-dash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

An air dash with a pickaxe in your main hand smashes the stone in its path and keeps going. Each block breaks as your pickaxe would break it and wears the pickaxe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `1, 2, 3` | Blocks one dash breaks at levels 1, 2 and 3. |
| `maxHardness` | `3` | Hardest block a dash breaks; stone is 1.5, obsidian 50. |
| `aheadBlocks` | `0.9` | How far ahead of you the dash breaks, in blocks. |
| `sweepTicks` | `10` | Ticks after the dash it still breaks blocks. |

### Pick Brake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pick Brake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/2-pick-brake.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak while falling beside stone with a pickaxe in hand and you drag the pick down the rock, slowing your fall to a slide. Each block of rock you scrape costs 1 durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fallShareByLevel` | `0.6, 0.5, 0.4` | Share of the fall speed kept while braking at levels 1, 2 and 3. |
| `minFallSpeed` | `0.2` | Least downward speed that starts the brake, in blocks per tick. |

### Quarry Legs

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarry Legs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/3-quarry-legs.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Break into a sprint soon after mining stone with a pickaxe and Resistance stays on you for a while. You leave a cave fight armored.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `80, 120, 160` | Ticks of Resistance the sprint keeps at levels 1, 2 and 3. |
| `graceTicks` | `60` | Ticks after the last break a sprint still counts. |
| `stoneHardness` | `1.5` | Least block hardness that counts as stone. |

## Ranged

Agility leading Ranged makes the Far-Sighted Runner.

### Arrow Pitons

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrow Pitons" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/1-arrow-pitons.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Arrows you shot that stuck in a block are pitons: sneak beside one in the air to hang from it, and let go to jump off. From level 2, the latch pulls the arrow back into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pitonsByLevel` | `1, 2, 3` | Piton latches per airtime at levels 1, 2 and 3. |
| `returnFromLevel` | `2` | Level from which a latch pulls the arrow back to you. |
| `reach` | `2` | How close a stuck arrow must be to latch, in blocks. |
| `holdTicks` | `40` | Ticks you can hang from one piton. |
| `jumpVelocity` | `0.75` | Upward speed of the jump off a piton, in blocks per tick. |

### Sliding Draw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sliding Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/2-sliding-draw.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Drawing a bow during a slide keeps the slide's speed, and the slide carries on a little longer while the bow is drawn. Loosing the arrow ends the slide.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraTicksByLevel` | `10, 15, 20` | Ticks the slide carries on past its end while drawing, at levels 1, 2 and 3. |
| `keepShare` | `0.8` | Share of the slide's starting speed kept while drawing. |
| `maxTicks` | `120` | Ticks a slide is followed at most. |

### Return Fire

<div class="adapt-demo">
<video aria-label="First-person demonstration of Return Fire" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/3-return-fire.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A shot you sidestep marks the one who fired it. Your next arrow at it within a few seconds seeks it as Heartseeker would, with no lock needed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `markTicksByLevel` | `80, 120, 160` | Ticks the mark lasts at levels 1, 2 and 3. |
| `seekTicks` | `60` | Ticks a seeking arrow steers. |
| `turnPerTick` | `0.35` | How much of the turn toward the target an arrow makes each tick, from 0 to 1. |
| `minSpeed` | `1.5` | Least speed a seeking arrow keeps, in blocks per tick. |

## Rift

Agility leading Rift makes the Rifted Runner.

### Phase Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Phase Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/1-phase-dash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

An air dash aimed into a thin wall passes through it and comes out on the far side, if there is room to stand there. Once per airtime.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `thicknessByLevel` | `1, 2, 3` | Thickest wall a dash passes at levels 1, 2 and 3, in blocks. |
| `searchAhead` | `2` | How far ahead a wall may start and still be phased, in blocks. |

### Slipstream Pocket

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slipstream Pocket" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/2-slipstream-pocket.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

During a slide, item drops you slide past fly into your ender chest as Void Magnet would pull them. You never have to stop to pick up loot on the run.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | Pickup radius during a slide at levels 1, 2 and 3, in blocks. |
| `pulseTicks` | `2` | Ticks between pickup sweeps during a slide. |
| `maxTicks` | `60` | Ticks of a slide that are swept at most. |

### Blink Reflex

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Reflex" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/3-blink-reflex.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

When Cat Reflexes makes a shot miss, you blink a few blocks to the side instead of being nudged, with no pearl spent.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blinkBlocksByLevel` | `2, 3, 4` | Farthest blink to the side at levels 1, 2 and 3, in blocks. |

## Seaborne

Agility leading Seaborne makes the Tidal Runner.

### Skipping Stone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skipping Stone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/1-skipping-stone.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A slide that runs off land onto water keeps going across the surface, skipping like a stone. When you sink, your run carries into the swim as Dolphin's Grace.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `skipBlocksByLevel` | `4, 6, 8` | Blocks of water one slide skips at levels 1, 2 and 3. |
| `graceTicksByLevel` | `40, 60, 80` | Ticks of Dolphin's Grace when you sink at levels 1, 2 and 3. |
| `skipLift` | `0.06` | Upward push each tick while skipping, in blocks per tick. |
| `maxTicks` | `60` | Ticks a skip lasts at most. |

### Waterfall Latch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Waterfall Latch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/2-waterfall-latch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

You can latch onto falling water and bubble columns as if they were walls. Latches there do not use up Skyrunner's charges.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `latchesByLevel` | `1, 2, 3` | Water latches per airtime at levels 1, 2 and 3. |
| `holdTicks` | `40` | Ticks you can hang on one water latch. |
| `jumpVelocity` | `0.75` | Upward speed of the jump off the water, in blocks per tick. |

### Ink Kick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ink Kick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/3-ink-kick.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

A recovery jump after a hit taken in water kicks off harder and leaves an ink cloud behind you, blinding whatever was chasing you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchByLevel` | `0.25, 0.5, 0.75` | Extra launch of the kick at levels 1, 2 and 3, as a share. |
| `inkRadius` | `4` | Radius of the ink cloud, in blocks. |
| `blindTicks` | `40` | Ticks the ink blinds. |

## Stealth

Agility leading Stealth makes the Silent Runner.

### Blur Sprint

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blur Sprint" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/1-blur-sprint.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

At Slipstream's top speed, mobs beyond a set distance cannot start targeting you. A shot you sidestep can also make its shooter lose you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blurBlocksByLevel` | `20, 16, 12` | Distance past which mobs cannot start targeting you at top speed, at levels 1, 2 and 3, in blocks. |

### Shadow Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shadow Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/2-shadow-dash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

An air dash made while invisible keeps you hidden, and the mobs hunting you nearby lose your trail as you go.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dashesByLevel` | `1, 2, 3` | Hidden dashes per stretch of invisibility at levels 1, 2 and 3. |
| `radiusByLevel` | `6, 8, 10` | Radius in which hunters lose you at levels 1, 2 and 3, in blocks. |

### Tuck and Vanish

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tuck and Vanish" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/3-tuck-and-vanish.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 24 s, 18 s at levels 1, 2 and 3.

A roll leaves a decoy where you hit the ground, and you roll on unseen while hunters go for the copy.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 24000, 18000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `unseenTicksByLevel` | `20, 30, 40` | Ticks you stay unseen and the decoy stands, at levels 1, 2 and 3. |
| `hunterRadius` | `16` | Radius in which hunters are drawn to the decoy, in blocks. |

## Swords

Agility leading Swords makes the Bladed Runner.

### Wall Spring Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wall Spring Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/1-wall-spring-cut.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Launching off a wall toward a creature makes your next sword swing within 1 second a cyclone cut at any height, with extra reach. From level 2, a hit gives back a mid-air charge.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `0.5, 1, 1.5` | Extra reach of the armed swing at levels 1, 2 and 3, in blocks. |
| `refillsByLevel` | `0, 1, 1` | Mid-air charges a cut gives back at levels 1, 2 and 3. |
| `windowTicks` | `20` | Ticks after the launch the swing stays armed. |
| `cycloneShare` | `0.5` | Share of the hit the cyclone deals to each creature around the target. |
| `cycloneRadius` | `2.5` | Radius of the cyclone around the target, in blocks. |
| `aimRange` | `8` | Farthest a creature can be for the launch to count as toward it, in blocks. |
| `aimCos` | `0.7` | Cosine of the widest angle between your look and the creature. |

### Low Slash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Low Slash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/2-low-slash.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A slide past a creature with a sword drawn cuts at its legs. It is slowed as Hamstring does, even if it was standing still.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `creaturesByLevel` | `1, 2, 3` | Creatures one slide cuts at levels 1, 2 and 3. |
| `slowTicksByLevel` | `40, 60, 80` | Ticks a cut creature stays slowed at levels 1, 2 and 3. |
| `slowAmplifier` | `1` | Slowness amplifier of the cut, 0 for Slowness I. |
| `sweepTicks` | `30` | Ticks of the slide that cut. |
| `reach` | `1.5` | How close a creature must come to be cut, in blocks. |

### Springback Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Springback Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/3-springback-riposte.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

After a melee hit lands on you, a recovery jump toward the attacker arms a riposte on it with no shield needed. Your first sword hit on it before you land is the riposte.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusShareByLevel` | `0.5, 0.75, 1` | Share of the riposte bonus dealt at levels 1, 2 and 3. |
| `riposteDamage` | `6` | Full riposte bonus damage. |
| `maxRange` | `8` | Farthest the attacker can be for the jump to count as toward it, in blocks. |
| `aimCos` | `0.5` | Cosine of the widest angle between the jump and the attacker. |

## Taming

Agility leading Taming makes the Wild Runner.

### Saddle Drop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Saddle Drop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/1-saddle-drop.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Fall onto your own horse, donkey, mule, llama, strider or pig and you drop straight into the saddle with no fall damage. The mount gets a short burst of Speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedAmplifierByLevel` | `0, 1, 1` | Speed amplifier given to the mount at levels 1, 2 and 3, 0 for Speed I. |
| `speedTicksByLevel` | `60, 80, 100` | Ticks of Speed given to the mount at levels 1, 2 and 3. |
| `minFallBlocks` | `2` | Least fall, in blocks, that drops you into the saddle. |
| `catchBlocks` | `1.5` | Highest above the mount's back you can be and still be caught, in blocks. |

### Running Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/2-running-pack.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While you sprint well into Slipstream's run, your pets within 16 blocks run at your pace. Wolves and cats keep up through a long run instead of falling behind.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedAmplifierByLevel` | `0, 0, 1` | Speed amplifier given to pets at levels 1, 2 and 3, 0 for Speed I. |
| `startShareByLevel` | `0.7, 0.5, 0.3` | Share of Slipstream's top run speed reached before pets keep pace, at levels 1, 2 and 3. |
| `radius` | `16` | Radius in which pets keep pace, in blocks. |
| `paceTicks` | `20` | Ticks between pace refreshes. |

### Leap Frog

<div class="adapt-demo">
<video aria-label="First-person demonstration of Leap Frog" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/3-leap-frog.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Jump while riding your own mount and it leaps with Skyrunner's high jump. Horses, llamas and even pigs clear walls they never could.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraBlocksByLevel` | `1, 2, 3` | Blocks added to the mount's leap at levels 1, 2 and 3. |
| `baseBlocks` | `1.5` | Height of the leap before the level's extra blocks, in blocks. |

## TragOul

Agility leading TragOul makes the Sanguine Runner.

### Bloodline Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bloodline Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/1-bloodline-dash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

An air dash that passes through creatures drains health from each one and heals you for what they lost. A dash that drained enough of them gives its charge straight back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainByLevel` | `1, 1.5, 2` | Health drained from each creature at levels 1, 2 and 3. |
| `creaturesByLevel` | `3, 4, 5` | Creatures one dash drains at levels 1, 2 and 3. |
| `refillAfterByLevel` | `4, 3, 3` | Creatures drained in one dash that give the charge back at levels 1, 2 and 3. |
| `refillTicksByLevel` | `200, 160, 120` | Least ticks between two refills at levels 1, 2 and 3. |
| `sweepTicks` | `10` | Ticks after the dash it still drains creatures. |
| `reach` | `1.4` | How close a creature must come to be drained, in blocks. |

### Hamstring Slide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hamstring Slide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/2-hamstring-slide.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A slide into mobs cuts at their legs. Each mob you slide through gets Curse of Frailty's Weakness and Slowness for a few seconds, as if it had hit you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `curseTicksByLevel` | `40, 60, 80` | Ticks the curse lasts at levels 1, 2 and 3. |
| `mobsByLevel` | `2, 3, 4` | Mobs one slide curses at levels 1, 2 and 3. |
| `sweepTicks` | `30` | Ticks of the slide that curse. |
| `reach` | `1.5` | How close a mob must come to be cursed, in blocks. |

### Bone Roll

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Roll" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/3-bone-roll.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A fall too long for Untouchable's roll is still rolled on a bone from your inventory if you sneak, and the bone takes part of the fall off. Keep a stack on you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `absorbedByLevel` | `0.1, 0.2, 0.3` | Share of the fall a bone takes off at levels 1, 2 and 3. |

## Unarmed

Agility leading Unarmed makes the Iron-Fisted Runner.

### Flying Kick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flying Kick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/1-flying-kick.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A bare hand punch right after a wall jump or an air dash counts as a sprinting Sucker Punch, and its knockback grows with your speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicksByLevel` | `12, 16, 20` | Ticks after the launch a punch still counts at levels 1, 2 and 3. |
| `knockbackCapByLevel` | `1.5, 2, 2.5` | Most the knockback grows with speed at levels 1, 2 and 3, as a multiple. |
| `punchDamage` | `2` | Bonus damage of the flying punch. |
| `knockback` | `0.6` | Knockback before speed scales it, in blocks per tick. |
| `knockLift` | `0.35` | Upward knockback, in blocks per tick. |

### Wall Kick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wall Kick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/2-wall-kick.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

While latched on a wall, punch a mob within reach to kick off it. You launch away as from a wall jump, and the mob takes your fist with Pressure Point's slow.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchShareByLevel` | `0.6, 0.8, 1` | Launch as a share of a wall jump at levels 1, 2 and 3. |
| `launchVelocity` | `0.9` | Upward speed of a full launch, in blocks per tick. |
| `awaySpeed` | `0.6` | Speed away from the mob of a full launch, in blocks per tick. |
| `slowTicks` | `40` | Ticks the kicked mob stays slowed. |
| `slowAmplifier` | `1` | Slowness amplifier on the kicked mob, 0 for Slowness I. |

### Light Plating

<div class="adapt-demo">
<video aria-label="First-person demonstration of Light Plating" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/3-light-plating.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While Armor-Up plating is on you, Titan Fists' Glass Cannon counts your worn armor for less, so you can run in armored and still hit nearly as if bare.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ignoredByLevel` | `0.4, 0.7, 1` | Share of your worn armor Glass Cannon ignores while plated at levels 1, 2 and 3. |

## Fuel

An upgrade that overcharges with Agility's Fuel takes your momentum and 2 points of hunger (you stop). The settings are in `adaptations/adapt/agility/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `minStride` | `0.03` | Shortest horizontal step in one movement, in blocks, that counts as moving. |
| `momentumWindowMillis` | `300` | How long after the last step the momentum can still be spent, in milliseconds. |
| `hunger` | `2` | Hunger points taken per use. |

## See also

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Agility upgrades](/adapt/upgrades/agility). Skill: [Agility](/adapt/11-skill-agility).
