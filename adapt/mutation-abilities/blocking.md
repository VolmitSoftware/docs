---
title: "Mutation Abilities - Blocking"
description: "The abilities of every mutation Blocking leads"
published: true
date: 2026-12-23T15:58:13.075Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Axes](/adapt/mutation-abilities/axes) · [All mutations](/adapt/mutation-abilities) · [Brewing →](/adapt/mutation-abilities/brewing)

Choose a partner below to see the three abilities you get when **Blocking** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/blocking/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/blocking/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Blocking leading Agility makes the **Fleet Bulwark**. [Swap lead to Agility](/adapt/mutation-abilities/agility#blocking)

[← Previous](/adapt/mutation-abilities/axes#unarmed "Iron-Fisted Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#architect "Stonewrought Bulwark")

**Overvault**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Overvault" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/1-overvault.f14ce0a6ccfb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Overvault" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/1-overvault.67919f3b0907-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Linebreaker**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Linebreaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/3-linebreaker.e214ae4ae0b7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Linebreaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/3-linebreaker.e89b81af68a5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Shield Hop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shield Hop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/1-shield-hop.334e014cae15-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Passive: a hit your raised shield blocks springs you a few blocks back, away from the attacker. Start sprinting within a few seconds after and you get Speed for a short while.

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
<video aria-label="First-person demonstration of Guarded Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/2-guarded-stride.8aadb8cfa232-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Guarded Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/2-guarded-stride.f868b109ae6b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while your shield is raised you walk at a steady pace instead of a crawl, and you step up full blocks without jumping.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `paceByLevel` | `0.4, 0.55, 0.7` | Share of your walking speed kept while blocking at levels 1, 2 and 3; vanilla keeps a fifth. |
| `extraStep` | `0.45` | Extra step height while blocking, in blocks. |

### Rush to Cover

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rush to Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/3-rush-to-cover.1ecfdbb03c61-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 12 s at levels 1, 2 and 3.

Raise your shield, face another player within reach and start sneaking to dash to their side, stopping just short of them. The dash carries farther if you were sprinting.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 9, 12` | Blocks to the farthest ally you can rush to at levels 1, 2 and 3. |
| `speedPerBlock` | `0.3` | Dash speed per block of distance to cover. |
| `maxSpeed` | `2.2` | Fastest dash before a running start. |
| `runningStart` | `1.3` | Dash speed multiplier when you were sprinting, as Wind Up builds speed. |
| `lift` | `0.25` | Upward push that keeps the dash off the ground. |
| `stopShort` | `1.5` | Blocks short of the ally the dash aims to stop. |

## Architect {#architect .pt-4 .pt-md-0}

Blocking leading Architect makes the **Stonewrought Bulwark**. [Swap lead to Architect](/adapt/mutation-abilities/architect#blocking)

[← Previous](/adapt/mutation-abilities/blocking#agility "Fleet Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#axes "Cleaving Bulwark")

**Redoubt**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Redoubt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/1-redoubt.72d0201ebc64-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Redoubt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/1-redoubt.7e1b2b638244-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Warden of Works**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Warden of Works" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/3-warden-of-works.d2c81c2ed0f3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Warden of Works" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/3-warden-of-works.3f75ddcaa3f2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Mortar Bash**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mortar Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/2-mortar-bash.07c5450137f6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mortar Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/2-mortar-bash.ffb47104f96a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Field Parapet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Parapet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/1-field-parapet.61fee17f0b15-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak while blocking with a shield and a stack of blocks in your main hand, and a wall of those blocks rises just in front of you, using blocks from the stack. It cannot be broken. When you stop, it folds back into your inventory and needs a rest before it rises again.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `2, 3, 3` | Wall width at levels 1, 2 and 3. |
| `heightByLevel` | `2, 2, 3` | Wall height at levels 1, 2 and 3. |
| `foldCooldownMillisByLevel` | `20000, 16000, 12000` | Time after the wall folds before it can rise again at levels 1, 2 and 3, in milliseconds. |
| `longestMillis` | `60000` | Longest a wall stands before it folds on its own, in milliseconds. |

### Wall Slam

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Wall Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/2-wall-slam.91d91fe8397c-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Land a Bulwark Bash (sprint, jump and hit a target while falling, with a shield in your off hand) on a target with a block you placed right behind it. The bash deals extra damage and pins the target to the wall, stunned (stopped in place and weakened) for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stunTicksByLevel` | `20, 30, 40` | Ticks the slammed mob is stunned at levels 1, 2 and 3. |
| `damageByLevel` | `2, 3, 4` | Extra bash damage against the wall at levels 1, 2 and 3. |

### Rampart Counter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rampart Counter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/3-rampart-counter.48b211b461f0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each hit your shield blocks stores a counter stack, and a parry (raising your shield just before a hit lands, facing the attacker) spends them all to strike the attacker back. While you stand next to a few blocks you placed, you can hold extra stacks, and each blocked shot stores two.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraStacksByLevel` | `1, 2, 3` | Extra counter stacks you can hold beside a wall at levels 1, 2 and 3. |
| `wallReach` | `2` | Blocks from you a placed block counts toward the wall. |
| `wallBlocks` | `3` | Placed blocks within reach that make a wall. |

## Axes {#axes .pt-4 .pt-md-0}

Blocking leading Axes makes the **Cleaving Bulwark**. [Swap lead to Axes](/adapt/mutation-abilities/axes#blocking)

[← Previous](/adapt/mutation-abilities/blocking#architect "Stonewrought Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#brewing "Distilled Bulwark")

**Felling Bash**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felling Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/2-felling-bash.5be01386fdb5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Felling Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/2-felling-bash.021fde6c9e21-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Heartwood**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heartwood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/3-heartwood.e198c71fac56-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Heartwood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/3-heartwood.e45b9c4b7013-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Splitting Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splitting Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/1-splitting-guard.9473e8872cff-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Splitting Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/1-splitting-guard.4e85dc581f01-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Hold an axe in your main hand and block hits with your shield: each blocked hit strips some of the attacker's armor for a few seconds, stacking up to a cap. A parry (raising your shield just before the hit lands, facing the attacker) also disables a player attacker's shield for a few seconds.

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
<video aria-label="Third-person demonstration of Splitting Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/2-splitting-bash.69a8e30e4b80-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Land a Bulwark Bash (sprint, jump and hit a target while falling, with a shield in your off hand) with an axe in your main hand. A few other targets beside it, in a cone in front of you, take a share of the bash damage too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.4, 0.6, 0.8` | Share of the bash dealt to each other creature at levels 1, 2 and 3. |
| `extraTargetsByLevel` | `2, 3, 4` | Most other creatures struck at levels 1, 2 and 3. |
| `radius` | `3` | Blocks around the target the cone reaches. |
| `halfArcDegrees` | `60` | Half the cone's width in degrees, from your look. |

### Heartwood Stance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heartwood Stance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/3-heartwood-stance.8df916cbece4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak while blocking with a shield and an axe in your main hand: every few hits you take add a bark stack, up to a cap. When you stop sneaking, each stack turns into two hearts of absorption (extra hearts that soak damage).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsPerStackByLevel` | `3, 2, 2` | Hits taken in the stance per Bark Hide stack at levels 1, 2 and 3. |
| `maxStacksByLevel` | `2, 3, 4` | Most Bark Hide stacks held this way at levels 1, 2 and 3; each is two hearts of absorption. |

## Brewing {#brewing .pt-4 .pt-md-0}

Blocking leading Brewing makes the **Distilled Bulwark**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#blocking)

[← Previous](/adapt/mutation-abilities/blocking#axes "Cleaving Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#chronos "Timeless Bulwark")

**Tincture Bash**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tincture Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/2-tincture-bash.10e8f1a73699-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tincture Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/2-tincture-bash.45b147b7d2b8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Antidote Rim**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Antidote Rim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/3-antidote-rim.799a5ec79805-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Antidote Rim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/3-antidote-rim.26d6eeb7c808-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Guarded Sip**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Guarded Sip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/1-guarded-sip.27833c580a7d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Guarded Sip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/1-guarded-sip.bc0f60dad24c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Splash Catch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splash Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/1-splash-catch.4ffefe394fab-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 9 s, 6 s at levels 1, 2 and 3.

Passive: a splash or lingering potion that hits your raised shield while you face it is caught. A helpful one gives you its effects for part of their length, and at higher levels a harmful one flies back the way it came.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 9000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `takenShareByLevel` | `0.5, 0.75, 1` | Share of a caught helpful potion's length you take in at levels 1, 2 and 3. |
| `sendBackLevel` | `2` | Level from which harmful potions fly back at their thrower. |

### Parry Tonic

<div class="adapt-demo">
<video aria-label="First-person demonstration of Parry Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/2-parry-tonic.0640b0ed3b4c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

Parry a hit (raise your shield just before it lands, facing the attacker) to get the effect of the last helpful potion you drank again, at the same strength, for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `doseTicksByLevel` | `80, 120, 160` | Ticks of the dose at levels 1, 2 and 3. |

### Shared Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/3-shared-draught.71bd024102d7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak while blocking with a shield near another player at low health and your shield takes part of each hit meant for them. When it does, that player also gets copies of your helpful potion effects for a few seconds, with a wait before the same player can get them again.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareTicksByLevel` | `100, 160, 200` | Ticks the shared effects last at levels 1, 2 and 3, never longer than you have left. |
| `perAllyMillis` | `20000` | Time before the same ally can be shared with again, in milliseconds. |

## Chronos {#chronos .pt-4 .pt-md-0}

Blocking leading Chronos makes the **Timeless Bulwark**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#blocking)

[← Previous](/adapt/mutation-abilities/blocking#brewing "Distilled Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#crafting "Forged Bulwark")

**Stopped Clock**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stopped Clock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/2-stopped-clock.9eb317b16966-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stopped Clock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/2-stopped-clock.77ce9507dc82-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Hindsight**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hindsight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/3-hindsight.46d73b82481b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hindsight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/3-hindsight.fd80aff24c75-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Held Volley

<div class="adapt-demo">
<video aria-label="First-person demonstration of Held Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/1-held-volley.58d3f345b774-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Held Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/1-held-volley.ce00b2f16644-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: shots your raised shield blocks stop and hang in the air in front of you, up to a cap. When you lower the shield, or after a while, they all fly back the way they came as your own shots.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mostHeldByLevel` | `3, 5, 8` | Most projectiles held at once at levels 1, 2 and 3. |
| `returnSpeedByLevel` | `0.6, 0.8, 1` | Speed the held projectiles return at, as a share of how fast they came, at levels 1, 2 and 3. |
| `holdMillis` | `10000` | Longest a volley is held before it returns on its own, in milliseconds. |

### Slowed Parry

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Slowed Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/2-slowed-parry.ce072f29b604-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Parry a melee hit (raise your shield just before it lands, facing the attacker) to slow the attacker, more with each parry. Each parry also adds stacks to it, and when enough build up before they fade, it is rooted (stopped in place) for a moment.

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
<video aria-label="First-person demonstration of Familiar Blows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/3-familiar-blows.b1bc062932d2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak while blocking with a shield, and every hit from an attacker, blocked or not, is remembered. Each of its hits that gets past your shield deals less damage for every hit remembered from it, up to a cap. An attacker is forgotten a while after its last hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutPerHitByLevel` | `0.05, 0.1, 0.15` | Damage cut per remembered hit at levels 1, 2 and 3. |
| `mostCut` | `0.6` | Largest cut, however often the attacker was seen. |
| `memoryMillis` | `15000` | How long an attacker is remembered after its last hit, in milliseconds. |
| `mostRemembered` | `10` | Most hits remembered for one attacker. |

## Crafting {#crafting .pt-4 .pt-md-0}

Blocking leading Crafting makes the **Forged Bulwark**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#blocking)

[← Previous](/adapt/mutation-abilities/blocking#chronos "Timeless Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#discovery "Wayfaring Bulwark")

**Field Pavise**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Pavise" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/3-field-pavise.8aed9ab00a3a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Field Pavise" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/3-field-pavise.a413fda46031-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Shieldwright**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shieldwright" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/1-shieldwright.7a13c1500a19-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shieldwright" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/1-shieldwright.2784d0b8a9dc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Field Salvage**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Salvage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/2-field-salvage.5d566a081b31-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Field Salvage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/2-field-salvage.f23ca5adb658-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Riveted Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Riveted Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/1-riveted-guard.952df5263354-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a hit you block would wear your shield, an iron nugget, a plank or an iron ingot from your inventory may be used up instead, and the shield loses no durability. Nuggets are used first and ingots last. A Masterwork shield (only Tuned Shield crafts one) also mends some durability for each material used.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.25, 0.4, 0.55` | Chance a material takes the wear at levels 1, 2 and 3. |
| `masterworkRestoreByLevel` | `5, 10, 20` | Durability a Masterwork shield regains per spent material at levels 1, 2 and 3. |

### Arrow Catcher

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrow Catcher" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/2-arrow-catcher.99954edd169b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: an arrow or spectral arrow your raised shield blocks may go into your inventory instead of breaking. Tipped arrows keep their effects.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keepChanceByLevel` | `0.333, 0.5, 1` | Chance a blocked arrow is kept at levels 1, 2 and 3. |

### Chain Fitter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chain Fitter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/3-chain-fitter.9a9cd6510cbe-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each chainmail armor piece you wear cuts the durability your shield loses when it blocks hits. The cut grows with every piece, up to all four.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutPerPieceByLevel` | `0.05, 0.08, 0.1` | Shield wear cut per chain piece worn at levels 1, 2 and 3. |

## Discovery {#discovery .pt-4 .pt-md-0}

Blocking leading Discovery makes the **Wayfaring Bulwark**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#blocking)

[← Previous](/adapt/mutation-abilities/blocking#crafting "Forged Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#enchanting "Runic Bulwark")

**Spent Lore**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spent Lore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/3-spent-lore.187a742d665e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spent Lore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/3-spent-lore.ef6604c9d0c4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Foresight**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Foresight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/2-foresight.4fa8afb8c234-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Foresight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/2-foresight.1f173e58f685-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Weak Point**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Weak Point" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/1-weak-point.6db1d34e6c61-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Known Foe

<div class="adapt-demo">
<video aria-label="First-person demonstration of Known Foe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/1-known-foe.bbab14a137f8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Each hit your shield blocks stores a counter stack, and a parry (raising your shield just before a hit lands, facing the attacker) spends them all to strike back. Blocked hits from a kind of mob Explorer's Luck has noted many kills of store two stacks, and kinds with even more noted kills are easier to parry.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `killsForDoubleByLevel` | `10, 7, 4` | Field Notes kills of a species before its blocked hits give two stacks, at levels 1, 2 and 3; the bank holds about twelve kills at its middle level. |
| `longerWindowByLevel` | `0.2, 0.35, 0.5` | How much longer the parry window is against a species at its Field Notes cap, at levels 1, 2 and 3. |
| `bankPerKill` | `0.15` | Field Notes bank per kill, Field Notes' own rate. |
| `fieldNotesCap` | `1.75` | Field Notes bank at which a species counts as capped, its cap at the middle level. |

### Studied Parry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/2-studied-parry.6572fb698a87-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Parry a hit or shot from a mob (raise your shield just before it lands, facing the attacker) to count as a few kills of its kind for Explorer's Luck's kill notes, which add bonus damage against that kind. Each kind gains only so much from parries per day, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `killsPerParryByLevel` | `1, 2, 3` | Kills counted per parry at levels 1, 2 and 3. |
| `dailyCap` | `20` | Most kills a day parries count per species. |
| `bankPerKill` | `0.15` | Field Notes bank per kill, Field Notes' own rate. |
| `fieldNotesCap` | `1.75` | Most a species bank grows from parries, Field Notes' cap at its middle level. |

### Bedrock Stance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bedrock Stance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/3-bedrock-stance.f9fff222fbb4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak while blocking with a shield to raise World Armor's bonus (armor from how hard the blocks around you are) by a share while you hold that pose.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `raiseByLevel` | `0.5, 0.75, 1` | Share of World Armor's bonus added on top in the stance at levels 1, 2 and 3. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Blocking leading Enchanting makes the **Runic Bulwark**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#blocking)

[← Previous](/adapt/mutation-abilities/blocking#discovery "Wayfaring Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#excavation "Earthen Bulwark")

**Runic Riposte**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Runic Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/2-runic-riposte.4caf69317401-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Runic Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/2-runic-riposte.f637a1dfb97e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Arcane Aegis**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arcane Aegis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/1-arcane-aegis.58139ce98727-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Arcane Aegis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/1-arcane-aegis.40a60034caf9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Unweaving Bash**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unweaving Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/3-unweaving-bash.52b1aaa8177a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Unweaving Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/3-unweaving-bash.54e3acf9e17a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Turned Enchant

<div class="adapt-demo">
<video aria-label="First-person demonstration of Turned Enchant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/1-turned-enchant.340bbf6d487a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Each hit your shield blocks stores a counter stack, and a parry (raising your shield just before a hit lands, facing the attacker) spends them all to strike the attacker back. If its weapon has Fire Aspect, Knockback, Sharpness or Power, the strike turns them on it: it burns, is thrown back or takes extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `enchantmentsByLevel` | `1, 2, 3` | Enchantments of the attacker's weapon used at levels 1, 2 and 3. |
| `sharpnessShareByLevel` | `0.5, 0.75, 1` | Share of Sharpness or Power damage added to the counter at levels 1, 2 and 3. |
| `burnTicksPerLevel` | `80` | Burn ticks per Fire Aspect level. |
| `knockbackPerLevel` | `0.5` | Push per Knockback level. |

### Unbreaking Temper

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unbreaking Temper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/2-unbreaking-temper.d8b95ac160e7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each hit you block that wears a shield enchanted with Unbreaking has a chance to repair some of its durability. Each Unbreaking level on the shield raises the chance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chancePerUnbreakingByLevel` | `0.1, 0.15, 0.2` | Repair chance per Unbreaking level at levels 1, 2 and 3. |
| `repair` | `5` | Durability each repair mends, Tempered Guard's middle-level amount. |

### Rune Bash

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Rune Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/3-rune-bash.e42a1e0f8952-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Land a Bulwark Bash (sprint, jump and hit a target while falling, with a shield in your off hand) on a mob holding an enchanted weapon to weaken it: its strongest enchantments each drop one level for a while, then come back. Players' gear is never touched.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `200, 300, 400` | Ticks the weapon stays weakened at levels 1, 2 and 3. |
| `enchantmentsByLevel` | `1, 1, 2` | Enchantments knocked down, strongest first, at levels 1, 2 and 3. |

## Excavation {#excavation .pt-4 .pt-md-0}

Blocking leading Excavation makes the **Earthen Bulwark**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#blocking)

[← Previous](/adapt/mutation-abilities/blocking#enchanting "Runic Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#golemancy "Clockwork Bulwark")

**Ground Swell**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ground Swell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/1-ground-swell.285a83a0e887-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ground Swell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/1-ground-swell.c2ab2222b315-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Turf Ram**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Turf Ram" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/2-turf-ram.edcc24bdc4ca-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Turf Ram" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/2-turf-ram.b89d71b02b5e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Mudslide**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mudslide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/3-mudslide.2d91b48ce78d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Earthen Rampart

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earthen Rampart" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/1-earthen-rampart.9b5ca6017408-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Raise your shield while standing on dirt, grass, sand, gravel, clay, mud, snow or similar soft ground, and a wall of that ground rises in front of you. It cannot be broken and crumbles away after a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `2, 3, 3` | Wall width at levels 1, 2 and 3. |
| `heightByLevel` | `1, 2, 2` | Wall height at levels 1, 2 and 3. |
| `standTicksByLevel` | `60, 80, 100` | Ticks the wall stands at levels 1, 2 and 3. |

### Sand Bash

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Sand Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/2-sand-bash.80267da6828c-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Land a Bulwark Bash (sprint, jump and hit a target while falling, with a shield in your off hand) on a target standing on sand or gravel to throw up a cloud of it. The target and the mobs and players around it get Blindness for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blindTicksByLevel` | `20, 40, 60` | Ticks of blindness at levels 1, 2 and 3. |
| `cloudRadius` | `3` | Blocks around the target the cloud reaches; the bash shockwave strikes about this far. |
| `maxBlinded` | `12` | Most creatures besides the target one cloud blinds. |

### Kicked Clod

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kicked Clod" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/3-kicked-clod.513258c74eb6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 4 s.

Parry a hit (raise your shield just before it lands, facing the attacker) while standing on dirt, sand, gravel or other soft ground to kick a clod of it at the attacker for damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 4000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `2, 3, 4` | Clod damage at levels 1, 2 and 3. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Blocking leading Golemancy makes the **Clockwork Bulwark**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#blocking)

[← Previous](/adapt/mutation-abilities/blocking#excavation "Earthen Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#herbalism "Verdant Bulwark")

**Anvil Throw**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Anvil Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/3-anvil-throw.26112372748e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Anvil Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/3-anvil-throw.894cf2fd327d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Bulwark Golem**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bulwark Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/2-bulwark-golem.9c351ca34307-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bulwark Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/2-bulwark-golem.4d88d770d139-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Iron Counter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Counter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/1-iron-counter.080712421239-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Counter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/1-iron-counter.39bfec924026-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Each hit your shield blocks stores a counter stack, and a parry (raising your shield just before a hit lands, facing the attacker) spends them all to strike the attacker back. Your nearest Golemancy golem also punches the attacker from where it stands, harder for each stack spent.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `8, 10, 12` | Blocks from you the golem may stand at levels 1, 2 and 3. |
| `damagePerStackByLevel` | `1, 1.5, 2` | Extra punch damage per counter stack spent at levels 1, 2 and 3. |
| `fallbackPunch` | `7` | Punch damage when the golem's attack damage cannot be read. |

### Shielded Golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shielded Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/2-shielded-golems.98b54454d6b5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while your shield is raised, part of the damage your Golemancy golems near you take lands on your shield as lost durability instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.2, 0.3, 0.4` | Share of a golem hit your shield takes at levels 1, 2 and 3. |
| `rangeByLevel` | `6, 8, 10` | Blocks from you a golem is covered at levels 1, 2 and 3. |

### Hammer and Anvil

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Hammer and Anvil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/3-hammer-and-anvil.2ac563719e8b-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 15 s, 12 s, 9 s at levels 1, 2 and 3.

Land a Bulwark Bash (sprint, jump and hit a target while falling, with a shield in your off hand) that knocks a target toward one of your Golemancy golems, and the golem punches it into the air for extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 9000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `6, 8, 10` | Blocks from the bashed mob the golem may stand at levels 1, 2 and 3. |
| `damageByLevel` | `2, 3, 4` | Extra damage of the golem's punch at levels 1, 2 and 3. |
| `launch` | `0.9` | Upward speed of the punch. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Blocking leading Herbalism makes the **Verdant Bulwark**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#blocking)

[← Previous](/adapt/mutation-abilities/blocking#golemancy "Clockwork Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#hunter "Feral Bulwark")

**Bramble Bash**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bramble Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/2-bramble-bash.73367fa8d6a0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bramble Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/2-bramble-bash.356f72db6936-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Spider's Parlour**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spider&#x27;s Parlour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/3-spiders-parlour.9a112384d636-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spider&#x27;s Parlour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/3-spiders-parlour.69785ebc3a75-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Hive Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hive Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/1-hive-guard.5640b3619226-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hive Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/1-hive-guard.4ead1c6f8480-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s, 4 s, 3 s at levels 1, 2 and 3.

Block a melee hit with your shield, and bees near you fly at the attacker, sting it and give it Poison, then fly back home. The bees survive the sting.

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
<video aria-label="First-person demonstration of Sap Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/2-sap-mending.bf6720e556f8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a hit you block wears your shield, there is a chance one bone meal from your inventory is used up to repair the shield. Without bone meal, a seed is used instead and repairs less.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rollChance` | `0.35` | Chance the repair roll happens when a blocked hit wears the shield; Tempered Guard's middle-level odds. |
| `boneMealRepairByLevel` | `10, 15, 20` | Durability one bone meal mends at levels 1, 2 and 3. |
| `seedRepairByLevel` | `2, 3, 4` | Durability one seed mends at levels 1, 2 and 3. |

### Shared Larder

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Larder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/3-shared-larder.8385322983b4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak while blocking with a shield near another player at low health and your shield takes part of each hit meant for them. Part of that damage is paid from your food bar instead, which spares your shield as much wear. It stops while your food is low.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.2, 0.35, 0.5` | Share of the pulled damage paid from food at levels 1, 2 and 3. |
| `foodPerDamage` | `1` | Food points paid per point of damage. |
| `minFood` | `6` | Food left that the larder never spends. |

## Hunter {#hunter .pt-4 .pt-md-0}

Blocking leading Hunter makes the **Feral Bulwark**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#blocking)

[← Previous](/adapt/mutation-abilities/blocking#herbalism "Verdant Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#kinetics "Kinetic Bulwark")

**Quarry Mark**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarry Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/3-quarry-mark.fd9596b0ed3d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quarry Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/3-quarry-mark.07924549ecbe-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Guarded Instinct

<div class="adapt-demo">
<video aria-label="First-person demonstration of Guarded Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/1-guarded-instinct.e7ee5e91260a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

Passive: a hit your raised shield blocks gives you Regeneration, Speed, Strength and Resistance for a short time, and the attacker glows (visible through walls) for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `instinctTicks` | `100` | Ticks a Hunter's instinct lasts after a hit taken, the base of the shorter burst. |
| `durationShareByLevel` | `0.25, 0.4, 0.5` | Share of that length a blocked hit gives at levels 1, 2 and 3. |
| `trailTicks` | `200` | Ticks the attacker glows on your Blood Trail. |

### Snare Bash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snare Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/2-snare-bash.661499a9415a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Snare Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/2-snare-bash.d56d8b7ab465-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Land a Bulwark Bash (sprint, jump and hit a target while falling, with a shield in your off hand) to root the target (stop it in place) for a moment. The bash still knocks back everything else around it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `20, 30, 40` | Ticks the bashed mob is held at levels 1, 2 and 3. |
| `rootAmplifier` | `6` | Root strength as Snare Line's amplifier; 6 or more stops it entirely. |

### Hide Stance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hide Stance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/3-hide-stance.05d421d7936f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

Sneak while blocking with a shield for a moment, and mobs chasing you that are not close lose track of you. Mobs nearer than a set distance keep after you, and the others can find you again later.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `closeByLevel` | `8, 6, 4` | Mobs closer than this many blocks keep after you, at levels 1, 2 and 3. |
| `holdMillis` | `2000` | Time in the stance before mobs lose track, in milliseconds. |
| `searchRadius` | `32` | Blocks around you mobs are checked in. |
| `maxMobs` | `32` | Most mobs that lose track at once. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Blocking leading Kinetics makes the **Kinetic Bulwark**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#blocking)

[← Previous](/adapt/mutation-abilities/blocking#hunter "Feral Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#nether "Infernal Bulwark")

**Primed Smash**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Primed Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/2-primed-smash.aa2cca9f939c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Primed Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/2-primed-smash.e1257d3b62b9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Momentum Bash**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Momentum Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/3-momentum-bash.4d4e9e135ca5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Momentum Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/3-momentum-bash.8dfc8e489284-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Recoil**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Recoil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/1-recoil.c8ee2eb25e80-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Recoil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/1-recoil.84094928ba17-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Spring Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spring Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/1-spring-shield.bd2c78feb1f4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a melee attacker whose hit your raised shield blocks is bounced back a few blocks. An arrow your shield blocks flies back the way it came, faster, with a short wait between arrows.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pushBlocksByLevel` | `2, 3, 4` | Blocks a blocked attacker is pushed at levels 1, 2 and 3. |
| `speedPerBlock` | `0.35` | Push speed per block of distance. |
| `arrowSpeedByLevel` | `1.3, 1.6, 2` | Speed of a blocked arrow sent back, as a multiple of how fast it came, at levels 1, 2 and 3. |
| `arrowCooldownMillis` | `2000` | Time between arrows sent back, in milliseconds. |

### Falling Bash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Falling Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/2-falling-bash.efdd56a00a0f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Land a Bulwark Bash (sprint, jump and hit a target while falling, with a shield in your off hand) after a longer drop, and it deals extra damage for every block you fell beyond a normal jump, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerBlockByLevel` | `1, 1.5, 2` | Extra damage per block fallen at levels 1, 2 and 3. |
| `maxExtraDamage` | `8` | Most extra damage one bash gains from a fall. |
| `freeFallBlocks` | `1` | Blocks of fall that add nothing, as a normal jump crit falls this far. |

### Catch the Fall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Catch the Fall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/3-catch-the-fall.e42e93c4afa7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while your shield is raised, part of the fall damage another player near you takes lands on your shield as lost durability instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.3, 0.5, 0.7` | Share of an ally's fall your shield takes at levels 1, 2 and 3. |
| `rangeByLevel` | `4, 6, 8` | Blocks from you an ally is covered at levels 1, 2 and 3. |

## Nether {#nether .pt-4 .pt-md-0}

Blocking leading Nether makes the **Infernal Bulwark**. [Swap lead to Nether](/adapt/mutation-abilities/nether#blocking)

[← Previous](/adapt/mutation-abilities/blocking#kinetics "Kinetic Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#pickaxes "Deep Bulwark")

**Infernal Bash**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Infernal Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/2-infernal-bash.78e851de8ba8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Infernal Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/2-infernal-bash.03fd4b8fa03d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Withering Parry**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Withering Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/3-withering-parry.d7bbadea9f03-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Withering Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/3-withering-parry.4bf0b7369234-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Ember Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ember Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/1-ember-guard.1a5326e51cec-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ember Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/1-ember-guard.cafd24bdbc33-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a blaze or ghast fireball, wither skull or dragon fireball that your raised shield blocks may fly back the way it came. While you are on fire, each melee hit your shield blocks sets the attacker on fire too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reflectChanceByLevel` | `0.4, 0.7, 1` | Chance a blocked fireball, blaze shot or wither skull flies back, at levels 1, 2 and 3. |
| `burnTicksByLevel` | `40, 60, 80` | Ticks a melee attacker burns when you block it while on fire, at levels 1, 2 and 3. |

### Ash Stance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ash Stance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/2-ash-stance.66e305d2db38-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak while blocking with a shield to take less damage from fire, burning, lava, magma blocks and campfires. At higher levels you also stop burning about twice as fast while you hold that pose.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reductionByLevel` | `0.3, 0.45, 0.6` | Share of fire and lava damage taken away in the stance at levels 1, 2 and 3. |
| `quickBurnLevel` | `2` | Level from which burning ends twice as fast in the stance. |
| `extraBurnTicksSpent` | `20` | Extra burn ticks spent each time burning hurts you in the stance; vanilla burns once a second. |

### Withering Bash

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Withering Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/3-withering-bash.29ae7c2e5c2d-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Land a Bulwark Bash (sprint, jump and hit a target while falling, with a shield in your off hand) while wearing netherite armor to give the target Wither. Each netherite piece you wear makes it last longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksPerPieceByLevel` | `20, 30, 40` | Ticks of Wither I per netherite piece worn at levels 1, 2 and 3. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Blocking leading Pickaxes makes the **Deep Bulwark**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#blocking)

[← Previous](/adapt/mutation-abilities/blocking#nether "Infernal Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#ranged "Far-Sighted Bulwark")

**Ceiling Debt**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ceiling Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/2-ceiling-debt.781d5d06d045-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ceiling Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/2-ceiling-debt.2e2ffa903b09-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Rubble Guard**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rubble Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/1-rubble-guard.54385dfb7d5a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rubble Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/1-rubble-guard.701c15eb46ad-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Working Guard**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Working Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/3-working-guard.eb695a3b50b3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Working Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/3-working-guard.d356ee38dce5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Cobble Patch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cobble Patch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/1-cobble-patch.da08fec56f62-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a hit you block would wear your shield, one cobblestone or cobbled deepslate from your inventory may be used up instead. The shield loses no durability and gets some repaired as well.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.33, 0.66, 1` | Chance a stone pays the wear at levels 1, 2 and 3. |
| `repairPerStoneByLevel` | `4, 7, 10` | Durability each spent stone mends at levels 1, 2 and 3. |

### Breach Bash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breach Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/2-breach-bash.1ac4faae24ad-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sprint, jump and, while falling, punch a natural stone block with a shield in your off hand to break a patch of stone around it. With a pickaxe in your main hand the broken stone goes into your inventory. Each breach puts your shield on cooldown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `faceWidthByLevel` | `1, 2, 3` | Width of the face broken at levels 1, 2 and 3. |
| `faceHeightByLevel` | `2, 2, 3` | Height of the face broken at levels 1, 2 and 3. |
| `shieldCooldownTicks` | `160` | Ticks the shield waits after a breach, as after a Bulwark Bash. |
| `recentSprintMillis` | `900` | How long after sprinting a breach still counts as a sprinting one, in milliseconds. |

### Splinter Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splinter Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/3-splinter-guard.b0d00641c240-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 5 s.

Block a melee hit with your shield while standing on stone, cobblestone, deepslate or another natural stone, and shards from the floor hit the attacker for damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `2, 3, 4` | Shard damage at levels 1, 2 and 3. |

## Ranged {#ranged .pt-4 .pt-md-0}

Blocking leading Ranged makes the **Far-Sighted Bulwark**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#blocking)

[← Previous](/adapt/mutation-abilities/blocking#pickaxes "Deep Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#rift "Rifted Bulwark")

**Pavise Draw**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pavise Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/1-pavise-draw.72561e8db41e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pavise Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/1-pavise-draw.fa78be39844b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Borrowed Quiver**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Quiver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/3-borrowed-quiver.4f501d9848b2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Borrowed Quiver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/3-borrowed-quiver.cd0a1983f2bf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Caught Volley

<div class="adapt-demo">
<video aria-label="First-person demonstration of Caught Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/1-caught-volley.06c478ad893f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: an arrow your raised shield blocks may go into your inventory, tipped effects kept. The next arrow you shoot within a few seconds of blocking one flies as a critical hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keepChanceByLevel` | `0.333, 0.5, 1` | Chance a blocked arrow is kept at levels 1, 2 and 3. |
| `critWindowMillisByLevel` | `2000, 3000, 4000` | Time after a blocked arrow your next shot is a critical hit, at levels 1, 2 and 3, in milliseconds. |

### Ricochet Mirror

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ricochet Mirror" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/2-ricochet-mirror.850aad83088b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ricochet Mirror" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/2-ricochet-mirror.f6a09ec29454-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Parry a shot (raise your shield just before it lands, facing it) to send it back the way it came. Whatever it hits is pinned (stopped in place) for a moment, and the shot bounces on to a few hostile mobs nearby, dealing part of its damage and pinning each.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bouncesByLevel` | `1, 2, 3` | Enemies the sent-back shot bounces on to at levels 1, 2 and 3. |
| `bounceShare` | `0.5` | Share of the shot's damage each bounce deals. |
| `bounceRadius` | `6` | Blocks a bounce reaches to the next enemy. |
| `pinTicks` | `30` | Ticks a struck enemy is pinned in place. |

### Read the Arc

<div class="adapt-demo">
<video aria-label="First-person demonstration of Read the Arc" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/3-read-the-arc.2def1cece2c5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while your shield is raised, shots that mobs fire at you show their path as a line of light. Your other abilities of this mutation that need a parry (raising your shield just before a hit lands, facing it) give you a wider timing window against shots.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowFactorByLevel` | `1.25, 1.5, 2` | Parry window against shots, as a multiple of the usual one, at levels 1, 2 and 3. |
| `previewRange` | `24` | Blocks from a fired shot within which its path is shown to you. |

## Rift {#rift .pt-4 .pt-md-0}

Blocking leading Rift makes the **Rifted Bulwark**. [Swap lead to Rift](/adapt/mutation-abilities/rift#blocking)

[← Previous](/adapt/mutation-abilities/blocking#ranged "Far-Sighted Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#seaborne "Tidal Bulwark")

**Displacer Bash**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Displacer Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/2-displacer-bash.9a794a4f1e3d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Displacer Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/2-displacer-bash.51f24fb3147f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Interdiction**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Interdiction" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/3-interdiction.a164ed52e309-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Interdiction" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/3-interdiction.0b5851b574d3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Rift Parry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/1-rift-parry.559aff5caf4f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Parry a shot (raise your shield just before it lands, facing it) from a shooter within range, and you teleport beside the shooter, facing it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `12, 18, 24` | Blocks to the farthest shooter you can blink to at levels 1, 2 and 3. |

### Far Interpose

<div class="adapt-demo">
<video aria-label="First-person demonstration of Far Interpose" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/2-far-interpose.4a31f628421e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak while blocking with a shield near another player at low health and your shield takes part of each hit meant for them. While you can see them, you can cover them from much farther away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraRangeByLevel` | `4, 8, 12` | Extra blocks of Interpose reach at levels 1, 2 and 3. |

### Pearl Bulwark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pearl Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/3-pearl-bulwark.2203872101ee-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 2 min.

Passive: when damage would kill you while your shield is raised, the shield takes it instead and loses a share of its full durability. It cannot save you when the shield has too little durability left.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `120000, 120000, 120000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durabilityShareByLevel` | `0.3, 0.2, 0.1` | Share of the shield's full durability spent to stop the killing hit at levels 1, 2 and 3. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Blocking leading Seaborne makes the **Tidal Bulwark**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#blocking)

[← Previous](/adapt/mutation-abilities/blocking#rift "Rifted Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#stealth "Silent Bulwark")

**Tidal Bash**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tidal Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/3-tidal-bash.7c11bc36a333-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tidal Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/3-tidal-bash.beb4f4056e41-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Spindrift Parry**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spindrift Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/2-spindrift-parry.390fa59bb68b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spindrift Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/2-spindrift-parry.c9cf4c1712e8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Breakwater

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breakwater" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/1-breakwater.e0ee9ed19b49-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Breakwater" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/1-breakwater.96d5e9c971f4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you are in water or rain, tridents your raised shield blocks fly back the way they came. Each hit your shield blocks while wet also adds a little absorption (extra health that soaks damage), up to a cap that resets once it is used up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wardPerBlock` | `1` | Absorption each blocked hit adds while wet. |
| `mostWardByLevel` | `4, 6, 8` | Most absorption gathered this way at levels 1, 2 and 3; it resets once your absorption is gone. |

### Ink Parry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ink Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/2-ink-parry.dadf91db565d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Raise your shield just before a hit lands, facing the attacker, while you are in water or rain. Ink bursts in the attacker's face and gives it and the hostile mobs around it Blindness.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blindTicksByLevel` | `40, 60, 80` | Ticks of blindness at levels 1, 2 and 3. |
| `cloudRadius` | `3` | Blocks around the attacker the ink reaches. |
| `maxInked` | `12` | Most monsters besides the attacker one burst can blind. |

### Drenched Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drenched Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/3-drenched-shield.cb81bc803400-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you are in water or rain, each hit you block that wears your shield has a chance to repair some of its durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareOfChanceByLevel` | `0.5, 0.75, 1` | Share of Tempered Guard's middle-level repair chance the wet roll gets at levels 1, 2 and 3. |
| `repair` | `5` | Durability the wet roll mends, Tempered Guard's middle-level amount. |

## Stealth {#stealth .pt-4 .pt-md-0}

Blocking leading Stealth makes the **Silent Bulwark**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#blocking)

[← Previous](/adapt/mutation-abilities/blocking#seaborne "Tidal Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#swords "Bladed Bulwark")

### Hunkered Down

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hunkered Down" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/1-hunkered-down.8d32a14d4848-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hunkered Down" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/1-hunkered-down.1b189d249779-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak while blocking with a shield for a moment, and mobs that have not hit you in the last few seconds lose track of you and cannot target you again until you stop. While you hold that pose, projectiles from behind may miss you.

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
<video aria-label="First-person demonstration of Parry Fade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/2-parry-fade.4b8e08d86ad0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Parry Fade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/2-parry-fade.272ea2311e36-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

Face a mob and raise your shield just before its hit or shot lands. You slip sideways into open space while a double takes your place. The attacker turns on the double and cannot target you for a few seconds. Your standing Phantom Decoy remains available for a swap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stepBlocksByLevel` | `1, 2, 2` | Blocks you slip aside at levels 1, 2 and 3. |
| `decoyTicksByLevel` | `40, 60, 80` | Ticks the shadow holds the attacker at levels 1, 2 and 3. |

### Ghost Board

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ghost Board" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/3-ghost-board.a758d347febe-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ghost Board" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/3-ghost-board.18d60ba45db6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while your shield is raised, you gain absorption (extra hearts that soak damage) every second, up to a cap. Damage your shield does not block pauses the refill for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `refillPerSecondByLevel` | `0.5, 0.75, 1` | Absorption refilled each second while blocking at levels 1, 2 and 3. |
| `maxBuffer` | `6` | Most absorption the buffer holds. |
| `pauseMillis` | `4000` | Time an unblocked hit pauses the refill, in milliseconds. |

## Swords {#swords .pt-4 .pt-md-0}

Blocking leading Swords makes the **Bladed Bulwark**. [Swap lead to Swords](/adapt/mutation-abilities/swords#blocking)

[← Previous](/adapt/mutation-abilities/blocking#stealth "Silent Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#taming "Wild Bulwark")

### Parry Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Parry Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/1-parry-cut.c910e2b6cb71-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Parry Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/1-parry-cut.ff41f9c2f2b3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

Hold a sword in your main hand and parry a hit with your shield (raise it just before the hit lands, facing the attacker). The attacker takes a share of your sword damage at once and bleeds (takes damage over time) briefly. At higher levels the cut also slows its movement for a moment.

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
<video aria-label="First-person demonstration of Interposed Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/2-interposed-mark.6d0af0340f04-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Interposed Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/2-interposed-mark.64f9b1c8f559-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak while blocking with a shield near another player at low health and your shield takes part of each hit meant for them. The attacker is marked for a few seconds, and your sword hits on it deal extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.15, 0.25, 0.35` | Extra sword damage on the marked attacker at levels 1, 2 and 3. |
| `markMillis` | `5000` | How long a mark lasts, in milliseconds. |

### Steady Flow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steady Flow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/3-steady-flow.2bf7947f8027-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Steady Flow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/3-steady-flow.9003ed9e53b3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each sword hit you land adds a flow stack, which raises your attack speed, up to a cap. Hits your shield blocks while you hold a sword add stacks too, one for every few blocked hits. Stacks fade a few seconds after the last one is added, and any damage your shield does not block clears them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerStackByLevel` | `3, 2, 1` | Blocked hits with a sword in hand that build one flow stack at levels 1, 2 and 3. |
| `stackCap` | `5` | Most flow stacks, each giving ten percent attack speed. |
| `windowMillis` | `4000` | How long the flow lasts after the last hit that built it, in milliseconds. |

## Taming {#taming .pt-4 .pt-md-0}

Blocking leading Taming makes the **Wild Bulwark**. [Swap lead to Taming](/adapt/mutation-abilities/taming#blocking)

[← Previous](/adapt/mutation-abilities/blocking#swords "Bladed Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#tragoul "Sanguine Bulwark")

### Shieldbearer's Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shieldbearer's Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/1-shieldbearers-pack.d2c9c68f85d7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shieldbearer&#x27;s Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/1-shieldbearers-pack.0777517bd85b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while your shield is raised, your pets standing close behind you take no damage from shots coming from the front and heal a little each second. Pets behind your planted Living Wall (your shield set down as a glass wall) get the same cover.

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
<video aria-label="First-person demonstration of Pet Interpose" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/2-pet-interpose.86dc98849fa0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pet Interpose" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/2-pet-interpose.adb8bed80cde-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak while blocking with a shield, and part of the damage your pets near you take lands on your shield as lost durability instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.3, 0.4, 0.5` | Share of a pet's hit your shield takes at levels 1, 2 and 3. |
| `rangeByLevel` | `8, 8, 8` | Blocks from you a pet is covered at levels 1, 2 and 3. |

### Pack Counter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Counter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/3-pack-counter.1da2521f75e9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Counter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/3-pack-counter.607aa4300b2c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each hit your shield blocks stores a counter stack, and a parry (raising your shield just before a hit lands, facing the attacker) spends them all to strike the attacker back. When something hits one of your pets near you, one stack is spent to strike that attacker back too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `6, 8, 10` | Blocks from you a pet is guarded at levels 1, 2 and 3. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Blocking leading TragOul makes the **Sanguine Bulwark**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#blocking)

[← Previous](/adapt/mutation-abilities/blocking#taming "Wild Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#unarmed "Iron-Fisted Bulwark")

### Leeching Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Leeching Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/1-leeching-guard.0e3bf8fa63f8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Leeching Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/1-leeching-guard.13d67989730b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1.5 s, 1.25 s, 1 s at levels 1, 2 and 3.

Each hit your shield blocks drains a little health from the attacker into you and stores a counter stack. A parry (raising your shield just before a hit lands, facing the attacker) spends all stacks to strike the attacker back and heals you for a share of that damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1250, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `willOfPainDrain` | `1.25` | Will of Pain's drain at its middle level, the base of the blocked-hit drain. |
| `drainShareByLevel` | `0.5, 0.75, 1` | Share of that drain each blocked hit takes at levels 1, 2 and 3. |
| `counterHealByLevel` | `0.15, 0.25, 0.35` | Share of a counter strike's damage healed at levels 1, 2 and 3. |

### Marrow Rim

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marrow Rim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/2-marrow-rim.b008c5ede126-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Marrow Rim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/2-marrow-rim.014a79cb27e6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a hit you block would wear your shield, a bone from your inventory may be used up instead, and the shield loses no durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.333, 0.5, 1` | Chance a bone takes the wear at levels 1, 2 and 3. |

### Final Parry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Final Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/3-final-parry.1ac37b71a82d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Final Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/3-final-parry.89d2763e37a1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

Parry a hit or shot from a mob at low health (raise your shield just before it lands, facing the attacker) to kill the mob outright. Its body then bursts, damaging the hostile mobs around it. Bosses and players are never killed this way.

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

## Unarmed {#unarmed .pt-4 .pt-md-0}

Blocking leading Unarmed makes the **Iron-Fisted Bulwark**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#blocking)

[← Previous](/adapt/mutation-abilities/blocking#tragoul "Sanguine Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#agility "Fleet Alchemist")

### Catch and Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Catch and Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/1-catch-and-throw.1866212c192f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Catch and Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/1-catch-and-throw.86b8c3eea729-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Parry a melee hit from a mob (raise your shield just before it lands, facing the attacker) to grab it and hold it in front of you. Punch, stop sneaking or wait to throw it where you look. If it hits a wall, it uses up your counter stacks and takes damage for each. Every hit you block adds one, up to a cap. Bosses cannot be grabbed.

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
<video aria-label="First-person demonstration of Bash Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/2-bash-combo.7e4c1bc4a7d2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bash Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/2-bash-combo.3eb926e0db00-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Land a Bulwark Bash with an empty main hand (sprint, jump and hit a target while falling, with a shield in your off hand) to start a combo on that target with a few stacks. Each punch you land on it after that deals extra damage per stack and adds one, up to a cap, until you pause too long.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `openingStacksByLevel` | `2, 3, 4` | Combo stacks the chain opens with at levels 1, 2 and 3. |
| `damagePerStack` | `0.6` | Extra punch damage per combo stack, as Combo Chain adds at its middle level. |
| `maxStacks` | `10` | Most combo stacks the chain reaches. |
| `windowMillis` | `2000` | Time to land the next punch before the chain breaks, in milliseconds. |

### Pressure Counter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pressure Counter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/3-pressure-counter.07a68fbb5871-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pressure Counter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/3-pressure-counter.ea1aac0a34c5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each hit your shield blocks stores a counter stack, and a parry (raising your shield just before a hit lands, facing the attacker) spends them all to strike the attacker back. Each stack spent also gives the attacker a level of Slowness and Weakness for a few seconds, up to a cap.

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

[← Axes](/adapt/mutation-abilities/axes) · [All mutations](/adapt/mutation-abilities) · [Brewing →](/adapt/mutation-abilities/brewing)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Blocking upgrades](/adapt/upgrades/blocking). Skill: [Blocking](/adapt/14-skill-blocking).
