---
title: "Mutation Abilities - Taming"
description: "The abilities of every mutation Taming leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) Taming leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When Taming is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/taming/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/taming/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

Taming leading Agility makes the Fleet Packmaster.

### Light Footed Pack

First slot. No cooldown.

An arrow aimed at a running pet of yours can miss and nudge it aside, as Cat Reflexes does for you. Guardian Instinct leaps reach you from farther away.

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

Second slot. No cooldown.

Mounts you own use Vault and Featherfoot: a fence in their path is cleared in a hop, and they never trample crops or slow in berry bushes or powder snow.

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
<video aria-label="First-person demonstration of Kill Rush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/3-kill-rush.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

When one of your pets lands a kill, you dash forward with a burst of speed to chase the next target behind the pack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedAmplifierByLevel` | `0, 1, 1` | Speed amplifier at levels 1, 2 and 3, 0 for Speed I. |
| `speedTicksByLevel` | `60, 80, 100` | Speed duration at levels 1, 2 and 3, in ticks. |
| `dashStrength` | `0.9` | Forward push of the dash. |
| `dashLift` | `0.2` | Upward lift of the dash. |

## Architect

Taming leading Architect makes the Stonewrought Packmaster.

### Safe Footing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Safe Footing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/1-safe-footing.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

When your pet would fall far or step into lava, a tinted glass block forms under it for 10 seconds. Wolves following you along a cliff stop dying at the edge.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fallByLevel` | `6, 5, 4` | Fall height in blocks from which a pet is caught, at levels 1, 2 and 3. |
| `petGapMillisByLevel` | `30000, 20000, 10000` | Time before the same pet is caught again, at levels 1, 2 and 3, in milliseconds. |
| `holdTicks` | `200` | Ticks the glass stays before it turns back. |
| `radius` | `32` | Radius around you in which pets are watched, in blocks. |

### Pen Breeding

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pen Breeding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/2-pen-breeding.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Animals you tame or breed inside a fenced pen you built get a stronger Stable Hand bias.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `1.25, 1.5, 2` | Multiplier on Stable Hand's bias at levels 1, 2 and 3. |
| `penReach` | `8` | Farthest a pen fence may stand from the animal on each side, in blocks. |
| `sidesNeeded` | `3` | Sides out of four that must meet a placed fence. |

### Tidy Hounds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tidy Hounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/3-tidy-hounds.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your idle wolves fetch the Scaffolder refunds and Mason's Eraser overflow that fall while you build and bring them back to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 24, 32` | Reach of the fetch at levels 1, 2 and 3, in blocks. |
| `spawnNear` | `6` | Farthest from you a block item may spawn and still count as your refund, in blocks. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `15000` | Longest one trip may take before it is given up, in milliseconds. |
| `maxTrips` | `3` | Most trips running for one player at a time. |

## Axes

Taming leading Axes makes the Cleaving Packmaster.

### Sundering Bite

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sundering Bite" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/1-sundering-bite.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your pets' bites strip armor as Sunder stacks, up to part of its cap. A bite on a target holding up a shield knocks the shield out for a few seconds.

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
<video aria-label="First-person demonstration of Pack Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/2-pack-edge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

When one of your pets lands a kill, your next axe hit cleaves one more creature beside the one you strike.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `4000, 6000, 8000` | How long after a pet's kill the extra cleave waits for your axe hit, at levels 1, 2 and 3, in milliseconds. |
| `cleaveShare` | `0.5` | Share of your axe hit dealt to the extra creature. |
| `cleaveReach` | `3` | Farthest the extra creature stands from the one you hit, in blocks. |

### Bark Shared Pain

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bark Shared Pain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/3-bark-shared-pain.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Damage that Shared Pain would pass to your pets is soaked up by your Bark Hide stacks first, so a stocked woodsman spares his dogs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `soakByLevel` | `2, 3, 4` | Shared damage one Bark Hide stack soaks before it breaks, at levels 1, 2 and 3. |

## Blocking

Taming leading Blocking makes the Shielded Packmaster.

### Living Shields

<div class="adapt-demo">
<video aria-label="First-person demonstration of Living Shields" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/1-living-shields.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A pet that takes a projectile for you sends it back at the shooter, as Mirror Guard returns a shot, and each save puts durability back on your shield.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedShareByLevel` | `0.5, 0.75, 1` | Speed of the returned shot as a share of its own, at levels 1, 2 and 3. |
| `durabilityByLevel` | `2, 3, 4` | Shield durability put back per save at levels 1, 2 and 3. |

### Shield Hound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shield Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/2-shield-hound.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Wolves wearing wolf armor hold their ground like Bastion Stance: hits from the front hurt them less and do not knock them back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reductionByLevel` | `0.2, 0.3, 0.4` | Share of a frontal hit taken off at levels 1, 2 and 3. |
| `frontCosine` | `0.5` | Cosine of the widest angle from the wolf's facing that counts as the front. 0.5 is 60 degrees. |
| `braceMillis` | `250` | How long after a guarded hit knockback is cancelled, in milliseconds. |

### Behind the Line

<div class="adapt-demo">
<video aria-label="First-person demonstration of Behind the Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/3-behind-the-line.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Last Breath sets your pet down behind your shield instead of beside you. If you are blocking when it lands, it heals at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `4, 6, 8` | Health the pet heals when you are blocking as it lands, at levels 1, 2 and 3. |
| `distance` | `2` | How far behind you the pet is set down, in blocks. |
| `delayTicks` | `3` | Ticks after the save the pet is moved, so it lands after Last Breath's own recall. |

## Brewing

Taming leading Brewing makes the Distilled Packmaster.

### Dosed Bite

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dosed Bite" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/1-dosed-bite.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Use a potion on your pet to feed it. A harmful potion rides its next bites onto what it attacks, and a helpful one stays on the pet for a few minutes.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bitesByLevel` | `2, 4, 6` | Bites a harmful potion rides at levels 1, 2 and 3. |
| `helpfulTicksByLevel` | `1200, 2400, 4800` | Ticks a helpful potion stays on the pet at levels 1, 2 and 3. |
| `biteTicksCap` | `100` | Longest effect one dosed bite gives, in ticks. |

### Pain Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pain Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/2-pain-draught.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Shared Pain hurts a pet less while it carries a helpful effect.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutByLevel` | `0.2, 0.35, 0.5` | Share of the shared damage taken off a helped pet at levels 1, 2 and 3. |

### Splash Guard Pet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splash Guard Pet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/3-splash-guard-pet.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A pet near you leaps into a harmful splash potion thrown at you and takes it in your place, as Guardian Instinct takes shots, with the effect cut short on the pet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `4, 6, 8` | Farthest pet that leaps in, at levels 1, 2 and 3, in blocks. |
| `cutByLevel` | `0.5, 0.75, 1` | Share of the splash's effect time taken off the pet, at levels 1, 2 and 3. |
| `leapStrength` | `0.8` | Strength of the pet's leap. |

## Chronos

Taming leading Chronos makes the Timeless Packmaster.

### Pack Debt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/1-pack-debt.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

The share of your damage that Shared Pain puts on your pets is taken as Borrowed Time debt, paid back at 1 health a second instead of all at once. Healing pays the debt first.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `4, 6, 8` | Most debt one pet carries at levels 1, 2 and 3, in health. |
| `paybackPerSecond` | `1` | Health a pet pays back each second. |

### Frozen Quarry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Frozen Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/2-frozen-quarry.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

The creature you send your pack at with the whistle is rooted, as Aberrant Touch roots, the moment the first pet bites it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rootTicksByLevel` | `20, 30, 40` | Ticks the marked creature is rooted at levels 1, 2 and 3. |
| `rootAmplifier` | `6` | Slowness amplifier of the root. |
| `markMillis` | `10000` | How long a sent mark waits for the first bite, in milliseconds. |
| `markRange` | `32` | Farthest creature the whistle marks by looking at it, in blocks. |

### Lingering Aura

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lingering Aura" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/3-lingering-aura.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Pack Leader Aura's Speed and Regeneration stay on your pets for a while after they leave its radius.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lingerTicksByLevel` | `100, 200, 300` | Ticks the aura's effects linger at levels 1, 2 and 3. |

## Crafting

Taming leading Crafting makes the Forged Packmaster.

### Saddlebag Pets

First slot. No cooldown.

Click a wolf, llama or horse you own with an empty Boutilier backpack to strap it on as a saddlebag. Whatever your bagged wolf fetches goes into its bag; sneak-click the pet with an empty hand to take it out.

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
<video aria-label="First-person demonstration of Hunting Spoils" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/2-hunting-spoils.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Animals your pets kill drop cooked meat, and hide animals now and then drop extra leather, with Craftable Leather.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cookedShareByLevel` | `0.25, 0.5, 0.75` | Chance each raw meat drop comes out cooked, at levels 1, 2 and 3. |
| `leatherChanceByLevel` | `0.25, 0.5, 0.75` | Chance a hide animal drops one extra leather, at levels 1, 2 and 3. |

### Armored Interception

<div class="adapt-demo">
<video aria-label="First-person demonstration of Armored Interception" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/3-armored-interception.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A pet in Masterwork armor that takes a shot for you through Guardian Instinct spends armor durability instead of its own health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durabilityByLevel` | `10, 8, 6` | Armor durability spent per shot at levels 1, 2 and 3. |

## Discovery

Taming leading Discovery makes the Wayfaring Packmaster.

### Pedigree Breeding

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pedigree Breeding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/1-pedigree-breeding.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

When you breed animals, the young take after the best speed, jump and health of either parent, as Insight would show them, before Stable Hand's bias is added.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `gapShareByLevel` | `0.5, 0.75, 1` | Share of the gap to the better parent the young close, at levels 1, 2 and 3. |

### Relic Hound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Relic Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/2-relic-hound.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

An idle wolf of yours sniffs out suspicious sand and gravel nearby, digs it up, and brings you what Archaeologist would have found.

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
<video aria-label="First-person demonstration of Scout Mount" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/3-scout-mount.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Riding one of your mounts, Trailblazer's speed reward goes to the mount as well.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedCapByLevel` | `0, 1` | Highest Speed amplifier the mount gets at levels 1 and 2, 0 for Speed I; level 3 matches your reward. |
| `holdTicks` | `40` | Ticks each refresh of the mount's Speed lasts. |

## Enchanting

Taming leading Enchanting makes the Runic Packmaster.

### Pet Siphon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/1-pet-siphon.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Creatures in enchanted gear your pets kill drop part of Arcane Siphon's experience as orbs and can drop one of their enchantments as a book.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `payoutByLevel` | `0.5, 0.75, 1` | Share of the siphoned experience paid at levels 1, 2 and 3. |
| `experiencePerEnchant` | `3` | Experience points dropped per enchantment on the victim's gear at the full payout. |
| `bookOneInByLevel` | `20, 15, 10` | One kill in this many drops an enchanted book, at levels 1, 2 and 3. |

### Orb Fetch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Orb Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/2-orb-fetch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Experience orbs out of your reach are picked up by your idle wolves and carried back to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 12, 16` | Reach of the fetch at levels 1, 2 and 3, in blocks. |
| `pickupReach` | `3` | Distance in blocks within which orbs are left for you to pick up. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `15000` | Longest one trip may take before it is given up, in milliseconds. |
| `maxTrips` | `3` | Most trips running for one player at a time. |

### Warded Guardian

Third slot. No cooldown.

A pet that takes a shot for you with Guardian Instinct uses your armor's Protection levels to cut the damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutPerLevelByLevel` | `0.02, 0.03, 0.04` | Share of the pet's damage cut per Protection level on your armor, at levels 1, 2 and 3. |
| `maxCut` | `0.8` | Largest share of the pet's damage the Protection cuts. |

## Excavation

Taming leading Excavation makes the Earthen Packmaster.

### Truffle Hound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Truffle Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/1-truffle-hound.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Now and then an idle wolf near you paws up a dirt, sand or gravel block, rolls your Treasure Hunter loot and fetches it to you.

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
<video aria-label="First-person demonstration of Pack Mule" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/2-pack-mule.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A donkey, mule or llama you own near you catches what Shovel Drop to Inventory cannot fit and carries it. Sneak-click it with an empty hand to take it all.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 12, 16` | Farthest the pack animal can be from you at levels 1, 2 and 3, in blocks. |
| `slots` | `15` | Slots in the pack animal's saddlebag. |
| `digMillis` | `1000` | How long after a shovel break its spilled drops are caught, in milliseconds. |

### Dirt Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dirt Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/3-dirt-shield.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Guardian Instinct sends a pet to take a shot for you, the pet kicks a Clod Hurler clod back at the shooter.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `clodDamageByLevel` | `2, 3, 4` | Damage of the clod at levels 1, 2 and 3. |
| `reach` | `32` | Farthest shooter the clod reaches, in blocks. |

## Golemancy

Taming leading Golemancy makes the Clockwork Packmaster.

### Pack of Iron

First slot. Cooldown: 2 s.

Your golems count as pets: Alpha's buffs reach them inside its aura, they share your hits with Blood Bond, and the Beastmaster's Whistle sends them at a target or calls them back.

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

Second slot. No cooldown.

Click one of your iron golems with a saddle to ride it. It walks where you look, slower than a horse, Mounted Tactics' damage applies from its back, and it fights what you hit.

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
<video aria-label="First-person demonstration of Last Breath Home" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/3-last-breath-home.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Last Breath saves one of your pets, it is sent to your nearest golem's home instead of beside you, and Golem Mending heals it there.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healPerSecondByLevel` | `1, 2, 3` | Health healed each second at the home, at levels 1, 2 and 3. |
| `healSeconds` | `10` | Seconds the mending lasts. |
| `delayTicks` | `3` | Ticks after the save the pet is sent, so it lands after Last Breath's own recall. |

## Herbalism

Taming leading Herbalism makes the Verdant Packmaster.

### Pasture Watch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pasture Watch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/1-pasture-watch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Each of your sitting pets runs a small Wildgrowth pulse of its own around it, and no pet of yours tramples farmland. Sit a wolf in each field to keep it growing.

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
<video aria-label="First-person demonstration of Reaping Ride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/2-reaping-ride.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Riding one of your mounts across ripe crops harvests and replants them as you pass, with Harvest & Replant doing the work from the saddle. From level 2 the harvest goes into your inventory with Hoe Drop to Inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 2, 3` | Width of the harvested row at levels 1, 2 and 3, in blocks. |
| `inventoryLevel` | `2` | Ability level from which the harvest goes into your inventory with Hoe Drop to Inventory. |

### Pet Rations

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Rations" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/3-pet-rations.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A pet of yours that gets hurt eats a crop from your inventory, and Tame Regeneration heals it twice as much from that hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petGapMillisByLevel` | `10000, 8000, 6000` | Time before the same pet eats again, at levels 1, 2 and 3, in milliseconds. |
| `reach` | `24` | Farthest a hurt pet can be from you to eat, in blocks. |

## Hunter

Taming leading Hunter makes the Feral Packmaster.

### Hound's Quarry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hound&#x27;s Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/1-hounds-quarry.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A bite from your pet that leaves a mob badly wounded starts your Stalker's Trail blood trail on it, and a kill your pet makes can roll your trophies as a precise kill.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `woundShareByLevel` | `0.4, 0.5, 0.5` | Health share at or below which a pet's bite starts the blood trail, at levels 1, 2 and 3. |
| `trophyRollByLevel` | `0.33, 0.66, 1` | Chance a pet's kill rolls your trophies as a precise kill, at levels 1, 2 and 3. |

### Long Fetch

Second slot. No cooldown.

Fetch wolves also go after the drops of mobs you killed far away, such as with a bow, and bring them back to you.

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
<video aria-label="First-person demonstration of Wounded Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/3-wounded-pack.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Last Breath saves one of your pets, Adrenaline fires for you as if you were at half health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `millisByLevel` | `6000, 8000, 10000` | How long the Adrenaline lasts at levels 1, 2 and 3, in milliseconds. |
| `healthShare` | `0.5` | Health share the Adrenaline counts you at. |

## Kinetics

Taming leading Kinetics makes the Kinetic Packmaster.

### Bouncing Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bouncing Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/1-bouncing-pack.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your pets bounce like Rubber Soul and take less fall damage. A pet that pounces from 3 or more blocks up hits like a small mace smash.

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
<video aria-label="First-person demonstration of Catapult Recall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/2-catapult-recall.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Beast Recall reaches farther, and the pet lands beside you with a small Windburst that clears mobs away from you.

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
<video aria-label="First-person demonstration of Lunging Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/3-lunging-guard.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your pets intercept shots with Guardian Instinct from farther away, dashing in as Lunge Conductor dashes.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraReachByLevel` | `2, 3, 4` | Blocks added to Guardian Instinct's reach at levels 1, 2 and 3. |
| `dashStrength` | `1.4` | Strength of the pet's dash toward you. |
| `gapMillis` | `1000` | Time between two far intercepts, in milliseconds. |

## Nether

Taming leading Nether makes the Infernal Packmaster.

### Hoglin Tamer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hoglin Tamer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-nether/1-hoglin-tamer.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Wild Empathy works on hoglins with crimson fungus. A bonded hoglin follows you and fights what hurts you or what you hit.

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

Second slot. No cooldown.

Your idle wolves wade into lava for a dropped item and bring it back, safe from the heat while they do. An item they go for does not burn.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `4, 6, 8` | Reach of the fetch at levels 1, 2 and 3, in blocks. |
| `wolfRadius` | `16` | Radius around you searched for idle wolves, in blocks. |
| `maxWolves` | `2` | Most wolves sent each second. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `20000` | Longest one trip may take before it is given up, in milliseconds. |

### Pack Harvest

Third slot. No cooldown.

Wither skeletons your pets kill count as yours for Wither Harvest, so the pack brings home bones, coal and skulls.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Wither Harvest bonus bones, coal and skull chance at levels 1, 2 and 3. |

## Pickaxes

Taming leading Pickaxes makes the Deep Packmaster.

### Stonebacked Pets

First slot. No cooldown.

Tame Regeneration heals your pets more while they stand on stone or deepslate. At level 3 every pet of yours below Y 40 has Resistance I.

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
<video aria-label="First-person demonstration of Cave Warning" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-pickaxe/2-cave-warning.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While you mine, your nearest wolf growls when a creeper comes close, and the creeper glows for you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | How close a creeper comes before the warning, at levels 1, 2 and 3, in blocks. |
| `miningMillis` | `10000` | How long after breaking a block with a pickaxe you count as mining, in milliseconds. |
| `wolfRadius` | `16` | Farthest the warning wolf can be from you, in blocks. |
| `rewarnMillis` | `10000` | Time before the same creeper is warned about again, in milliseconds. |
| `glowTicks` | `80` | Ticks the creeper glows for you. |

### Den Strength

Third slot. No cooldown.

When one of your pets lands a kill below ground, you gain a Stone Skin stack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxStacksByLevel` | `2, 3, 4` | Most Stone Skin stacks pet kills build at levels 1, 2 and 3. |
| `stacksPerTier` | `2` | Stacks that make one Resistance tier. |
| `stackMillis` | `8000` | How long stacks last without another pet kill, in milliseconds. |
| `effectTicks` | `100` | Ticks the Resistance lasts after each pet kill. |
| `belowY` | `50` | Height below which a kill counts as below ground. |

## Ranged

Taming leading Ranged makes the Far-Sighted Packmaster.

### Llama Artillery

First slot. No cooldown.

Your llamas spit at whatever you shoot or whatever hurts you. The spit carries your Pinning Shot, plus Floaters at level 3.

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
<video aria-label="First-person demonstration of Arrow Hounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/2-arrow-hounds.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Idle wolves fetch your arrows that missed and bring them back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `12, 16, 24` | Reach of the fetch at levels 1, 2 and 3, in blocks. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `15000` | Longest one trip may take before it is given up, in milliseconds. |
| `maxTrips` | `3` | Most trips running for one player at a time. |

### Pack Volley

Third slot. No cooldown.

Each kill your pets land makes your next arrows pierce one more mob.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arrowsByLevel` | `1, 2, 3` | Arrows charged by one pet kill at levels 1, 2 and 3; a new kill refills, it does not add. |

## Rift

Taming leading Rift makes the Rifted Packmaster.

### Blinking Pets

First slot. No cooldown.

Your pets blink to reach a target or catch up with you, and arrive with Rift Resistance.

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
<video aria-label="First-person demonstration of Void Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/2-void-fetch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Drops near you that your wolves fetch go straight into your ender chest instead of being carried back.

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
<video aria-label="First-person demonstration of Gate Home" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/3-gate-home.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A pet Last Breath saves is sent to the spot your bound Rift Gate eye points at instead of beside you, out of the fight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petGapMillisByLevel` | `300000, 180000, 120000` | Time before the same pet is sent home again, at levels 1, 2 and 3, in milliseconds. |
| `delayTicks` | `3` | Ticks after the save the pet is sent, so it lands after Last Breath's own recall. |

## Seaborne

Taming leading Seaborne makes the Tidal Packmaster.

### Sea Legs

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sea Legs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/1-sea-legs.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your horse type mounts swim well and never throw you in deep water. From level 2 your pets breathe underwater, and at level 3 they heal with Brine Skin's regeneration in water.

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
<video aria-label="First-person demonstration of Tide Empathy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/2-tide-empathy.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Wild Empathy also bonds axolotls with a bucket of tropical fish and turtles with seagrass. They follow you in water.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.3, 0.5, 0.7` | Chance one feeding bonds the creature at levels 1, 2 and 3. |
| `followRadius` | `32` | Radius around you in which bonded creatures follow, in blocks. |
| `followGap` | `6` | Distance from you past which a bonded creature walks back, in blocks. |
| `followSpeed` | `1.2` | Walking speed of a following creature. |

### Drowned Glory

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drowned Glory" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/3-drowned-glory.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When one of your pets lands a kill in water, you gain Dolphin's Grace and Conduit Power.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `100, 160, 240` | Duration of both effects at levels 1, 2 and 3, in ticks. |

## Stealth

Taming leading Stealth makes the Silent Packmaster.

### Flanking Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flanking Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/1-flanking-pack.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A mob your pet bites loses you for a moment, so your next hit on it lands as an Assassinate opening.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `openMillisByLevel` | `1000, 2000, 3000` | How long after a bite your hit counts as unseen, at levels 1, 2 and 3, in milliseconds. |
| `targetGapMillisByLevel` | `8000, 6000, 4000` | Time before the same mob can be flanked again, at levels 1, 2 and 3, in milliseconds. |

### Cutpurse Hound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cutpurse Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/2-cutpurse-hound.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A pet's first bite on a pillager, vindicator or piglin can roll Cutpurse's steal, and the pet brings what it took back to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.5, 0.75, 1` | Chance the first bite steals, at levels 1, 2 and 3. |
| `lootQuality` | `1` | Loot quality of the steal, as Cutpurse rolls it. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `20000` | Longest one trip may take before it is given up, in milliseconds. |

### Covering Smoke

<div class="adapt-demo">
<video aria-label="First-person demonstration of Covering Smoke" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/3-covering-smoke.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

When one of your pets takes an arrow for you with Guardian Instinct, it bursts into a Smoke Pellet cloud and you slip from sight inside it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cloudTicksByLevel` | `40, 60, 80` | Ticks you stay hidden at levels 1, 2 and 3. |
| `loseRadius` | `16` | Radius in which mobs hunting you lose track of you, in blocks. |

## Swords

Taming leading Swords makes the Bladed Packmaster.

### Blade Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blade Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/1-blade-pack.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your pets' bites carry Hamstring and Executioner's Edge: fleeing targets are slowed and wounded ones take extra damage.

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
<video aria-label="First-person demonstration of Flowing Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/2-flowing-pack.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your Blade Flow stacks also flow into your pets nearby: each stack makes their bites hit harder.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 10, 12` | Radius around you in which pets share your flow at levels 1, 2 and 3, in blocks. |
| `stackShareByLevel` | `0.5, 0.75, 1` | Share of your stacks the pets get at levels 1, 2 and 3. |
| `bonusPerStack` | `0.06` | Extra bite damage per shared stack. 0.06 is 6%. |

### Whetted Fangs

<div class="adapt-demo">
<video aria-label="First-person demonstration of Whetted Fangs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/3-whetted-fangs.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak-right-click a grindstone with a bone to sharpen your pets for ten minutes, as Whetstone Ritual sharpens a sword, paid in levels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `1, 2, 3` | Bite damage added at levels 1, 2 and 3. |
| `levelCostByLevel` | `3, 4, 5` | Experience levels the sharpening costs at levels 1, 2 and 3. |
| `sharpTicks` | `12000` | How long the sharpening lasts, in ticks. |
| `radius` | `24` | Radius around you in which pets are sharpened, in blocks. |

## TragOul

Taming leading TragOul makes the Sanguine Packmaster.

### Pack Carrion

First slot. No cooldown.

A kill by one of your pets sets off Corpse Explosion at the corpse, and the pet heals for part of what the blast deals.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blastShareByLevel` | `0.5, 0.75, 1` | Share of your Corpse Explosion damage at levels 1, 2 and 3. |
| `healShareByLevel` | `0.5, 0.75, 1` | Share of the blast's damage the pet heals at levels 1, 2 and 3. |

### Bone Collar

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Collar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/2-bone-collar.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A pet that dies with Last Breath spent rises as one of your Skeletal Servants for a short while, still fighting at your side.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `riseTicksByLevel` | `600, 900, 1200` | Ticks the risen servant lasts at levels 1, 2 and 3. |
| `petGapMillis` | `600000` | Time before the same pet can rise again, in milliseconds. |

### Frailty Bite

<div class="adapt-demo">
<video aria-label="First-person demonstration of Frailty Bite" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/3-frailty-bite.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your pets' bites carry Curse of Frailty, so what they bite is weakened just as an attacker of yours would be. At level 3 it is slowed too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `weaknessTicksByLevel` | `40, 60, 80` | Weakness ticks a bite gives at levels 1, 2 and 3. |
| `slownessLevel` | `3` | Ability level from which bites also give Slowness. |

## Unarmed

Taming leading Unarmed makes the Iron-Fisted Packmaster.

### Brawling Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brawling Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/1-brawling-pack.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your pets' bites can disarm what they bite. From level 2 they press a Pressure Point, and at level 3 each pet builds its own Combo Chain on its target.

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
<video aria-label="First-person demonstration of Shared Stillness" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/2-shared-stillness.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While you meditate, your pets nearby gain absorption with you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your absorption your pets gain at levels 1, 2 and 3. |
| `radius` | `8` | Radius around you in which pets share it, in blocks. |
| `holdTicks` | `60` | Ticks each refresh of the pets' absorption lasts. |

### Avenged Pet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Avenged Pet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/3-avenged-pet.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Last Breath saves one of your pets, your next bare hand hit within 5 seconds is a Sucker Punch at extra damage.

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

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Taming upgrades](/adapt/upgrades/taming). Skill: [Taming](/adapt/31-skill-taming).
