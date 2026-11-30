---
title: "Mutation Abilities - Ranged"
description: "The abilities of every mutation Ranged leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) Ranged leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When Ranged is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/ranged/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/ranged/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

Ranged leading Agility makes the Fleet Marksman.

### Air Draw

First slot. No cooldown.

Drawing a bow in the air slows your fall, an arrow loosed in the air from at least half a draw flies fully drawn, and your first arrow hit while airborne refills Skyrunner's charges, once per airtime.

| Key | Default | What it does |
|---|---|---|
| `slowFallTicksAtFirstLevel` | `40` | Ticks of slowed fall per airtime at level 1. |
| `slowFallTicksAtTopLevel` | `80` | Ticks of slowed fall per airtime at the top level. |
| `fullDrawSpeed` | `3` | Speed of a fully drawn arrow, in blocks per tick. |
| `minimumDraw` | `0.5` | Least draw an air shot needs to fly fully drawn, from 0 to 1. 0.5 is half a draw. |
| `cooldownMillis` | `0` | Cooldown after an air shot, in milliseconds. |

### Kick Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kick Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-agility/2-kick-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Loose an arrow while clinging to a wall and Lunge Shot's recoil kicks you off it, away from where you aimed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `kickByLevel` | `1, 1.5, 2` | How many times Lunge Shot's push the kick gives at levels 1, 2 and 3. |
| `kicksPerAirtimeByLevel` | `1, 2, 2` | Kicks allowed per airtime at levels 1, 2 and 3. |
| `lungePush` | `0.9` | Lunge Shot's push the kick is measured against, in blocks per tick. |
| `lift` | `0.25` | Least upward speed of a kick, in blocks per tick. |

### Running Release

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Release" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-agility/3-running-release.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

An arrow loosed at Wind Up's top speed takes some of your running speed with it and flies faster. Shooting does not break your sprint.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedBonusByLevel` | `0.1, 0.2, 0.3` | Extra arrow speed at Wind Up's top speed, at levels 1, 2 and 3. |
| `sprintSpeed` | `0.2` | Least running speed, in blocks per tick, that counts as a sprint shot. |
| `topSpeed` | `0.4` | Running speed, in blocks per tick, that gives the full bonus, Wind Up's top speed. |

## Architect

Ranged leading Architect makes the Stonewrought Marksman.

### Bank Shot Walls

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bank Shot Walls" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-architect/1-bank-shot-walls.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your arrows bounce off blocks you placed without losing speed, and gain damage on each bounce. A wall you built becomes a backboard for shots around corners.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bouncesByLevel` | `2, 3, 4` | Most bounces off your blocks per arrow at levels 1, 2 and 3. |
| `damagePerBounceByLevel` | `1, 1.5, 2` | Damage an arrow gains per bounce at levels 1, 2 and 3. |

### Nailed Down

<div class="adapt-demo">
<video aria-label="First-person demonstration of Nailed Down" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-architect/2-nailed-down.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Pinning Shot hit on a creature standing against a block you placed nails it to the wall. It cannot move at all for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rootTicksByLevel` | `20, 30, 40` | Ticks a nailed creature cannot move at levels 1, 2 and 3. |
| `perTargetTicksByLevel` | `200, 160, 120` | Ticks before the same creature can be nailed again at levels 1, 2 and 3. |

### Ladder Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ladder Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-architect/3-ladder-arrow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

An arrow shot into a wall with ladders or scaffolding in your off hand lays a line of them from where it struck down to the ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rungsByLevel` | `6, 10, 14` | Most ladders or scaffolds one arrow lays at levels 1, 2 and 3. |

## Axes

Ranged leading Axes makes the Cleaving Marksman.

### Splitting Arrows

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splitting Arrows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-axes/1-splitting-arrows.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your arrows strip armor like Sunder, and an arrow into a raised shield disables it as Shield Splitter does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capShareByLevel` | `0.5, 0.75, 1` | Share of Sunder's stack cap arrows reach at levels 1, 2 and 3. |
| `shieldTicksByLevel` | `20, 40, 60` | Ticks a raised shield is disabled by an arrow at levels 1, 2 and 3. |
| `sunderCap` | `4` | Sunder's stack cap the share applies to. |
| `armorPerStack` | `1` | Armor points each layer strips. |
| `fadeTicks` | `100` | Ticks the layers last after the last arrow. |

### Cleaving Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cleaving Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-axes/2-cleaving-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A fully drawn arrow that hits a mob splits on impact: the mobs just behind it take a share of the hit, as Cleave does for a swing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraMobsByLevel` | `1, 2, 3` | Mobs behind the target that are hit at levels 1, 2 and 3. |
| `shareByLevel` | `0.3, 0.4, 0.5` | Share of the arrow's damage each mob behind takes at levels 1, 2 and 3. |
| `reach` | `3` | Blocks behind the target the split reaches. |
| `coneCosine` | `0.5` | How tightly behind the target a mob must stand, as the cosine of the cone. |

### Felling Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felling Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-axes/3-felling-arrow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

A fully drawn arrow into a natural log knocks the top logs off that tree as Axe Chop does, and Fetch Shot brings them to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `logsByLevel` | `1, 2, 3` | Logs knocked off per arrow at levels 1, 2 and 3. |
| `maxTrunk` | `32` | Most trunk blocks climbed to find the top. |

## Blocking

Ranged leading Blocking makes the Shielded Marksman.

### Pavise Archer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pavise Archer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-blocking/1-pavise-archer.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak still with a shield in your off hand and Bastion Stance keeps covering you while you draw. Arrows from the stance gain part of Heavy Draw's damage bonus without its speed loss.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusShareByLevel` | `0.5, 0.75, 1` | Share of Heavy Draw's damage bonus that stance arrows get at levels 1, 2 and 3. Stormshot's bonus counts when held; Heavy Draw counts as level 1 when not learned. |
| `stillSpeedSquared` | `0.0025` | Largest squared horizontal speed, in blocks per tick, that still counts as standing still. |

### Bash Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bash Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-blocking/2-bash-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

An arrow loosed soon after a Bulwark Bash flies as a full draw shot, and Floaters lifts the mob you bashed when it hits.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicksByLevel` | `20, 30, 40` | Ticks after a bash in which an arrow gets the full draw, at levels 1, 2 and 3. |
| `floatersLevelByLevel` | `1, 2, 3` | Floaters level used for the lift at levels 1, 2 and 3. |
| `fullDrawSpeed` | `3` | Speed of a fully drawn arrow, in blocks per tick. |

### Grudge Seeker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grudge Seeker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-blocking/3-grudge-seeker.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

An arrow loosed after something strikes your raised shield seeks that attacker, as Heartseeker does, with no need to look at it, while it stays in range.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `memoryTicksByLevel` | `100, 160, 200` | Ticks a shield attacker is remembered at levels 1, 2 and 3. |
| `range` | `32` | Blocks within which the arrow keeps seeking the attacker. |
| `turnDegreesPerTick` | `12` | Largest turn of the arrow per tick, in degrees. |
| `seekTicks` | `60` | Ticks the arrow keeps seeking after it leaves the bow. |

## Brewing

Ranged leading Brewing makes the Distilled Marksman.

### Vial Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vial Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-brewing/1-vial-arrow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

With a splash or lingering potion in your off hand, fully drawn arrows carry it and break it where they land. One potion lasts a few shots.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shotsPerPotionByLevel` | `2, 3, 4` | Shots one potion lasts at levels 1, 2 and 3. |
| `strengthByLevel` | `0.4, 0.6, 0.8` | Share of the potion's strength each arrow's splash carries at levels 1, 2 and 3. |
| `splashRadius` | `4` | Radius of an arrow's splash, in blocks. |

### Shattering Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shattering Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-brewing/2-shattering-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Shoot a splash potion out of the air, yours or a witch's, and it bursts at that spot with a wider cloud.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusScaleByLevel` | `1.5, 1.75, 2` | How many times a normal splash radius the burst reaches at levels 1, 2 and 3. |
| `splashRadius` | `4` | Radius of a normal splash, in blocks. |
| `catchRadius` | `0.75` | Blocks from the arrow within which a potion counts as hit. |
| `flightTicks` | `60` | Ticks an arrow is watched for potions after it leaves the bow. |

### Lofted Dose

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lofted Dose" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-brewing/3-lofted-dose.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A Floaters lift on a creature under a harmful potion stretches that potion's remaining time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stretchByLevel` | `1.25, 1.5, 2` | How many times their remaining time harmful effects last after the lift, at levels 1, 2 and 3. |
| `perTargetTicks` | `200` | Ticks before the same creature can be stretched again. |

## Chronos

Ranged leading Chronos makes the Timeless Marksman.

### Replayed Shot

First slot. Cooldown: 8 s.

A fully drawn bow shot fires again 1.5 s later from where it left, on the same path, without using an arrow. The replay sets off no Ranged effects.

| Key | Default | What it does |
|---|---|---|
| `damageShareAtFirstLevel` | `0.6` | Share of the shot's base damage the replay deals at level 1. |
| `damageShareAtTopLevel` | `1` | Share of the shot's base damage the replay deals at the top level. |
| `delayTicks` | `30` | Ticks between the shot and its replay. |
| `fullDrawForce` | `1` | Draw strength a shot needs, from 0 to 1. |
| `cooldownMillis` | `8000` | Cooldown after a replay, in milliseconds. |

### Unspent Quiver

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unspent Quiver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-chronos/2-unspent-quiver.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Rewind, Instant Recall or Second Chance returns to your quiver the arrows you shot in the seconds it took you back through.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `refundByLevel` | `0.5, 0.75, 1` | Share of the rewound window's arrows put back at levels 1, 2 and 3. |
| `rewindWindowTicks` | `200` | Ticks of shots a rewind takes back, matching the few seconds Rewind and Second Chance rewind. |

### Slowing Pin

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slowing Pin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-chronos/3-slowing-pin.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Pinning Shot hits add Aberrant Touch stacks, so a creature you keep pinning is rooted in place.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksPerHitByLevel` | `1, 1, 2` | Aberrant Touch stacks each pinning hit adds at levels 1, 2 and 3. |
| `rootTicksByLevel` | `20, 30, 40` | Ticks a rooted creature stays in place at levels 1, 2 and 3. |
| `rootAtStacks` | `5` | Stacks that root the creature, as Aberrant Touch roots at five. |
| `rootAmplifier` | `10` | Slowness amplifier of the root. |
| `stackResetTicks` | `100` | Ticks without a pinning hit after which the stacks start over. |
| `maxSlownessAmplifier` | `3` | Highest slowness amplifier the stacks build to before the root. |
| `slownessTicks` | `60` | Ticks of slowness each stack gives at least. |

## Crafting

Ranged leading Crafting makes the Forged Marksman.

### Quiver Craft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiver Craft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-crafting/1-quiver-craft.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Out of arrows, drawing your bow crafts a few from flint, sticks and feathers in your inventory. With Bulk Artisan one draw crafts more.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arrowsByLevel` | `2, 4, 8` | Arrows one empty draw crafts at levels 1, 2 and 3. |
| `arrowsPerSet` | `4` | Arrows made from one flint, one stick and one feather. |
| `bulkArtisanMultiplier` | `2` | How many times as many arrows a draw crafts while Bulk Artisan is learned. |

### Kept Tips

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kept Tips" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-crafting/2-kept-tips.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Tipped arrows that hit a creature while you know Arrow Recovery can come back with their tip at its full length.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keepEveryByLevel` | `4, 3, 2` | One in this many tipped arrow hits comes back with its tip, at levels 1, 2 and 3. |

### Bundled Volley

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bundled Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-crafting/3-bundled-volley.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

Shoot with a bundle of arrows in your off hand and the shot splits, spending extra arrows from the bundle. Each extra arrow deals part of the shot's damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraArrowsByLevel` | `1, 2, 3` | Extra arrows a split shot spends from the bundle at levels 1, 2 and 3. |
| `extraDamageShare` | `0.4` | Share of the shot's damage each extra arrow deals. |
| `spreadDegrees` | `5` | Angle between the shot and each pair of extra arrows, in degrees. |

## Discovery

Ranged leading Discovery makes the Wayfaring Marksman.

### Scout Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scout Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-discovery/1-scout-arrow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1.5 s.

An arrow that sticks in a block outlines chests and spawners near it for you. At level 3 it shows ores as well.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1500, 1500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 5, 6` | Blocks around the arrow searched at levels 1, 2 and 3. |
| `outlineTicksByLevel` | `100, 160, 200` | Ticks the outlines stay at levels 1, 2 and 3. |
| `oreLevel` | `3` | Level from which ores are outlined too. |
| `maxOutlines` | `32` | Most outlines one arrow shows. |

### Weak Spot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Weak Spot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-discovery/2-weak-spot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Arrows hit creatures you have looked over with a drawn bow, as Insight reads them, where their armor is thin, ignoring part of it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `armorIgnoredByLevel` | `0.2, 0.35, 0.5` | Share of the target's armor arrows ignore at levels 1, 2 and 3. |
| `markTicks` | `600` | Ticks a looked-over creature stays marked. |
| `lookRange` | `48` | Blocks a drawn bow reads a creature from. |

### Brush Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brush Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-discovery/3-brush-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 7 s, 4 s at levels 1, 2 and 3.

An arrow into suspicious sand or gravel brushes it out at once with Archaeologist's rolls, and Fetch Shot brings the find to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 7000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rareChance` | `0.15` | Chance the find is one of Archaeologist's rare rewards. |

## Enchanting

Ranged leading Enchanting makes the Runic Marksman.

### Disenchanting Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Disenchanting Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-enchanting/1-disenchanting-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A bow kill on a mob wearing enchanted gear can knock one of its enchantments loose as a book. Kills from 20 blocks or more drop books far more often.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bookChanceByLevel` | `0.2, 0.35, 0.5` | Chance a bow kill drops a book at levels 1, 2 and 3. |
| `rangeMultiplierByLevel` | `1.5, 2, 3` | How many times the book chance a long range kill gets at levels 1, 2 and 3. |
| `longRange` | `20` | Blocks from the mob from which a kill counts as long range. |

### Ward Breaker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ward Breaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-enchanting/2-ward-breaker.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Piercing arrows pass through Protection as if the armor were bare. Each Protection level the target wears adds damage instead of taking it away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerLevelByLevel` | `0.5, 0.75, 1` | Damage each worn Protection level adds at levels 1, 2 and 3. |

### Reroll Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reroll Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-enchanting/3-reroll-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 20 s, 10 s at levels 1, 2 and 3.

A fully drawn arrow that hits an enchanting table reshuffles its offers for you, as Offer Reroll does, for the same lapis and levels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 20000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `8, 12, 16` | Farthest the table may be from you, in blocks, at levels 1, 2 and 3. |
| `lapisCost` | `1` | Lapis lazuli each reroll costs. |
| `levelCost` | `1` | Experience levels each reroll costs. |

## Excavation

Ranged leading Excavation makes the Earthen Marksman.

### Digging Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Digging Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-excavation/1-digging-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 s, 0.5 s, 0.25 s at levels 1, 2 and 3.

An arrow that hits dirt, sand, gravel or clay breaks that block into your inventory, and from level 2 some of Tunneler's neighbors too, so you can dig out a bank from a distance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 500, 250` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `24, 32, 40` | Farthest a dug block may be from you, in blocks, at levels 1, 2 and 3. |
| `neighboursByLevel` | `0, 2, 4` | Neighbours dug with the hit block at levels 1, 2 and 3. |

### Soft Landing Recovery

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soft Landing Recovery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-excavation/2-soft-landing-recovery.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Arrows that stick in dirt, sand, gravel or mud always come back to you, dug out and dropped in your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 32, 48` | Farthest a stuck arrow may be from you, in blocks, at levels 1, 2 and 3. |

### Spray Ricochet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spray Ricochet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-excavation/3-spray-ricochet.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

An arrow that strikes soft ground, every Ricochet Bolt bounce included, throws up a Clod Hurler clod at the nearest hostile mob.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `clodsByLevel` | `1, 1, 2` | Clods each bounce throws at levels 1, 2 and 3. |
| `damageShareByLevel` | `0.5, 0.75, 1` | Share of a normal clod's damage each clod deals at levels 1, 2 and 3. |
| `clodDamage` | `4` | Damage of a normal clod. |
| `reach` | `12` | Blocks around the bounce searched for a hostile mob. |
| `clodSpeed` | `1.2` | Speed of a clod, in blocks per tick. |

## Golemancy

Ranged leading Golemancy makes the Clockwork Marksman.

### Spotter Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spotter Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-golemancy/1-spotter-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your arrows seek the mob your nearest golem is fighting, as Heartseeker does, with no lock needed. Your arrows never hit your golems.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRangeByLevel` | `12, 18, 24` | Blocks from you within which a fighting golem guides your arrows, at levels 1, 2 and 3. |
| `turnShareByLevel` | `0.5, 0.75, 1` | Share of Heartseeker's turn the arrows get at levels 1, 2 and 3. |
| `heartseekerTurnDegrees` | `12` | Heartseeker's turn per tick, in degrees, that the share applies to. |
| `seekRange` | `48` | Blocks within which an arrow keeps seeking the mob. |
| `seekTicks` | `60` | Ticks an arrow keeps seeking after it leaves the bow. |

### Golem Ricochet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Ricochet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-golemancy/2-golem-ricochet.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your arrow can bounce off one of your iron golems toward the mob it is fighting, as Ricochet Bolt bounces, with a bounce bonus.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bouncesByLevel` | `1, 1, 2` | Golem bounces per arrow at levels 1, 2 and 3. |
| `bonusByLevel` | `0.1, 0.2, 0.3` | Extra damage per bounce at levels 1, 2 and 3. |
| `leastSpeed` | `1.5` | Least speed of a bounced arrow, in blocks per tick. |

### Avenging Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Avenging Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-golemancy/3-avenging-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When a mob hits one of your golems, your next arrow into that mob strikes with doubled Force Shot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicksByLevel` | `60, 80, 100` | Ticks after the golem is hit in which the arrow avenges it, at levels 1, 2 and 3. |
| `doubledForce` | `0.5` | Extra damage of the avenging arrow, Force Shot's push doubled. |

## Herbalism

Ranged leading Herbalism makes the Verdant Marksman.

### Bramble Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bramble Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-herbalism/1-bramble-arrow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

An arrow that sticks in grass, dirt or farmland plants a sweet berry bush there, using one sweet berry from your inventory. Mobs caught in it are slowed and hurt as by any bush.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bushAgeByLevel` | `1, 2, 3` | Age the bush is planted at, at levels 1, 2 and 3. |

### Pollen Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pollen Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-herbalism/2-pollen-arrow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

An arrow fired with a flower in your off hand bursts in pollen where it lands, growing the crops around it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | Blocks around the landing that crops grow in at levels 1, 2 and 3. |
| `stages` | `1` | Growth stages each crop gains. |

### Scarecrow Stance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scarecrow Stance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-herbalism/3-scarecrow-stance.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Arrows you shoot while standing on farmland fly faster, so you can guard your own field.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedBonusByLevel` | `0.1, 0.2, 0.3` | Extra arrow speed from farmland at levels 1, 2 and 3. |

## Hunter

Ranged leading Hunter makes the Feral Marksman.

### Blood Fletching

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Fletching" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-hunter/1-blood-fletching.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

An arrow hit that leaves a mob badly wounded starts a Stalker's Trail blood trail. A bow drawn toward the wounded mob then locks onto it past Trueflight's range.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `woundedShareByLevel` | `0.3, 0.4, 0.5` | Health share at or under which a hit mob leaves a trail, at levels 1, 2 and 3. |
| `extraRangeByLevel` | `8, 16, 24` | Blocks of lock range past Trueflight's at levels 1, 2 and 3. |
| `trueflightRange` | `24` | Trueflight's lock range the bonus adds to, in blocks. |
| `trailTicks` | `400` | Ticks a blood trail lasts. |
| `aimCone` | `0.85` | How close to the aim the prey must be, as the cosine of the angle. |
| `turnDegreesPerTick` | `10` | Largest turn of the arrow per tick, in degrees. |
| `seekTicks` | `80` | Ticks the arrow keeps seeking after it leaves the bow. |

### Snare Bolt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snare Bolt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-hunter/2-snare-bolt.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

With a Snare Line snare in your off hand, a fully drawn arrow carries it. A mob it hits is snared in place, and a miss sets the snare where the arrow lands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `20, 30, 40` | Ticks a snared mob is held at levels 1, 2 and 3. |
| `armedTicks` | `600` | Ticks an armed snare waits for a mob. |
| `triggerRadius` | `1` | Blocks from an armed snare within which a hostile mob sets it off. |

### Steady Aim

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steady Aim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-hunter/3-steady-aim.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Arrow hits on the same mob build Predator Focus as melee hits do, at a slower rate, and your melee picks up the stacks when you close in.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsPerStackByLevel` | `3, 2, 2` | Arrow hits needed per stack at levels 1, 2 and 3. |
| `maxStacksByLevel` | `3, 4, 5` | Most stacks arrows build at levels 1, 2 and 3. |
| `perStackBonus` | `0.07` | Extra damage per stack, as Predator Focus adds. |

## Kinetics

Ranged leading Kinetics makes the Kinetic Marksman.

### Plunging Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Plunging Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-kinetics/1-plunging-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

An arrow fired from well above its target lands like a mace smash: damage rises with the drop, and at higher levels it throws nearby mobs as Windburst does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerBlockByLevel` | `0.3, 0.4, 0.5` | Extra damage per block dropped past the free drop, at levels 1, 2 and 3. |
| `throwShareByLevel` | `0, 0.5, 1` | Share of a Windburst throw nearby mobs take at levels 1, 2 and 3. |
| `freeDrop` | `10` | Blocks of drop that add nothing. |
| `throwRadius` | `3.5` | Blocks around the target within which mobs are thrown. |
| `throwForce` | `1.2` | Horizontal speed of a full throw, in blocks per tick. |
| `throwLift` | `0.45` | Upward speed of a full throw, in blocks per tick. |
| `maxThrown` | `8` | Most mobs one smash throws. |

### Recoil Hop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Recoil Hop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-kinetics/2-recoil-hop.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A fully drawn shot fired straight down while you are in the air kicks you upward as Moon Jump would.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heightByLevel` | `2, 3, 4` | Blocks the kick lifts you at levels 1, 2 and 3. |
| `downwardness` | `0.8` | How straight down the shot must go, from 0 to 1, where 1 is straight down. |

### Dropped Weight

Third slot. No cooldown.

A creature your arrow lifts with Floaters lands hard: its fall damage grows and its armor cracks as Breachwright cracks it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fallMultiplierByLevel` | `1.5, 1.75, 2` | How many times its fall damage a lifted creature takes at levels 1, 2 and 3. |
| `armorStrippedByLevel` | `2, 3, 4` | Armor points the landing strips at levels 1, 2 and 3. |
| `crackTicks` | `100` | Ticks the armor stays cracked. |
| `landingTicks` | `400` | Ticks after the lift in which a landing still counts. |

## Nether

Ranged leading Nether makes the Infernal Marksman.

### Skull Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-nether/1-skull-arrow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

With a wither skeleton skull in your off hand, a fully drawn arrow carries it and bursts as a Wither Skull Throw skull where it hits, using up the skull.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `strengthByLevel` | `0.5, 0.75, 1` | Share of a thrown skull's burst the arrow carries at levels 1, 2 and 3. |
| `blastPower` | `1` | Explosion power of a full skull burst; it never breaks blocks. |
| `witherRadius` | `2.5` | Blocks around the burst that are withered. |
| `witherTicks` | `200` | Ticks of wither from a full skull burst. |
| `witherAmplifier` | `1` | Wither amplifier, where 1 is Wither II. |

### Hot Ricochet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hot Ricochet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-nether/2-hot-ricochet.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Arrows bounce off netherrack, magma or basalt as Ricochet Bolt bounces, and come off the bounce burning.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `burnTicksByLevel` | `40, 60, 80` | Ticks a target struck by the burning arrow burns at levels 1, 2 and 3. |
| `speedKept` | `0.8` | Share of its speed the arrow keeps off the bounce. |

### Golden Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golden Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-nether/3-golden-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 7 s, 4 s at levels 1, 2 and 3.

Shoot a piglin while holding a gold ingot in your off hand and it barters with you as if handed the ingot. Fetch Shot brings the result to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 7000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ingotsPerShot` | `1` | Gold ingots one shot hands over. |
| `barterTicks` | `300` | Ticks the handed ingot's barter is still sent to you. |

## Pickaxes

Ranged leading Pickaxes makes the Deep Marksman.

### Mining Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mining Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-pickaxe/1-mining-arrow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

An arrow that hits stone, deepslate or ore breaks that block with the best pickaxe in your hotbar, its enchantments and Autosmelt included, once per arrow. At the top level Ricochet Bolt bounces carry it to the next block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bounceLevel` | `3` | Level from which Ricochet Bolt bounces of the arrow break the blocks they hit too. |
| `bounceChainTicks` | `60` | Ticks after a dig in which the shot's ricochet bounces keep digging. |

### Stone Recovery

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Recovery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-pickaxe/2-stone-recovery.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Arrows that hit stone, deepslate or ore come back to you, as Arrow Recovery returns them, instead of breaking or sticking.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnEveryByLevel` | `3, 2, 1` | One in this many arrows that hit stone come back, at levels 1, 2 and 3. |

### Sighted Ore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sighted Ore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-pickaxe/3-sighted-ore.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 s.

Drawing a bow underground shows Quarry Sense outlines of ore along the line you are aiming.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 12, 16` | Blocks along the aim that are searched at levels 1, 2 and 3. |
| `outlineTicks` | `60` | Ticks an outline stays. |
| `maxOutlines` | `24` | Most ore outlines one draw shows. |

## Rift

Ranged leading Rift makes the Rifted Marksman.

### Arrow Pearl

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrow Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-rift/1-arrow-pearl.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 5 s at levels 1, 2 and 3.

Shoot a bow with an ender pearl in your off hand and the pearl rides the arrow: you teleport to where it lands and the pearl is spent. Force Shot carries you farther than a throw.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `30, 45, 60` | Farthest landing, in blocks from where you shot, at levels 1, 2 and 3. |

### Rift Fetch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-rift/2-rift-fetch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

When your inventory is full, what Fetch Shot gathers goes into your ender chest instead of staying on the ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsByLevel` | `8, 16, 32` | Most items one shot sends to the ender chest at levels 1, 2 and 3. |
| `radius` | `4` | Blocks around the impact searched for items. |
| `afterFetchTicks` | `3` | Ticks after the impact before the leftovers go to the ender chest, so Fetch Shot takes its share first. |

### Anchor Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Anchor Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-rift/3-anchor-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your arrows hit endermen instead of being dodged, and a hit stops the enderman from teleporting away for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `anchorTicksByLevel` | `60, 80, 100` | Ticks a struck enderman stays anchored at levels 1, 2 and 3. |
| `driftAllowed` | `4` | Blocks an anchored enderman may move before it is pulled back. |

## Seaborne

Ranged leading Seaborne makes the Tidal Marksman.

### Wet Fletching

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wet Fletching" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-seaborne/1-wet-fletching.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Arrows you loose while wet keep more of their speed underwater. From level 2, every one that hits counts toward Storm Strike's lightning.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dragCutByLevel` | `0.5, 0.75, 1` | Share of water drag taken away at levels 1, 2 and 3. |
| `stormLevel` | `2` | Level from which wet arrow hits count toward lightning. |
| `hitsPerStrike` | `3` | Wet arrow hits on the same creature that call lightning. |
| `lightningDamage` | `5` | Damage of the lightning. |
| `flightTicks` | `100` | Ticks an arrow keeps its water speed after it leaves the bow. |

### Sinker Arrows

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sinker Arrows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-seaborne/2-sinker-arrows.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Floaters works the other way underwater: a mob your arrow hits in water is dragged down instead of lifted, and cannot swim back up for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dragBlocksByLevel` | `2, 3, 4` | Blocks a hit drags the creature down at levels 1, 2 and 3. |
| `noSwimTicksByLevel` | `40, 60, 80` | Ticks the creature cannot swim up at levels 1, 2 and 3. |
| `dragSpeedPerRootBlock` | `0.35` | Downward speed per square root block of drag, in blocks per tick. |

### Skipping Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skipping Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-seaborne/3-skipping-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

An arrow loosed low over water skips off the surface the way Ricochet Bolt bounces off blocks, gaining speed with each skip.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `skipsByLevel` | `1, 2, 3` | Skips per arrow at levels 1, 2 and 3. |
| `shallowness` | `0.35` | Steepest shot that still skims, as the share of its speed that goes up or down. |
| `speedGainPerSkip` | `0.1` | Speed an arrow gains per skip. |
| `skipLift` | `0.7` | Share of its downward speed a skip turns upward. |
| `flightTicks` | `80` | Ticks an arrow is watched for water after it leaves the bow. |

## Stealth

Ranged leading Stealth makes the Silent Marksman.

### Silent Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silent Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-stealth/1-silent-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

An arrow you loose while hidden hits with part of Assassinate's multiplier and does not give you away: the target and the mobs around it never learn where it came from.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierShareByLevel` | `0.4, 0.6, 0.8` | Share of Assassinate's multiplier a hidden arrow gets at levels 1, 2 and 3. |
| `assassinateMultiplier` | `2` | Assassinate's multiplier the share applies to. |
| `quietTicks` | `60` | Ticks the target and the mobs around it cannot turn on you. |
| `quietRadius` | `12` | Blocks around the target whose mobs stay quiet too. |
| `maxHushed` | `16` | Most mobs around the target hushed by one shot. |

### Trip Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trip Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-stealth/2-trip-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

An arrow into a tripwire, pressure plate or sculk sensor, the traps Trap Sense outlines, sets it off from where you stand, or from level 2 breaks it with no sound.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | Farthest a trap may be from you, in blocks, at levels 1, 2 and 3. |
| `silentBreakLevel` | `2` | Level from which the arrow breaks traps silently instead of setting them off. |

### Spotted Pin

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spotted Pin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-stealth/3-spotted-pin.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 15 s, 12 s, 9 s at levels 1, 2 and 3.

When a mob spots you, your next arrow at it carries Pinning Shot at full strength.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 9000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicksByLevel` | `40, 60, 80` | Ticks after being spotted in which the arrow pins, at levels 1, 2 and 3. |
| `pinAmplifier` | `3` | Slowness tier of the pin, Pinning Shot's full strength. |
| `pinTicks` | `120` | Ticks the pin lasts, Pinning Shot's full length. |
| `horizontalVelocityFactor` | `0.15` | Share of its sideways speed the pinned mob keeps. |

## Swords

Ranged leading Swords makes the Bladed Marksman.

### Barbed Arrows

<div class="adapt-demo">
<video aria-label="First-person demonstration of Barbed Arrows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-swords/1-barbed-arrows.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your arrows bleed what they hit as Bloody Blade does, and arrows on a target under Executioner's Edge's health threshold get part of its bonus damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bleedMillisByLevel` | `1000, 1500, 2000` | Milliseconds an arrow's bleed lasts at levels 1, 2 and 3. |
| `executeShareByLevel` | `0.5, 0.75, 1` | Share of Executioner's Edge's bonus arrows get at levels 1, 2 and 3. |
| `damagePerPulse` | `0.5` | Damage of each bleed pulse. |
| `executeThreshold` | `0.3` | Health share at or under which Executioner's Edge's bonus applies. |
| `executeBonus` | `0.5` | Executioner's Edge's bonus damage the share applies to. |

### Hamstring Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hamstring Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-swords/2-hamstring-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Heavy Draw arrows hamstring a running target, slowing it as Hamstring does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slowTicksByLevel` | `40, 60, 80` | Ticks the target is slowed at levels 1, 2 and 3. |
| `slow` | `0.45` | Share of its speed the target loses. |
| `runSpeed` | `0.14` | Horizontal speed, in blocks per tick, from which a target counts as running. |

### Juggling Shot

Third slot. No cooldown.

A target your arrow lifts with Floaters is open to your falling swing: critical sword hits on it, the strike behind Crimson Cyclone, deal extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusDamageByLevel` | `2, 3, 4` | Extra damage of the falling swing at levels 1, 2 and 3. |
| `liftTicks` | `100` | Ticks after the lift in which the swing counts. |

## Taming

Ranged leading Taming makes the Wild Marksman.

### Marking Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marking Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-taming/1-marking-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s.

An arrow hit marks its target as Alpha's Command does, without a bone. Your wolves, cats and llamas nearby chase it for a few seconds with extra attack damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petsByLevel` | `1, 2, 3` | Pets sent after the mark at levels 1, 2 and 3. |
| `chaseTicksByLevel` | `80, 120, 160` | Ticks the pets chase with the bonus at levels 1, 2 and 3. |
| `bonusDamageByLevel` | `1, 2, 3` | Extra damage each bite on the mark deals at levels 1, 2 and 3. |
| `petReach` | `16` | Blocks from you within which pets answer the mark. |

### Horse Archer

Second slot. No cooldown.

Arrows shot while your own horse gallops take some of its speed, hitting harder the faster you ride.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxBonusByLevel` | `0.15, 0.25, 0.35` | Most extra damage, at full gallop, at levels 1, 2 and 3. |
| `gallopSpeed` | `0.1` | Least horizontal mount speed that counts as galloping, in blocks per tick. |
| `fullSpeed` | `0.5` | Mount speed that gives the full bonus, in blocks per tick. |
| `carriedSpeed` | `0.5` | Share of the mount's speed added to the arrow. |

### Spotter Parrot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spotter Parrot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-taming/3-spotter-parrot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

With your parrot close by, hostiles you cannot see are outlined while you draw your bow.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `12, 16, 20` | Blocks within which hidden hostiles are outlined at levels 1, 2 and 3. |
| `parrotReach` | `4` | Blocks from you within which your parrot must be. |
| `maxOutlines` | `12` | Most hostiles outlined at once. |

## TragOul

Ranged leading TragOul makes the Sanguine Marksman.

### Marrow Arrows

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marrow Arrows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-tragoul/1-marrow-arrows.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

With no arrows left, your bow fires bones from your inventory. A bone that hits drains health from the target to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainByLevel` | `0.5, 1, 2` | Health a bone hit drains from the target to you at levels 1, 2 and 3. |
| `damageShareByLevel` | `0.7, 0.85, 1` | Share of an arrow's damage a bone deals at levels 1, 2 and 3. |
| `arrowDamage` | `2` | Base damage of an arrow that bones are measured against. |
| `boneSpeed` | `2.4` | Speed a bone leaves the bow at, in blocks per tick. |
| `looseIntervalTicks` | `20` | Least ticks between two bones. |

### Wound Seeker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wound Seeker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-tragoul/2-wound-seeker.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your arrows seek creatures Death Sense would show as badly wounded, and lock on to them from further away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraRangeByLevel` | `4, 8, 12` | Blocks of seeking range wounded creatures add at levels 1, 2 and 3. |
| `baseRange` | `16` | Seeking range before the wounded bonus, in blocks. |
| `woundedShare` | `0.5` | Health share below which a creature counts as badly wounded. |
| `aimCone` | `0.9` | How close to the aim a creature must be, as the cosine of the angle. |
| `turnDegreesPerTick` | `10` | Largest turn of the arrow per tick, in degrees. |
| `seekTicks` | `60` | Ticks the arrow keeps seeking after it leaves the bow. |

### Frail Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Frail Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-tragoul/3-frail-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When you are under half health, your arrows lay Curse of Frailty's weakness on what they hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `weaknessTicksByLevel` | `60, 80, 100` | Ticks of weakness each hit lays at levels 1, 2 and 3. |
| `weaknessAmplifier` | `0` | Weakness amplifier, where 0 is Weakness I. |
| `woundedShare` | `0.5` | Your health share below which the curse rides your arrows. |

## Unarmed

Ranged leading Unarmed makes the Iron-Fisted Marksman.

### Softening Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Softening Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-unarmed/1-softening-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your arrow hits apply Pressure Point's slowness and weakness as a punch would. A punch soon after your arrow hit opens with Combo Chain stacks already on it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `openingStacksByLevel` | `1, 2, 3` | Combo stacks the opening punch counts as having at levels 1, 2 and 3. |
| `damagePerStack` | `0.5` | Extra damage per opening stack, as a Combo Chain stack adds. |
| `punchWindowTicks` | `60` | Ticks after the arrow hit in which a punch opens with the stacks. |
| `maxSlownessAmplifier` | `2` | Highest slowness amplifier arrow hits build to. |
| `slownessTicks` | `60` | Ticks of slowness each arrow hit gives. |
| `maxWeaknessAmplifier` | `1` | Highest weakness amplifier arrow hits build to. |
| `weaknessTicks` | `60` | Ticks of weakness each arrow hit gives. |

### Disarming Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Disarming Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-unarmed/2-disarming-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Pinning Shot hit can knock the weapon out of a mob's hand, as Disarm does with a punch.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.15, 0.2` | Chance a pinning hit disarms at levels 1, 2 and 3. |
| `pickupDelayTicks` | `40` | Ticks before a knocked weapon can be picked up. |

### Bare Draw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bare Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/ranged-unarmed/3-bare-draw.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

With no armor on, as Glass Cannon fights, Heavy Draw's damage bonus grows.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusGrowthByLevel` | `0.1, 0.15, 0.2` | Share of Heavy Draw's bonus added on top while unarmored, at levels 1, 2 and 3. |

## Fuel

An upgrade that overcharges with Ranged's Fuel takes 1 arrow. The settings are in `adaptations/adapt/ranged/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `arrows` | `1` | Arrows taken per use. |

## See also

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Ranged upgrades](/adapt/upgrades/ranged). Skill: [Ranged](/adapt/26-skill-ranged).
