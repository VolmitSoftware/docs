---
title: "Mutation Abilities - Crafting"
description: "The abilities of every mutation Crafting leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) Crafting leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When Crafting is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/crafting/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/crafting/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

Crafting leading Agility makes the Fleet Artisan.

### Worn In Boots

<div class="adapt-demo">
<video aria-label="First-person demonstration of Worn In Boots" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/1-worn-in-boots.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 3 s.

Boots you craft come out broken in. Wearing them, a sprint starts with a burst of speed and Marathoner saves more sprint hunger.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `startByLevel` | `0.2, 0.3, 0.4` | How far toward top speed a sprint starts at levels 1, 2 and 3. |
| `hungerSavedByLevel` | `0.15, 0.25, 0.35` | Extra share of sprint hunger saved at levels 1, 2 and 3. |
| `burstTicks` | `40` | Ticks of Speed I at the top start share, scaled down for lower levels. |

### Hurdle Rails

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hurdle Rails" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/2-hurdle-rails.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Fences, walls and gates you craft are hurdles. Vaulting one you placed carries you farther forward.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `carryByLevel` | `1, 2, 3` | Extra blocks of forward carry at levels 1, 2 and 3. |
| `speedPerBlock` | `0.12` | Speed added for each block of carry. |

### Running Bench

Third slot. No cooldown.

Each craft you take from a Portable Table you opened mid sprint banks a few seconds of Armor Up's armor.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdMillisByLevel` | `1000, 2000, 3000` | Milliseconds of armor each craft banks at levels 1, 2 and 3. |
| `mostMillisByLevel` | `6000, 8000, 10000` | Most milliseconds banked at once at levels 1, 2 and 3. |
| `armor` | `4` | Armor points held, standing in for Armor Up's armor. |

## Architect

Crafting leading Architect makes the Stonewrought Artisan.

### Prefab Crate

First slot. No cooldown.

A Mason's Template and a chest craft into a crate holding every block the copy needs. Right-click a spot to see the build, left-click to turn it, and right-click again to unfold it there.

| Key | Default | What it does |
|---|---|---|
| `blocksAtFirstLevel` | `216` | Most blocks one crate holds at level 1. |
| `blocksAtTopLevel` | `2744` | Most blocks one crate holds at the top level. |
| `blocksPerTickAtFirstLevel` | `4` | Blocks a crate lays per tick at level 1, before the server-wide cap. |
| `blocksPerTickAtTopLevel` | `16` | Blocks a crate lays per tick at the top level, before the server-wide cap. |
| `previewSeconds` | `30` | Seconds a crate preview stays up waiting for the second right-click. |
| `cooldownMillis` | `0` | Cooldown after a crate unfolds, in milliseconds. |

### Template Copy

Second slot. No cooldown.

Craft a Mason's Template with paper to copy its shape and rotation, so a friend can build it with their own blocks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `copiesByLevel` | `1, 2, 3` | Copies one craft makes at levels 1, 2 and 3. |
| `paperPerCopyByLevel` | `4, 2, 1` | Paper each copy costs at levels 1, 2 and 3, counting the one in the grid. |

### Fine Chalk

Third slot. No cooldown.

Chalk Line wands you craft roll Masterwork, and a Masterwork wand sets points on blocks farther away than you can reach.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 12, 16` | Blocks past arm's reach a Masterwork wand sets points at levels 1, 2 and 3. |

## Axes

Crafting leading Axes makes the Cleaving Artisan.

### Hewn Salvage

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hewn Salvage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/1-hewn-salvage.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and right-click a dropped item with an axe to take it apart as Deconstruction does. Wooden items give back more of their planks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `woodShareByLevel` | `0.6, 0.8, 1` | Share of the planks a wooden item gives back at levels 1, 2 and 3. |

### Timber Masterwork

Second slot. No cooldown.

Logs you chop mark the planks and sticks cut from them, and tools and armor crafted from your own wood roll Masterwork more often.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceScaleByLevel` | `1.25, 1.5, 2` | Masterwork chance times this for gear of your own wood, at levels 1, 2 and 3. |

### Thrown Teardown

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thrown Teardown" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/3-thrown-teardown.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A Throwing Axe that lands among dropped items takes them apart, and the materials stay where they fell.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsByLevel` | `1, 2, 3` | Dropped stacks one throw takes apart at levels 1, 2 and 3. |
| `shareByLevel` | `0.5, 0.5, 0.75` | Share of the ingredients given back at levels 1, 2 and 3. |
| `reach` | `1.5` | Blocks from the landing spot searched for dropped items. |

## Blocking

Crafting leading Blocking makes the Shielded Artisan.

### Tuned Shield

First slot. Cooldown: 1.5 s.

Shields you craft roll Masterwork, and a Masterwork shield widens Perfect Guard's window by the Masterwork durability it carries.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1500, 1500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksPerStepByLevel` | `1, 1, 2` | Extra parry ticks per step of Masterwork points at levels 1, 2 and 3. |
| `maxTicksByLevel` | `4, 6, 8` | Most extra parry ticks at levels 1, 2 and 3. |
| `pointsPerStep` | `50` | Masterwork points per step. |
| `minFacingAlignment` | `0.15` | How squarely the attacker must face the shield, from -1 to 1, as Perfect Guard asks. |

### Patch Kit

<div class="adapt-demo">
<video aria-label="First-person demonstration of Patch Kit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-blocking/2-patch-kit.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A damaged shield in the crafting grid with planks or iron ingots beside it comes out repaired, with no anvil and no level cost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairByLevel` | `25, 50, 100` | Durability each plank or ingot restores at levels 1, 2 and 3. |

### Bench Cover

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bench Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-blocking/3-bench-cover.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While you have a Portable Table open, hits from the front are taken by the shield in your off hand, so you can craft in the field without turning your back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wearByLevel` | `2, 3, 4` | Shield durability each stopped hit costs at levels 1, 2 and 3. |
| `minFacingAlignment` | `0.15` | How squarely the attacker must face you, from -1 to 1. |

## Brewing

Crafting leading Brewing makes the Distilled Artisan.

### Brewed Rations

First slot. No cooldown.

Craft a food with a potion and you get portions that each give the potion's effect when eaten, for part of its length.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `portionsByLevel` | `2, 3, 4` | Portions one food and one potion make at levels 1, 2 and 3. |
| `lengthByLevel` | `0.5, 0.75, 1` | Share of the potion's length each portion gives at levels 1, 2 and 3. |

### Potion Splice

<div class="adapt-demo">
<video aria-label="First-person demonstration of Potion Splice" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/2-potion-splice.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Two potions of the same effect crafted together make one bottle that lasts the longer length plus part of the shorter.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shorterShareByLevel` | `0.25, 0.4, 0.6` | Share of the shorter potion's length added at levels 1, 2 and 3. |

### Steeped Lining

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steeped Lining" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/3-steeped-lining.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Armor crafted with a beneficial potion holds a little of it. When the wearer is hit, the piece can give a few seconds of that effect, once every 30 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.15, 0.2` | Chance per hit a steeped piece gives its effect at levels 1, 2 and 3. |
| `effectTicks` | `100` | Ticks of the effect a steeped piece gives. |
| `pieceCooldownMillis` | `30000` | Milliseconds before the same piece can give its effect again. |

## Chronos

Crafting leading Chronos makes the Timeless Artisan.

### Undo the Craft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Undo the Craft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/1-undo-the-craft.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Taking apart a piece you crafted a short while ago with Deconstruction gives back more of its ingredients, as if the craft never happened.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.75, 0.9, 1` | Share of the ingredients given back inside the window at levels 1, 2 and 3. |
| `windowMillisByLevel` | `120000, 300000, 600000` | How long after the craft the larger refund lasts at levels 1, 2 and 3, in milliseconds. |

### Clockwork Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clockwork Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/2-clockwork-edge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Craft a sword or axe with a clock to make it carry Aberrant Touch. Its hits add slowness stacks that root a target at the threshold.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsPerStackByLevel` | `2, 1, 1` | Hits for one slowness stack at levels 1, 2 and 3. |
| `levelsBelowByLevel` | `2, 1, 0` | Levels below your Aberrant Touch the stacks cap at, at levels 1, 2 and 3. |
| `rootAtStacks` | `4` | Stacks that root the target. |
| `slownessTicks` | `60` | Ticks each slowness stack lasts. |
| `rootTicks` | `30` | Ticks a root holds. |
| `rootAmplifier` | `6` | Slowness amplifier of the root. |

### Familiar Pattern

<div class="adapt-demo">
<video aria-label="First-person demonstration of Familiar Pattern" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/3-familiar-pattern.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Crafting the same recipe again soon after hands some ingredients back. Each repeat refreshes the window.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `refundByLevel` | `1, 1, 2` | Ingredients handed back per repeat at levels 1, 2 and 3. |
| `windowMillisByLevel` | `10000, 20000, 30000` | How long a craft is remembered at levels 1, 2 and 3, in milliseconds. |
| `minimumMaterials` | `3` | Different materials a recipe needs before repeats refund, as Thrifty Hands asks. |

## Discovery

Crafting leading Discovery makes the Wayfaring Artisan.

### Charted Compass

<div class="adapt-demo">
<video aria-label="First-person demonstration of Charted Compass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/1-charted-compass.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Crafting a compass points your compass at the nearest structure Sixth Sense tracks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `500, 1000, 2000` | Blocks searched for a structure at levels 1, 2 and 3. |
| `mostSearches` | `4` | Structure kinds searched per craft, in Sixth Sense's order. |

### Sherd Mold

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sherd Mold" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/2-sherd-mold.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

With Relic Appraiser, a pottery sherd pressed into clay at the table makes a copy of it, and the original comes back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `clayByLevel` | `4, 3, 2` | Clay balls one copy costs at levels 1, 2 and 3, counting the one in the grid. |
| `copiesPerDayByLevel` | `1, 2, 3` | Copies a day at levels 1, 2 and 3. |

### Dissected Gear

Third slot. No cooldown.

Taking apart gear a mob dropped with Deconstruction counts toward that species' Field Notes as kills.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `killsByLevel` | `1, 2, 3` | Kills counted per piece taken apart at levels 1, 2 and 3. |
| `dailyCap` | `10` | Most kills a day counted this way for one species. |
| `bonusPerKill` | `0.15` | Field Notes bonus banked per counted kill, as Field Notes banks for a real kill. |
| `speciesCap` | `2` | Most Field Notes bonus this can bank for one species. |

## Enchanting

Crafting leading Enchanting makes the Runic Artisan.

### Etched Reforge

First slot. No cooldown.

Reforge gear at a smithing table with an enchanted book in the template slot to write the book's enchantments onto it. At level 3 a Masterwork piece also raises its lowest enchantment one level.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `enchantmentsByLevel` | `1, 2, 3` | Enchantments of the book written at levels 1, 2 and 3, highest level first. |
| `maxLevels` | `"protection:4", "fire_protection:4", "blast_protection:4", "projectile_protection:4", "feather_falling:4", "respiration:3", "depth_strider:3", "thorns:3", "unbreaking:3", "sharpness:5", "smite:5", "bane_of_arthropods:5", "knockback:2", "fire_aspect:2", "looting:3", "sweeping_edge:3", "efficiency:5", "fortune:3", "power:5", "punch:2", "luck_of_the_sea:3", "lure:3", "loyalty:3", "impaling:5", "riptide:3", "quick_charge:3", "piercing:4", "soul_speed:3", "swift_sneak:3", "density:5", "breach:4", "wind_burst:3"` | Highest level each enchantment can be raised to, as id:level without the minecraft prefix. |

### Unpicked Runes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unpicked Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-enchanting/2-unpicked-runes.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Taking apart an enchanted item with Deconstruction can give back one of its enchantments as a book.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.2, 0.35, 0.5` | Chance of the book at levels 1, 2 and 3. |

### Masterwork Discount

Third slot. No cooldown.

Masterwork gear costs fewer levels at the anvil, on top of Anvil Savant.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `levelsByLevel` | `1, 2, 3` | Levels taken off each anvil combine at levels 1, 2 and 3. |

## Excavation

Crafting leading Excavation makes the Earthen Artisan.

### Sifter's Grid

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sifter&#x27;s Grid" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/1-sifters-grid.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Gravel, sand or mud crafted with a string sieves into flint, a clay ball or packed mud, and every so many sifts turn up a Treasure Hunter find.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `siftsPerRollByLevel` | `16, 12, 8` | Sifted items between treasure rolls at levels 1, 2 and 3. |
| `lootTable` | `"BONE:30:1:2", "FLINT:30:1:2", "CLAY_BALL:15:1:3", "ANGLER_POTTERY_SHERD:6:1:1", "ARMS_UP_POTTERY_SHERD:6:1:1", "SKULL_POTTERY_SHERD:4:1:1", "EMERALD:3:1:1"` | Weighted treasure entries formatted as MATERIAL:weight:min:max. |

### Clay Thrift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clay Thrift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/2-clay-thrift.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Crafting with sand, clay or mud can hand one unit back, even on single material recipes like sandstone and bricks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.2, 0.3` | Chance per craft to hand back a unit at levels 1, 2 and 3. |
| `softMaterials` | `"sand", "red_sand", "clay", "clay_ball", "mud", "packed_mud", "gravel", "soul_sand", "soul_soil"` | Item ids, without the minecraft prefix, that count as soft ground materials. |

### Masterwork Spade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Masterwork Spade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/3-masterwork-spade.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A Masterwork shovel digs wider: Tunneler takes extra cells around each block while the shovel keeps its bonus durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cellsByLevel` | `1, 2, 3` | Extra cells taken around each block at levels 1, 2 and 3. |
| `durabilityPerCell` | `1` | Shovel durability each extra cell costs, as Tunneler charges. |

## Golemancy

Crafting leading Golemancy makes the Clockwork Artisan.

### Bench Runes

First slot. No cooldown.

Tier 1 runes can be crafted at a crafting table from their four plinth items around a blank rune, for fewer levels and no ritual. At level 3 Thrifty Hands can hand one of the four back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `levelShareByLevel` | `0.75, 0.6, 0.5` | Share of the ritual's levels a bench rune costs at levels 1, 2 and 3. |
| `thriftChance` | `0.25` | Chance at level 3 that Thrifty Hands hands back one of the four plinth items. |

### Workshop Golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Workshop Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/2-workshop-golems.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Opening a crafting table lends the stacks in your golems' home chests nearby to your inventory, so crafts and Bulk Artisan batches can draw on them. What is left goes back when the table closes.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `16, 24, 32` | Blocks to the farthest home chest read at levels 1, 2 and 3. |
| `mostChests` | `8` | Most home chests one table reads. |
| `mostStacks` | `27` | Most stacks one table lends, never more than your free slots. |

### Walking Workshop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Walking Workshop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/3-walking-workshop.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak right-click one of your golems with an empty hand to open a station kept in its home chest, wherever the golem has walked, with no Portable Tables hunger. A crafting table works from level 1, stonecutters, looms and cartography tables from level 2, anvils and grindstones at level 3.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `homeChestReach` | `96` | Farthest a golem can be from its home chest and still open its stations, in blocks. |

## Herbalism

Crafting leading Herbalism makes the Verdant Artisan.

### Gardener's Masterwork

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gardener&#x27;s Masterwork" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-herbalism/1-gardeners-masterwork.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Hoes you craft can roll Masterwork reach. A reach hoe makes Harvest and Replant take the 3 by 3 around the crop, and the top roll at level 3 reaches 5 by 5.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachChanceByLevel` | `0.2, 0.35, 0.5` | Share of crafted hoes that roll reach at levels 1, 2 and 3. |
| `topRollChance` | `0.25` | Share of level 3 reach rolls that reach 5 by 5 instead of 3 by 3. |

### Homegrown Portions

Second slot. No cooldown.

Food you craft or smelt from crops you harvested yourself rolls Provisioner a second time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.3, 0.5, 0.7` | Chance of the second roll at levels 1, 2 and 3. |
| `portions` | `1` | Extra portions the second roll gives. |
| `dishes` | `"bread", "cookie", "pumpkin_pie", "cake", "baked_potato", "mushroom_stew", "beetroot_soup", "rabbit_stew", "suspicious_stew"` | Dishes that count as food besides what the server calls edible, as ids without the minecraft prefix. |

### Seed Satchel

Third slot. No cooldown.

When the seeds in your hand run out, Seed Sower keeps sowing from the same seeds in the backpacks you carry.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `backpacksByLevel` | `1, 2, 3` | Backpacks searched at levels 1, 2 and 3. |

## Hunter

Crafting leading Hunter makes the Feral Artisan.

### Trophy Forging

First slot. No cooldown.

A weapon you craft from the drops of a Trophy Skinner kill remembers that species and deals more damage to it. The species is written on the item.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.1, 0.15, 0.2` | Extra damage against the remembered species at levels 1, 2 and 3. |

### Snare Kit

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snare Kit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-hunter/2-snare-kit.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

The Hunter's Snare recipe makes more snares, and a craft that rolls Masterwork makes extra ones.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `snaresByLevel` | `3, 4, 5` | Snares one craft makes at levels 1, 2 and 3. |
| `masterworkExtraByLevel` | `1, 2, 3` | Extra snares when the craft rolls Masterwork at levels 1, 2 and 3. |

### Hunter's Rations

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hunter&#x27;s Rations" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-hunter/3-hunters-rations.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Food you cook or craft from meat your kills dropped gives a burst of Hunter's Speed when eaten.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedMillisByLevel` | `3000, 5000, 8000` | How long the speed lasts at levels 1, 2 and 3, in milliseconds. |
| `speedAmplifier` | `1` | Speed amplifier, 0 for Speed I. |

## Kinetics

Crafting leading Kinetics makes the Kinetic Artisan.

### Rolling Workshop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rolling Workshop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-kinetics/1-rolling-workshop.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Portable Table opened while you sprint, skate or fall remembers your speed, and closing it gives that speed back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keptByLevel` | `0.6, 0.8, 1` | Share of your speed given back at levels 1, 2 and 3. |
| `minimumSpeed` | `0.05` | Least speed, in blocks per tick, that counts as moving. |

### Gust Batch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gust Batch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-kinetics/2-gust-batch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Wind charges come off your bench in bigger batches, and the ones you crafted burst wider when thrown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraByLevel` | `1, 2, 3` | Extra wind charges per craft at levels 1, 2 and 3. |
| `burstScaleByLevel` | `1.1, 1.2, 1.3` | How much wider a crafted charge bursts at levels 1, 2 and 3. |
| `vanillaRadius` | `2.5` | Blocks a plain wind charge bursts across; only what lies past it gets the extra push. |
| `push` | `0.8` | Outward push given past the plain burst. |
| `lift` | `0.35` | Upward lift given past the plain burst. |

### Ballast Packs

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ballast Packs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-kinetics/3-ballast-packs.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Full backpacks you carry weigh you down usefully: while sneaking with a mace or spear, each one adds to Heavy Frame's knockback resistance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perPackByLevel` | `0.05, 0.08, 0.1` | Knockback resistance per full backpack at levels 1, 2 and 3. |
| `mostPacks` | `3` | Most backpacks that count. |

## Nether

Crafting leading Nether makes the Infernal Artisan.

### Hellforged Smithing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellforged Smithing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-nether/1-hellforged-smithing.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Gear you upgrade to netherite at a smithing table has a high Masterwork chance. Each Masterwork netherite piece you wear adds a chance to shrug off wither and fire.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `masterworkChanceByLevel` | `0.4, 0.7, 1` | Chance a netherite upgrade rolls Masterwork at levels 1, 2 and 3. |
| `resistPerPieceByLevel` | `0.05, 0.07, 0.1` | Resist chance each worn Masterwork netherite piece adds at levels 1, 2 and 3. |

### Crafted Skulls Burn

Second slot. No cooldown.

Wither skeleton skulls you craft can fly charged when you throw them with Wither Skull Throw, hitting harder and withering longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargedByLevel` | `0.25, 0.5, 0.75` | Chance a thrown crafted skull flies charged at levels 1, 2 and 3. |
| `damageScale` | `1.5` | Damage times this for a charged skull. |
| `witherTicks` | `160` | Ticks of Wither II a charged skull leaves. |

### Field Smelter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Smelter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-nether/3-field-smelter.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 20 s, 10 s at levels 1, 2 and 3.

With a blast furnace in your main hand, right-click lava or a magma block to smelt the raw ore you carry on the spot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 20000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsByLevel` | `8, 16, 32` | Raw ore smelted per use at levels 1, 2 and 3. |

## Pickaxes

Crafting leading Pickaxes makes the Deep Artisan.

### Grid Smelter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grid Smelter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-pickaxe/1-grid-smelter.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Raw iron, gold and copper smelt into ingots in your crafting grid, burning a little coal from your inventory. At level 3 Autosmelt can add an ingot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `orePerCoalByLevel` | `8, 12, 16` | Raw ore smelted per coal or charcoal burned at levels 1, 2 and 3. |

### Deep Masterwork

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Masterwork" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-pickaxe/2-deep-masterwork.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Masterwork pickaxes dig deepslate and obsidian faster, on top of Deep Core and Obsidian Rush.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `0.1, 0.2, 0.3` | Extra break speed at levels 1, 2 and 3. |
| `durationTicks` | `40` | Ticks each surge of speed lasts, renewed while you keep digging. |

### Chisel Kit

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chisel Kit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-pickaxe/3-chisel-kit.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 s.

Craft a chisel from flint and an iron nugget. It chisels ore as Ore Chisel does without touching your pickaxe, and wears out after a set number of uses.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `usesByLevel` | `8, 16, 24` | Uses a chisel lasts at levels 1, 2 and 3. |
| `dropChance` | `0.25` | Chance each use chips off a piece of the ore. |

## Ranged

Crafting leading Ranged makes the Far-Sighted Artisan.

### Masterwork Fletching

<div class="adapt-demo">
<video aria-label="First-person demonstration of Masterwork Fletching" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/1-masterwork-fletching.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Arrows you craft roll Masterwork, each stack of a shift click batch on its own. A Masterwork arrow flies faster, and at level 3 it pierces one more mob.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `0.1, 0.2, 0.3` | Extra speed of a Masterwork arrow at levels 1, 2 and 3. |
| `pierceByLevel` | `0, 0, 1` | Extra mobs a Masterwork arrow pierces at levels 1, 2 and 3. |

### Tipping Batch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tipping Batch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/2-tipping-batch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

One lingering potion around arrows tips more than the usual eight, taking the extra plain arrows from your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arrowsByLevel` | `16, 24, 32` | Arrows one potion tips at levels 1, 2 and 3. |

### Masterwork Bowstring

<div class="adapt-demo">
<video aria-label="First-person demonstration of Masterwork Bowstring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/3-masterwork-bowstring.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Bows and crossbows you craft roll Masterwork, and a Masterwork bow draws faster: a part draw shoots as if pulled further.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drawByLevel` | `0.1, 0.15, 0.2` | How much further along a part draw counts at levels 1, 2 and 3. |

## Rift

Crafting leading Rift makes the Rifted Artisan.

### Ender Workbench

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ender Workbench" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-rift/1-ender-workbench.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Opening a crafting table, a Portable Table included, lends the first slots of your ender chest to your inventory, so crafts and Bulk Artisan batches can use them. What is left goes back when the table closes.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slotsByLevel` | `9, 18, 27` | Ender chest slots a table reads at levels 1, 2 and 3. |

### Rift Artisan

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Artisan" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-rift/2-rift-artisan.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Rift Gate eyes, Reliquary Portkeys and eyes of ender you craft can come out as a pair.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.15, 0.25, 0.35` | Chance of the pair at levels 1, 2 and 3. |

### Void-Stitched Armor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void-Stitched Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-rift/3-void-stitched-armor.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Void Skin saves you with no ender pearl to spend, a worn Masterwork piece pays instead with part of its bonus.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `costByLevel` | `0.4, 0.3, 0.2` | Share of the piece's Masterwork bonus a save burns at levels 1, 2 and 3. |

## Seaborne

Crafting leading Seaborne makes the Tidal Artisan.

### Trident Pattern

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trident Pattern" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-seaborne/1-trident-pattern.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

You learn a trident recipe: 3 prismarine crystals over a stick and a nautilus shell, with 2 prismarine shards. Tridents you craft can roll Masterwork.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceScaleByLevel` | `0.5, 0.75, 1` | Share of your Masterwork chance a crafted trident rolls at levels 1, 2 and 3. |

### Air Rations

<div class="adapt-demo">
<video aria-label="First-person demonstration of Air Rations" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-seaborne/2-air-rations.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Fish you cook or craft into a meal gives Water Breathing when eaten.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `breathMillisByLevel` | `5000, 8000, 12000` | How long Water Breathing lasts at levels 1, 2 and 3, in milliseconds. |

### Net Maker

Third slot. No cooldown.

Fishing rods you craft roll Masterwork, and fishing with a Masterwork rod raises Fisher's Fantasy's bonus chance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.05, 0.1, 0.15` | Extra bonus chance per catch at levels 1, 2 and 3. |
| `bonusXp` | `4` | Experience orbs a bonus catch awards, as Fisher's Fantasy does. |

## Stealth

Crafting leading Stealth makes the Silent Artisan.

### Felt Lining

First slot. No cooldown.

Armor you craft is lined. Wearing enough of your own pieces, mobs that are not looking at you do not notice you, as Silent Step would.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `piecesByLevel` | `4, 3, 2` | Own crafted pieces needed at levels 1, 2 and 3. |
| `lookingAlignment` | `0.3` | How squarely a mob must face you to still notice you, from -1 to 1. |

### Soft Soles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soft Soles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/2-soft-soles.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Boots you craft have soft soles. Wearing them, sculk sensors and shriekers do not hear your steps, as at Trap Sense's top level. From level 2 they do not hear your landings and swimming either, and at level 3 your eating, drinking and handling of items.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `quietWindowMillis` | `4000` | After a hushed vibration, how long later ones are hushed without a new cue, in milliseconds. |

### Skull Mask

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Mask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/3-skull-mask.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A mob head you craft with Craftable Skulls is a mask. Wearing it, mobs of its kind do not notice you, as if Silent Step hid you, until you come close or strike one.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `noticeDistanceByLevel` | `8, 5, 2` | Blocks within which a mob of the mask's kind still notices you at levels 1, 2 and 3. |

## Swords

Crafting leading Swords makes the Bladed Artisan.

### Bladesmith's Bench

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bladesmith&#x27;s Bench" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-swords/1-bladesmiths-bench.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Swords you craft that roll Masterwork also roll extra attack damage. Tinkerer merging two swords adds their Heirloom Edge kills together.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minimumByLevel` | `0.5, 0.5, 1` | Least extra attack damage a Masterwork sword rolls at levels 1, 2 and 3. |
| `maximumByLevel` | `1, 2, 3` | Most extra attack damage a Masterwork sword rolls at levels 1, 2 and 3. |

### Pocket Whetstone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Whetstone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-swords/2-pocket-whetstone.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 min.

Sneak right-click with a sword while holding a grindstone in your off hand to run Whetstone Ritual without placing it, at part of its bonus.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 60000, 60000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the ritual's sharpness a held grindstone gives at levels 1, 2 and 3. |

### Mended Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mended Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-swords/3-mended-edge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A sword with a Masterwork bonus regains durability on each kill.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairByLevel` | `1, 2, 3` | Durability regained per kill at levels 1, 2 and 3. |

## Taming

Crafting leading Taming makes the Wild Artisan.

### Fitted Tack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fitted Tack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-taming/1-fitted-tack.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8.5 s, 7 s, 5 s at levels 1, 2 and 3.

Wolf armor, horse armor and saddles you craft roll Masterwork. A pet wearing a Masterwork piece heals more from Tame Regeneration, more often.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8500, 7000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healScaleByLevel` | `1.25, 1.5, 2` | Tame Regeneration healing times this for a pet in Masterwork tack, at levels 1, 2 and 3. |

### Crafted Treats

<div class="adapt-demo">
<video aria-label="First-person demonstration of Crafted Treats" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-taming/2-crafted-treats.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Food you craft with Provisioner can be fed to your pets. It heals them twice as much and gives them Pack Leader Aura's speed for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedMillisByLevel` | `5000, 10000, 15000` | How long a treat speeds the pet at levels 1, 2 and 3, in milliseconds. |
| `healing` | `8` | Health a treat restores, twice what a plain feed gives. |
| `speedAmplifier` | `0` | Speed amplifier a treat gives, 0 for Speed I. |
| `dishes` | `"bread", "cookie", "pumpkin_pie", "cake", "baked_potato", "mushroom_stew", "beetroot_soup", "rabbit_stew"` | Dishes that count as food besides what the server calls edible, as ids without the minecraft prefix. |

### Pet Collar

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Collar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-taming/3-pet-collar.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s.

Craft a collar from leather and an iron nugget and put it on a pet. Sneak right-click with a collar to call collared pets to you from anywhere in the world.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 30000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petsByLevel` | `1, 2, 3` | Pets you can collar at levels 1, 2 and 3. |

## TragOul

Crafting leading TragOul makes the Sanguine Artisan.

### Blood Set Craft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Set Craft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-tragoul/1-blood-set-craft.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A kept globe in your off hand is spent by the next tool or armor craft. A blood globe makes it roll Masterwork from the top of its range, sure at level 3; a bone globe hands back one of every input.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `topShareByLevel` | `0.5, 0.333, 0.25` | Top share of the Masterwork bonus range a blood globe rolls from at levels 1, 2 and 3. |

### Ossuary Repair

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ossuary Repair" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-tragoul/2-ossuary-repair.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Put bones around a damaged armor piece at a crafting table to repair it. Armor mended this way absorbs a little more through Marrow Armor.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairPerBoneByLevel` | `8, 12, 16` | Durability each bone restores at levels 1, 2 and 3. |
| `marrowByLevel` | `0.05, 0.1, 0.15` | Marrow Armor bonus written on a mended piece at levels 1, 2 and 3. |
| `marrowShare` | `0.25` | Share of a hit one full point of bonus takes off, standing in for Marrow Armor's own absorb. |
| `mostReduction` | `0.15` | Most of a hit the mended pieces together take off. |

### Charnel Compactor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Charnel Compactor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-tragoul/3-charnel-compactor.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

The Compactor also presses bones into bone blocks and rotten flesh into leather, and every 9 bone blocks it presses can make a bone globe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonesPerBlock` | `3` | Bones pressed into one bone block. |
| `fleshPerLeather` | `2` | Rotten flesh pressed into one leather. |
| `blocksPerGlobe` | `9` | Bone blocks pressed for each globe roll. |
| `globeChanceByLevel` | `0.333, 0.5, 1` | Chance each roll makes a bone globe at levels 1, 2 and 3. |

## Unarmed

Crafting leading Unarmed makes the Iron-Fisted Artisan.

### Hand Wraps

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hand Wraps" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-unarmed/1-hand-wraps.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A new recipe, string around leather, makes hand wraps for the off hand. Bare handed punches with them on deal more damage, and crafted wraps can roll Masterwork to last longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `1, 1.5, 2` | Fist damage the wraps add at levels 1, 2 and 3. |
| `punches` | `96` | Punches fresh wraps last before Masterwork adds its points. |

### Stitched Combo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stitched Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-unarmed/2-stitched-combo.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Masterwork on your hand wraps holds more Combo Chain stacks, one for each 50 points of Masterwork.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `1, 2, 3` | Most extra stacks at levels 1, 2 and 3. |
| `pointsPerStack` | `50` | Masterwork points per extra stack. |
| `damagePerStack` | `0.05` | Damage each extra stack adds, as a share of the punch. |

### Quick Rewrap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quick Rewrap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-unarmed/3-quick-rewrap.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When your hand wraps wear out, they rewrap from string in your inventory before the next punch lands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stringByLevel` | `3, 2, 1` | String one rewrap uses at levels 1, 2 and 3. |
| `restoredByLevel` | `0.5, 0.75, 1` | Share of the wraps' durability restored at levels 1, 2 and 3. |

## Fuel

An upgrade that overcharges with Crafting's Fuel takes 1 iron nugget. The settings are in `adaptations/adapt/crafting/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `amount` | `1` | Iron nuggets taken per use. |

## See also

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Crafting upgrades](/adapt/upgrades/crafting). Skill: [Crafting](/adapt/17-skill-crafting).
