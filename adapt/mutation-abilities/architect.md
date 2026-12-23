---
title: "Mutation Abilities - Architect"
description: "The abilities of every mutation Architect leads"
published: true
date: 2026-12-23T15:45:26.206Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Agility](/adapt/mutation-abilities/agility) · [All mutations](/adapt/mutation-abilities) · [Axes →](/adapt/mutation-abilities/axes)

Choose a partner below to see the three abilities you get when **Architect** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/architect/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/architect/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Architect leading Agility makes the **Fleet Mason**. [Swap lead to Agility](/adapt/mutation-abilities/agility#architect)

[← Previous](/adapt/mutation-abilities/agility#unarmed "Iron-Fisted Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#axes "Cleaving Mason")

**Slide Wall**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slide Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/3-slide-wall.5ee6bf4c8818-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slide Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/3-slide-wall.4f7494d4efff-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Free Climb**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Free Climb" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/1-free-climb.5640d4e96549-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Free Climb" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/1-free-climb.409e55fcd120-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Skirmisher's Brick**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skirmisher&#x27;s Brick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/2-skirmishers-brick.b4f8066166ea-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Skirmisher&#x27;s Brick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/2-skirmishers-brick.c3733df8cb2d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Handhold Masonry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Handhold Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/1-handhold-masonry.a784cfeb9dde-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Release sneak in midair beside a block you placed recently to kick off it. A Skyrunner wall jump (cling to a wall while sneaking, then release) off your own block launches you higher, and when Skyrunner has no mid-air charge left, your own blocks still give a few extra kicks before you land.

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
<video aria-label="First-person demonstration of Running Brickbat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/2-running-brickbat.34b342cf1fe3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you sprint, a block you throw with Brickbat (punch a mob with a block in hand to throw the block at it) deals extra damage, more the closer you run to Slipstream's top speed (the sprint speed that builds as you keep running). At a plain sprint it adds nothing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `1, 2, 3` | Damage added at full Wind Up speed at levels 1, 2 and 3. |
| `sprintSpeed` | `0.28` | Sprint speed in blocks per tick where the bonus starts. |
| `topSpeed` | `0.42` | Speed in blocks per tick that counts as Wind Up's top speed and gives the full bonus. |

### Demolition Slide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Demolition Slide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/3-demolition-slide.b367ea9781d3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Passive: during a Slipstream slide (sneak while sprinting to slide low), blocks you placed in the last few minutes that stand in your path break and go straight into your inventory, so you slide through your own walls.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `3, 6, 10` | Most blocks one slide breaks at levels 1, 2 and 3. |
| `windowMillis` | `300000` | How long a placed block can be slid through, in milliseconds. |
| `reach` | `3` | Blocks ahead of you the slide looks for your blocks. |
| `slideSpeed` | `0.35` | Least ground speed in blocks per tick that counts as a slide. |

## Axes {#axes .pt-4 .pt-md-0}

Architect leading Axes makes the **Cleaving Mason**. [Swap lead to Axes](/adapt/mutation-abilities/axes#architect)

[← Previous](/adapt/mutation-abilities/architect#agility "Fleet Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#blocking "Shielded Mason")

**Stake Ring**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stake Ring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/2-stake-ring.78868a650ee7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stake Ring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/2-stake-ring.cf47d010d90d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Felling Line**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felling Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/1-felling-line.33dda2e55392-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Felling Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/1-felling-line.f85629ee50d7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Clearcut**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clearcut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/3-clearcut.1d2cdbfe8fa2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Clearcut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/3-clearcut.98e9f8c2ebcc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Sawyer's Fill

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sawyer's Fill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/1-sawyers-fill.a303aec162a4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a Master Builder face fill (sneak with a block that matches the face you look at) of planks is short of blocks, matching logs you carry are cut into planks for it, four each. From level 2, a fill of stripped logs strips your plain logs the same way.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `logsByLevel` | `16, 32, 64` | Most logs cut per fill at levels 1, 2 and 3. |

### Log Toss

<div class="adapt-demo">
<video aria-label="First-person demonstration of Log Toss" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/2-log-toss.78b376f8895d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a log you throw with Brickbat (punch a mob with a block in hand to throw it) deals extra damage when it hits, like an axe blow.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `1, 2, 3` | Damage a thrown log adds at levels 1, 2 and 3. |

### Timber Brace

<div class="adapt-demo">
<video aria-label="First-person demonstration of Timber Brace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/3-timber-brace.c8163d19f6e4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: every few logs you place while sneaking over open air give you a layer of absorption (extra hearts that soak up damage), up to a small cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `logsPerStackByLevel` | `4, 3, 2` | Logs placed per stack at levels 1, 2 and 3. |
| `absorptionPerStack` | `2` | Absorption health each stack gives. |
| `maxStacks` | `2` | Most stacks kept at once. |

## Blocking {#blocking .pt-4 .pt-md-0}

Architect leading Blocking makes the **Shielded Mason**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#architect)

[← Previous](/adapt/mutation-abilities/architect#axes "Cleaving Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#brewing "Distilled Mason")

**Counter Volley**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Counter Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/3-counter-volley.21e022761e6e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Counter Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/3-counter-volley.dab979f9e5d1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Bastion Step**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bastion Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/2-bastion-step.e273acd8b07c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bastion Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/2-bastion-step.f0c24ff12c70-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Planted Rampart**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Planted Rampart" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/1-planted-rampart.04cbbe52c6c7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Planted Rampart" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/1-planted-rampart.e5a5589e98dd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Mirrored Masonry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mirrored Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/1-mirrored-masonry.a6e6d1b606ec-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: glass and glass panes you placed recently can send back projectiles that hit them. A shot from a mob or another player may turn around and fly straight back at whoever fired it, and the glass takes no harm.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `120000, 300000, 600000` | How long placed glass mirrors shots at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.3, 0.45, 0.6` | Chance per shot to send it back at levels 1, 2 and 3. |
| `minSpeed` | `1.2` | Least speed a sent back shot flies at, in blocks per tick. |

### Gate Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gate Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/2-gate-guard.735e239cd253-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3.

Start sneaking with a shield in either hand to fire a Redstone Remote you carry (a bound torch that pulses its block from afar) without taking it out, so you can shut a gate or light a signal mid-fight. Only a remote whose block is within reach fires. Needs Living Wall.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 32, 64` | Farthest the remote's bound block may be at levels 1, 2 and 3, in blocks. |

### Return Brick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Return Brick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/3-return-brick.69b0c4c09a6f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each hit your raised shield blocks adds a guard stack, up to a cap, and stacks clear a few seconds after your last block. The next Brickbat block (punch a mob with a block in hand to throw it) that hits within those seconds spends them all for extra damage and knocks its target back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerStackByLevel` | `1, 1.5, 2` | Damage each spent Counter Guard stack adds at levels 1, 2 and 3. |
| `windowMillis` | `3000` | How long after a block the next throw spends the stacks, and how long stacks last between blocks, in milliseconds. |
| `maxStacks` | `5` | Most guard stacks blocked hits build. |
| `knockback` | `0.6` | Knockback speed the returned brick adds, in blocks per tick. |

## Brewing {#brewing .pt-4 .pt-md-0}

Architect leading Brewing makes the **Distilled Mason**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#architect)

[← Previous](/adapt/mutation-abilities/architect#blocking "Shielded Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#chronos "Timeless Mason")

**Distillery Row**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Distillery Row" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/3-distillery-row.f3d192685fa1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Distillery Row" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/3-distillery-row.d5e0d4944359-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Bell Jar**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bell Jar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/2-bell-jar.807dfe76186c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bell Jar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/2-bell-jar.d90303a857a8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Tinctured Mortar

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tinctured Mortar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/1-tinctured-mortar.82ed15d21dec-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tinctured Mortar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/1-tinctured-mortar.b5ca252a365f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and place blocks with a splash or lingering potion in your off hand to set its brew into them. Every mob or player standing on one, you included, keeps getting the potion's effects until the block runs dry. One potion covers several blocks, then turns into an empty bottle.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `4, 6, 8` | Blocks one potion sets into at levels 1, 2 and 3. |
| `lastsMillisByLevel` | `20000, 40000, 60000` | How long a block keeps the brew at levels 1, 2 and 3, in milliseconds. |
| `refreshMillis` | `2000` | How often creatures on a block get its effect again, in milliseconds. |
| `maxBlocks` | `256` | Most brewed blocks on the server at once. |

### Potion Supply Line

<div class="adapt-demo">
<video aria-label="First-person demonstration of Potion Supply Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/2-potion-supply-line.77c1e1337f3a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you drink or throw the last potion in your hand, the same brew refills it from a bundle, backpack or shulker box you carry. The empty bottle goes to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `refillsPerMinuteByLevel` | `4, 8, 12` | Most potion refills a minute at levels 1, 2 and 3. |

### Sealed Stillroom

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sealed Stillroom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/3-sealed-stillroom.eacdecfc5573-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a brewing stand you place inside a room closed in on every side, floor and roof included, by blocks you placed brews faster, and its potions last longer. A gap, or a block you did not place, in the room's shell stops it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `roomSizeByLevel` | `6, 8, 10` | Widest room that counts at levels 1, 2 and 3, in blocks. |
| `fasterByLevel` | `0.15, 0.25, 0.35` | Share faster the stand brews at levels 1, 2 and 3. |
| `durationMultiplier` | `1.25` | Times longer the potions from a sealed room last. |
| `recheckMillis` | `10000` | How long a room found sealed is trusted before it is checked again, in milliseconds. |
| `maxStands` | `256` | Most brewing stands tracked on the server. |

## Chronos {#chronos .pt-4 .pt-md-0}

Architect leading Chronos makes the **Timeless Mason**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#architect)

[← Previous](/adapt/mutation-abilities/architect#brewing "Distilled Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#crafting "Forged Mason")

**Echo Mason**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Mason" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/2-echo-mason.fe19277d6cc1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Echo Mason" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/2-echo-mason.3724418a5f6e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Held Moment**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Held Moment" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/3-held-moment.5d0cad3dd2e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Held Moment" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/3-held-moment.f6cf0ed36b8b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Build Memory

<div class="adapt-demo">
<video aria-label="First-person demonstration of Build Memory" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/1-build-memory.e66d8e97968b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Build Memory" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/1-build-memory.063c01fea3c3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you are online, Build Memory can restore blocks you recently placed after a fire, an explosion or another player breaks them. A block that will return drops nothing. Leave the space clear until it comes back. Each blast has a restoration limit. Containers and blocks with stored data are left out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rememberMillisByLevel` | `300000, 600000, 900000` | How long a placed block is remembered at levels 1, 2 and 3, in milliseconds. |
| `delayMillisByLevel` | `30000, 20000, 15000` | Delay before a lost block comes back at levels 1, 2 and 3, in milliseconds. |
| `blocksPerBlastByLevel` | `16, 32, 64` | Most blocks one blast restores at levels 1, 2 and 3. |

### Delay Fuse

<div class="adapt-demo">
<video aria-label="First-person demonstration of Delay Fuse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/2-delay-fuse.c4d018d1c27c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2 s.

Right-click with a bound Redstone Remote (a torch that pulses its bound block from afar) while holding a clock in your off hand to send the pulse after a delay instead of at once. At the top level the pulse then repeats a few more times.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `delayMillisByLevel` | `5000, 10000, 20000` | Delay before the pulse at levels 1, 2 and 3, in milliseconds. |
| `repeatsByLevel` | `0, 0, 5` | Extra pulses after the first at levels 1, 2 and 3. |
| `repeatEveryMillis` | `2000` | Time between repeated pulses, in milliseconds. |

### Echo Fill

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Fill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/3-echo-fill.bc6f55d9542f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 4 s.

Passive: each Master Builder face fill (sneak while placing a block onto the same block to fill that face) echoes: a moment later it runs again one layer further out, once for each echo layer. Echoes use blocks you carry and only fill empty spots.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 4000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `layersByLevel` | `1, 2, 3` | Echo layers after each fill at levels 1, 2 and 3. |
| `layerDelayMillis` | `2000` | Time between echo layers, in milliseconds. |

## Crafting {#crafting .pt-4 .pt-md-0}

Architect leading Crafting makes the **Forged Mason**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#architect)

[← Previous](/adapt/mutation-abilities/architect#chronos "Timeless Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#discovery "Wayfaring Mason")

**Breakdown Charge**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breakdown Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-crafting/2-breakdown-charge.14db0f687009-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Breakdown Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-crafting/2-breakdown-charge.e491200502d1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Workshop Walls**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Workshop Walls" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-crafting/3-workshop-walls.32550a9eb883-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Cutting on the Fly

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cutting on the Fly" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-crafting/1-cutting-on-the-fly.2489c85d6241-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Start a chalk fill (Master Builder's build along a Chalk Wand guide) or a Mason's Template build (Skyhook's copy tool). The stairs, slabs, planks and other crafted or stonecut blocks it lays are cut as needed from base blocks you carry. Higher levels also draw on carried bundles, backpacks and shulker boxes.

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
<video aria-label="First-person demonstration of Recut in Place" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-crafting/2-recut-in-place.ee57f56871e1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and punch a stair, slab or wall, holding any item, to recut it in place: stairs become slabs, slabs become stairs and walls become stairs. A slab grown into a stair takes a matching slab from you, and a stair cut down gives one back. Stone works at level 1, wood from level 2, every family at level 3.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |

### Offcut Refund

<div class="adapt-demo">
<video aria-label="First-person demonstration of Offcut Refund" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-crafting/3-offcut-refund.bf55297ceb4b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Wrecking Hand's quick break, blocks you placed moments ago break almost at once and come back to you. A stair, slab or wall you placed too long ago for it still goes straight into your inventory as itself when you break it, instead of dropping, up to an age limit. It breaks at normal speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ageMillisByLevel` | `3600000, 21600000, 86400000` | Oldest placement refunded at levels 1, 2 and 3, in milliseconds. |
| `eraserWindowMillis` | `60000` | Age below which Mason's Eraser handles a placement itself, in milliseconds. |

## Discovery {#discovery .pt-4 .pt-md-0}

Architect leading Discovery makes the **Wayfaring Mason**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#architect)

[← Previous](/adapt/mutation-abilities/architect#crafting "Forged Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#enchanting "Runic Mason")

**Salvage Rights**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Salvage Rights" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/1-salvage-rights.13989a9cadfe-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Village Founder**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Village Founder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/3-village-founder.856b2fdb1963-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Village Founder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/3-village-founder.6b3610b5597d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Field Sketches**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Sketches" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/2-field-sketches.95774caa4b35-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Built Bulwark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Built Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/1-built-bulwark.5e7b4a082f19-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: blocks you placed near you give you bonus armor, more for harder blocks such as stone or obsidian, up to a cap. At level 3, standing in a room you built, with your own blocks above you and on all four sides, gives the full cap.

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
<video aria-label="First-person demonstration of Lookout Tower" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/2-lookout-tower.5aefca9f55f3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: with Omniscience, standing on top of a tall column of scaffolding makes every hostile mob in a wide area around you glow, so you can see it through walls, renewed every couple of seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heightByLevel` | `12, 10, 8` | Scaffolds tall the column must be at levels 1, 2 and 3. |
| `rangeByLevel` | `36, 48, 60` | How far you see from the tower at levels 1, 2 and 3, in blocks. |
| `glowTicks` | `60` | Ticks a seen hostile stays lit. |
| `maxMarked` | `24` | Most hostiles lit each look. |

### Studied Brickbat

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Brickbat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/3-studied-brickbat.0c88b5969357-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a Brickbat (punch a mob with a block in hand to throw it) throw kills a kind of mob for the first time, the kill Explorer's Luck pays a bonus for, the mob's loot is rolled again for extra drops.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraRollsByLevel` | `0.5, 1, 1.5` | Extra loot rolls at levels 1, 2 and 3; a fraction is the chance of one more. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Architect leading Enchanting makes the **Runic Mason**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#architect)

[← Previous](/adapt/mutation-abilities/architect#discovery "Wayfaring Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#excavation "Earthen Mason")

**Grand Library**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grand Library" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/1-grand-library.3ad2c4ee6f4e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Inscribed Halls**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Inscribed Halls" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/3-inscribed-halls.7c563ac1bf36-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Inscribed Halls" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/3-inscribed-halls.9ee57249945b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Enchanted Paving**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Enchanted Paving" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/2-enchanted-paving.05bbe3be3931-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Enchanted Paving" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/2-enchanted-paving.b05d9f6a6f48-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Library Wing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Library Wing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/1-library-wing.bf40d7167551-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: bookshelves you placed anywhere near an enchanting table count toward its offers when you use it, not only those in the ring two blocks around it, up to the usual maximum of shelves.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 12, 16` | How far your shelves may be from the table at levels 1, 2 and 3, in blocks. |

### Lapis Footing

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Lapis Footing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/2-lapis-footing.d4cc8753ec16-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when Skyhook's temporary floor (glass that forms under you while you sneak) runs out and leaves you over air, it keeps going by burning lapis lazuli from your inventory, one piece for several more blocks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerLapisByLevel` | `8, 12, 16` | Extra glass blocks per lapis at levels 1, 2 and 3. |
| `lastsMillis` | `10000` | How long each extra glass block stands, in milliseconds. |

### Efficient Eraser

<div class="adapt-demo">
<video aria-label="First-person demonstration of Efficient Eraser" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/3-efficient-eraser.9aecd094c441-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Wrecking Hand, breaking a block you placed recently with an Efficiency tool also takes back the matching blocks you placed that touch it, straight into your inventory, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `3, 5, 9` | Blocks one hit takes, the one you hit included, at levels 1, 2 and 3. |
| `efficiencyByLevel` | `1, 2, 3` | Efficiency level the tool needs at levels 1, 2 and 3. |
| `windowMillis` | `60000` | How long a placement can be erased this way, in milliseconds. |

## Excavation {#excavation .pt-4 .pt-md-0}

Architect leading Excavation makes the **Earthen Mason**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#architect)

[← Previous](/adapt/mutation-abilities/architect#enchanting "Runic Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#golemancy "Clockwork Mason")

**Cut and Fill**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cut and Fill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/2-cut-and-fill.704e946a1f7c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cut and Fill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/2-cut-and-fill.997eb1c4ac1d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Spoil Line**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spoil Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/1-spoil-line.c03362d390f2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Berm Wave**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Berm Wave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/3-berm-wave.8ec2222076d8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Berm Wave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/3-berm-wave.68d29e044686-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Ground Sourced

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ground Sourced" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/1-ground-sourced.6e67e4721d2c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you place the last dirt, coarse dirt, sand, red sand, gravel, clay or mud block in your hand, the nearest matching block in the ground around you is dug out and one lands back in your hand. Each dig needs a shovel on your hotbar and costs it durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `4, 6, 8` | How far from you the ground is searched at levels 1, 2 and 3, in blocks. |
| `blocksPerMinuteByLevel` | `16, 32, 64` | Most blocks dug a minute at levels 1, 2 and 3. |

### Wide Eraser

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wide Eraser" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/2-wide-eraser.1cb0027ee5e0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: with Wrecking Hand's quick break, blocks you placed moments ago break almost at once and come back to you. Breaking one of your recent blocks also takes the touching blocks of the same type you placed, and those touching them, back into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraBlocksByLevel` | `2, 4, 8` | Extra touching blocks taken per erase at levels 1, 2 and 3. |
| `windowMillis` | `60000` | How long a placement can be erased this way, in milliseconds. |

### Survey Chalk

<div class="adapt-demo">
<video aria-label="First-person demonstration of Survey Chalk" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/3-survey-chalk.68ddd8bc135a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 2 s.

Passive: when you finish a Chalk Wand guide (Master Builder's guide only you see), the ore within a few blocks of its path glows through the rock for a while, so you can plan a road or tunnel around it. Each new or changed guide is surveyed once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 2, 3` | Blocks either side of the guide searched for ore at levels 1, 2 and 3. |
| `shownMillisByLevel` | `10000, 20000, 30000` | How long ore stays lit at levels 1, 2 and 3, in milliseconds. |
| `maxMarkers` | `48` | Most ore blocks lit by one survey. |
| `maxGuideCells` | `96` | Most guide cells searched; longer guides are sampled evenly. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Architect leading Golemancy makes the **Clockwork Mason**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#architect)

[← Previous](/adapt/mutation-abilities/architect#excavation "Earthen Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#herbalism "Verdant Mason")

**Stonebound**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stonebound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/1-stonebound.395062b7f128-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Masonry Plating**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Masonry Plating" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/3-masonry-plating.f180e62ac05b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Masonry Plating" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/3-masonry-plating.d5f136857919-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Journeyman Golem**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Journeyman Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/2-journeyman-golem.2c0aba4d9a9c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Journeyman Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/2-journeyman-golem.b1aa2c0193c0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Mason's Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mason's Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/1-masons-golem.e54188e6ae76-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Build an iron, snow or copper golem and place its pumpkin head yourself, and it wakes bound to you as Forgemaster's Animus Binding would bind it. Golems you built take less damage, and right-clicking one with its body block (iron, snow or copper block) heals it, using the block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageReductionByLevel` | `0.1, 0.15, 0.25` | Share of damage a golem you built ignores at levels 1, 2 and 3. |
| `repairByLevel` | `0.15, 0.25, 0.35` | Share of its health one body block repairs at levels 1, 2 and 3. |
| `buildWindowMillis` | `5000` | How soon after you place the head the golem must form to count as yours, in milliseconds. |

### Golem Stairwell

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Stairwell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/2-golem-stairwell.9532ba33d43e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your golems standing on an Elevator block you placed (the crafted block you jump or sneak on to ride between floors) are carried up or down its column to the Elevator you placed nearest their home height. This lets them reach their home floor of a tower.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `8, 16, 24` | Farthest apart two of your elevators can be for a golem ride at levels 1, 2 and 3, in blocks. |
| `golemsByLevel` | `1, 2, 3` | Golems carried per round at levels 1, 2 and 3. |

### Catch Scaffold

<div class="adapt-demo">
<video aria-label="First-person demonstration of Catch Scaffold" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/3-catch-scaffold.ae3aeb75b08f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when one of your golems has fallen a few blocks, or is dropping toward lava or the void, a temporary block of tinted glass appears under it and holds it for a while. Each golem can be caught only once in a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `catchEveryMillisByLevel` | `60000, 40000, 20000` | Time between catches for one golem at levels 1, 2 and 3, in milliseconds. |
| `holdMillisByLevel` | `10000, 15000, 20000` | How long the scaffold holds at levels 1, 2 and 3, in milliseconds. |
| `fallBlocks` | `4` | Fall height in blocks that counts as a fall worth catching. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Architect leading Herbalism makes the **Verdant Mason**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#architect)

[← Previous](/adapt/mutation-abilities/architect#golemancy "Clockwork Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#hunter "Feral Mason")

**Field Plan**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Plan" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/1-field-plan.f424080d122b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Field Plan" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/1-field-plan.849db70361ac-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Greenhouse**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Greenhouse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/3-greenhouse.a950ee3b8598-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Greenhouse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/3-greenhouse.5214cc778070-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Garden Wand

<div class="adapt-demo">
<video aria-label="First-person demonstration of Garden Wand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/1-garden-wand.c6dea773d0af-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and right-click the top of farmland holding seeds, a carrot or a potato, or grass or dirt holding a sapling or flower, to plant the whole square of matching ground around it, one item per spot. It needs Master Builder and uses only the stack in your hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spotsByLevel` | `9, 25, 49` | Most spots one fill plants at levels 1, 2 and 3. |

### Bramble Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bramble Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/2-bramble-throw.b61a4f5fed5f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bramble Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/2-bramble-throw.d67b1adca192-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 3 s, 2.5 s, 2 s at levels 1, 2 and 3.

Left-click the air holding sweet berries or a cobweb to throw one, as Brickbat (punch a mob with a block in hand to throw the block at it) throws blocks. A mob it hits is stopped, and a berry bush or cobweb appears at its feet and traps it for a moment before vanishing. The bush cannot be picked or broken while it holds. Each throw uses one item.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 2500, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdMillisByLevel` | `2000, 3000, 4000` | How long the planted bush or web holds at levels 1, 2 and 3, in milliseconds. |
| `throwSpeed` | `1.4` | Throw speed in blocks per tick. |

### Hand Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hand Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/3-hand-pick.0d5f17cc99d8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: plants you break drop themselves, as if cut with shears: leaves and grass at level 1, ferns and vines from level 2, and moss carpets, azaleas and dripleaf at level 3. It works with any item in hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |

## Hunter {#hunter .pt-4 .pt-md-0}

Architect leading Hunter makes the **Feral Mason**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#architect)

[← Previous](/adapt/mutation-abilities/architect#herbalism "Verdant Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#kinetics "Kinetic Mason")

**Trophy Hall**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trophy Hall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-hunter/2-trophy-hall.f7795013be9d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Marking Stone**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marking Stone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-hunter/3-marking-stone.aaa950f8efcd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Headwall**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Headwall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-hunter/1-headwall.aa9d7f1ef4f1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Pitfall Scaffolds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pitfall Scaffolds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-hunter/1-pitfall-scaffolds.cce8e425452a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: scaffolding you place while sneaking is armed, up to a few at once. When a hostile mob stands on an armed scaffold, the scaffold vanishes and returns to you, and the mob gets strong Slowness that roots it (stops it in place) for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdMillisByLevel` | `1500, 2000, 3000` | How long a fallen mob is held at levels 1, 2 and 3, in milliseconds. |
| `armedByLevel` | `3, 4, 5` | Most armed scaffolds you keep at once at levels 1, 2 and 3. |
| `holdAmplifier` | `6` | Slowness amplifier that holds the fallen mob, as a snare root. |

### Snare Fence

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snare Fence" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-hunter/2-snare-fence.15643fa7cb6f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and right-click a block with a snare from Stalker's Trail (a crafted trap that roots hostile mobs and catches animals) to set it and lay more in a spaced line ahead of you, each armed as if you set it by hand. The extra snares come from the stack in your hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `snaresByLevel` | `3, 5, 8` | Most snares one line lays, the one you set included, at levels 1, 2 and 3. |
| `spacing` | `2` | Blocks between snares in a line. |

### Stoning the Quarry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stoning the Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-hunter/3-stoning-the-quarry.6f24136b4ae0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Apex Predator, each Brickbat throw (punch a mob with a block in hand to throw it) that hits the same target within a few seconds adds a focus stack, up to a cap, and each stack makes the next throw hit harder. With Stalker's Trail, a target you hit this way also gets Glowing for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `2, 3, 4` | Most focus stacks bricks build on one target at levels 1, 2 and 3. |
| `perStackBonus` | `0.1` | Damage share each focus stack adds to the next brick. |
| `decayMillis` | `6000` | How long focus lasts between hits, in milliseconds. |
| `markTicks` | `100` | Ticks a brick-wounded mob stays marked with Blood Trail. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Architect leading Kinetics makes the **Kinetic Mason**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#architect)

[← Previous](/adapt/mutation-abilities/architect#hunter "Feral Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#nether "Infernal Mason")

### Bounce Pad

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bounce Pad" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/1-bounce-pad.3b0853d1222d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bounce Pad" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/1-bounce-pad.9cd9d83f9e61-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a fall onto tinted glass, such as Skyhook's temporary floor (glass that forms under you while you sneak), deals you no damage and bounces you back up part of the height. From level 2, mobs that land on tinted glass near you bounce too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bounceByLevel` | `0.6, 0.8, 1` | Share of the fall height bounced back at levels 1, 2 and 3. |
| `mobReach` | `16` | How near you a mob must land on glass to bounce, in blocks. |
| `maxSpeed` | `2.5` | Most upward speed a bounce gives, in blocks per tick. |

### Momentum Brick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Momentum Brick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/2-momentum-brick.74f87bc9a56e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Momentum Brick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/2-momentum-brick.5b587bd9324c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a Brickbat (punch a mob with a block in hand to throw it) throw deals extra damage the faster you are moving when it hits, up to a cap. Standing still adds nothing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedPerDamageByLevel` | `2, 1.5, 1` | Blocks a second of your speed per point of damage at levels 1, 2 and 3. |
| `maxDamageByLevel` | `3, 4, 5` | Most damage speed adds at levels 1, 2 and 3. |

### Braced Block

<div class="adapt-demo">
<video aria-label="First-person demonstration of Braced Block" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/3-braced-block.838793c7abe0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Braced Block" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/3-braced-block.256f5a2edef7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: for a few seconds after you land a mace smash (a mace hit while falling), the next few blocks you place are braced: explosions cannot destroy them and pistons cannot move them for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `2, 3, 4` | Blocks braced after a smash at levels 1, 2 and 3. |
| `bracedMillisByLevel` | `20000, 30000, 40000` | How long a braced block holds at levels 1, 2 and 3, in milliseconds. |
| `windowMillis` | `3000` | How long after a smash placed blocks are braced, in milliseconds. |

## Nether {#nether .pt-4 .pt-md-0}

Architect leading Nether makes the **Infernal Mason**. [Swap lead to Nether](/adapt/mutation-abilities/nether#architect)

[← Previous](/adapt/mutation-abilities/architect#kinetics "Kinetic Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#pickaxes "Deep Mason")

### Lava Footing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Footing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/1-lava-footing.95b918b4c683-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lava Footing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/1-lava-footing.fed6c9919b32-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you sneak with Skyhook's temporary floor (glass that forms under you while you sneak), lava under your feet turns to smooth basalt instead, which costs none of the glass. Standing on the basalt keeps you from burning, and it melts back to lava a while after you step off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `8, 16, 24` | Most basalt blocks laid per foundation use at levels 1, 2 and 3. |
| `meltMillis` | `20000` | How long after you step off the basalt melts back, in milliseconds. |

### Magma Brick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Magma Brick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/2-magma-brick.ab8b63a47af3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a magma block you throw with Brickbat (punch a mob with a block in hand to throw it) sets the target it hits on fire, and thrown netherrack lights a fire where it lands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `burnMillisByLevel` | `2000, 3000, 4000` | How long a magma hit burns at levels 1, 2 and 3, in milliseconds. |

### Ghast Bulwark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ghast Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/3-ghast-bulwark.622adca598ff-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ghast Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/3-ghast-bulwark.3c3696e3fb65-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Brimstone, when a ghast fireball hits you, the next few blocks you place within a couple of seconds become blast proof for a while, so you can wall off the ghast.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `4, 6, 9` | Most blocks set blast proof per fireball at levels 1, 2 and 3. |
| `proofMillisByLevel` | `10000, 15000, 20000` | How long the blocks stay blast proof at levels 1, 2 and 3, in milliseconds. |
| `windowMillis` | `2000` | How long after the fireball your placements count, in milliseconds. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Architect leading Pickaxes makes the **Deep Mason**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#architect)

[← Previous](/adapt/mutation-abilities/architect#nether "Infernal Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#ranged "Far-Sighted Mason")

### Face Carver

<div class="adapt-demo">
<video aria-label="First-person demonstration of Face Carver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-pickaxe/1-face-carver.a5c42d7831f8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and left-click a block while holding the same block in your main hand and a pickaxe in your off hand to mine it and the matching blocks around it on that face, one layer deep. Drops go straight to your inventory, ore as ingots when you have Motherlode, and each block costs pickaxe durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `4, 9, 16` | Most blocks one carve mines at levels 1, 2 and 3. |
| `durabilityByLevel` | `2, 2, 1` | Pickaxe durability spent per block at levels 1, 2 and 3. |

### Cobble Foundation

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cobble Foundation" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-pickaxe/2-cobble-foundation.4c0f38197694-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cobble Foundation" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-pickaxe/2-cobble-foundation.027d2bc098a7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you sneak with air under your feet, cobblestone or cobbled deepslate from your inventory is laid there as a real block before Skyhook's temporary floor (glass that forms under you while you sneak) would form. Each sneak lays a limited number, then the glass takes over.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `8, 16, 32` | Most stone blocks laid per foundation use at levels 1, 2 and 3. |

### Kiln Eraser

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kiln Eraser" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-pickaxe/3-kiln-eraser.c8cec350aeff-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Wrecking Hand's quick break, blocks you placed moments ago break almost at once and come back to you. While you hold a pickaxe, a block it takes back comes back fired as in a furnace: sand as glass, cobblestone as stone, clay as terracotta, and a few others.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerMinuteByLevel` | `16, 32, 64` | Most blocks fired a minute at levels 1, 2 and 3. |
| `windowMillis` | `60000` | How long a placement counts for the kiln, in milliseconds; keep it near Mason's Eraser's window. |

## Ranged {#ranged .pt-4 .pt-md-0}

Architect leading Ranged makes the **Far-Sighted Mason**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#architect)

[← Previous](/adapt/mutation-abilities/architect#pickaxes "Deep Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#rift "Rifted Mason")

### Masonry Bolt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Masonry Bolt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-ranged/1-masonry-bolt.2523d813e6ff-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 3 s, 2 s, 1 s at levels 1, 2 and 3.

Draw a bow fully with a placeable block in your off hand to fire one block instead of an arrow. The block is placed where it lands if that spot is open and you could build there, and drops as an item if it lands out of range or cannot be placed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 2000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `20, 30, 40` | Farthest a fired block can be placed at levels 1, 2 and 3, in blocks. |
| `fullDraw` | `0.95` | Least bow draw, 0 to 1, that fires a block. |

### Arrow Slit

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrow Slit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-ranged/2-arrow-slit.2bfd019d5499-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: an arrow you shoot through a one block gap between two blocks you placed, within a couple of blocks in front of you, deals bonus damage, and you see a line showing its path.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageBonusByLevel` | `0.15, 0.25, 0.35` | Damage added to a shot through a slit at levels 1, 2 and 3. |
| `reach` | `2` | How far from the bow the slit may be, in blocks. |
| `pathLength` | `16` | Length of the shown shot path, in blocks. |

### Signal Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Signal Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-ranged/3-signal-arrow.9ef2c1187b8f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Signal Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-ranged/3-signal-arrow.4edca93f25c1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 s.

Passive: when an arrow you shoot hits a Target block you placed, the Redstone Remotes you carry (torches bound to a block, which pulse it from afar) fire as if you used them, so one shot can open a far gate or start a machine. Only remotes whose bound block is within reach of you fire, up to a count per hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `32, 64, 96` | Farthest a remote's bound block may be from you at levels 1, 2 and 3, in blocks. |
| `remotesByLevel` | `1, 2, 3` | Most remotes one hit fires at levels 1, 2 and 3. |

## Rift {#rift .pt-4 .pt-md-0}

Architect leading Rift makes the **Rifted Mason**. [Swap lead to Rift](/adapt/mutation-abilities/rift#architect)

[← Previous](/adapt/mutation-abilities/architect#ranged "Far-Sighted Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#seaborne "Tidal Mason")

### Far Elevator

<div class="adapt-demo">
<video aria-label="First-person demonstration of Far Elevator" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/1-far-elevator.04ff9aca906f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Far Elevator" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/1-far-elevator.7adb986ebb19-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 2 s.

Passive: your two newest Elevators (crafted blocks you jump on to go up and sneak on to go down) link as a pair when they stand in different columns. Sneak on one to teleport onto the other, keeping the way you face, as long as they are close enough and the other has room above it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `32, 64, 128` | Farthest apart a linked pair can be at levels 1, 2 and 3, in blocks. |

### Pocket Wand

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Wand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/2-pocket-wand.3d47f6ac815c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you start a Master Builder face fill (sneak while placing a block onto the same block) without enough of that block in your hand, the shortfall is pulled into your hand from your ender chest, up to a cap per fill. You do not need the chest with you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `16, 32, 64` | Most blocks pulled from the ender chest per fill at levels 1, 2 and 3. |

### Rift Placement

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Placement" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/3-rift-placement.f32e7498155d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rift Placement" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/3-rift-placement.ee9ac77ecd35-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Hold an ender pearl in your off hand and right-click the air with a block to place it on the block you look at, past your normal reach. Every few blocks placed this way use up one pearl.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `12, 16, 20` | Farthest a rift placement reaches at levels 1, 2 and 3, in blocks. |
| `blocksPerPearlByLevel` | `16, 32, 64` | Blocks placed per ender pearl at levels 1, 2 and 3. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Architect leading Seaborne makes the **Tidal Mason**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#architect)

[← Previous](/adapt/mutation-abilities/architect#rift "Rifted Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#stealth "Silent Mason")

### Dry Caisson

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dry Caisson" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/1-dry-caisson.8e6707e84ce8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 30 s, 20 s, 10 s at levels 1, 2 and 3.

Sneak and place a block in water to close in the water around you, and a moment later that water is pumped out, leaving a dry room, if the enclosed water is small enough. From level 2 you also get Haste for a while to dig inside.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 20000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `waterByLevel` | `24, 48, 64` | Most water blocks pumped out at levels 1, 2 and 3; a bigger body of water is left alone. |
| `settleTicks` | `20` | Ticks after the fill before the room is pumped, so the wand can finish. |
| `hasteTicks` | `400` | Ticks of Turtle Miner's haste given inside the dried room from level 2. |

### Breathing Scaffold

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breathing Scaffold" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/2-breathing-scaffold.e816fcebcdde-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Breathing Scaffold" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/2-breathing-scaffold.285dfa6c736f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and place scaffolding in water and it holds a pocket of air for a while. When you swim near one, your air refills a little every second. You can keep only a few pockets at once, and a new one replaces your oldest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bubblesByLevel` | `1, 2, 3` | Air bubbles refilled each second at levels 1, 2 and 3. |
| `pocketsByLevel` | `2, 3, 4` | Most air pockets at once at levels 1, 2 and 3. |
| `lastsMillis` | `120000` | How long a pocket holds air, in milliseconds. |
| `reach` | `2` | How near a pocket you must swim, in blocks. |

### Sea Elevator

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sea Elevator" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/3-sea-elevator.ce682f4b0001-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sea Elevator" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/3-sea-elevator.737819657636-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: an Elevator ride (crafted blocks you jump on to go up and sneak on to go down) that starts or ends in water refills your air bar completely.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `waterByLevel` | `16, 24, 32` | Longest water ride that refills your air at levels 1, 2 and 3, in blocks. |

## Stealth {#stealth .pt-4 .pt-md-0}

Architect leading Stealth makes the **Silent Mason**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#architect)

[← Previous](/adapt/mutation-abilities/architect#seaborne "Tidal Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#swords "Bladed Mason")

### Hide Wall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hide Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/1-hide-wall.a1cc5ca3f1d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hide Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/1-hide-wall.98edbd8330f5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 15 s, 12 s, 9 s at levels 1, 2 and 3.

Sneak and place a block right between you and a mob that is after you, blocking its view of you, and it loses you for a moment. Your first hit on it before it can find you again deals bonus damage. A mob counts as after you while it targets you and for a few seconds after it last tried to, so mobs Silent Step keeps off you while you sneak count too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 9000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hiddenMillisByLevel` | `1000, 2000, 3000` | How long the mob cannot find you again at levels 1, 2 and 3, in milliseconds. |
| `hiddenHitBonus` | `0.5` | Share added to your first hit on a mob that lost you. |
| `reach` | `16` | How far from you hunting mobs are checked, in blocks. |
| `huntMemoryMillis` | `3000` | How long after a mob last tried to target you it still counts as hunting you, in milliseconds. |

### Mortar Dust

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mortar Dust" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/2-mortar-dust.be7b86593106-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mortar Dust" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/2-mortar-dust.3832c56c03b8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Passive: when Wrecking Hand's quick break (your recent blocks break at once and come back to you) takes back a block you placed, it throws up a puff of mortar dust. Mobs in the dust that are after you lose you and cannot target you again for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lostMillisByLevel` | `2000, 3000, 4000` | How long a mob in the dust cannot target you again at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2.5, 3.5, 4.5` | Blocks around the erased block the dust reaches at levels 1, 2 and 3. |
| `mostMobs` | `8` | Most mobs one puff of dust can catch. |
| `windowMillis` | `60000` | How long a placement counts as yours to erase, in milliseconds. Keep it near Mason's Eraser's window. |

### Thrown Distraction

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thrown Distraction" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/3-thrown-distraction.6ef7e918369e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thrown Distraction" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/3-thrown-distraction.3e97dfc65e02-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Passive: when a Brickbat (punch a mob with a block in hand to throw it) throw misses and lands without hitting a mob, it makes a noise, and hostile mobs near the spot that are not after you walk over to look.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lureByLevel` | `6, 8, 10` | How far the noise lures hostiles at levels 1, 2 and 3, in blocks. |
| `maxLured` | `8` | Most hostiles one throw lures. |

## Swords {#swords .pt-4 .pt-md-0}

Architect leading Swords makes the **Bladed Mason**. [Swap lead to Swords](/adapt/mutation-abilities/swords#architect)

[← Previous](/adapt/mutation-abilities/architect#stealth "Silent Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#taming "Wild Mason")

### Sharp Masonry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sharp Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/1-sharp-masonry.a2ec5315d45c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a block you throw with Brickbat (punch a mob with a block in hand to throw it) makes the target bleed (lose a little health every half second) for a moment. A thrown glass block also shatters and bleeds the hostile mobs around where it lands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bleedMillisByLevel` | `1000, 2000, 3000` | How long the bleed lasts at levels 1, 2 and 3, in milliseconds. |
| `shatterRadiusByLevel` | `1, 1.5, 2` | How far glass shatters at levels 1, 2 and 3, in blocks. |
| `damagePerProc` | `0.5` | Damage each half second of bleeding. |

### High Ground

<div class="adapt-demo">
<video aria-label="First-person demonstration of High Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/2-high-ground.4f6ffbfe098a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of High Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/2-high-ground.ae5e3c9530d3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3.

Passive: while you stand on a block you placed while sneaking, your sword hits on a target well below you deal bonus damage, and a sweep cuts the hostile mobs around it for part of the hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.3, 0.4, 0.5` | Share added to a hit from your pillar at levels 1, 2 and 3. |
| `heightAbove` | `2` | How far below you the target must be, in blocks. |
| `sweepShare` | `0.4` | Share of the hit dealt to each mob around the target. |
| `sweepRadius` | `2.5` | Blocks around the target the swing cuts. |

### Iron Bar Pikes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Bar Pikes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/3-iron-bar-pikes.7665c9a3d6c4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Bar Pikes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/3-iron-bar-pikes.d8a894ae51f3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: iron bars you place hurt any hostile mob touching them and make it bleed (lose a little health every half second) for a moment, once per mob every few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `2, 3, 4` | Damage a cut deals at levels 1, 2 and 3. |
| `bleedMillis` | `2000` | How long the bleed after a cut lasts, in milliseconds. |
| `bleedPerProc` | `0.5` | Damage each half second of bleeding. |
| `perMobMillis` | `3000` | Time before the same mob can be cut again, in milliseconds. |
| `maxBarsChecked` | `64` | Most of your newest bars checked each round. |

## Taming {#taming .pt-4 .pt-md-0}

Architect leading Taming makes the **Wild Mason**. [Swap lead to Taming](/adapt/mutation-abilities/taming#architect)

[← Previous](/adapt/mutation-abilities/architect#swords "Bladed Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#tragoul "Sanguine Mason")

### Hod Carrier

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hod Carrier" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/1-hod-carrier.d6052788e348-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hod Carrier" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/1-hod-carrier.4bc1eaa36715-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s.

Passive: when you place the last block in your hand and Master Builder's hand refill (an emptied stack refills from containers you carry) finds nothing, your nearest tamed donkey, mule or llama walks over to you, one with a chest first. Open its chest to restock.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 16, 24` | Blocks to the farthest pack animal that answers at levels 1, 2 and 3. |
| `besideDistance` | `3` | Blocks within which an animal already counts as beside you, so none is called. |
| `walkSpeed` | `1.3` | Walking speed of the called animal, as a pathfinding multiplier. |
| `waitTicks` | `3` | Ticks to wait after the placement, so Supply Line refills first. Keep it above Supply Line's 1 tick. |

### Kennel Yard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kennel Yard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/2-kennel-yard.b51bbcffb3cd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Kennel Yard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/2-kennel-yard.9bb2986e860d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your pets sitting near a bed you placed heal a little every few seconds while you are far from it. A pet that stands up there gets Speed for a while. Only the last few beds you placed count.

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
<video aria-label="First-person demonstration of Chalk Leash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/3-chalk-leash.8642c9c7ab26-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Chalk Leash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/3-chalk-leash.16c20f1ecc1a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you carry a Chalk Wand with a drawn circle (a Master Builder guide only you see) in your off hand or hotbar, your standing pets near the circle go back inside it and attack any hostile mob that steps in. A circle wider than the stat line allows does nothing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `diameterByLevel` | `6, 10, 16` | Widest circle that holds pets at levels 1, 2 and 3, in blocks across. |
| `strayReach` | `12` | How far outside the circle a stray pet is still brought back, in blocks. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Architect leading TragOul makes the **Sanguine Mason**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#architect)

[← Previous](/adapt/mutation-abilities/architect#taming "Wild Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#unarmed "Iron-Fisted Mason")

### Thorned Masonry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thorned Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/1-thorned-masonry.fea24ceae067-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thorned Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/1-thorned-masonry.57d4b8a7d943-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: blocks you placed recently carry thorns. Once a second, every hostile mob touching one takes damage, and you heal a share of the health it loses.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `30000, 45000, 60000` | How long a placed block carries thorns at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `1, 1.5, 2` | Damage a second to a touching hostile at levels 1, 2 and 3. |
| `healShareByLevel` | `0.25, 0.4, 0.5` | Share of the damage you heal at levels 1, 2 and 3. |
| `maxBlocksChecked` | `48` | Most of your newest blocks checked each second. |

### Marrow Masonry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marrow Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/2-marrow-masonry.d1823556d22d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Marrow Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/2-marrow-masonry.0d5bcef1c5d2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you sneak in midair with nothing under you, as when Skyhook's temporary floor (glass that forms under you while you sneak) has run out, bone blocks form under your feet instead. Every few bone blocks cost half a heart, and it stops when your health drops to a set number of hearts or after `blocksPerWindow` blocks within `windowMillis`. The bone blocks stay.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerHealthByLevel` | `4, 6, 8` | Bone blocks laid for each point of health at levels 1, 2 and 3. |
| `stopHeartsByLevel` | `3, 2, 1` | Hearts left at which it stops at levels 1, 2 and 3. |
| `blocksPerWindow` | `32` | Most bone blocks laid within one window. |
| `windowMillis` | `300000` | Length of the bone block window, in milliseconds, counted from its first block. |

### Splintering Brick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splintering Brick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/3-splintering-brick.d453f9c77c3f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a block you throw with Brickbat (punch a mob with a block in hand to throw the block at it) hits a mob, it splinters. A few hostile mobs near the target each take a share of the hit plus some extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mobsByLevel` | `2, 3, 4` | Most nearby hostiles sharing the hit at levels 1, 2 and 3. |
| `damageByLevel` | `1, 1.5, 2` | Damage added to each shared splinter at levels 1, 2 and 3. |
| `sharedRatio` | `0.3` | Share of the brick's own hit each splinter carries. |
| `radius` | `4` | Blocks around the struck creature splinters reach. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Architect leading Unarmed makes the **Iron-Fisted Mason**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#architect)

[← Previous](/adapt/mutation-abilities/architect#tragoul "Sanguine Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#agility "Fleet Reaver")

### Knuckle Eraser

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knuckle Eraser" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/1-knuckle-eraser.e3909b0e114a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Knuckle Eraser" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/1-knuckle-eraser.dbe66a3a7815-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and punch a block you placed recently to break it at once and get it back in your inventory. Every few blocks cleared this way add an Unbroken Combo stack (bonus damage built by your unarmed hits), up to a cap, and the stacks fade as a combo does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerStackByLevel` | `4, 3, 2` | Blocks cleared per Combo Chain stack at levels 1, 2 and 3. |
| `maxStacksByLevel` | `3, 4, 5` | Most stacks clearing can build at levels 1, 2 and 3. |
| `windowMillis` | `120000` | How long a placement can be punched out, in milliseconds. |

### Brick Fists

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brick Fists" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/2-brick-fists.e27841e87ff9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: Brickbat hits (punch a mob with a block in hand to throw the block at it) add Unbroken Combo stacks (bonus damage built by your unarmed hits) just as punches do. Every few Brickbat hits also give the target Slowness that stacks up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pressureEveryByLevel` | `3, 2, 1` | Brickbat hits per Pressure Point Slowness at levels 1, 2 and 3. |
| `maxSlownessAmplifier` | `2` | Highest Slowness amplifier brick hits stack to. |
| `slownessTicks` | `60` | Ticks the Slowness lasts. |

### Hand Chisel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hand Chisel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/3-hand-chisel.6792a3acef89-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hand Chisel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/3-hand-chisel.52d889605570-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Punch a stone block you placed, with an empty hand and not sneaking, to turn it into the next shape of its family in place, such as stone to stone bricks to chiseled stone bricks. It works on stone, deepslate, sandstone, blackstone, tuff, quartz, copper and similar blocks, up to a number of shapes past what you placed.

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

[← Agility](/adapt/mutation-abilities/agility) · [All mutations](/adapt/mutation-abilities) · [Axes →](/adapt/mutation-abilities/axes)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Architect upgrades](/adapt/upgrades/architect). Skill: [Architect](/adapt/12-skill-architect).
