---
title: "Mutation Abilities - Discovery"
description: "The abilities of every mutation Discovery leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) Discovery leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When Discovery is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/discovery/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/discovery/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

Discovery leading Agility makes the Fleet Seeker.

### Lookout Pulse

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lookout Pulse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/1-lookout-pulse.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s.

A Cartographer Pulse sent while you are 10 or more blocks above the ground, from a wall latch or the top of a high jump, reaches farther and can mark more than one structure.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 20000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minimumHeight` | `10` | Blocks of air below you a pulse needs to count as sent from high up. |
| `rangeMultiplierByLevel` | `1.5, 1.75, 2` | Pulse range multiplier at levels 1, 2 and 3. |
| `marksByLevel` | `1, 2, 3` | Structures marked at levels 1, 2 and 3, each of a different kind. |
| `structureTypes` | `"minecraft:jigsaw", "minecraft:ruined_portal", "minecraft:mineshaft", "minecraft:desert_pyramid", "minecraft:jungle_temple", "minecraft:shipwreck"` | Structure kinds searched, in order, until enough are marked. |
| `extraSearches` | `1` | Searches allowed past the number of marks, for kinds that are not in range. |
| `lineTicks` | `80` | How long each direction line shows, in ticks. |

### Perched Eye

<div class="adapt-demo">
<video aria-label="First-person demonstration of Perched Eye" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/2-perched-eye.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While you hang on a wall latch, Keen Eye outlines chests and spawners all around you, through the wall you cling to.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `12, 16, 20` | Reach of the outline at levels 1, 2 and 3, in blocks. |
| `maxOutlines` | `12` | Most containers outlined per pulse. |
| `outlineTicks` | `30` | How long each outline shows, in ticks. |

### Calculated Fall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Calculated Fall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/3-calculated-fall.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

A fall that would drop you to Experimental Resistance's threshold rolls you out of it as a Roll Landing would, no sneak needed, paid in levels instead of food.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthThreshold` | `10` | Health a fall must leave you at or below to set the roll off, as Experimental Resistance's threshold. |
| `levelCostByLevel` | `3, 2, 1` | Levels a roll costs at levels 1, 2 and 3. |
| `reduction` | `0.5` | Share of the fall the roll takes away. |
| `proneTicks` | `10` | Ticks you stay low after the roll. |

## Architect

Discovery leading Architect makes the Stonewrought Seeker.

### Pulse Chalk Line

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pulse Chalk Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/1-pulse-chalk-line.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Cartographer Pulse also draws a Chalk Line guide along the ground toward the structure it finds. From level 2, a block placed on the guide lays a road along it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `guideBlocksByLevel` | `24, 40, 64` | Guide length at levels 1, 2 and 3, in blocks. |
| `roadFromLevel` | `2` | The level from which a block placed on the guide lays a road. |
| `roadBlocks` | `8` | Most road blocks laid per placed block. |
| `segmentBlocks` | `4` | Blocks per drawn guide segment. |
| `guideMillis` | `60000` | How long the guide stays, in milliseconds. |

### Rubble Payment

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rubble Payment" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/2-rubble-payment.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Experimental Resistance can take building blocks from your inventory in place of levels when it saves you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerLevelByLevel` | `16, 12, 8` | Building blocks taken for each level the save costs, at levels 1, 2 and 3. |

### Overlook Platform

<div class="adapt-demo">
<video aria-label="First-person demonstration of Overlook Platform" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/3-overlook-platform.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 2 min, 90 s, 1 min at levels 1, 2 and 3.

Finding a new biome or structure refills Magic Foundation's block budget and clears its cooldown, so you can bridge out over what you just found.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `120000, 90000, 60000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `refillByLevel` | `0.5, 0.75, 1` | Share of the block budget refilled at levels 1, 2 and 3. |

## Axes

Discovery leading Axes makes the Cleaving Seeker.

### Timber Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Timber Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/1-timber-survey.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sixth Sense also points at the nearest wood you have never felled. The first log you fell of a new wood pays an experience bounty and refills Bark Hide.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bountyExperience` | `30` | Experience points of a full bounty, before the level's share. |
| `bountyShareByLevel` | `0.5, 0.75, 1` | Share of the bounty paid at levels 1, 2 and 3. |
| `refillStacksByLevel` | `2, 4, 8` | Bark Hide stacks refilled at levels 1, 2 and 3, never past Bark Hide's ceiling. |
| `reach` | `32` | How far around you new wood is looked for, in blocks. |
| `gridStep` | `4` | Blocks between the sampled columns. |
| `canopyDepth` | `10` | Blocks below the top of a column searched for a log. |
| `scanMillis` | `4000` | Milliseconds between wood searches for one player. |

### Keen Felling

<div class="adapt-demo">
<video aria-label="First-person demonstration of Keen Felling" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/2-keen-felling.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Keen Eye picks out the heart log of a tree you look at. Break that log with an axe and the whole tree comes down, without Timberfall.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxLogsByLevel` | `12, 20, 32` | Most logs felled at levels 1, 2 and 3. |
| `radius` | `6` | How far from the heart log the tree's logs are gathered, in blocks. |
| `trunkSearch` | `12` | How far up and down the trunk is followed, in blocks. |
| `lookReach` | `8` | How far you can look at a log to mark its heart, in blocks. |

### Heartwood Ward

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heartwood Ward" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/3-heartwood-ward.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Experimental Resistance saves you, it spends your Bark Hide stacks before your experience.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `levelsPerStackByLevel` | `2, 3, 4` | Levels of the save's price one Bark Hide stack covers at levels 1, 2 and 3. |

## Blocking

Discovery leading Blocking makes the Shielded Seeker.

### Read the Strike

<div class="adapt-demo">
<video aria-label="First-person demonstration of Read the Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-blocking/1-read-the-strike.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While Insight is on a creature, its next attack on you is parried as a Perfect Guard if you hold a shield, raised or not. Each parry pays experience.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `1500, 2000, 3000` | How long after you look away the parry stays ready, at levels 1, 2 and 3, in milliseconds. |
| `creatureCooldownMillisByLevel` | `20000, 15000, 10000` | How long before the same creature can be parried again, at levels 1, 2 and 3, in milliseconds. |
| `experiencePerParry` | `3` | Experience points each parry pays, never for a farmed creature. |
| `knockback` | `0.6` | Speed the parried creature is pushed back with. |
| `gazeRange` | `16` | Farthest a creature can be read from, in blocks. |

### Aimed Warning

<div class="adapt-demo">
<video aria-label="First-person demonstration of Aimed Warning" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-blocking/2-aimed-warning.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Skeletons, pillagers and other shooters drawing on you glow through walls. Raise your shield within a moment of the glow and their first arrow is turned back as Mirror Block would.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 24, 32` | Reach of the warning at levels 1, 2 and 3, in blocks. |
| `raiseMillisByLevel` | `500, 750, 1000` | Time after the glow to raise the shield at levels 1, 2 and 3, in milliseconds. |
| `returnSpeed` | `1` | Speed of the returned arrow as a share of its incoming speed. |
| `maxShooters` | `8` | Most new shooters marked per scan. |

### Lesson Learned

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lesson Learned" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-blocking/3-lesson-learned.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Experimental Resistance saves you with a shield in hand, it takes its price from the shield instead of your experience.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durabilityByLevel` | `50, 40, 30` | Shield durability one save costs at levels 1, 2 and 3. |

## Brewing

Discovery leading Brewing makes the Distilled Seeker.

### Local Remedy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Local Remedy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/1-local-remedy.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your first visit to a biome brews a potion suited to it into an empty bottle you carry: Fire Resistance in the Nether, Water Breathing at sea, Night Vision in deep caves, Swiftness on plains.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minutesByLevel` | `1, 2, 3` | Potion length at levels 1, 2 and 3, in minutes. |
| `lingeringBonusByLevel` | `0, 0.5, 1` | Extra length with Master Distiller, which stands in for Lingering Brew, at levels 1, 2 and 3. |

### Potion Pawn

<div class="adapt-demo">
<video aria-label="First-person demonstration of Potion Pawn" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/2-potion-pawn.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Experimental Resistance drinks a healing or regeneration potion from your inventory when it saves you, and takes fewer levels for it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fewerLevelsByLevel` | `1, 2, 3` | Levels taken off the save's price for the potion, at levels 1, 2 and 3. |

### Specimen Jar

<div class="adapt-demo">
<video aria-label="First-person demonstration of Specimen Jar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/3-specimen-jar.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

The first kill of a species for Field Notes can drop a brewing ingredient taken from it: spider eyes, slime balls, blaze powder, phantom membrane or ghast tears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.3, 0.5, 0.7` | Chance of the ingredient at levels 1, 2 and 3. |

## Chronos

Discovery leading Chronos makes the Timeless Seeker.

### First Sight Mark

<div class="adapt-demo">
<video aria-label="First-person demonstration of First Sight Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/1-first-sight-mark.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

The first visit to a biome or structure marks the spot. For a while, a clock click returns you there.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `markMillisByLevel` | `30000, 60000, 120000` | How long the mark lasts at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `128, 256, 512` | Farthest you can be from the mark and return, at levels 1, 2 and 3, in blocks. |

### Timeworn Relics

<div class="adapt-demo">
<video aria-label="First-person demonstration of Timeworn Relics" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/2-timeworn-relics.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Relic Appraiser also stores time in the Time in a Bottle you carry, more for rarer finds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `secondsByLevel` | `30, 60, 90` | Seconds stored for a music disc, the rarest relic, at levels 1, 2 and 3. |
| `headShare` | `0.75` | Share of the time a mob head stores. |
| `trimShare` | `0.5` | Share of the time an armor trim template stores. |
| `sherdShare` | `0.25` | Share of the time a pottery sherd stores. |
| `maxStoredSeconds` | `600` | Most seconds a bottle can hold through this ability. |

### Stalled Spawner

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stalled Spawner" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/3-stalled-spawner.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 2 min, 90 s, 1 min at levels 1, 2 and 3.

Click a clock while looking at a spawner and it stops spawning for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `120000, 90000, 60000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stallMillisByLevel` | `30000, 60000, 90000` | How long the spawner stops at levels 1, 2 and 3, in milliseconds. |
| `spawnRadius` | `6` | Distance from the spawner within which its spawns are stopped, in blocks. |

## Crafting

Discovery leading Crafting makes the Forged Seeker.

### Novel Craft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Novel Craft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-crafting/1-novel-craft.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

The first time you ever craft an item, the craft pays experience for each different material in the recipe. From level 2 it also gives a second result.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `experiencePerMaterialByLevel` | `2, 3, 5` | Experience points per different material at levels 1, 2 and 3. |
| `doubleFromLevel` | `2` | The level from which a first craft gives a second result. |

### Fine Brushwork

Second slot. No cooldown.

A brush you crafted yourself works Archaeologist better: a finished suspicious block rolls its rewards more than once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rollsByLevel` | `1, 1, 2` | Extra reward rolls at levels 1, 2 and 3. |
| `chanceShareByLevel` | `0.5, 1, 1` | Share of Archaeologist's reward chance each extra roll gets at levels 1, 2 and 3. |
| `rollChanceWithoutArchaeologist` | `0.12` | Reward chance used when you have not learned Archaeologist. |
| `rareChanceWithoutArchaeologist` | `0.04` | Rare reward chance used when you have not learned Archaeologist. |

### Appraised Salvage

<div class="adapt-demo">
<video aria-label="First-person demonstration of Appraised Salvage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-crafting/3-appraised-salvage.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Gear you found in a structure chest can be appraised. Appraising it pays experience and breaks it down into its materials.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `experienceByLevel` | `5, 8, 12` | Experience points per appraised piece at levels 1, 2 and 3. |
| `materialShareByLevel` | `0.5, 0.75, 1` | Share of the materials given back at levels 1, 2 and 3. |

## Enchanting

Discovery leading Enchanting makes the Runic Seeker.

### Lorekeeper

First slot. No cooldown.

The first time a structure chest's loot rolls as you open it, the enchantments on one enchanted book from the roll rise one level each, never past the vanilla maximum.

| Key | Default | What it does |
|---|---|---|
| `raisesBase` | `1` | Enchantments on the book raised at level 1; each level doubles it. |
| `cooldownMillis` | `0` | Cooldown after a book rises, in milliseconds. |

### Brushed Tome

Second slot. No cooldown.

Brushing suspicious sand or gravel can uncover an enchanted book alongside Archaeologist's rewards.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.02, 0.04, 0.06` | Chance of a book per finished block at levels 1, 2 and 3. |
| `minEnchantLevels` | `5` | Fewest enchanting levels the book is made with. |
| `maxEnchantLevels` | `20` | Most enchanting levels the book is made with. |

### Rune Insight

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rune Insight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-enchanting/3-rune-insight.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

An Insight look on a creature or player also lists the enchantments on its gear. You know what that armor is worth before you swing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `gazeRange` | `24` | Farthest a creature's gear can be read from, in blocks. |

## Excavation

Discovery leading Excavation makes the Earthen Seeker.

### Buried Lead

<div class="adapt-demo">
<video aria-label="First-person demonstration of Buried Lead" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/1-buried-lead.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sixth Sense also tracks buried treasure chests and suspicious sand or gravel near you, with direction and distance on the action bar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 32, 48` | Tracking reach at levels 1, 2 and 3, in blocks. |
| `pulseMillis` | `4000` | Milliseconds between tracking pulses. |

### Deep Brush

Second slot. No cooldown.

Brushing a suspicious block to the end also rolls Treasure Hunter's loot table, so a dig site gives both kinds of finds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rollsByLevel` | `1, 1, 2` | Treasure rolls at levels 1, 2 and 3. |
| `chanceShareByLevel` | `0.5, 1, 1` | Share of the treasure chance each roll gets at levels 1, 2 and 3. |
| `treasureChance` | `0.2` | Treasure chance used when you have not learned Gravekeeper. |

### Earthen Armor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earthen Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/3-earthen-armor.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

World Armor counts packed dirt, sand, gravel and clay around you as stone while you stand in a shaft you dug yourself.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `updateMillis` | `3000` | Milliseconds between armor refreshes for one player. |
| `maxBonus` | `6` | Most armor this ability adds. |
| `radius` | `3` | Radius of the block scan around you, in blocks. |
| `stoneShareByLevel` | `0.5, 0.75, 1` | How much soft ground counts as stone at levels 1, 2 and 3. |
| `shaftDigs` | `4` | Soft blocks you broke nearby that make a shaft yours. |
| `shaftRadius` | `2` | Horizontal reach of the shaft around you, in blocks. |
| `shaftDepth` | `8` | Vertical reach of the shaft around you, in blocks. |
| `shaftMemoryMillis` | `600000` | How long a dig still counts, in milliseconds. |
| `rememberedDigs` | `64` | Most digs remembered per player. |

## Golemancy

Discovery leading Golemancy makes the Clockwork Seeker.

### Shared Field Notes

First slot. No cooldown.

Your Field Notes damage bonus against each species applies to your golems' hits too. From level 2, a golem's first kill of a new species pays you its bounty.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Field Notes bonus your golems get at levels 1, 2 and 3. |
| `bountyFromLevel` | `2` | The level from which a golem's first kill of a species pays you its bounty. |

### Explorer's Escort

Second slot. No cooldown.

Your following golems share Trailblazer's reward: on a first visit to a biome or structure they are healed and sped up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `4, 6, 8` | Health restored to each following golem at levels 1, 2 and 3. |
| `speedTicksByLevel` | `200, 300, 400` | Speed length at levels 1, 2 and 3, in ticks. |
| `speedBonus` | `0.4` | Movement speed added to each golem, as a share. |
| `escortRange` | `32` | How far from you a following golem shares the reward, in blocks. |
| `maxGolems` | `8` | Most golems that share the reward. |

### Pointed Gaze

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Hold your Insight gaze on a hostile creature for a moment and your golems nearby go for it, as an Overseer attack signal would send them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `gazeMillisByLevel` | `1500, 1000, 500` | How long you hold the look at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `12, 16, 24` | Reach of the signal at levels 1, 2 and 3, in blocks. |
| `holdMillis` | `10000` | How long golems keep after the creature, in milliseconds. |
| `gazeRange` | `24` | Farthest a creature can be marked from, in blocks. |

## Herbalism

Discovery leading Herbalism makes the Verdant Seeker.

### Botanist's Atlas

<div class="adapt-demo">
<video aria-label="First-person demonstration of Botanist&#x27;s Atlas" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/1-botanists-atlas.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your first visit to a biome hands you one of its native plants: a sapling, seeds or a flower. Keen Eye also outlines rare plants nearby: glow berries, cocoa, pitcher plants and spore blossoms.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 16, 24` | Reach of the rare plant outlines at levels 1, 2 and 3, in blocks. |
| `maxOutlines` | `10` | Most plants outlined per pulse. |
| `pulseMillis` | `5000` | Milliseconds between pulses. |

### Seed Vault

Second slot. No cooldown.

Brushing suspicious sand or gravel can turn up an old seed: torchflower seeds, a pitcher pod, or rarely a sniffer egg.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.05, 0.08, 0.12` | Chance of a seed per finished block at levels 1, 2 and 3. |
| `eggShare` | `0.2` | Share of the seed chance that turns up a sniffer egg instead. |

### Native Ground

<div class="adapt-demo">
<video aria-label="First-person demonstration of Native Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/3-native-ground.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s.

A Cartographer Pulse with a sapling or seeds in your off hand points your compass to the nearest land around you where that plant grows wild.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 20000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `500, 1000, 1500` | Search reach at levels 1, 2 and 3, in blocks; only loaded land is read. |
| `sampleStep` | `16` | Blocks between the read spots, at least 4. |
| `lineTicks` | `80` | How long the direction line shows, in ticks. |

## Hunter

Discovery leading Hunter makes the Feral Seeker.

### Studied Prey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Prey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/1-studied-prey.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Hold an Insight look on a creature for 2 seconds to mark it. A marked creature leaves a Blood Trail from full health and takes more of your Field Notes bonus.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `studyMillis` | `2000` | How long you must hold the look to mark a creature, in milliseconds. |
| `gazeRange` | `24` | Farthest a creature can be studied from, in blocks. |
| `markMillisByLevel` | `10000, 20000, 30000` | How long a mark lasts at levels 1, 2 and 3, in milliseconds. |
| `bonusMultiplierByLevel` | `1.25, 1.5, 2` | Field Notes bonus multiplier on a marked creature at levels 1, 2 and 3. |
| `trailRange` | `48` | How far the marked creature's trail can be followed, in blocks. |
| `maxTracked` | `64` | Most trails kept at once on the server. |

### Cornered in Stone

Second slot. No cooldown.

World Armor rises for a few seconds after you take a hit, so a fight in stone tunnels gets harder to win against you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `armorByLevel` | `1, 2, 3` | Armor points added at levels 1, 2 and 3. |
| `durationTicks` | `120` | How long the extra armor lasts, in ticks. |

### Lucky Dig

Third slot. No cooldown.

While Hunter's Luck is on you after a hit, Archaeologist's rare rewards come up more often.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `1.5, 2, 3` | Rare find chance multiplier at levels 1, 2 and 3. |
| `rareChanceWithoutArchaeologist` | `0.04` | Rare find chance used when you have not learned Archaeologist. |

## Kinetics

Discovery leading Kinetics makes the Kinetic Seeker.

### Pulse Leap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pulse Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/1-pulse-leap.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

A Cartographer Pulse also launches you toward the structure it found, in a drifting hang like Terminal Toggle's until you land.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchBlocksByLevel` | `6, 9, 12` | Blocks of launch at levels 1, 2 and 3. |
| `speedPerRootBlock` | `0.35` | Horizontal speed per square root of the launch blocks. |
| `lift` | `0.6` | Upward speed of the launch. |
| `gravityCut` | `0.6` | Share of gravity taken away while you hang. |
| `maxHangTicks` | `200` | Longest hang, in ticks, in case you never touch the ground. |

### Summit Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Summit Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/2-summit-survey.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s.

At the top of a Moon Jump or Featherweight hop, Sixth Sense lists several structures around you for a few seconds, not only the nearest one.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `listedByLevel` | `2, 3, 4` | Structures listed at levels 1, 2 and 3. |
| `baseRange` | `256` | Search range before the level's bonus, in blocks. |
| `rangeBonusByLevel` | `0.25, 0.5, 1` | Search range bonus at levels 1, 2 and 3, as a share. |
| `listTicks` | `100` | How long the list shows, in ticks. |

### First Footfall

<div class="adapt-demo">
<video aria-label="First-person demonstration of First Footfall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/3-first-footfall.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Landing in a biome you have never visited costs you less fall damage, and gives you a burst of speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fallCutByLevel` | `0.5, 0.75, 1` | Share of the fall damage taken away at levels 1, 2 and 3. |
| `burstTicks` | `100` | Speed burst length before the level's multiplier, in ticks. |
| `burstMultiplierByLevel` | `1.25, 1.5, 2` | Speed burst length multiplier at levels 1, 2 and 3. |
| `speedBonus` | `0.4` | Movement speed added during the burst, as a share. |

## Nether

Discovery leading Nether makes the Infernal Seeker.

### Ember Eye

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ember Eye" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/1-ember-eye.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

In the Nether, Keen Eye also outlines ancient debris, gilded blackstone and chests through the rock around you, on a slow pulse.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 10, 16` | Reach through rock at levels 1, 2 and 3, in blocks. |
| `pulseMillis` | `10000` | Milliseconds between pulses. |
| `maxOutlines` | `12` | Most blocks of each kind outlined per pulse. |

### Basalt Armor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Basalt Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/2-basalt-armor.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

World Armor counts basalt, blackstone and nether bricks as extra hard rock. Fortress halls and basalt deltas armor you more than deep stone.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `updateMillis` | `3000` | Milliseconds between armor refreshes for one player. |
| `maxBonus` | `6` | Most armor this ability adds. |
| `radius` | `3` | Radius of the block scan around you, in blocks. |
| `deepslateShareByLevel` | `0.25, 0.5, 0.75` | Extra weight of each nether rock block at levels 1, 2 and 3, as a share of deepslate's World Armor weight. |

### Lava Reading

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Reading" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/3-lava-reading.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Look at a lava lake for a second and Insight draws the shortest crossing you can make with Lava Walker, with the food it will cost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 32, 48` | Longest crossing read at levels 1, 2 and 3, in blocks each way. |
| `lookMillis` | `1000` | How long you look at the lava before it is read, in milliseconds. |
| `lookReach` | `32` | Farthest lava you can read from, in blocks. |
| `foodPerBlock` | `0.25` | Food a Lava Walker crossing costs per block of lava, for the estimate shown. |
| `lineTicks` | `100` | How long the crossing line shows, in ticks. |

## Pickaxes

Discovery leading Pickaxes makes the Deep Seeker.

### Prospector's Eye

<div class="adapt-demo">
<video aria-label="First-person demonstration of Prospector&#x27;s Eye" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/1-prospectors-eye.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Keen Eye's forward view outlines ore near you, one kind of ore for each amount of that ore you have mined.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `4, 6, 8` | Reach of the ore outlines at levels 1, 2 and 3, in blocks. |
| `minedPerFamilyByLevel` | `128, 96, 64` | Ore of one kind you must have mined to see that kind, at levels 1, 2 and 3. |
| `viewConeCos` | `0.5` | Narrowest view alignment (cosine) that still outlines an ore. |
| `maxOutlines` | `10` | Most ores outlined per pulse. |
| `pulseMillis` | `1500` | Milliseconds between scans. |

### Lode Compass

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lode Compass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/2-lode-compass.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

A Cartographer Pulse with ore, a raw drop or an ingot in your off hand points your compass at the nearest vein of that ore instead of a structure.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `24, 32, 48` | Vein search reach at levels 1, 2 and 3, in blocks. |
| `sampleStep` | `2` | Blocks between the read positions; veins are wider than one block. |
| `lineTicks` | `80` | How long the direction line shows, in ticks. |

### Stone Bound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Bound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/3-stone-bound.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While you carry Stone Skin stacks, World Armor's bonus from the rock around you goes up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `updateMillis` | `1000` | Milliseconds between armor refreshes for one player. |
| `maxBonus` | `6` | Most armor this ability adds. |
| `radius` | `3` | Radius of the block scan around you, in blocks. |
| `perStackByLevel` | `0.1, 0.15, 0.2` | World Armor raised per Stone Skin stack at levels 1, 2 and 3, as a share. |
| `maxStacks` | `5` | Most Stone Skin stacks counted. |

## Ranged

Discovery leading Ranged makes the Far-Sighted Seeker.

### Studied Target

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Target" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/1-studied-target.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Look at a creature through Insight and it stays locked for a while. Your next arrow seeks it as a Heartseeker arrow does, with no draw lock, and at level 3 even behind cover.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `gazeMillisByLevel` | `1500, 1250, 1000` | How long you study a creature at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `24, 36, 48` | Farthest a creature can be locked from at levels 1, 2 and 3, in blocks. |
| `lockMillisByLevel` | `5000, 8000, 10000` | How long a lock waits for the shot at levels 1, 2 and 3, in milliseconds. |
| `throughCoverLevel` | `3` | The level from which the arrow seeks a locked creature behind cover. |
| `maxFlightMillis` | `6000` | Longest a seeking arrow steers, in milliseconds. |

### Pulse Flare

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pulse Flare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/2-pulse-flare.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Cartographer Pulse with a bow in your off hand also fires a burning flare arrow toward the structure and leaves a marker line pointing at it. It uses one arrow.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `flareTicksByLevel` | `600, 1200, 1800` | How long the flare and its marker last at levels 1, 2 and 3, in ticks. |
| `flareSpeed` | `3` | Speed of the flare arrow. |
| `lineBlocks` | `24` | Length of the marker line, in blocks. |

### Distant Lessons

<div class="adapt-demo">
<video aria-label="First-person demonstration of Distant Lessons" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/3-distant-lessons.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A bow kill from far away banks twice the Field Notes progress for that species, so a sniper learns a mob as fast as a brawler.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `30, 25, 20` | Distance a kill needs at levels 1, 2 and 3, in blocks. |

## Rift

Discovery leading Rift makes the Rifted Seeker.

### Seeker's Eye

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seeker&#x27;s Eye" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/1-seekers-eye.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Pick a structure kind with a sneaking left click of an ender eye, then throw the eye: it is used up and sets off toward the nearest structure of that kind.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `500, 1000, 2000` | Search reach at levels 1, 2 and 3, in blocks. |
| `flightBlocks` | `12` | How far the eye's trail reaches, in blocks. |

### Survey Pearl

<div class="adapt-demo">
<video aria-label="First-person demonstration of Survey Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/2-survey-pearl.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

An ender pearl you throw maps where it lands: chests and spawners near the landing glow for you for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 12, 16` | Reach around the landing at levels 1, 2 and 3, in blocks. |
| `glowTicks` | `100` | How long the glow lasts, in ticks. |
| `maxOutlines` | `12` | Most blocks outlined per landing. |

### Atlas Recall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Atlas Recall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/3-atlas-recall.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Void Skin finds no safe spot nearby, it blinks you to the nearest structure you have found instead of world spawn.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `300, 600, 1000` | Farthest Atlas structure used at levels 1, 2 and 3, in blocks. |
| `windowMillis` | `1000` | How soon after the lethal hit the spawn blink is caught, in milliseconds. |

## Seaborne

Discovery leading Seaborne makes the Tidal Seeker.

### Seafloor Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seafloor Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/1-seafloor-survey.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you swim, Sixth Sense finds shipwrecks, ocean ruins, monuments and buried treasure farther away. From level 2, Keen Eye outlines chests through the water all around you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseRange` | `160` | Sea structure search range before the multiplier, in blocks. |
| `rangeMultiplierByLevel` | `1.5, 2, 3` | Search range multiplier at levels 1, 2 and 3. |
| `maxRange` | `600` | Longest search range, in blocks. |
| `pulseMillis` | `4000` | Milliseconds between survey pulses while in water. |
| `keenEyeFromLevel` | `2` | The level from which Keen Eye outlines chests all around you. |
| `keenEyeReach` | `16` | Reach of the chest outlines, in blocks. |
| `maxOutlines` | `8` | Most chests outlined per pulse. |

### Tidal Brush

Second slot. No cooldown.

Suspicious sand or gravel brushed while you are wet yields as if you brushed faster, and can give a nautilus shell or prismarine crystals.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `1.5, 2, 2.5` | Brushing speed at levels 1, 2 and 3; each whole step above 1 is one extra find and the rest is the chance of another. |
| `seaFindChance` | `0.25` | Chance a finished block also gives a sea find. |
| `shellShare` | `0.3` | Share of sea finds that are a nautilus shell rather than prismarine crystals. |

### Brine Mending

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brine Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/3-brine-mending.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Better Mending repairs more per experience point while you are wet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `1.25, 1.5, 2` | Repair per experience point multiplier at levels 1, 2 and 3. |

## Stealth

Discovery leading Stealth makes the Silent Seeker.

### Unseen Study

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unseen Study" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/1-unseen-study.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

An Insight look tells you whether a creature can see you. Study one while sneaking and it loses track of you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `studyMillisByLevel` | `1500, 1250, 1000` | How long you study a creature while sneaking at levels 1, 2 and 3, in milliseconds. |
| `targetCooldownMillisByLevel` | `20000, 15000, 10000` | How long before the same creature can be studied again at levels 1, 2 and 3, in milliseconds. |
| `lostMillis` | `5000` | How long a studied creature cannot take you as its target again, in milliseconds. |
| `gazeRange` | `24` | Farthest a creature can be studied from, in blocks. |

### Blindside Notes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blindside Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/2-blindside-notes.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your Field Notes damage bonus for a species counts for more on hits that creature never saw coming.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `1.25, 1.5, 2` | Field Notes bonus multiplier on unseen hits at levels 1, 2 and 3. |

### Vanishing Lesson

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vanishing Lesson" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/3-vanishing-lesson.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Experimental Resistance saves you, you drop into a smoke cloud like a Smoke Pellet's, and nearby mobs lose you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cloudSecondsByLevel` | `2, 3, 4` | How long the cloud lasts at levels 1, 2 and 3, in seconds. |
| `radius` | `3` | Radius of the cloud in blocks. |

## Swords

Discovery leading Swords makes the Bladed Seeker.

### Studied Strike

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/1-studied-strike.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Study a creature with Insight and your next sword hit on it lands as an Executioner's Edge finishing blow, whatever its health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `studyMillisByLevel` | `3000, 2500, 2000` | How long you study a creature at levels 1, 2 and 3, in milliseconds. |
| `finishingBonus` | `0.35` | Finishing bonus without Duelist's Verdict, as a share of the hit. |
| `gazeRange` | `16` | Farthest a creature can be studied from, in blocks. |

### Last Lesson

<div class="adapt-demo">
<video aria-label="First-person demonstration of Last Lesson" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/2-last-lesson.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

When Experimental Resistance spends your levels to keep you alive, your next sword hit within a few seconds heals you for part of its damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `0.3, 0.4, 0.5` | Share of the hit's damage healed at levels 1, 2 and 3. |
| `windowMillis` | `4000` | How long after the save the healing hit may land, in milliseconds. |

### Ground Truth

Third slot. No cooldown.

World Armor's bonus counts for more while you fight one foe alone. In a stone corridor, one on one, you are hard to move.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `updateMillis` | `1000` | Milliseconds between armor refreshes for one player. |
| `maxBonus` | `6` | Most armor this ability adds. |
| `radius` | `3` | Radius of the block scan around you, in blocks. |
| `multiplierByLevel` | `1.5, 1.75, 2` | World Armor multiplier in a duel at levels 1, 2 and 3. |
| `engageRadius` | `8` | Radius in which foes count toward the duel, in blocks. |

## Taming

Discovery leading Taming makes the Wild Seeker.

### Pack Scouts

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Scouts" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/1-pack-scouts.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your pets are your eyes: Keen Eye outlines chests and spawners near each of them. From level 2, a pet that enters a new biome or structure first earns you a Trailblazer reward.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 9, 12` | Outline reach around each pet at levels 1, 2 and 3, in blocks. |
| `petsByLevel` | `2, 3, 4` | Pets that scout at levels 1, 2 and 3. |
| `trailblazerFromLevel` | `2` | The level from which a pet's first visit earns a reward. |
| `petRange` | `48` | How far from you a pet can be and still scout, in blocks. |
| `maxOutlinesPerPet` | `4` | Most outlines around one pet per pulse. |
| `experiencePerVisit` | `10` | Experience points a pet's first visit pays you. |
| `speedBonus` | `0.2` | Movement speed added after a pet's first visit, as a share. |
| `speedTicks` | `100` | How long the speed burst lasts, in ticks. |
| `pulseMillis` | `2000` | Milliseconds between scouting pulses. |

### Studied Taming

Second slot. No cooldown.

Hold an Insight look on a wild animal for a moment before you feed it and Wild Empathy's instant tame is more likely to take.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `studyMillisByLevel` | `2000, 1500, 1000` | How long you study the animal at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.15, 0.25, 0.35` | Tame chance added at levels 1, 2 and 3, in points of chance. |
| `gazeRange` | `16` | Farthest an animal can be studied from, in blocks. |

### Pack Notes

Third slot. No cooldown.

Kills your pets make count toward your Field Notes, so the first kill bounty and the damage bank fill while your wolves do the work.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Chance a pet kill counts as yours at levels 1, 2 and 3, so on average its share of a kill. |

## TragOul

Discovery leading TragOul makes the Sanguine Seeker.

### Blood Ledger

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Ledger" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/1-blood-ledger.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

When Experimental Resistance saves you, it pays from your Crimson Tide blood first. From level 2 it then takes bones, before any levels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bloodPerLevel` | `2` | Crimson Tide blood, in health points, that pays one level of a save. |
| `bonesFromLevel` | `2` | The ability level from which bones also pay. |
| `bonesPerLevelByLevel` | `2, 2, 1` | Bones that pay one level of a save, at levels 1, 2 and 3. |

### Learned Bleeding

<div class="adapt-demo">
<video aria-label="First-person demonstration of Learned Bleeding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/2-learned-bleeding.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Against species you have a Field Notes bonus on, Soul Siphon heals you more.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.15, 0.25, 0.35` | Extra siphon healing at levels 1, 2 and 3, as a share of the siphon's own. |
| `healCapPerSecond` | `2` | Most extra health healed per second. |

### Pilgrim's Servant

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pilgrim&#x27;s Servant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/3-pilgrims-servant.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each structure type you find for the first time raises a free Skeletal Servant beside you to walk in with you. It needs no bones.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lifetimeTicksByLevel` | `600, 900, 1200` | How long the servant stays at levels 1, 2 and 3, in ticks. |

## Unarmed

Discovery leading Unarmed makes the Iron-Fisted Seeker.

### Stone Knuckles

First slot. No cooldown.

World Armor's bonus also hardens your fists: each point of armor it gives adds bare hand damage, so punches deep underground hit hardest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerPointByLevel` | `0.15, 0.25, 0.35` | Bare hand damage per World Armor point at levels 1, 2 and 3. |
| `capByLevel` | `3, 4, 5` | Most extra damage per punch at levels 1, 2 and 3. |

### Weak Point

<div class="adapt-demo">
<video aria-label="First-person demonstration of Weak Point" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-unarmed/2-weak-point.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your first bare hand hit on a species you have never killed finds its weak point: Pressure Point lands two steps at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseTicks` | `60` | Slowness and weakness length before the level's extra, in ticks. |
| `extraTicksByLevel` | `40, 60, 80` | Extra length at levels 1, 2 and 3, in ticks. |
| `rememberedCreatures` | `512` | Creatures remembered as already struck before the memory resets. |

### Bare Brushing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bare Brushing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-unarmed/3-bare-brushing.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

You can brush suspicious sand and gravel with an empty hand, faster than a brush, and Archaeologist's rare find chance rises.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `1.5, 1.75, 2` | Brushing speed at levels 1, 2 and 3, against a brush's. |
| `rareBonusByLevel` | `0.02, 0.04, 0.06` | Rare find chance added at levels 1, 2 and 3. |
| `strokeMillis` | `600` | Milliseconds between strokes at brush speed; each stroke dusts one stage. |
| `rareChanceWithoutArchaeologist` | `0.04` | Rare find chance used when you have not learned Archaeologist. |

## Fuel

An upgrade that overcharges with Discovery's Fuel takes 1 paper or map. The settings are in `adaptations/adapt/discovery/fuel.toml`.

## See also

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Discovery upgrades](/adapt/upgrades/discovery). Skill: [Discovery](/adapt/18-skill-discovery).
