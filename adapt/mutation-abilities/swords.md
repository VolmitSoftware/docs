---
title: "Mutation Abilities - Swords"
description: "The abilities of every mutation Swords leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) Swords leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When Swords is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/swords/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/swords/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

Swords leading Agility makes the Fleet Duelist.

### Sky Duel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sky Duel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/1-sky-duel.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sword hits while airborne stop your fall for a moment. A sword kill in the air refills your Skyrunner charges, so a fight can stay off the ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hoverTicksByLevel` | `4, 6, 8` | Ticks one hit holds you in the air at levels 1, 2 and 3. |
| `hoversByLevel` | `2, 3, 4` | Hovers per airtime at levels 1, 2 and 3. |

### Rising Lunge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rising Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/2-rising-lunge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 14 s, 11 s, 8 s at levels 1, 2 and 3.

A Lunge Strike landed in the air while you have Super Jump goes up as well as forward, and the creature you hit is lifted with you for a follow-up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `14000, 11000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `liftBlocksByLevel` | `2, 3, 4` | Blocks you and the target rise at levels 1, 2 and 3. |

### Focused Plating

<div class="adapt-demo">
<video aria-label="First-person demonstration of Focused Plating" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/3-focused-plating.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While Duelist's Focus holds, your Armor-Up armor stops draining. The armor you ran in with stays until the duel ends.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxArmorByLevel` | `2, 3, 4` | Most Armor-Up armor held through a duel, at levels 1, 2 and 3. |
| `checkTicks` | `10` | Ticks between checks that top the held armor up and see whether the duel ended. |

## Architect

Swords leading Architect makes the Stonewrought Duelist.

### Clearing Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clearing Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/1-clearing-cut.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 s, 0.75 s, 0.5 s at levels 1, 2 and 3.

Machete's swing also cuts down your own recent placements in its reach, scaffolding and glass included, and gives them back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 750, 500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `placementsByLevel` | `8, 16, 24` | Most placements one swing cuts at levels 1, 2 and 3. |
| `freshMillis` | `120000` | How long a placement counts as recent, in milliseconds. |
| `maxTracked` | `256` | Most recent placements remembered per player. |

### Brick Parry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brick Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/2-brick-parry.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s, 6 s, 5 s at levels 1, 2 and 3.

Placing a block between you and an attacker just as it swings takes the hit as a block and arms your Riposte Window.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `300, 400, 500` | Milliseconds before a swing lands in which the placement counts, at levels 1, 2 and 3. |

### Stonecutter Hone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stonecutter Hone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/3-stonecutter-hone.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and use your sword on the air while you carry a stonecutter to do Whetstone Ritual anywhere, for one extra level. The sharpening lasts longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `longerByLevel` | `0, 0.25, 0.5` | How much longer a stonecutter sharpening lasts than the ritual's own at levels 1, 2 and 3. |
| `xpLevelCost` | `2` | Experience levels the ritual costs; Whetstone Ritual's default cost. |
| `extraXpLevels` | `1` | Experience levels a stonecutter sharpening costs on top of the ritual's. |
| `durabilityCost` | `15` | Sword durability one sharpening costs; Whetstone Ritual's default cost. |
| `ritualCooldownMillis` | `60000` | Time before the next sharpening of any kind, in milliseconds; Whetstone Ritual's default delay. |

## Axes

Swords leading Axes makes the Cleaving Duelist.

### Guardbreaker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Guardbreaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/1-guardbreaker-lunge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 16 s, 12 s, 10 s at levels 1, 2 and 3.

A Lunge Strike into a raised shield splits it as an axe would, disabling it, and your Riposte Window opens at once for the follow-up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `16000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `disableMillisByLevel` | `3000, 4000, 5000` | How long a split shield stays disabled at levels 1, 2 and 3, in milliseconds. |

### Jungle Path

<div class="adapt-demo">
<video aria-label="First-person demonstration of Jungle Path" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/2-jungle-path.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1.5 s, 1.25 s, 1 s at levels 1, 2 and 3.

Machete swings chain through connected leaves and put them in your inventory, so a sword clears a jungle path as fast as an axe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1250, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `leavesByLevel` | `8, 16, 24` | Most leaves one swing cuts at levels 1, 2 and 3. |
| `reach` | `8` | Farthest a chained leaf may be from you, in blocks. |

### Hewn Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hewn Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/3-hewn-guard.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sword kills add a Bark Hide stack, as if you had chopped a log. A fight against a group leaves you wrapped in absorption.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxStacksByLevel` | `2, 3, 4` | Most Bark Hide stacks sword kills build, at levels 1, 2 and 3; Bark Hide's own cap still holds. |

## Blocking

Swords leading Blocking makes the Shielded Duelist.

### Deflecting Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deflecting Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/1-deflecting-edge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3.

Swing a sword at an arrow as it reaches you and the blade sends it back at the shooter, no shield needed. Tridents work from level 2 and fireballs at level 3.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reach` | `4` | Blocks from your eyes a projectile can be cut at. |
| `swingWindowMillis` | `250` | Milliseconds after a swing in which a projectile that hits you is still sent back. |
| `tridentLevel` | `2` | Level from which tridents can be sent back. |
| `fireballLevel` | `3` | Level from which fireballs can be sent back. |
| `speedFactor` | `0.8` | Share of the incoming speed the projectile keeps on the way back. |
| `minimumSpeed` | `1.2` | Slowest speed a sent back projectile flies at, in blocks per tick. |

### Riposte Bash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Riposte Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/2-riposte-bash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

The sword hit that spends a Riposte Window also throws back the other mobs around you, as Bulwark Bash does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 3, 4` | Blocks around you the shove reaches at levels 1, 2 and 3. |
| `knockback` | `0.9` | Horizontal push of the shove. |
| `upwardKnockback` | `0.3` | Upward push of the shove. |
| `stunTicks` | `20` | Ticks of Slowness I on each shoved mob. |
| `maxTargets` | `8` | Most mobs one shove throws back. |

### Crescent Mend

<div class="adapt-demo">
<video aria-label="First-person demonstration of Crescent Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/3-crescent-mend.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sword kills repair the shield in your off hand and shorten its cooldown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairByLevel` | `5, 10, 15` | Shield durability repaired per kill at levels 1, 2 and 3. |
| `cooldownCutMillisByLevel` | `1000, 2000, 3000` | Shield cooldown taken off per kill at levels 1, 2 and 3, in milliseconds. |

## Brewing

Swords leading Brewing makes the Distilled Duelist.

### Coated Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Coated Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/1-coated-edge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

With a harmful potion in your off hand, each sword hit lands part of its effects on the target. The potion is used up after a few hits.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durationShareByLevel` | `0.1, 0.15, 0.2` | Share of each effect's duration one hit lands at levels 1, 2 and 3. |
| `hitsPerPotion` | `5` | Hits one potion coats before it is used up. |
| `minimumTicks` | `20` | Shortest effect one coated hit lands, in ticks. |

### Duelist's Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Duelist&#x27;s Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/2-duelists-draught.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While Duelist's Focus holds, your beneficial potion effects stop running down.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdMillisByLevel` | `10000, 20000, 30000` | Most time potion effects are held in one duel, at levels 1, 2 and 3, in milliseconds. |
| `checkTicks` | `20` | Ticks between the checks that give held effects their time back. |

### Herb Cutter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Herb Cutter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/3-herb-cutter.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1.5 s, 1.25 s, 1 s at levels 1, 2 and 3.

Machete cuts turn up brewing ingredients: cobwebs can give a spider eye, sugar cane sugar, and melon stems glistering slices.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1250, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.05, 0.1, 0.15` | Chance per cut plant to turn up an ingredient at levels 1, 2 and 3. |
| `maxPlantsPerSwing` | `8` | Most cobwebs, canes and stems one swing cuts. |

## Chronos

Swords leading Chronos makes the Timeless Duelist.

### Stolen Second

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stolen Second" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/1-stolen-second.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s, 4.5 s, 3 s at levels 1, 2 and 3.

A critical sword hit spends stored time from a chrono bottle you carry and winds your next swing up at once, so it lands fully charged.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 4500, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spentSeconds` | `2` | Stored seconds one use takes from a chrono bottle. |
| `attackSpeedSurge` | `9` | Attack speed added, as a multiple of your base, until your next sword hit. |
| `surgeTicks` | `60` | Most ticks the swing surge waits for your next sword hit. |

### Rooting Hamstring

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rooting Hamstring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/2-rooting-hamstring.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Hamstring slows stack up on one target. Enough of them root it in place.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsByLevel` | `3, 3, 2` | Hamstring hits on one target that root it at levels 1, 2 and 3. |
| `rootMillisByLevel` | `1000, 1500, 2000` | How long the root holds at levels 1, 2 and 3, in milliseconds. |
| `stackMillis` | `6000` | How long one hamstring stack lasts without another, in milliseconds. |
| `rootAmplifier` | `6` | Slowness amplifier of the root; 6 is Slowness VII. |
| `maxTracked` | `128` | Most targets carrying stacks at once across all players. |

### Read the Duel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Read the Duel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/3-read-the-duel.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

With Deja Vu, in a duel you remember your foe's attacks twice as long, and the same attack from it hurts less each time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `memoryMillis` | `16000` | How long a foe's attack is remembered, in milliseconds; twice Deja Vu's own memory. |
| `weakerPerRepeatByLevel` | `0.1, 0.15, 0.2` | How much weaker each repeat of the same attack is, at levels 1, 2 and 3. |
| `maxRepeats` | `3` | Most repeats that add up; later repeats stay at this many. |

## Crafting

Swords leading Crafting makes the Forged Duelist.

### Strip the Fallen

<div class="adapt-demo">
<video aria-label="First-person demonstration of Strip the Fallen" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-crafting/1-strip-the-fallen.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A sword kill on a mob in armor can break one of its pieces down into your inventory, at Deconstruction's half return.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.15, 0.3, 0.5` | Chance a sword kill on an armored mob breaks a piece down, at levels 1, 2 and 3. |

### Weaver's Machete

<div class="adapt-demo">
<video aria-label="First-person demonstration of Weaver&#x27;s Machete" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-crafting/2-weavers-machete.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1.5 s, 1.25 s, 1 s at levels 1, 2 and 3.

Plants you cut with Machete add up to crafting stock: sticks from bushes and saplings, string from vines, straight into your inventory. Cobwebs always give string.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1250, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `plantsPerItemByLevel` | `16, 12, 8` | Plants cut for one stick or string at levels 1, 2 and 3. |
| `maxPlantsPerSwing` | `16` | Most plants one swing cuts. |

### Headsman's Due

<div class="adapt-demo">
<video aria-label="First-person demonstration of Headsman&#x27;s Due" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-crafting/3-headsmans-due.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

An Executioner's Edge kill on a skeleton, zombie or creeper can drop its head.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.05, 0.1, 0.15` | Chance an Executioner's Edge kill drops the head, at levels 1, 2 and 3. |

## Discovery

Swords leading Discovery makes the Wayfaring Duelist.

### Storied Blade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Storied Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-discovery/1-storied-blade.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

An Heirloom Edge sword remembers the species it has killed. The first kill of a new one banks extra heirloom damage and a larger Field Notes bonus.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `1.5, 2, 2.5` | Size of a new species' heirloom bank and Field Notes bonus, as a multiple of a normal one, at levels 1, 2 and 3. |
| `fieldNotesBonus` | `0.15` | Field Notes damage bonus one normal kill banks against a species; new species add the multiple above it. |

### Ruin Whetstone

Second slot. No cooldown.

Whetstone Ritual at a grindstone inside a generated structure sharpens one step higher than at home and lasts longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durationMillisByLevel` | `60000, 120000, 180000` | How long a ruin sharpening lasts at levels 1, 2 and 3, in milliseconds; never shorter than the ritual's own. |

### Duel Notes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Duel Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-discovery/3-duel-notes.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

In a duel your sword hits show the foe's health, and after a few hits on it your sword ignores part of its armor.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsByLevel` | `4, 3, 2` | Sword hits on the duel foe before its armor is pierced, at levels 1, 2 and 3. |
| `pierceByLevel` | `0.1, 0.15, 0.2` | Share of the foe's armor ignored once pierced, at levels 1, 2 and 3. |
| `resetMillis` | `5000` | Milliseconds without a hit after which the hit count starts over. |

## Enchanting

Swords leading Enchanting makes the Runic Duelist.

### Stolen Runes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stolen Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-enchanting/1-stolen-runes.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A sword hit on a creature in enchanted gear strips one level from its best enchantment for a while and lends that level to your sword.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `loanMillisByLevel` | `6000, 8000, 10000` | How long the level stays stripped and lent at levels 1, 2 and 3, in milliseconds. |
| `targetCooldownMillisByLevel` | `12000, 10000, 8000` | Time before the same creature can be robbed again at levels 1, 2 and 3, in milliseconds. |

### Lapis Hone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lapis Hone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-enchanting/2-lapis-hone.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

With lapis lazuli in your off hand, Whetstone Ritual is paid in lapis instead of experience levels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lapisPerLevelByLevel` | `3, 2, 1` | Lapis paid for each experience level of the ritual's cost at levels 1, 2 and 3. |
| `xpLevelCost` | `2` | Experience levels the ritual costs; Whetstone Ritual's default cost. |
| `durabilityCost` | `15` | Sword durability one sharpening costs; Whetstone Ritual's default cost. |
| `ritualCooldownMillis` | `60000` | Time before the next sharpening of any kind, in milliseconds; Whetstone Ritual's default delay. |

### Flowing Script

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flowing Script" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-enchanting/3-flowing-script.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When a Blade Flow run ends without you being hit, its stacks pour into the enchanted book in your off hand as Echo of Knowledge charge.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerStackByLevel` | `1, 2, 3` | Echo of Knowledge charge per flow stack, at levels 1, 2 and 3. |
| `chargeThreshold` | `120` | Charge needed to raise one enchantment a level; match Echo of Knowledge. |
| `flowWindowMillis` | `4500` | Milliseconds a flow run lasts after the last hit; match Tempest Flow's window. |

## Excavation

Swords leading Excavation makes the Earthen Duelist.

### Trench Machete

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trench Machete" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/1-trench-machete.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1.5 s, 1.25 s, 1 s at levels 1, 2 and 3.

Machete's sweep also digs grass, dirt, sand and gravel in its reach, and the blocks go to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1250, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `4, 8, 12` | Most soft blocks one swing digs at levels 1, 2 and 3. |

### Graveside Kill

<div class="adapt-demo">
<video aria-label="First-person demonstration of Graveside Kill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/2-graveside-kill.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A sword kill on dirt, sand or gravel can open a small grave where the body fell. Dig it with a shovel in time for a Treasure Hunter roll.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.2, 0.35, 0.5` | Chance a sword kill on soft ground opens a grave, at levels 1, 2 and 3. |
| `graveMillis` | `30000` | How long a grave stays open for your shovel, in milliseconds. |

### Ground Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ground Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/3-ground-riposte.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A riposte throws the attacker back and slows it, as Earth Mover does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `throwBlocksByLevel` | `2, 3, 4` | About how many blocks the attacker is thrown at levels 1, 2 and 3. |
| `speedPerBlock` | `0.35` | Push speed for each block of throw. |
| `lift` | `0.35` | Upward lift of the throw. |
| `slowMillisByLevel` | `1000, 2000, 3000` | How long the attacker is slowed at levels 1, 2 and 3, in milliseconds. |
| `slowAmplifier` | `1` | Slowness amplifier; 0 is Slowness I. |

## Golemancy

Swords leading Golemancy makes the Clockwork Duelist.

### Second Duel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Second Duel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/1-second-duel.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Mobs fighting one of your golems close by do not count against Duelist's Focus, so your golems hold the crowd while you take one enemy at a time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRadiusByLevel` | `4, 6, 8` | Blocks between a mob and the golem it fights for the mob to be left out of the duel count, at levels 1, 2 and 3. |
| `defenceLevel` | `3` | Lowest level at which the widened duel also gives Duelist's Focus's damage reduction. |

### Shared Crescent

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Crescent" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/2-shared-crescent.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A sword kill gives your nearest golem a share of the Crescent Guard absorption you get.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Crescent Guard absorption the golem gets, at levels 1, 2 and 3. |
| `radius` | `12` | How far from you a golem may stand to get the share, in blocks. |

### Paired Lunge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Paired Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/3-paired-lunge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

A Lunge Strike at a creature one of your golems is fighting has the golem strike it in the same moment, with its full attack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRadiusByLevel` | `4, 6, 8` | Blocks from the target your golems can be at levels 1, 2 and 3. |
| `maxGolems` | `3` | Most golems that strike with one lunge. |
| `fallbackAttack` | `7` | Attack damage for a golem with no attack attribute. |

## Herbalism

Swords leading Herbalism makes the Verdant Duelist.

### Reaping Machete

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reaping Machete" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-herbalism/1-reaping-machete.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1.5 s, 1.25 s, 1 s at levels 1, 2 and 3.

Machete swings also reap fully grown crops in their reach and replant them. The harvest goes to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1250, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `replantChanceByLevel` | `0.5, 0.75, 1` | Share of reaped crops planted again at levels 1, 2 and 3. |
| `maxCropsPerSwing` | `16` | Most crops one swing reaps. |

### Flower Oil

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flower Oil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-herbalism/2-flower-oil.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Whetstone Ritual with a flower in your off hand oils the edge: a wither rose adds Wither and lily of the valley Poison to your hits, and an oxeye daisy gives you Regeneration on kills.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `effectMillisByLevel` | `3000, 4000, 5000` | How long the oil's effect lasts at levels 1, 2 and 3, in milliseconds. |
| `oilMillisByLevel` | `300000, 600000, 900000` | How long the oil stays on the sword at levels 1, 2 and 3, in milliseconds. |

### Fed Furrows

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fed Furrows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-herbalism/3-fed-furrows.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A sword kill on grass or farmland feeds the ground: crops around the body grow a stage, as if bone mealed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | Radius around the body in which crops grow, in blocks, at levels 1, 2 and 3. |
| `maxCrops` | `48` | Most crops one kill grows. |

## Hunter

Swords leading Hunter makes the Feral Duelist.

### Bleeding Track

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bleeding Track" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/1-bleeding-track.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A target your Witherblade keeps bleeding leaves you a blood trail at any health. Sword hits from behind on a trailed target deal more.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.15, 0.25, 0.4` | Extra sword damage from behind on a trailed target at levels 1, 2 and 3. |
| `trailMillis` | `10000` | How long a bleed's blood trail lasts, in milliseconds. |
| `trailRange` | `32` | Blocks within which you see a trail. |
| `maxTrails` | `32` | Most trails kept at once across all players. |
| `trailThickness` | `0.06` | Thickness of each trail segment. |
| `trailSegmentTicks` | `30` | How long each trail segment stays, in ticks. |

### Trophy Edge

Second slot. No cooldown.

A sword kill on a creature carrying enough Predator Focus stacks counts as clean for Trophy Skinner, sneaking or not.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksNeededByLevel` | `5, 4, 3` | Predator Focus stacks on the creature needed for the kill to count as clean, at levels 1, 2 and 3. |
| `decayMillis` | `3500` | Milliseconds after a hit before the focus on that creature lapses; match Apex Predator's decay. |
| `bigGameStep` | `2` | Focus stacks a hit on a large or boss creature adds; match Apex Predator. |

### Riposte Focus

<div class="adapt-demo">
<video aria-label="First-person demonstration of Riposte Focus" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/3-riposte-focus.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A riposte fills your Predator Focus on that attacker at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fillByLevel` | `0.5, 0.75, 1` | Share of the focus stack cap the riposte fills at levels 1, 2 and 3. |

## Kinetics

Swords leading Kinetics makes the Kinetic Duelist.

### Plunging Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Plunging Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/1-plunging-cut.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Crimson Cyclone slash at the end of a Moon Jump or a Terminal Toggle dive adds the distance you fell to its damage, as a mace smash does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxBonusByLevel` | `3, 5, 8` | Most extra damage from the fall at levels 1, 2 and 3. |
| `damagePerBlock` | `1` | Extra damage per block fallen. |
| `minFallBlocks` | `1.5` | Shortest fall in blocks that counts. |

### Duelist's Space

<div class="adapt-demo">
<video aria-label="First-person demonstration of Duelist&#x27;s Space" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/2-duelists-space.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

In a duel, a foe that strikes you from within 2 blocks is shoved back out, and your next sword hit on it lands harder.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spaceBlocks` | `2` | Blocks from you inside which the duel foe's strike shoves it back out. |
| `shoveForce` | `0.8` | Push given to the shoved foe. |
| `bonusByLevel` | `0.2, 0.3, 0.4` | Extra damage of your next sword hit on the shoved foe, at levels 1, 2 and 3. |
| `bonusWindowMillis` | `3000` | Milliseconds after the shove in which your next sword hit gets the bonus. |

### Wind Cutter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wind Cutter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/3-wind-cutter.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s.

A sword swing at the top of a Moon Jump throws a gust, a small Windburst that pushes the creatures around you away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 8000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pushBlocksByLevel` | `2, 3, 4` | Blocks the gust pushes creatures at levels 1, 2 and 3. |
| `speedPerBlock` | `0.3` | Push speed per block of push. |
| `lift` | `0.3` | Upward speed of the push. |
| `radius` | `4` | Blocks around you the gust reaches. |
| `apexSpeed` | `0.12` | Most vertical speed that still counts as the top of the jump. |
| `maxPushed` | `12` | Most creatures one gust pushes. |

## Nether

Swords leading Nether makes the Infernal Duelist.

### Cinder Cyclone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cinder Cyclone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/1-cinder-cyclone.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

The Crimson Cyclone slash leaves the ground around its target burning for a moment. Your own cinders never burn you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `burnMillisByLevel` | `1000, 2000, 3000` | How long the ground burns at levels 1, 2 and 3, in milliseconds. |
| `maxCinders` | `12` | Most fire blocks one slash lights. |

### Blaze Heirloom

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blaze Heirloom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/2-blaze-heirloom.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

An Heirloom Edge sword that has killed enough blazes takes on their fire, and its hits set targets alight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blazeKillsByLevel` | `25, 20, 15` | Blaze kills an heirloom sword needs before it burns, at levels 1, 2 and 3. |
| `igniteTicksByLevel` | `40, 60, 80` | How long a hit sets the target burning, in ticks, at levels 1, 2 and 3. |

### Lava Lunge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/3-lava-lunge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A Lunge Strike over lava carries you across with a long stride and Fire Resistance, and your boots touch down on the far side.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lavaBlocksByLevel` | `3, 4, 5` | Widest strip of lava the lunge crosses at levels 1, 2 and 3, in blocks. |
| `strideSpeedPerBlock` | `0.22` | Forward speed per block of distance to the far bank. |
| `maxStrideSpeed` | `1.6` | Most forward speed of the stride. |
| `strideLift` | `0.42` | Upward speed of the stride. |
| `fireResistanceTicks` | `60` | Fire Resistance given for the crossing, in ticks. |
| `landingTicksBase` | `10` | Ticks before a short stride is set down on the far bank. |
| `landingTicksPerBlock` | `2` | Ticks added per block of distance before the stride is set down. |

## Pickaxes

Swords leading Pickaxes makes the Deep Duelist.

### Stone Splitter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Splitter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/1-stone-splitter.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A sprinting sword swing into natural stone breaks a 1 by 2 hole with the pickaxe on your hotbar, and you lunge through it. The pickaxe pays the durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `1, 2, 3` | Blocks deep the hole goes at levels 1, 2 and 3. |
| `durabilityPerBlock` | `1` | Pickaxe durability spent per block broken. |
| `throughSurge` | `0.8` | Forward push through the hole. |

### Deep Kill

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Kill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/2-deep-kill.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Killing with a sword below sea level adds Stone Skin stacks, as stone breaks do.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksPerKillByLevel` | `1, 2, 3` | Stone Skin stacks one kill adds, at levels 1, 2 and 3. |
| `killsPerTier` | `4` | Stacks per resistance tier, as Stone Skin counts stone breaks. |
| `stackDurationMillis` | `6000` | How long the stacks last without a new kill, in milliseconds. |
| `effectDurationTicks` | `80` | How long each resistance refresh lasts, in ticks. |
| `maxTier` | `4` | Highest resistance tier the stacks reach; your Stone Skin level caps it too. |

### Whetted Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Whetted Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/3-whetted-pick.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Whetstone Ritual can sharpen a pickaxe too: each sharpness step makes you break blocks faster instead of hitting harder.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedPerStepByLevel` | `0.1, 0.15, 0.2` | Break speed added per sharpness step at levels 1, 2 and 3, as a share of your base speed. |
| `xpLevelCost` | `2` | Experience levels one pickaxe sharpening costs; Whetstone Ritual's default cost. |
| `durabilityCost` | `15` | Pickaxe durability one sharpening costs; Whetstone Ritual's default cost. |
| `ritualCooldownMillis` | `60000` | Time before the next sharpening of any kind, in milliseconds; Whetstone Ritual's default delay. |

## Ranged

Swords leading Ranged makes the Far-Sighted Duelist.

### Marked Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marked Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/1-marked-cut.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A sword hit locks the creature as Heartseeker's target, so your next arrows seek it without drawing on it first.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lockMillisByLevel` | `4000, 6000, 8000` | How long the sword lock lasts at levels 1, 2 and 3, in milliseconds. |

### Arrow Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrow Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/2-arrow-riposte.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Blocking a shot with your shield arms a riposte you spend with your bow: the next arrow you land gets Riposte Window's bonus.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `2000, 3000, 4000` | How long the bow riposte stays armed at levels 1, 2 and 3, in milliseconds. |

### Pulled Shafts

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pulled Shafts" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/3-pulled-shafts.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

An Executioner's Edge kill pulls the arrows you shot into the body back into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arrowsByLevel` | `1, 2, 3` | Most arrows one kill pulls back, at levels 1, 2 and 3. |
| `memoryMillis` | `60000` | How long an arrow you shot counts as stuck in a creature, in milliseconds. |

## Rift

Swords leading Rift makes the Rifted Duelist.

### Rift Lunge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/1-rift-lunge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A sprinting sword swing at a creature beyond your reach blinks you the rest of the way to it, and the swing lands on arrival.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blinkBlocksByLevel` | `5, 6, 8` | Blocks past your reach the blink covers at levels 1, 2 and 3. |
| `reach` | `3` | Your normal reach in blocks; only creatures beyond it pull the blink. |
| `standOff` | `1.2` | Blocks short of the target you arrive. |

### Killing Step

<div class="adapt-demo">
<video aria-label="First-person demonstration of Killing Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/2-killing-step.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s.

A sword kill readies a free blink for a few seconds. Sneak to blink the way you look, ready for the next target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `readyMillisByLevel` | `3000, 4000, 5000` | How long the free blink stays ready after a kill, in milliseconds, at levels 1, 2 and 3. |
| `blinkDistance` | `8` | Farthest the free blink carries you, in blocks. |
| `minDistance` | `2` | Shortest blink worth taking, in blocks. |

### Behind You

<div class="adapt-demo">
<video aria-label="First-person demonstration of Behind You" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/3-behind-you.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s.

A riposte hit blinks you behind the target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 8000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksBehindByLevel` | `2, 3, 4` | Blocks past the target you land at levels 1, 2 and 3. |

## Seaborne

Swords leading Seaborne makes the Tidal Duelist.

### Whirlpool Cyclone

First slot. No cooldown.

A Crimson Cyclone slash in water or rain drags nearby creatures in to you, and its bleed runs longer on wet targets.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pullRadiusByLevel` | `3, 4, 6` | Blocks around you creatures are dragged in from at levels 1, 2 and 3. |
| `bleedScaleByLevel` | `1.25, 1.5, 2` | How much longer the slash bleed runs on wet targets at levels 1, 2 and 3, as a multiple. |
| `slashBleedMillis` | `5000` | Length of Tempest Flow's slash bleed, in milliseconds; the extra bleed starts when it ends. |
| `bleedPerPulse` | `0.6` | Damage of each extra bleed pulse. |
| `pullSpeedPerBlock` | `0.25` | Pull speed per block of distance. |
| `maxPullSpeed` | `1.2` | Most pull speed. |
| `pullLift` | `0.2` | Upward speed given with the pull. |
| `maxPulled` | `12` | Most creatures one slash drags in. |

### Kelp Machete

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kelp Machete" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-seaborne/2-kelp-machete.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1.5 s, 1.25 s, 1 s at levels 1, 2 and 3.

Machete cuts kelp and seagrass underwater at a longer reach, and the kelp goes to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1250, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachMultiplierByLevel` | `1.5, 2, 2.5` | Machete's reach times this underwater, at levels 1, 2 and 3. |
| `maxPlantsPerSwing` | `24` | Most sea plants one swing cuts. |

### Brine Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brine Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-seaborne/3-brine-riposte.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A riposte hit while you are wet heals you, as Brine Skin would.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `1, 2, 3` | Health restored by a wet riposte at levels 1, 2 and 3; two points make one heart. |

## Stealth

Swords leading Stealth makes the Silent Duelist.

### Unseen Blade

First slot. Cooldown: 20 s.

A sword critical hit on a creature that cannot see you stops it healing and bleeds it hard. If it dies within 3 s, you vanish for 2 s, unless another mob is hunting you. 20 s cooldown.

| Key | Default | What it does |
|---|---|---|
| `bleedPerPulseAtFirstLevel` | `0.6` | Bleed damage per pulse at level 1. |
| `bleedPerPulseAtTopLevel` | `1` | Bleed damage per pulse at the top level. |
| `bleedMillis` | `3000` | How long the bleed lasts, in milliseconds. |
| `killWindowMillis` | `3000` | Time after the hit in which the target's death hides you, in milliseconds. |
| `vanishMillis` | `2000` | How long you vanish after the kill, in milliseconds. |
| `huntRadius` | `16` | Reach in blocks within which another mob targeting you stops the vanish, and mobs lose you. |
| `cooldownMillis` | `20000` | Cooldown after a strike, in milliseconds. |

### Hamstring Fade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hamstring Fade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/2-hamstring-fade.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A mob you have hamstrung loses you once you sneak far enough from it, even if it was hunting you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `4, 3, 2` | Blocks you must sneak away from a hamstrung mob at levels 1, 2 and 3. |
| `maxMarks` | `128` | Most hamstrung mobs remembered at once across all players. |

### Blind Side

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blind Side" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/3-blind-side.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Executioner's Edge takes a creature that has not seen you at a higher share of its health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraThresholdByLevel` | `0.1, 0.15, 0.2` | Share of max health added to the finishing threshold at levels 1, 2 and 3. |
| `executionThreshold` | `0.3` | Executioner's Edge's own finishing threshold as a share of max health; keep it at Duelist's Verdict's value. |

## Taming

Swords leading Taming makes the Wild Duelist.

### Blood Scent

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Scent" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/1-blood-scent.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A sword hit on a target your Witherblade keeps bleeding sends your nearby pets at it. From level 2 each bite of a sent pet refreshes the bleed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petsByLevel` | `1, 2, 16` | Most pets sent at the bleeding target at levels 1, 2 and 3. |
| `radiusByLevel` | `8, 10, 12` | Blocks around the bleeding target in which your pets answer, at levels 1, 2 and 3. |
| `refreshFromLevel` | `2` | Lowest level at which a sent pet's bite refreshes the bleed. |
| `huntMillis` | `10000` | How long a sent pet's bites count toward the refresh, in milliseconds. |

### Pack Duel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Duel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/2-pack-duel.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Duelist's Focus does not break when the second foe is busy fighting one of your pets.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petRadiusByLevel` | `8, 12, 16` | Blocks from you a pet may fight a foe for that foe to be left out of the duel count, at levels 1, 2 and 3. |

### Pet Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/3-pet-riposte.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When a pet near you takes a hit, your Riposte Window arms for your next sword hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 8, 10` | Blocks from you a struck pet may be at levels 1, 2 and 3. |
| `windowMillisByLevel` | `2000, 3000, 4000` | How long the riposte stays armed at levels 1, 2 and 3, in milliseconds. |

## TragOul

Swords leading TragOul makes the Sanguine Duelist.

### Reaping Cyclone

First slot. No cooldown.

A creature the Crimson Cyclone slash cuts and bleeds that dies soon after rises as a Skeletal Servant for a short time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `servantMillisByLevel` | `8000, 14000, 20000` | How long a risen servant lasts at levels 1, 2 and 3, in milliseconds. |
| `servantsByLevel` | `1, 2, 2` | Servants this ability keeps up at once at levels 1, 2 and 3. |
| `killWindowMillis` | `6000` | Time after the slash in which a cut creature's death raises it, in milliseconds; the slash bleed runs 5 s. |

### Execution Burst

<div class="adapt-demo">
<video aria-label="First-person demonstration of Execution Burst" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-tragoul/2-execution-burst.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Executioner's Edge kills burst a second time, raising Corpse Explosion's share of the dead mob's health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareMultiplierByLevel` | `1.25, 1.5, 2` | Corpse Explosion share of the dead mob's health, as a multiple, at levels 1, 2 and 3. |
| `healthShare` | `0.25` | Share of the dead mob's maximum health the base burst stands for. |
| `radius` | `4` | Radius of the extra burst in blocks. |
| `maxTargets` | `8` | Most creatures the extra burst hits. |
| `maxDamage` | `20` | Most damage the extra burst deals to one creature. |

### Marrow Flow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marrow Flow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-tragoul/3-marrow-flow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A hit that Marrow Armor takes does not clear your Blade Flow stacks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keptStacksByLevel` | `1, 2, 99` | Blade Flow stacks kept through an absorbed hit, at levels 1, 2 and 3. |
| `allStacks` | `99` | Kept stack count at or above which the stat line reads as all stacks. |
| `flowWindowMillis` | `4500` | Milliseconds the restored stacks last without a new hit; match Tempest Flow's window. |

## Unarmed

Swords leading Unarmed makes the Iron-Fisted Duelist.

### Pommel Strike

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pommel Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/1-pommel-strike.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

With your off hand empty, every few sword hits in Blade Flow add a free punch that applies Pressure Point and starts a Combo Chain.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `everyHitsByLevel` | `4, 3, 3` | Sword hits in Blade Flow per free punch, at levels 1, 2 and 3. |
| `punchShareByLevel` | `0.5, 0.75, 1` | Share of a fist's damage the free punch adds, at levels 1, 2 and 3. |
| `fistDamage` | `2` | Damage of a full fist punch. |
| `maxSlownessAmplifier` | `1` | Highest Slowness amplifier the punch's pressure builds to; 0 is Slowness I. |
| `slownessTicks` | `40` | Ticks the pressure's Slowness lasts. |

### Honed Knuckles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Honed Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/2-honed-knuckles.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Whetstone Ritual also hones your knuckles: Iron Fists hits harder for as long as the sword stays sharp.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `1, 2, 3` | Damage added to an Iron Fists hit at levels 1, 2 and 3. |

### Broken Blade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Broken Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/3-broken-blade.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When your sword breaks or leaves your hand in a fight, your fists come up ready: Combo Chain starts with stacks on it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `2, 3, 4` | Combo Chain stacks you start with at levels 1, 2 and 3. |
| `fightMillis` | `5000` | How long after your last hit given or taken you still count as fighting, in milliseconds. |
| `comboWindowMillis` | `3000` | How long the head start shows on the combo timer, in milliseconds. |

## Fuel

An upgrade that overcharges with Swords's Fuel takes 5 durability from your sword. The settings are in `adaptations/adapt/swords/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `durability` | `5` | Durability taken from the sword. |

## See also

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Swords upgrades](/adapt/upgrades/swords). Skill: [Swords](/adapt/30-skill-swords).
