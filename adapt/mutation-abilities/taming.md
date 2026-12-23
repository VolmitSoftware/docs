---
title: "Mutation Abilities - Taming"
description: "The abilities of every mutation Taming leads"
published: true
date: 2026-12-23T15:42:23.622Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Swords](/adapt/mutation-abilities/swords) · [All mutations](/adapt/mutation-abilities) · [TragOul →](/adapt/mutation-abilities/tragoul)

Choose a partner below to see the three abilities you get when **Taming** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/taming/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/taming/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Taming leading Agility makes the **Fleet Packmaster**. [Swap lead to Agility](/adapt/mutation-abilities/agility#taming)

[← Previous](/adapt/mutation-abilities/swords#unarmed "Iron-Fisted Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#architect "Stonewrought Packmaster")

**Quickstep Pack**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quickstep Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/1-quickstep-pack.a7c3c9d2645d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quickstep Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/1-quickstep-pack.6e9f21e2de7f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Ankle Biters**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ankle Biters" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/2-ankle-biters.1b586ab80bc9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ankle Biters" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/2-ankle-biters.b4a1d27d8aa2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Pack Line**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/3-pack-line.9b490a92ab88-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/3-pack-line.b50f3f821391-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Light Footed Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Light Footed Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/1-light-footed-pack.ed8d1cfd5936-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you hold Untouchable, a projectile that hits one of your pets while it runs may miss, and the pet hops aside. While you hold Blood Bond, a shot that no pet leapt in front of gets a second intercept roll, and a pet from farther away can take it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `missChanceByLevel` | `0.15, 0.25, 0.35` | Chance a shot at a running pet misses, at levels 1, 2 and 3. |
| `reachMultiplierByLevel` | `1.25, 1.5, 2` | Multiplier on Guardian Instinct's reach at levels 1, 2 and 3. |
| `runSpeed` | `0.12` | Horizontal speed in blocks per tick from which a pet counts as running. |
| `nudge` | `0.4` | Sideways push a dodging pet gets. |
| `leapStrength` | `1.2` | Strength of a far intercept's leap. |
| `gapMillis` | `1000` | Time between two far intercepts, in milliseconds. |

### Sure Hooves

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sure Hooves" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/2-sure-hooves.54bfbc637be3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you ride a mount you own, it hops over fences and walls in its path, never tramples farmland and is not slowed by berry bushes. Higher levels clear taller walls and add powder snow, then cobwebs, honey blocks and soul sand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `vaultHeightByLevel` | `1, 1, 2` | Tallest fence or wall the mount hops at levels 1, 2 and 3, in blocks. |
| `lookAhead` | `1.2` | Blocks ahead of the mount checked for a fence. |
| `minSpeed` | `0.08` | Slowest the server must move the mount to hop, in blocks per tick; a ridden mount hops while its rider holds forward. |
| `forward` | `0.35` | Forward push of the hop. |
| `hopOne` | `0.55` | Upward speed of a hop over a one block wall. |
| `hopTwo` | `0.8` | Upward speed of a hop over a two block wall. |
| `carryLift` | `0.2` | Upward speed given with the forward push once the mount is above the wall. |

### Kill Rush

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kill Rush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/3-kill-rush.6bf881f5ceab-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Passive: when one of your pets kills a mob, you gain Speed for a few seconds and dash forward in the direction you face.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedAmplifierByLevel` | `0, 1, 1` | Speed amplifier at levels 1, 2 and 3, 0 for Speed I. |
| `speedTicksByLevel` | `60, 80, 100` | Speed duration at levels 1, 2 and 3, in ticks. |
| `dashStrength` | `0.9` | Forward push of the dash. |
| `dashLift` | `0.2` | Upward lift of the dash. |

## Architect {#architect .pt-4 .pt-md-0}

Taming leading Architect makes the **Stonewrought Packmaster**. [Swap lead to Architect](/adapt/mutation-abilities/architect#taming)

[← Previous](/adapt/mutation-abilities/taming#agility "Fleet Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#axes "Cleaving Packmaster")

**Pack Pen**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Pen" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/3-pack-pen.54c5c2a9cbda-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Pen" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/3-pack-pen.a2b2f11bd5b4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Home Guard**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Home Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/2-home-guard.317afa027633-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Home Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/2-home-guard.544ff3347358-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Hoofed Road**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hoofed Road" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/1-hoofed-road.76edc217ebcc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hoofed Road" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/1-hoofed-road.923fe5285e84-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Safe Footing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Safe Footing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/1-safe-footing.816050a9bb37-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you hold Skyhook, when one of your pets near you falls from a height or ends up in lava, a tinted glass block forms under it to catch it and turns back after a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fallByLevel` | `6, 5, 4` | Fall height in blocks from which a pet is caught, at levels 1, 2 and 3. |
| `petGapMillisByLevel` | `30000, 20000, 10000` | Time before the same pet is caught again, at levels 1, 2 and 3, in milliseconds. |
| `holdTicks` | `200` | Ticks the glass stays before it turns back. |
| `radius` | `32` | Radius around you in which pets are watched, in blocks. |

### Pen Breeding

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pen Breeding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/2-pen-breeding.ff014166f412-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: an animal you tame or breed inside a pen of fences, gates or walls you placed, closed on at least three sides, gets extra speed, jump and health on top of Stable Hand's bonus.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `1.25, 1.5, 2` | Multiplier on Stable Hand's bias at levels 1, 2 and 3. |
| `penReach` | `8` | Farthest a pen fence may stand from the animal on each side, in blocks. |
| `sidesNeeded` | `3` | Sides out of four that must meet a placed fence. |

### Tidy Hounds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tidy Hounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/3-tidy-hounds.840f779549c2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you hold One Mind and either Skyhook or Wrecking Hand, block items that drop near you, such as leftovers from building, are fetched by your idle wolves and put straight into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 24, 32` | Reach of the fetch at levels 1, 2 and 3, in blocks. |
| `spawnNear` | `6` | Farthest from you a block item may spawn and still count as your refund, in blocks. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `15000` | Longest one trip may take before it is given up, in milliseconds. |
| `maxTrips` | `3` | Most trips running for one player at a time. |

## Axes {#axes .pt-4 .pt-md-0}

Taming leading Axes makes the **Cleaving Packmaster**. [Swap lead to Axes](/adapt/mutation-abilities/axes#taming)

[← Previous](/adapt/mutation-abilities/taming#architect "Stonewrought Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#blocking "Shielded Packmaster")

**Bloodied Axe**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bloodied Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/2-bloodied-axe.f32d986188ae-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bloodied Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/2-bloodied-axe.81416e63bf09-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Outrider**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Outrider" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/1-outrider.c4866f1159e8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Outrider" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/1-outrider.2237982641ce-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Hurled Hound**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hurled Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/3-hurled-hound.c14be701cee0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hurled Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/3-hurled-hound.1270a6eebe99-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Sundering Bite

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sundering Bite" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/1-sundering-bite.c6cb9e3909a7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you hold Sundering Cleave, each bite from your pets adds a shred stack (it lowers the target's armor for a few seconds), up to part of Sundering Cleave's cap. A bite on a player raising a shield disables the shield for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capShareByLevel` | `0.5, 0.75, 1` | Share of Sunder's stack cap a pet's bites reach at levels 1, 2 and 3. |
| `toughnessRatio` | `0.5` | Toughness stripped per point of armor stripped. |
| `shredTicks` | `120` | Ticks the stripped armor stays gone. |
| `shieldTicksByLevel` | `60, 80, 100` | Ticks a bite knocks a raised shield out at levels 1, 2 and 3. |
| `shieldGapMillis` | `10000` | Time before the same target's shield can be knocked out again, in milliseconds. |

### Pack Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/2-pack-edge.021b09db9863-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: after one of your pets kills a mob, your next axe hit within a few seconds also strikes the nearest hostile mob beside your target for part of the damage. Works only while you hold Sundering Cleave.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `4000, 6000, 8000` | How long after a pet's kill the extra cleave waits for your axe hit, at levels 1, 2 and 3, in milliseconds. |
| `cleaveShare` | `0.5` | Share of your axe hit dealt to the extra creature. |
| `cleaveReach` | `3` | Farthest the extra creature stands from the one you hit, in blocks. |

### Bark Shared Pain

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bark Shared Pain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/3-bark-shared-pain.4442c0caef48-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Blood Bond moves part of a hit you take onto your pets, your Bark Hide stacks (absorption from breaking logs with an axe) take that damage off your pets instead. Each stack soaks a little and then breaks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `soakByLevel` | `2, 3, 4` | Shared damage one Bark Hide stack soaks before it breaks, at levels 1, 2 and 3. |

## Blocking {#blocking .pt-4 .pt-md-0}

Taming leading Blocking makes the **Shielded Packmaster**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#taming)

[← Previous](/adapt/mutation-abilities/taming#axes "Cleaving Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#brewing "Distilled Packmaster")

**Phalanx**

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Phalanx" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/2-phalanx.e99ceafa818f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Answering Pack**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Answering Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/3-answering-pack.e0ccb7be545a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Answering Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/3-answering-pack.f23e720b4820-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Living Shields

<div class="adapt-demo">
<video aria-label="First-person demonstration of Living Shields" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/1-living-shields.24a52f6168d3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Living Shields" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/1-living-shields.3e7dba88456f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you hold Mirror Guard, when a pet leaps in front of a shot for you through Blood Bond, it sends the shot back at the shooter. Each such save also repairs a little of a shield you hold.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedShareByLevel` | `0.5, 0.75, 1` | Speed of the returned shot as a share of its own, at levels 1, 2 and 3. |
| `durabilityByLevel` | `2, 3, 4` | Shield durability put back per save at levels 1, 2 and 3. |

### Shield Hound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shield Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/2-shield-hound.cf4ec5a99926-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you hold Living Wall, your wolves wearing wolf armor take less damage from hits in front of them and are not knocked back by those hits.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reductionByLevel` | `0.2, 0.3, 0.4` | Share of a frontal hit taken off at levels 1, 2 and 3. |
| `frontCosine` | `0.5` | Cosine of the widest angle from the wolf's facing that counts as the front. 0.5 is 60 degrees. |
| `braceMillis` | `250` | How long after a guarded hit knockback is cancelled, in milliseconds. |

### Behind the Line

<div class="adapt-demo">
<video aria-label="First-person demonstration of Behind the Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/3-behind-the-line.52b54e9f9430-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Blood Bond saves one of your pets from death, the pet is set down just behind you instead of beside you. If you are blocking with a shield when it lands, it also heals.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `4, 6, 8` | Health the pet heals when you are blocking as it lands, at levels 1, 2 and 3. |
| `distance` | `2` | How far behind you the pet is set down, in blocks. |
| `delayTicks` | `3` | Ticks after the save the pet is moved, so it lands after Last Breath's own recall. |

## Brewing {#brewing .pt-4 .pt-md-0}

Taming leading Brewing makes the **Distilled Packmaster**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#taming)

[← Previous](/adapt/mutation-abilities/taming#blocking "Shielded Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#chronos "Timeless Packmaster")

**Second Pour**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Second Pour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/2-second-pour.25a5b79b8078-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Second Pour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/2-second-pour.afa38fe2e01d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Carrier Fangs**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Carrier Fangs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/3-carrier-fangs.effc0e528e7a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Carrier Fangs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/3-carrier-fangs.edd691bf9a86-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Dosed Bite

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dosed Bite" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/1-dosed-bite.76bb09e24461-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Dosed Bite" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/1-dosed-bite.37aff91abac8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Right-click one of your pets with a drinkable potion to feed it to the pet, leaving you the empty bottle. A harmful potion coats its next few bites, each giving the target that effect for a few seconds, and a helpful one stays on the pet for a few minutes.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bitesByLevel` | `2, 4, 6` | Bites a harmful potion rides at levels 1, 2 and 3. |
| `helpfulTicksByLevel` | `1200, 2400, 4800` | Ticks a helpful potion stays on the pet at levels 1, 2 and 3. |
| `biteTicksCap` | `100` | Longest effect one dosed bite gives, in ticks. |

### Pain Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pain Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/2-pain-draught.37ffa07b682f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when Blood Bond moves part of a hit you take onto your pets, a pet with any helpful potion effect on it gets back a share of the damage it took.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutByLevel` | `0.2, 0.35, 0.5` | Share of the shared damage taken off a helped pet at levels 1, 2 and 3. |

### Splash Guard Pet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splash Guard Pet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/3-splash-guard-pet.05ba9508e0f8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you hold Blood Bond, when someone else's harmful splash potion hits you, your nearest pet leaps in and takes it, so you get none of its effects. The pet gets the effects for a shorter time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `4, 6, 8` | Farthest pet that leaps in, at levels 1, 2 and 3, in blocks. |
| `cutByLevel` | `0.5, 0.75, 1` | Share of the splash's effect time taken off the pet, at levels 1, 2 and 3. |
| `leapStrength` | `0.8` | Strength of the pet's leap. |

## Chronos {#chronos .pt-4 .pt-md-0}

Taming leading Chronos makes the **Timeless Packmaster**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#taming)

[← Previous](/adapt/mutation-abilities/taming#brewing "Distilled Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#crafting "Forged Packmaster")

### Pack Debt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/1-pack-debt.502609cb077a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/1-pack-debt.4b7f25ef4447-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when Blood Bond moves part of a hit you take onto your pets, each pet takes that damage slowly instead of all at once, up to a cap. It loses a little health each second until the debt is paid, never below half a heart, and healing the pet pays the debt first.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `4, 6, 8` | Most debt one pet carries at levels 1, 2 and 3, in health. |
| `paybackPerSecond` | `1` | Health a pet pays back each second. |

### Frozen Quarry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Frozen Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/2-frozen-quarry.b65d5c9c149f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Frozen Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/2-frozen-quarry.015f68fa26b0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Send your pets at a mob with the Beastmaster's Whistle (One Mind's right-click), and the first bite on it within a few seconds roots it (stops it in place) for a moment. Works only while you hold Frozen Moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rootTicksByLevel` | `20, 30, 40` | Ticks the marked creature is rooted at levels 1, 2 and 3. |
| `rootAmplifier` | `6` | Slowness amplifier of the root. |
| `markMillis` | `10000` | How long a sent mark waits for the first bite, in milliseconds. |
| `markRange` | `32` | Farthest creature the whistle marks by looking at it, in blocks. |

### Lingering Aura

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lingering Aura" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/3-lingering-aura.61b748e7c826-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lingering Aura" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/3-lingering-aura.95d21c1a427d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you hold Alpha, a pet that leaves your aura keeps the aura's Speed and Regeneration for a few seconds afterward.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lingerTicksByLevel` | `100, 200, 300` | Ticks the aura's effects linger at levels 1, 2 and 3. |

## Crafting {#crafting .pt-4 .pt-md-0}

Taming leading Crafting makes the **Forged Packmaster**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#taming)

[← Previous](/adapt/mutation-abilities/taming#chronos "Timeless Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#discovery "Wayfaring Packmaster")

### Saddlebag Pets

<div class="adapt-demo">
<video aria-label="First-person demonstration of Saddlebag Pets" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/1-saddlebag-pets.4cfff2fa4a87-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Saddlebag Pets" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/1-saddlebag-pets.5722adf4903d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Right-click a wolf, llama, horse, donkey or mule you own with an empty Boutilier backpack to strap it on as a saddlebag. Sneak and right-click the pet with an empty hand to open the bag. While you hold One Mind, a bagged wolf puts the drops it fetches near you into its bag. Contents are lost if the pet dies.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slotsByLevel` | `9, 18, 27` | Slots in the saddlebag at levels 1, 2 and 3. |
| `range` | `9` | Range around you in which a bagged wolf fetches drops, in blocks, as Fetch's own range. |
| `wolfRadius` | `24` | Radius around you searched for bagged wolves, in blocks. |
| `maxTrips` | `3` | Most drops sent for each pass. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `15000` | Longest one trip may take before it is given up, in milliseconds. |

### Hunting Spoils

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hunting Spoils" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/2-hunting-spoils.ee62b966cc02-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hunting Spoils" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/2-hunting-spoils.293186a7aeac-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each raw meat an animal drops when one of your pets kills it may come out already cooked. Hide animals (cows, mooshrooms, horses, donkeys, mules, llamas, hoglins and camels) may also drop one extra leather.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cookedShareByLevel` | `0.25, 0.5, 0.75` | Chance each raw meat drop comes out cooked, at levels 1, 2 and 3. |
| `leatherChanceByLevel` | `0.25, 0.5, 0.75` | Chance a hide animal drops one extra leather, at levels 1, 2 and 3. |

### Armored Interception

<div class="adapt-demo">
<video aria-label="First-person demonstration of Armored Interception" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/3-armored-interception.6c3b3d0df2ad-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Armored Interception" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/3-armored-interception.8c8562bf82a7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a pet wearing Masterwork body armor leaps in front of a shot for you through Blood Bond, the armor loses durability instead of the pet losing health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durabilityByLevel` | `10, 8, 6` | Armor durability spent per shot at levels 1, 2 and 3. |

## Discovery {#discovery .pt-4 .pt-md-0}

Taming leading Discovery makes the **Wayfaring Packmaster**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#taming)

[← Previous](/adapt/mutation-abilities/taming#crafting "Forged Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#enchanting "Runic Packmaster")

### Pedigree Breeding

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pedigree Breeding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/1-pedigree-breeding.f4dfb9a7c684-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pedigree Breeding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/1-pedigree-breeding.36cd92424694-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you hold Omniscience, a baby from animals you breed gets its speed, jump and health raised toward the better parent's, closing part of the gap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `gapShareByLevel` | `0.5, 0.75, 1` | Share of the gap to the better parent the young close, at levels 1, 2 and 3. |

### Relic Hound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Relic Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/2-relic-hound.0f5a1f9e6c07-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Relic Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/2-relic-hound.51d717dc098e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you hold One Mind, every so often an idle wolf of yours finds suspicious sand or gravel near it, digs it up and brings you one of Archaeologist's bonus rewards. The block turns to plain sand or gravel, so its normal brushing loot is lost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | Radius around the wolf searched for suspicious blocks at levels 1, 2 and 3, in blocks. |
| `digMillisByLevel` | `60000, 45000, 30000` | Time between two digs at levels 1, 2 and 3, in milliseconds. |
| `rareChance` | `0.1` | Chance a find is one of Archaeologist's rare rewards. |
| `wolfRadius` | `16` | Radius around you searched for an idle wolf, in blocks. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `15000` | Longest one trip may take before it is given up, in milliseconds. |

### Scout Mount

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scout Mount" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/3-scout-mount.ddebc459622c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Scout Mount" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/3-scout-mount.473f91a6a310-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you hold Explorer's Luck and ride a mount you own, any Speed effect on you is shared with the mount, up to a Speed level that rises with this ability's level.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedCapByLevel` | `0, 1` | Highest Speed amplifier the mount gets at levels 1 and 2, 0 for Speed I; level 3 matches your reward. |
| `holdTicks` | `40` | Ticks each refresh of the mount's Speed lasts. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Taming leading Enchanting makes the **Runic Packmaster**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#taming)

[← Previous](/adapt/mutation-abilities/taming#discovery "Wayfaring Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#excavation "Earthen Packmaster")

### Pet Siphon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/1-pet-siphon.5fa00b3e0e15-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pet Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/1-pet-siphon.7af39be0adaf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when one of your pets kills a mob that wears or holds enchanted gear, the mob drops extra experience orbs for each enchantment on that gear. It may also drop an enchanted book with one of those enchantments. Arcane Siphon itself does not run on your pets' kills of mobs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `payoutByLevel` | `0.5, 0.75, 1` | Share of the siphoned experience paid at levels 1, 2 and 3. |
| `experiencePerEnchant` | `3` | Experience points dropped per enchantment on the victim's gear at the full payout. |
| `bookOneInByLevel` | `20, 15, 10` | One kill in this many drops an enchanted book, at levels 1, 2 and 3. |

### Orb Fetch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Orb Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/2-orb-fetch.04890c5a5459-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Orb Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/2-orb-fetch.dd7411873b48-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you hold One Mind, your idle wolves run to experience orbs near you that are out of your pickup reach and bring the experience back to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 12, 16` | Reach of the fetch at levels 1, 2 and 3, in blocks. |
| `pickupReach` | `3` | Distance in blocks within which orbs are left for you to pick up. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `15000` | Longest one trip may take before it is given up, in milliseconds. |
| `maxTrips` | `3` | Most trips running for one player at a time. |

### Warded Guardian

<div class="adapt-demo">
<video aria-label="First-person demonstration of Warded Guardian" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/3-warded-guardian.a691728a7f5b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Warded Guardian" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/3-warded-guardian.6b05510c6056-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a pet leaps in front of a shot for you through Blood Bond, it takes less damage for each level of Protection on the armor you wear, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutPerLevelByLevel` | `0.02, 0.03, 0.04` | Share of the pet's damage cut per Protection level on your armor, at levels 1, 2 and 3. |
| `maxCut` | `0.8` | Largest share of the pet's damage the Protection cuts. |

## Excavation {#excavation .pt-4 .pt-md-0}

Taming leading Excavation makes the **Earthen Packmaster**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#taming)

[← Previous](/adapt/mutation-abilities/taming#enchanting "Runic Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#golemancy "Clockwork Packmaster")

### Truffle Hound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Truffle Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/1-truffle-hound.a9640c59570f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Truffle Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/1-truffle-hound.bc9478fec79c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you hold One Mind and Gravekeeper, every so often an idle wolf of yours digs at dirt, sand or gravel near it and brings you a treasure find from Gravekeeper's loot. The ground is left as it was.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `digMillisByLevel` | `60000, 45000, 30000` | Time between two digs at levels 1, 2 and 3, in milliseconds. |
| `wolfRadius` | `16` | Radius around you searched for an idle wolf, in blocks. |
| `digRadius` | `6` | Radius around the wolf searched for soft ground, in blocks. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `15000` | Longest one trip may take before it is given up, in milliseconds. |

### Pack Mule

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Mule" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/2-pack-mule.174b691e89bc-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you dig with a shovel and a drop does not fit in your inventory, a donkey, mule or llama of yours nearby catches it in its saddlebag instead. Sneak and right-click the animal with an empty hand to take everything out. Contents are lost if it dies.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 12, 16` | Farthest the pack animal can be from you at levels 1, 2 and 3, in blocks. |
| `slots` | `15` | Slots in the pack animal's saddlebag. |
| `digMillis` | `1000` | How long after a shovel break its spilled drops are caught, in milliseconds. |

### Dirt Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dirt Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/3-dirt-shield.24fef79e79a7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Dirt Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/3-dirt-shield.41ef525e6154-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a pet leaps in front of a shot for you through Blood Bond, it kicks a clod of dirt back at the shooter, damaging it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `clodDamageByLevel` | `2, 3, 4` | Damage of the clod at levels 1, 2 and 3. |
| `reach` | `32` | Farthest shooter the clod reaches, in blocks. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Taming leading Golemancy makes the **Clockwork Packmaster**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#taming)

[← Previous](/adapt/mutation-abilities/taming#excavation "Earthen Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#herbalism "Verdant Packmaster")

**Iron Ward**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Ward" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/3-iron-ward.977591917b26-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Ward" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/3-iron-ward.92b72469c8b8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Pack of Iron

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack of Iron" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/1-pack-of-iron.986542ac4456-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack of Iron" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/1-pack-of-iron.326f0159dc68-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 2 s.

Passive: your golems count as pets. In Alpha's aura they hit harder, have more health and get its Speed and Regeneration, and with Blood Bond part of each hit you take moves onto nearby golems. Right-click a mob with the Beastmaster's Whistle to send nearby golems at it, or sneak and right-click to call them to you.

| Key | Default | What it does |
|---|---|---|
| `buffAtFirstLevel` | `0.15` | Golem damage and health bonus inside Alpha's aura at level 1. 0.15 is 15%. |
| `buffAtTopLevel` | `0.35` | Golem damage and health bonus inside Alpha's aura at the top level. |
| `shareAtFirstLevel` | `0.1` | Share of each hit you take moved to your golems at level 1, with Blood Bond, at most Blood Bond's own share. |
| `shareAtTopLevel` | `0.2` | Share of each hit you take moved to your golems at the top level, with Blood Bond, at most Blood Bond's own share. |
| `maxSharers` | `2` | Most golems that share one hit. |
| `golemHealthFloor` | `0.25` | Share of its maximum health a golem keeps before it stops sharing. 0.25 is 25%. |
| `minimumShared` | `1` | Smallest hit that is shared. |
| `whistleRangeAtFirstLevel` | `16` | Reach of the whistle's command and recall at level 1, in blocks. |
| `whistleRangeAtTopLevel` | `32` | Reach of the whistle's command and recall at the top level, in blocks. |
| `commandMillis` | `15000` | How long a whistled golem attacks before it returns to its work, in milliseconds. |
| `cooldownMillis` | `2000` | Cooldown between two whistle commands to golems, in milliseconds. |

### Iron Steed

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Steed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/2-iron-steed.3b04fc5d2fab-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Steed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/2-iron-steed.35228355c2f7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Right-click one of your iron golems with a saddle to ride it, keeping the saddle. It walks where you look, slower than a horse, your melee hits from its back deal extra damage, and the golem attacks whatever you hit. Works only while you hold Forgemaster.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedShareByLevel` | `0.6, 0.75, 0.9` | Walking speed as a share of a horse's at levels 1, 2 and 3. |
| `horseSpeed` | `1.6` | A horse's walking speed in the golem's path speed units. |
| `stride` | `4` | Blocks ahead of the golem it walks toward each step. |
| `mountedBonus` | `0.15` | Extra melee damage from the golem's back with Mounted Tactics. 0.15 is 15%. |
| `fightMillis` | `6000` | How long the golem fights what you hit, in milliseconds. |

### Last Breath Home

<div class="adapt-demo">
<video aria-label="First-person demonstration of Last Breath Home" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/3-last-breath-home.7fed585410a0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you hold Grand Overseer, when Blood Bond saves one of your pets from death, the pet is sent to the home spot of your nearest golem and heals there over several seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healPerSecondByLevel` | `1, 2, 3` | Health healed each second at the home, at levels 1, 2 and 3. |
| `healSeconds` | `10` | Seconds the mending lasts. |
| `delayTicks` | `3` | Ticks after the save the pet is sent, so it lands after Last Breath's own recall. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Taming leading Herbalism makes the **Verdant Packmaster**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#taming)

[← Previous](/adapt/mutation-abilities/taming#golemancy "Clockwork Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#hunter "Feral Packmaster")

**Fed for War**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fed for War" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/3-fed-for-war.709de0617905-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fed for War" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/3-fed-for-war.129adecc0103-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Grazing Herd**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grazing Herd" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/2-grazing-herd.5945686303b6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grazing Herd" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/2-grazing-herd.87ba68f76500-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Full Bellies**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Full Bellies" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/1-full-bellies.697792083d08-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Full Bellies" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/1-full-bellies.7551b5f5c5ce-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Pasture Watch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pasture Watch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/1-pasture-watch.bd89d531b7d2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you hold Wildgrowth, your sitting pets make the crops around them grow every few seconds, up to a number of pets that rises with level. Your pets never trample farmland.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 6` | Radius of each pet's pulse at levels 1, 2 and 3, in blocks. |
| `petsByLevel` | `2, 3, 4` | Most sitting pets that pulse at levels 1, 2 and 3. |
| `penaltyByLevel` | `2, 1, 0` | Wildgrowth levels taken off the pulse's strength at levels 1, 2 and 3; never below one step. |
| `samplesPerPet` | `6` | Blocks sampled around each pet per pulse. |
| `petRadius` | `64` | Radius around you in which sitting pets are found, in blocks. |

### Reaping Ride

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reaping Ride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/2-reaping-ride.058d9ce3a361-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you hold Harvest Moon and ride a mount you own, ripe crops it walks over are harvested and replanted, in a row that widens with level. Each replant takes one seed from the harvest, or from your inventory when the harvest has none; with no seed the ground is left bare. From level 2 the harvest goes straight into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 2, 3` | Width of the harvested row at levels 1, 2 and 3, in blocks. |
| `inventoryLevel` | `2` | Ability level from which the harvest goes into your inventory with Hoe Drop to Inventory. |

### Pet Rations

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Rations" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/3-pet-rations.9549ea5d2626-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when one of your pets near you takes a hit, it eats one crop from your inventory (wheat, carrots, potatoes, beetroot, berries or melon slices) and heals again by the amount Alpha heals it. Works only while you hold Alpha.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petGapMillisByLevel` | `10000, 8000, 6000` | Time before the same pet eats again, at levels 1, 2 and 3, in milliseconds. |
| `reach` | `24` | Farthest a hurt pet can be from you to eat, in blocks. |

## Hunter {#hunter .pt-4 .pt-md-0}

Taming leading Hunter makes the **Feral Packmaster**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#taming)

[← Previous](/adapt/mutation-abilities/taming#herbalism "Verdant Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#kinetics "Kinetic Packmaster")

### Hound's Quarry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hound's Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/1-hounds-quarry.b57178e3907d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hound&#x27;s Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/1-hounds-quarry.f011e08afe2d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when your pet's bite leaves a mob badly wounded, the mob leaves Stalker's Trail's blood trail that only you can see. Mobs your pets kill may also drop its trophies, such as extra leather, bones or a head. Works only while you hold Stalker's Trail.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `woundShareByLevel` | `0.4, 0.5, 0.5` | Health share at or below which a pet's bite starts the blood trail, at levels 1, 2 and 3. |
| `trophyRollByLevel` | `0.33, 0.66, 1` | Chance a pet's kill rolls your trophies as a precise kill, at levels 1, 2 and 3. |

### Long Fetch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Long Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/2-long-fetch.3e6f03b77b7c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Long Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/2-long-fetch.762e4d047c97-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you hold One Mind, when you kill a mob too far away for One Mind's fetch, such as with a bow, your idle wolves run out to its drops and bring them back to your feet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 24, 32` | Farthest kill whose drops are fetched at levels 1, 2 and 3, in blocks. |
| `fetchRange` | `9` | Distance within which Fetch already brings drops, so these are left to it, in blocks. |
| `maxWolves` | `3` | Most wolves sent for one kill. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `20000` | Longest one trip may take before it is given up, in milliseconds. |

### Wounded Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wounded Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/3-wounded-pack.8245631a0d4c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wounded Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/3-wounded-pack.478daa070a22-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you hold Blood Frenzy, when Blood Bond saves one of your pets from death, your melee hits deal extra damage for a few seconds, as if Blood Frenzy had set off at low health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `millisByLevel` | `6000, 8000, 10000` | How long the Adrenaline lasts at levels 1, 2 and 3, in milliseconds. |
| `healthShare` | `0.5` | Health share the Adrenaline counts you at. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Taming leading Kinetics makes the **Kinetic Packmaster**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#taming)

[← Previous](/adapt/mutation-abilities/taming#hunter "Feral Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#nether "Infernal Packmaster")

### Bouncing Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bouncing Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/1-bouncing-pack.51c97b9c625f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bouncing Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/1-bouncing-pack.7804a01251fb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you hold Featherweight, your pets take less fall damage and bounce when they land. A pet that bites while dropping from a few blocks up hits harder, like a small mace smash. It needs the bounciness attribute and is left out on server versions without it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fallCutByLevel` | `0.5, 0.75, 1` | Share of a pet's fall damage taken away at levels 1, 2 and 3. |
| `pounceBlocksByLevel` | `3, 5, 7` | Fall height in blocks a pounce counts as, at levels 1, 2 and 3. |
| `pounceHeight` | `3` | Height in blocks a pet must drop from for its bite to count as a pounce. |
| `smashShare` | `0.4` | Share of a full mace smash a pounce deals, so a pet's smash stays small. |
| `bounce` | `0.35` | Upward speed a pet bounces with after a fall. |

### Catapult Recall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Catapult Recall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/2-catapult-recall.8d7500eef32a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Catapult Recall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/2-catapult-recall.d0c03f12a7e0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and right-click with the Beastmaster's Whistle to recall your nearest pet within range (One Mind's recall). The pet lands beside you with a gust that throws hostile mobs near you away. Works only while you hold Comet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 24, 32` | Farthest pet the recall brings back at levels 1, 2 and 3, in blocks. |
| `landedWithin` | `4` | Distance in blocks within which the recalled pet counts as already beside you. |
| `burstRadius` | `4` | Radius of the landing Windburst, in blocks. |
| `burstStrength` | `1.1` | Outward push of the Windburst. |
| `burstLift` | `0.4` | Upward lift of the Windburst. |
| `petHop` | `0.35` | Hop the landing pet makes. |

### Lunging Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lunging Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/3-lunging-guard.bdecb526e005-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lunging Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/3-lunging-guard.5be747ce8272-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you hold Blood Bond, a shot that no pet leapt in front of gets a second roll at Blood Bond's intercept chance, and this time a pet from farther away can dash in and take it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraReachByLevel` | `2, 3, 4` | Blocks added to Guardian Instinct's reach at levels 1, 2 and 3. |
| `dashStrength` | `1.4` | Strength of the pet's dash toward you. |
| `gapMillis` | `1000` | Time between two far intercepts, in milliseconds. |

## Nether {#nether .pt-4 .pt-md-0}

Taming leading Nether makes the **Infernal Packmaster**. [Swap lead to Nether](/adapt/mutation-abilities/nether#taming)

[← Previous](/adapt/mutation-abilities/taming#kinetics "Kinetic Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#pickaxes "Deep Packmaster")

### Hoglin Tamer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hoglin Tamer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-nether/1-hoglin-tamer.2ad7ff14fd22-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Right-click a hoglin with crimson fungus to try to bond it, using one fungus per try. A bonded hoglin follows you, never attacks you or your pets, and fights mobs that hurt you or that you hit. Like any hoglin, it turns into a zoglin outside the Nether.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.2, 0.35, 0.5` | Chance one fungus bonds the hoglin at levels 1, 2 and 3. |
| `maxByLevel` | `1, 2, 3` | Most bonded hoglins near you at levels 1, 2 and 3. |
| `countRadius` | `64` | Radius in which your bonded hoglins are counted, in blocks. |
| `followRadius` | `32` | Radius around you in which bonded creatures follow, in blocks. |
| `followGap` | `6` | Distance from you past which a bonded creature walks back, in blocks. |
| `followSpeed` | `1.2` | Walking speed of a following creature. |

### Lava Fetch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-nether/2-lava-fetch.884bac8f8d25-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lava Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-nether/2-lava-fetch.8b42e24316bd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you hold One Mind and Hellwalker, an idle wolf of yours wades into lava near you, with Fire Resistance, for an item still floating there, such as netherite gear, and brings it back to your feet. A wolf also sets off the moment an item near you starts to burn.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `4, 6, 8` | Reach of the fetch at levels 1, 2 and 3, in blocks. |
| `wolfRadius` | `16` | Radius around you searched for idle wolves, in blocks. |
| `maxWolves` | `2` | Most wolves sent each second. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `20000` | Longest one trip may take before it is given up, in milliseconds. |

### Pack Harvest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-nether/3-pack-harvest.cc876e581ab5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-nether/3-pack-harvest.3756d73f26ef-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: wither skeletons your pets kill drop part of Wither King's harvest: extra bones and coal, and a chance at a skull. Works only while you hold Wither King. Wither King itself does not pay for your pets' kills, so this share is all a pet kill drops.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Wither Harvest bonus bones, coal and skull chance at levels 1, 2 and 3. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Taming leading Pickaxes makes the **Deep Packmaster**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#taming)

[← Previous](/adapt/mutation-abilities/taming#nether "Infernal Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#ranged "Far-Sighted Packmaster")

### Stonebacked Pets

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stonebacked Pets" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-pickaxe/1-stonebacked-pets.4d80724a04bc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stonebacked Pets" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-pickaxe/1-stonebacked-pets.7a81f28d7ff2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you hold Alpha, a pet of yours hit while standing on stone, deepslate or similar rock heals extra on top of Alpha's heal. From level 3, your pets deep underground near you also have Resistance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healMultiplierByLevel` | `1.5, 1.75, 2` | Multiplier on Tame Regeneration's heal while a pet stands on stone, at levels 1, 2 and 3. |
| `healGapMillis` | `6000` | Time between two extra heals of the same pet, in milliseconds, matching Tame Regeneration. |
| `resistanceLevel` | `3` | Ability level from which deep pets have Resistance I. |
| `resistanceBelowY` | `40` | Height below which pets have Resistance I. |
| `resistanceRadius` | `48` | Radius around you in which deep pets are protected, in blocks. |
| `resistanceTicks` | `60` | Ticks each Resistance refresh lasts. |

### Cave Warning

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cave Warning" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-pickaxe/2-cave-warning.0e9d5bda9fcd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: for a few seconds after you break a block with a pickaxe, a creeper coming near you makes your nearest wolf growl, and the creeper glows red for you for a moment. Needs one of your wolves nearby.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | How close a creeper comes before the warning, at levels 1, 2 and 3, in blocks. |
| `miningMillis` | `10000` | How long after breaking a block with a pickaxe you count as mining, in milliseconds. |
| `wolfRadius` | `16` | Farthest the warning wolf can be from you, in blocks. |
| `rewarnMillis` | `10000` | Time before the same creeper is warned about again, in milliseconds. |
| `glowTicks` | `80` | Ticks the creeper glows for you. |

### Den Strength

<div class="adapt-demo">
<video aria-label="First-person demonstration of Den Strength" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-pickaxe/3-den-strength.0354eb535db4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Den Strength" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-pickaxe/3-den-strength.2e2d13021ccf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when one of your pets kills a mob deep underground, you gain a stack, and every few stacks raise your Resistance by a level, up to a cap. The stacks fade a few seconds after the last such kill. Works only while you hold Eternal Pick.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxStacksByLevel` | `2, 3, 4` | Most Stone Skin stacks pet kills build at levels 1, 2 and 3. |
| `stacksPerTier` | `2` | Stacks that make one Resistance tier. |
| `stackMillis` | `8000` | How long stacks last without another pet kill, in milliseconds. |
| `effectTicks` | `100` | Ticks the Resistance lasts after each pet kill. |
| `belowY` | `50` | Height below which a kill counts as below ground. |

## Ranged {#ranged .pt-4 .pt-md-0}

Taming leading Ranged makes the **Far-Sighted Packmaster**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#taming)

[← Previous](/adapt/mutation-abilities/taming#pickaxes "Deep Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#rift "Rifted Packmaster")

### Llama Artillery

<div class="adapt-demo">
<video aria-label="First-person demonstration of Llama Artillery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/1-llama-artillery.8ff9f28d1256-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Llama Artillery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/1-llama-artillery.e03dd55a03fa-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: your llamas near you spit at any mob or player you hit with a projectile, and at any mob that hurts you. While you hold Hunter's Web, the spit slows its target, and from level 3 it also lifts it with Levitation.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spitMillisByLevel` | `4000, 3000, 2000` | Time between two spits of one llama at levels 1, 2 and 3, in milliseconds. |
| `radius` | `16` | Radius around you in which your llamas spit, in blocks. |
| `pinTicks` | `40` | Ticks of Slowness the spit's Pinning Shot gives. |
| `pinAmplifier` | `1` | Amplifier of the spit's Slowness, 0 for Slowness I. |
| `floatTicks` | `30` | Ticks of Levitation the spit's Floaters gives. |
| `floatersLevel` | `3` | Ability level from which the spit carries Floaters. |

### Arrow Hounds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrow Hounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/2-arrow-hounds.835aef09b0b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Arrow Hounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/2-arrow-hounds.9462da89da94-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you hold One Mind, your idle wolves fetch arrows you shot that are stuck in blocks near you and put them back in your inventory. Arrows you could not pick up anyway, such as Infinity arrows, are left.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `12, 16, 24` | Reach of the fetch at levels 1, 2 and 3, in blocks. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `15000` | Longest one trip may take before it is given up, in milliseconds. |
| `maxTrips` | `3` | Most trips running for one player at a time. |

### Pack Volley

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/3-pack-volley.1f6f5e9e59a2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/3-pack-volley.045f68d544b5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each mob one of your pets kills charges your next arrows, and each charged arrow you shoot pierces through one more mob. A new pet kill refills the charges instead of adding to them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arrowsByLevel` | `1, 2, 3` | Arrows charged by one pet kill at levels 1, 2 and 3; a new kill refills, it does not add. |

## Rift {#rift .pt-4 .pt-md-0}

Taming leading Rift makes the **Rifted Packmaster**. [Swap lead to Rift](/adapt/mutation-abilities/rift#taming)

[← Previous](/adapt/mutation-abilities/taming#ranged "Far-Sighted Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#seaborne "Tidal Packmaster")

### Blinking Pets

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blinking Pets" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/1-blinking-pets.bcb13aff3789-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blinking Pets" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/1-blinking-pets.85f2fa066cf2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you hold Phase Step, a pet of yours that is far from the mob it is chasing, or lagging behind you, teleports a short way toward it and arrives with Resistance for a moment. Sitting pets stay put.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blinkByLevel` | `6, 8, 10` | Longest blink at levels 1, 2 and 3, in blocks. |
| `petGapMillisByLevel` | `10000, 7000, 5000` | Time between two blinks of the same pet at levels 1, 2 and 3, in milliseconds. |
| `targetGap` | `6` | Distance from its target past which a pet blinks toward it, in blocks. |
| `lagGap` | `8` | Distance from you past which a pet blinks after you, in blocks. Keep it under 12, where the game already teleports a following pet to you. |
| `stopShort` | `2` | Blocks a blink stops short of its goal. |
| `watchRadius` | `48` | Radius around you in which pets are watched, in blocks. |
| `resistanceTicks` | `40` | Ticks of Resistance a pet arrives with. |

### Void Fetch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/2-void-fetch.8430e5fe392e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/2-void-fetch.f023ef1a27a1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you hold One Mind and Pocket Realm, your idle wolves fetch items lying near you and put them straight into your ender chest, up to a number of items each minute. What does not fit is dropped beside you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsPerMinuteByLevel` | `8, 16, 32` | Most items sent to your ender chest each minute at levels 1, 2 and 3. |
| `range` | `9` | Range around you in which drops are fetched, in blocks, as Fetch's own range. |
| `wolfRadius` | `24` | Radius around you searched for idle wolves, in blocks. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `15000` | Longest one trip may take before it is given up, in milliseconds. |
| `maxTrips` | `3` | Most trips running for one player at a time. |

### Gate Home

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gate Home" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/3-gate-home.f92e6e4bdcfb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Gate Home" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/3-gate-home.01a7426475a0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Blood Bond saves one of your pets from death, the pet is sent on to the spot your bound Rift Gate recall gate leads to, out of the fight. You must carry a bound gate, which is not used up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petGapMillisByLevel` | `300000, 180000, 120000` | Time before the same pet is sent home again, at levels 1, 2 and 3, in milliseconds. |
| `delayTicks` | `3` | Ticks after the save the pet is sent, so it lands after Last Breath's own recall. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Taming leading Seaborne makes the **Tidal Packmaster**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#taming)

[← Previous](/adapt/mutation-abilities/taming#rift "Rifted Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#stealth "Silent Packmaster")

### Sea Legs

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sea Legs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/1-sea-legs.df9d5acb8712-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sea Legs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/1-sea-legs.e6b2d217ac79-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a horse, donkey, mule or camel you own swims where you look while you ride it in water, and does not throw you off unless you sneak. While you hold Leviathan, from level 2 your pets in water never run out of air, and from level 3 they also regenerate there.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `swimShareByLevel` | `0.5, 0.75, 1` | Swim speed as a share of the full swim speed at levels 1, 2 and 3. |
| `swimSpeed` | `0.3` | Full swim speed of a mount, in blocks per tick. |
| `floatSpeed` | `0.05` | Upward speed that keeps a swimming mount's head above water. |
| `breathLevel` | `2` | Ability level from which pets breathe underwater. |
| `regenLevel` | `3` | Ability level from which pets in water get Brine Skin's regeneration. |
| `regenTicks` | `40` | Ticks each refresh of the regeneration lasts. |
| `petRadius` | `24` | Radius around you in which pets breathe and heal, in blocks. |

### Tide Empathy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tide Empathy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/2-tide-empathy.7696a9d5cd03-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Right-click an axolotl with a bucket of tropical fish, or a turtle with seagrass, to try to bond it. Each try uses the fish (you keep a water bucket) or one seagrass. A bonded axolotl or turtle follows you around.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.3, 0.5, 0.7` | Chance one feeding bonds the creature at levels 1, 2 and 3. |
| `followRadius` | `32` | Radius around you in which bonded creatures follow, in blocks. |
| `followGap` | `6` | Distance from you past which a bonded creature walks back, in blocks. |
| `followSpeed` | `1.2` | Walking speed of a following creature. |

### Drowned Glory

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drowned Glory" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/3-drowned-glory.a078c47b52c2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Drowned Glory" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/3-drowned-glory.1af20529f5bd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when one of your pets kills a mob while the pet or the mob is in water, you gain Dolphin's Grace and Conduit Power for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `100, 160, 240` | Duration of both effects at levels 1, 2 and 3, in ticks. |

## Stealth {#stealth .pt-4 .pt-md-0}

Taming leading Stealth makes the **Silent Packmaster**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#taming)

[← Previous](/adapt/mutation-abilities/taming#seaborne "Tidal Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#swords "Bladed Packmaster")

### Flanking Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flanking Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/1-flanking-pack.ee62e9a52697-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Flanking Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/1-flanking-pack.9b33ef1156db-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you hold Death Mark, a mob bitten by one of your pets loses track of you for a moment. Your next melee hit on it counts as an unseen Death Mark strike even if you are not sneaking: it kills a mob under the health cap outright, or steals an item from a tougher one.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `openMillisByLevel` | `1000, 2000, 3000` | How long after a bite your hit counts as unseen, at levels 1, 2 and 3, in milliseconds. |
| `targetGapMillisByLevel` | `8000, 6000, 4000` | Time before the same mob can be flanked again, at levels 1, 2 and 3, in milliseconds. |

### Cutpurse Hound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cutpurse Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/2-cutpurse-hound.bb45e59faa43-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cutpurse Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/2-cutpurse-hound.bc5a1dffafb5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you hold Death Mark, your pet's first bite on a pillager, vindicator, evoker, piglin or piglin brute may steal an item from that mob's loot, and the pet carries it back to you. Each mob can be robbed only once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.5, 0.75, 1` | Chance the first bite steals, at levels 1, 2 and 3. |
| `lootQuality` | `1` | Loot quality of the steal, as Cutpurse rolls it. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `20000` | Longest one trip may take before it is given up, in milliseconds. |

### Covering Smoke

<div class="adapt-demo">
<video aria-label="First-person demonstration of Covering Smoke" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/3-covering-smoke.b5041fc6ea1d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Covering Smoke" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/3-covering-smoke.ac5aecf93e02-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

Passive: while you hold Phantom Decoy, when a pet leaps in front of a shot for you through Blood Bond, it bursts into smoke. You turn invisible for a few seconds, and mobs hunting you nearby lose track of you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cloudTicksByLevel` | `40, 60, 80` | Ticks you stay hidden at levels 1, 2 and 3. |
| `loseRadius` | `16` | Radius in which mobs hunting you lose track of you, in blocks. |

## Swords {#swords .pt-4 .pt-md-0}

Taming leading Swords makes the **Bladed Packmaster**. [Swap lead to Swords](/adapt/mutation-abilities/swords#taming)

[← Previous](/adapt/mutation-abilities/taming#stealth "Silent Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#tragoul "Sanguine Packmaster")

### Blade Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blade Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/1-blade-pack.5dcc86be91a2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blade Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/1-blade-pack.50cc43650458-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: your pets' bites slow a target that is running away. While you hold Duelist's Verdict, their bites also deal extra damage to a target at low health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `strengthByLevel` | `0.5, 0.75, 1` | Share of your Swords strength the bites carry at levels 1, 2 and 3. |
| `hamstringTicks` | `60` | Slowness ticks a bite gives a fleeing target at the full share. |
| `hamstringAmplifier` | `1` | Amplifier of the bite's Slowness, 0 for Slowness I. |
| `fleeSpeed` | `0.18` | Horizontal speed in blocks per tick from which a target counts as fleeing. |
| `executeHealthShare` | `0.3` | Health share at or below which a target counts as wounded. |
| `executeBonus` | `0.4` | Extra bite damage on a wounded target at the full share. 0.4 is 40%. |

### Flowing Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flowing Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/2-flowing-pack.44d2cc54f5ed-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Flowing Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/2-flowing-pack.f6b4520b66b6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you have Tempest Flow stacks (built by your sword hits), each bite from your pets near you deals extra damage for every stack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 10, 12` | Radius around you in which pets share your flow at levels 1, 2 and 3, in blocks. |
| `stackShareByLevel` | `0.5, 0.75, 1` | Share of your stacks the pets get at levels 1, 2 and 3. |
| `bonusPerStack` | `0.06` | Extra bite damage per shared stack. 0.06 is 6%. |

### Whetted Fangs

<div class="adapt-demo">
<video aria-label="First-person demonstration of Whetted Fangs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/3-whetted-fangs.434ae87f4417-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Whetted Fangs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/3-whetted-fangs.a40878fb4dba-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and right-click a grindstone while holding a bone to sharpen every pet of yours nearby, so their bites deal extra damage for several minutes. Each sharpening costs experience levels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `1, 2, 3` | Bite damage added at levels 1, 2 and 3. |
| `levelCostByLevel` | `3, 4, 5` | Experience levels the sharpening costs at levels 1, 2 and 3. |
| `sharpTicks` | `12000` | How long the sharpening lasts, in ticks. |
| `radius` | `24` | Radius around you in which pets are sharpened, in blocks. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Taming leading TragOul makes the **Sanguine Packmaster**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#taming)

[← Previous](/adapt/mutation-abilities/taming#swords "Bladed Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#unarmed "Iron-Fisted Packmaster")

### Pack Carrion

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Carrion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/1-pack-carrion.f1c7edbd6a58-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Carrion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/1-pack-carrion.6c710b524b4f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when one of your pets kills a mob, the body bursts in Plague Nova's blood nova (a blast that hurts hostile mobs around it) at part of its damage. The pet heals by part of the damage the blast deals. Works only while you hold Plague Nova; Plague Nova's own nova does not fire on your pets' kills.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blastShareByLevel` | `0.5, 0.75, 1` | Share of your Corpse Explosion damage at levels 1, 2 and 3. |
| `healShareByLevel` | `0.5, 0.75, 1` | Share of the blast's damage the pet heals at levels 1, 2 and 3. |

### Bone Collar

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Collar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/2-bone-collar.9025e47e9999-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Collar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/2-bone-collar.ea97555251e5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you hold Blood Bond, when one of your pets dies anyway (its Blood Bond save was still on cooldown), a skeletal servant rises where it fell and fights for you for a while. Each pet can rise at most once every several minutes.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `riseTicksByLevel` | `600, 900, 1200` | Ticks the risen servant lasts at levels 1, 2 and 3. |
| `petGapMillis` | `600000` | Time before the same pet can rise again, in milliseconds. |

### Frailty Bite

<div class="adapt-demo">
<video aria-label="First-person demonstration of Frailty Bite" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/3-frailty-bite.973537f334ca-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Frailty Bite" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/3-frailty-bite.ba992aaaa022-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each bite from your pets gives the target Weakness for a few seconds. From level 3 the bite also gives Slowness.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `weaknessTicksByLevel` | `40, 60, 80` | Weakness ticks a bite gives at levels 1, 2 and 3. |
| `slownessLevel` | `3` | Ability level from which bites also give Slowness. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Taming leading Unarmed makes the **Iron-Fisted Packmaster**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#taming)

[← Previous](/adapt/mutation-abilities/taming#tragoul "Sanguine Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#agility "Fleet Bloodbinder")

### Brawling Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brawling Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/1-brawling-pack.fad47845ba4c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brawling Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/1-brawling-pack.44ea5330b045-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you hold Unbroken Combo, your pets' bites may knock the held item out of a mob's hand; it drops only at that slot's own death drop chance. From level 2 each bite also slows the target, building up to a stronger Slowness, and from level 3 each pet's repeated bites on one target deal more damage with every bite.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `disarmChanceByLevel` | `0.05, 0.075, 0.1` | Chance a bite knocks a mob's held item away at levels 1, 2 and 3. |
| `disarmPickupDelayTicks` | `60` | Ticks before a disarmed mob can pick its item up again. |
| `pressureLevel` | `2` | Ability level from which bites press a Pressure Point. |
| `pressureMaxAmplifier` | `1` | Highest Slowness amplifier pressure points stack to. |
| `pressureTicks` | `40` | Ticks each pressure point's Slowness lasts. |
| `comboLevel` | `3` | Ability level from which each pet builds a combo. |
| `comboMaxStacks` | `5` | Most combo stacks one pet builds on a target. |
| `comboDamagePerStack` | `0.08` | Extra bite damage per combo stack past the first. 0.08 is 8%. |
| `comboWindowMillis` | `3000` | Longest gap between two bites that keeps the combo, in milliseconds. |

### Shared Stillness

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Stillness" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/2-shared-stillness.56394f4f700b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shared Stillness" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/2-shared-stillness.7cc09b837b3d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you sneak and have absorption hearts, such as from Meditation, your pets near you get Absorption worth a share of yours, lasting a few seconds after you stop.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your absorption your pets gain at levels 1, 2 and 3. |
| `radius` | `8` | Radius around you in which pets share it, in blocks. |
| `holdTicks` | `60` | Ticks each refresh of the pets' absorption lasts. |

### Avenged Pet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Avenged Pet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/3-avenged-pet.b22020fd22c1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Avenged Pet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/3-avenged-pet.7e32a1a91bae-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you hold Titan Fists, when Blood Bond saves one of your pets from death, your next punch with an empty main hand within a few seconds deals extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `1.5, 1.75, 2` | Damage multiplier of the charged punch at levels 1, 2 and 3. |
| `windowMillis` | `5000` | How long the charge waits for your punch, in milliseconds. |

## Fuel

An upgrade that overcharges with Taming's Fuel takes 1 bone or piece of meat. The settings are in `adaptations/adapt/taming/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `amount` | `1` | Bones or pieces of meat taken per use, all of one kind. |

## See also

[← Swords](/adapt/mutation-abilities/swords) · [All mutations](/adapt/mutation-abilities) · [TragOul →](/adapt/mutation-abilities/tragoul)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Taming upgrades](/adapt/upgrades/taming). Skill: [Taming](/adapt/31-skill-taming).
