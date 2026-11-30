---
title: "Mutation Abilities - Herbalism"
description: "The abilities of every mutation Herbalism leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) Herbalism leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When Herbalism is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/herbalism/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/herbalism/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

Herbalism leading Agility makes the Fleet Warden.

### Second Breakfast

<div class="adapt-demo">
<video aria-label="First-person demonstration of Second Breakfast" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/1-second-breakfast.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Food eaten with Herbalist's Hippo puts you near top running speed at once, and your sprinting and sprint jumps cost no hunger for a while after.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fillByLevel` | `0.5, 0.75, 1` | Share of top running speed the meal fills at once at levels 1, 2 and 3, from 0 to 1. |
| `topSpeedAmplifier` | `1` | Speed amplifier a full fill gives; a partial fill gives its share, rounded down. |
| `freeSprintMillisByLevel` | `10000, 20000, 30000` | How long sprinting costs no hunger after the meal at levels 1, 2 and 3, in milliseconds. |

### Hungry Sidestep

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hungry Sidestep" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/2-hungry-sidestep.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

When Hungry Shield moves a melee hit into your food, the blow also knocks you a step to the side, out of the attacker's reach, as Cat Reflexes does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `nudgeBlocksByLevel` | `1.5, 2, 2.5` | How far the sidestep carries you at levels 1, 2 and 3, in blocks. |
| `velocityPerBlock` | `0.35` | Velocity given per block of sidestep. |

### Grown Footholds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grown Footholds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/3-grown-footholds.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While you cling to a wall, the growth aura grows vines down the wall below you, so you can slide back down the face you climbed. Each vine costs food.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `vinesByLevel` | `4, 6, 8` | Most vine blocks grown under you per climb at levels 1, 2 and 3. |
| `foodPerVine` | `0.25` | Food each vine block costs, as the growth aura charges. |
| `foodFloor` | `6` | Food level the cost never takes you under. |

## Architect

Herbalism leading Architect makes the Stonewrought Warden.

### Overgrowth Pass

<div class="adapt-demo">
<video aria-label="First-person demonstration of Overgrowth Pass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/1-overgrowth-pass.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Spore Bloom also weathers the blocks you placed nearby: cobblestone and stone bricks turn mossy, and vines hang from their undersides. Only your own placements change.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 6, 8` | Reach of the weathering around the bloom at levels 1, 2 and 3, in blocks. |
| `vineChanceByLevel` | `0.2, 0.35, 0.5` | Chance a weathered block with air under it grows a hanging vine at levels 1, 2 and 3, from 0 to 1. |
| `maxBlocks` | `128` | Most blocks one bloom weathers. |

### Row Sowing

Second slot. No cooldown.

Sneak-sowing seeds plants them along the guide of the chalk wand you carry instead of around you, so a long row or a curved bed is planted in one go.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `tilesByLevel` | `16, 32, 48` | Most tiles planted along the guide at levels 1, 2 and 3. |
| `cooldownTicks` | `20` | Seed cooldown after a row is sown, in ticks. |

### Planter Boxes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Planter Boxes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/3-planter-boxes.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Crops growing on dirt or farmland you placed yourself get an extra stage from each growth pulse, so raised beds and rooftop gardens grow faster than a field.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.333, 0.5, 1` | Chance each crop on your own soil grows an extra stage per pulse at levels 1, 2 and 3, from 0 to 1. |
| `maxCropsPerPulse` | `32` | Most crops one pulse grows an extra stage. |

## Axes

Herbalism leading Axes makes the Cleaving Warden.

### Orchard Shake

First slot. No cooldown.

A Harvest Moon sweep also shakes the trees in its reach: their leaves drop apples, saplings and sticks into your inventory, and the leaves stay up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 6, 8` | Reach around the sweep trees are shaken in at levels 1, 2 and 3, in blocks. |
| `treeCooldownMillisByLevel` | `600000, 420000, 300000` | Time before one tree can be shaken again at levels 1, 2 and 3, in milliseconds. |
| `leavesPerTree` | `8` | Leaves rolled for drops on each shaken tree. |
| `maxTrees` | `8` | Most trees one sweep shakes. |

### Grove Aura

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grove Aura" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/2-grove-aura.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While Wildgrowth is around you, saplings near you grow one stage at a time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `intervalMillisByLevel` | `20000, 15000, 10000` | Time between sapling stages at levels 1, 2 and 3, in milliseconds. |
| `radius` | `8` | How far from you saplings are aged, in blocks. |
| `heightRange` | `3` | How far above and below you saplings are looked for, in blocks. |
| `saplingsPerPulse` | `6` | Most saplings aged per stage. |

### Melon Sweep

Third slot. No cooldown.

Breaking a melon or pumpkin with an axe harvests every ripe one connected to that patch into your inventory and leaves the stems.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fruitByLevel` | `8, 16, 24` | Most fruits one break harvests at levels 1, 2 and 3. |

## Blocking

Herbalism leading Blocking makes the Shielded Warden.

### Well-Fed Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Well-Fed Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/1-well-fed-guard.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

For a few seconds after you eat, blocked hits cost your shield no durability and return the meal's saturation as absorption.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `5000, 8000, 10000` | How long the guard lasts after a meal at levels 1, 2 and 3, in milliseconds. |
| `absorptionByLevel` | `2, 4, 6` | Most absorption one meal gives at levels 1, 2 and 3. |
| `leastAbsorption` | `1` | Absorption a meal gives at least, even when it added no saturation. |

### Mushroom Wall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mushroom Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/2-mushroom-wall.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 15 s, 20 s at levels 1, 2 and 3.

Sneak-placing a mushroom with a shield in your other hand grows a mushroom wall in front of you instead of a carpet underfoot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `3, 4, 5` | Wall width at levels 1, 2 and 3, in blocks. |
| `lastsMillisByLevel` | `10000, 15000, 20000` | How long the wall stands at levels 1, 2 and 3, in milliseconds; also the least time before the next wall. |

### Rooted Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rooted Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/3-rooted-shield.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

On farmland, grass or moss, your raised shield cannot be pushed back and guards a wider arc.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arcDegreesByLevel` | `240, 270, 300` | Whole guard arc at levels 1, 2 and 3, in degrees; a shield alone guards 180. |

## Brewing

Herbalism leading Brewing makes the Distilled Warden.

### Steeped Meal

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steeped Meal" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/1-steeped-meal.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Food eaten with Herbalist's Hippo adds time to each beneficial potion on you for every food point it restores, never past the potion's starting length.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `millisPerFoodByLevel` | `4000, 6000, 8000` | Potion time added per food point restored at levels 1, 2 and 3, in milliseconds. |

### Wild Pantry

Second slot. No cooldown.

Herbalist's Luck can also roll brewing ingredients: spider eyes from grass, glistering melon slices from melons, and now and then a golden carrot from ripe carrots.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of Herbalist's Luck's chance used for ingredients at levels 1, 2 and 3. |
| `goldenCarrotShare` | `0.25` | Share of that chance a ripe carrot rolls a golden carrot with. |

### Spore Cloud

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spore Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/3-spore-cloud.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A Spore Bloom made with a lingering potion in your off hand leaves that potion's cloud hanging over the bloomed ground. The bottle is used up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cloudMillisByLevel` | `5000, 8000, 10000` | How long the cloud hangs at levels 1, 2 and 3, in milliseconds. |
| `radius` | `3` | Reach of the cloud around the bloom's center, in blocks. |

## Chronos

Herbalism leading Chronos makes the Timeless Warden.

### Head Start

<div class="adapt-demo">
<video aria-label="First-person demonstration of Head Start" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/1-head-start.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Crops you replant with Harvest & Replant or Compost Cascade come back a few stages grown, so a field you work crops faster.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stagesByLevel` | `1, 2, 3` | Growth stages a replanted crop starts at, at levels 1, 2 and 3; never its last stage. |
| `compostScanBudget` | `24576` | Most blocks looked at around a composter when it replants. |

### Echo Harvest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/2-echo-harvest.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Harvest & Replant on a crop repeats a moment later on the next ripe crop down the row, as Temporal Echo replays a shot, and keeps going while it finds them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chainByLevel` | `2, 4, 6` | Most crops the echo harvests down the row at levels 1, 2 and 3. |
| `echoTicks` | `10` | Ticks between one echoed harvest and the next. |
| `rowReach` | `16` | Most blocks down the row the echo looks for its next ripe crop. |

### Dandelion Drift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dandelion Drift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/3-dandelion-drift.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak while falling with a flower in your hand and you drift down slowly, paid in food instead of a time budget.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerFoodByLevel` | `6, 8, 10` | Blocks drifted for each food point at levels 1, 2 and 3. |

## Crafting

Herbalism leading Crafting makes the Forged Warden.

### Field Baker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Baker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/1-field-baker.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Harvest Moon sweep with a crafting table in your off hand bakes the harvest on the spot: wheat into bread, potatoes into baked potatoes and beetroots into soup. From level 2, Provisioner adds a portion.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the harvest baked at levels 1, 2 and 3. |
| `provisionerLevel` | `2` | Level from which Provisioner adds portions. |
| `extraPortions` | `1` | Portions Provisioner adds to each batch. |

### Hand-Baked Meals

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hand-Baked Meals" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/2-hand-baked-meals.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Food you crafted yourself fills you more when you eat it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `1, 2, 3` | Extra food and saturation each meal gives at levels 1, 2 and 3. |

### Baling Composter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Baling Composter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/3-baling-composter.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Compost Cascade bales the produce around it and in your pack: wheat into hay bales, melon slices into melons, dried kelp into blocks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pullRadiusByLevel` | `3, 4, 5` | How far around the composter loose produce is pulled in at levels 1, 2 and 3, in blocks. |

## Discovery

Herbalism leading Discovery makes the Wayfaring Warden.

### Heirloom Crops

First slot. No cooldown.

Every 64 of a crop you sweep with Harvest Moon banks a little more yield for that crop, the way Field Notes banks per species.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perBank` | `64` | Crops of one kind swept for each bank of yield. |
| `yieldPerBank` | `0.05` | Extra yield each bank adds, from 0 to 1. |
| `capByLevel` | `0.15, 0.25, 0.35` | Most extra yield one crop can bank at levels 1, 2 and 3, from 0 to 1. |

### Field Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/2-field-survey.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While Wildgrowth is around you, the ripe crops, bee nests and wild berries nearby glow for you, as Keen Eye outlines chests.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `16, 24, 32` | Reach of the survey at levels 1, 2 and 3, in blocks. |
| `maxOutlines` | `8` | Most blocks outlined per survey, every three seconds. |
| `samplesPerPulse` | `48` | Spots looked at for ripe crops per survey. |
| `glowTicks` | `60` | How long each outline glows, in ticks. |

### Tasting Notes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tasting Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/3-tasting-notes.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each food you eat for the first time is noted. Every few new foods you have tasted add 1 to each meal through Herbalist's Hippo.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `foodsPerBonusByLevel` | `10, 7, 5` | New foods tasted for each bonus point at levels 1, 2 and 3. |
| `maxBonus` | `3` | Most food points the tasting bonus adds to a meal. |

## Enchanting

Herbalism leading Enchanting makes the Runic Warden.

### Harvest Lore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Harvest Lore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/1-harvest-lore.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Crops picked with Harvest & Replant drop a little experience. With an enchanted book in hand, it charges Echo of Knowledge faster instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cropsPerPointByLevel` | `5, 4, 3` | Crops picked for each experience point at levels 1, 2 and 3. |
| `chargeFactorByLevel` | `1.5, 2, 2` | How many times Echo of Knowledge's charge rate that experience charges a held book at levels 1, 2 and 3. |
| `chargeThreshold` | `120` | Charge an enchantment needs to rise, as Echo of Knowledge counts it. |

### Lore Compost

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lore Compost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/2-lore-compost.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Compost Cascade takes the enchanted gear in your off hand. Each piece gives its enchantments back as experience, as Grindstone Recovery pays.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of Grindstone Recovery's bonus paid per enchantment level at levels 1, 2 and 3, from 0 to 1. |

### Blue Petals

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blue Petals" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/3-blue-petals.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Breaking flowers with Herbalist's Luck can drop lapis lazuli. Cornflowers are twice as likely.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.01, 0.02, 0.03` | Chance a broken flower drops lapis lazuli at levels 1, 2 and 3, from 0 to 1. |
| `cornflowerFactor` | `2` | How many times as likely a cornflower drops lapis. |

## Excavation

Herbalism leading Excavation makes the Earthen Warden.

### Root Hunter

First slot. No cooldown.

Potatoes, carrots and beetroots taken with Harvest & Replant roll Treasure Hunter loot from the soil underneath, without breaking the farmland.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of Treasure Hunter's chance each root crop rolls with at levels 1, 2 and 3, from 0 to 1. |
| `maxFindsPerSweep` | `4` | Most treasures one sweep unearths. |

### Shovel Sowing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shovel Sowing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/2-shovel-sowing.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak-sowing seeds on dirt or grass tills it first with the shovel on your hotbar, which pays the durability, and plants the seeds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `tilesByLevel` | `4, 8, 12` | Most tiles tilled and sown per click at levels 1, 2 and 3. |
| `cooldownTicks` | `10` | Seed cooldown after a patch is sown, in ticks. |

### Soft Ground Footing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soft Ground Footing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/3-soft-ground-footing.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Rooted Footing covers sand, gravel, clay and mud as well, and fall damage it pays from food costs less.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `savingByLevel` | `0.2, 0.35, 0.5` | Share of the food a softened fall costs that is saved at levels 1, 2 and 3, from 0 to 1. |
| `foodPerDamage` | `1.8` | Food per point of fall damage softened before the saving, as Rooted Footing charges. |

## Golemancy

Herbalism leading Golemancy makes the Clockwork Warden.

### Harvest Crew

First slot. No cooldown.

When you sweep a field with Harvest Moon, your Harvester golems nearby come to the field and carry its produce to your nearest Deposit Node.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `callRadiusByLevel` | `16, 24, 32` | How far from the sweep Harvester golems answer at levels 1, 2 and 3, in blocks. |
| `depositRadius` | `48` | How far from the sweep a Deposit Node may be, in blocks. |
| `maxGolems` | `8` | Most golems that come to one sweep. |

### Shared Compost

Second slot. No cooldown.

A Compost Cascade on a composter beside your Deposit Node composts the seeds and produce your golems delivered and puts bone meal in the node for each Harvester nearby.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `boneMealPerHarvesterByLevel` | `1, 2, 3` | Bone meal put in the node for each Harvester golem nearby at levels 1, 2 and 3. |
| `nodeReach` | `2` | How far from the composter the Deposit Node may be, in blocks. |
| `harvesterRadius` | `32` | How far from the composter Harvester golems count, in blocks. |
| `maxHarvesters` | `8` | Most Harvester golems counted per cascade. |
| `maxItems` | `64` | Most items taken from the node per cascade. |
| `itemsPerLevel` | `2` | Items composted for each composter level. |
| `itemsPerBoneMeal` | `4` | Items composted for each bone meal paid out, at most. |

### Homegrown Heads

Third slot. No cooldown.

While you hold pumpkins you grew and harvested yourself, a snow golem you build for Frost Frame starts with more health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthBonusByLevel` | `0.2, 0.35, 0.5` | Extra health share the golem starts with at levels 1, 2 and 3, from 0 to 1. |

## Hunter

Herbalism leading Hunter makes the Feral Warden.

### Forager's Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Forager&#x27;s Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/1-foragers-edge.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 min.

Food you grew and harvested yourself grants Strength and Speed for a short time when you eat it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 60000, 60000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `buffMillisByLevel` | `5000, 10000, 15000` | How long Strength and Speed last at levels 1, 2 and 3, in milliseconds. |
| `strengthAmplifier` | `0` | Strength amplifier, 0 for Strength I. |
| `speedAmplifier` | `0` | Speed amplifier, 0 for Speed I. |

### Thorn Hedge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thorn Hedge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/2-thorn-hedge.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sweet berry bushes you planted hurt and slow mobs twice as much, and a mob caught in one starts a Blood Trail.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraDamage` | `1` | Extra damage a bush deals each sting. |
| `stingIntervalMillis` | `500` | Least time between stings on one mob, in milliseconds. |
| `slowTicks` | `40` | Slowness each sting applies, in ticks. |
| `slowAmplifier` | `1` | Slowness amplifier, 0 for Slowness I. |
| `trailMillisByLevel` | `5000, 10000, 15000` | How long the Blood Trail lasts at levels 1, 2 and 3, in milliseconds. |
| `trailRange` | `48` | How far from the mob you still see its trail, in blocks. |

### Blood Meal

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Meal" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/3-blood-meal.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s.

A kill near your fields grows the crops around the body a stage, as a Growth Aura pulse would.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 6, 8` | Reach around the body at levels 1, 2 and 3, in blocks. |
| `stagesPerCrop` | `1` | Growth stages each crop gains. |
| `maxCrops` | `48` | Most crops one kill grows. |

## Kinetics

Herbalism leading Kinetics makes the Kinetic Warden.

### Stomp Harvest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stomp Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/1-stomp-harvest.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Landing on farmland from a height harvests and replants the ripe crops around you, as Harvest Moon does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fallBlocksByLevel` | `6, 5, 4` | Least fall that harvests at levels 1, 2 and 3, in blocks. |
| `radiusByLevel` | `3, 4, 5` | Harvest reach around the landing at levels 1, 2 and 3, in blocks. |
| `maxCrops` | `121` | Most crops one landing harvests. |

### Fed Spring

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fed Spring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/2-fed-spring.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A meal puts spring in your legs: you jump higher for a while after you eat.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `1, 2, 3` | Extra jump height at levels 1, 2 and 3, in blocks; each block is two Jump Boost levels. |
| `lastsMillisByLevel` | `20000, 30000, 40000` | How long the spring lasts at levels 1, 2 and 3, in milliseconds. |

### Skating Bloom

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skating Bloom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/3-skating-bloom.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Crops you skate past with Surface Skate gain a growth step, paid from your food as Growth Aura is.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stepsByLevel` | `1, 1, 2` | Growth steps each crop gains at levels 1, 2 and 3. |
| `radiusByLevel` | `1, 2, 3` | Reach around your path at levels 1, 2 and 3, in blocks. |
| `pulseMillis` | `250` | Least time between pulses along the path, in milliseconds. |
| `foodPerStep` | `0.1` | Food each growth step costs. |

## Nether

Herbalism leading Nether makes the Infernal Warden.

### Hellgarden

First slot. No cooldown.

Wildgrowth grows crimson and warped fungus on matching nylium into huge fungi, a few every half minute.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fungiPerWindowByLevel` | `1, 2, 3` | Most huge fungi grown per window at levels 1, 2 and 3. |
| `windowMillis` | `30000` | Length of the window the fungus count resets after, in milliseconds. |
| `samplesPerPulse` | `48` | Spots looked at for a fungus each pulse, every five seconds. |

### Nylium Bloom

<div class="adapt-demo">
<video aria-label="First-person demonstration of Nylium Bloom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/2-nylium-bloom.566b21e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s.

Sneak-use a crimson or warped fungus on netherrack and nylium blooms outward, the way Spore Bloom spreads mycelium on dirt.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 5, 7` | Reach of the bloom at levels 1, 2 and 3, in blocks. |
| `maxBlocks` | `160` | Most netherrack blocks one bloom turns. |

### Rooted in Ash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rooted in Ash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/3-rooted-in-ash.566b21e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Rooted Footing also works on nylium, soul soil and soul sand, and falls there cost you less food to soften.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `foodCostByLevel` | `0.75, 0.6, 0.5` | Share of Rooted Footing's food cost a fall on Nether ground costs at levels 1, 2 and 3. |
| `foodPerDamage` | `1.8` | Food per point of fall damage softened before the reduction, as Rooted Footing charges. |

## Pickaxes

Herbalism leading Pickaxes makes the Deep Warden.

### Cave Garden

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cave Garden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/1-cave-garden.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Underground, the growth aura also ripens glow berries, spreads moss over stone and lengthens pointed dripstone around you, and from level 3 grows amethyst buds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerPulseByLevel` | `1, 2, 3` | Most cave blocks grown each pulse at levels 1, 2 and 3. |
| `amethystLevel` | `3` | Level from which amethyst buds grow on budding amethyst. |
| `radius` | `8` | Reach of the pulse around you, in blocks. |
| `samplesPerPulse` | `48` | Spots looked at each pulse, every two seconds. |

### Moss Bloom

<div class="adapt-demo">
<video aria-label="First-person demonstration of Moss Bloom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/2-moss-bloom.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Sneak-place moss on stone or deepslate and it blooms out like Spore Bloom's mushrooms, turning the stone around it to moss and cobble to mossy cobble.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 3, 4` | Reach of the bloom at levels 1, 2 and 3, in blocks. |
| `maxBlocks` | `96` | Most blocks one bloom turns. |

### Miner's Lunch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Miner&#x27;s Lunch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/3-miners-lunch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Glow berries eaten below sea level give you Haste for a while, so a cave crop keeps you mining.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `amplifierByLevel` | `0, 0, 1` | Haste amplifier at levels 1, 2 and 3, 0 for Haste I. |
| `millisByLevel` | `15000, 20000, 30000` | How long the Haste lasts at levels 1, 2 and 3, in milliseconds. |

## Ranged

Herbalism leading Ranged makes the Far-Sighted Warden.

### Hive Mark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hive Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/1-hive-mark.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 4 s, 6 s, 8 s at levels 1, 2 and 3.

While you hold a flower, the bees around you attack the mob you just shot, and come back to you after.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 6000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `beesByLevel` | `2, 4, 6` | Most bees sent after the mob at levels 1, 2 and 3. |
| `chaseMillisByLevel` | `4000, 6000, 8000` | How long the bees chase the shot mob at levels 1, 2 and 3, in milliseconds. |
| `gatherRadius` | `10` | How far from you bees are called in, in blocks. |
| `stingDamage` | `1` | Damage one sting deals. |

### Seeded Arrows

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seeded Arrows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/2-seeded-arrows.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your arrows stuck in farmland pulse growth around them for a while, paid from your food as the growth aura is.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 3, 4` | Reach of each pulse around the arrow at levels 1, 2 and 3, in blocks. |
| `pulseMillisByLevel` | `10000, 20000, 30000` | How long the arrow keeps pulsing at levels 1, 2 and 3, in milliseconds. |
| `cropsPerPulse` | `3` | Most crops one pulse grows a stage. |
| `foodPerStage` | `0.25` | Food each grown stage costs. |
| `foodFloor` | `10` | Food level the cost never takes you under. |

### Fed Quiver

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fed Quiver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/3-fed-quiver.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Arrows that hit you while Hungry Shield takes the damage into your food can drop into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.3, 0.5, 0.7` | Chance the arrow is caught at levels 1, 2 and 3, from 0 to 1. |

## Rift

Herbalism leading Rift makes the Rifted Warden.

### Rift Harvest

First slot. No cooldown.

The produce of each Harvest Moon sweep goes into the containers beside your chosen Rift Anchor, or your ender chest without one; seeds stay with you. Sneak and right-click one of your anchors with a hoe to choose it.

| Key | Default | What it does |
|---|---|---|
| `stacksAtFirstLevel` | `4` | Produce stacks one sweep sends at level 1. |
| `stacksAtTopLevel` | `16` | Produce stacks one sweep sends at the top level. |
| `cooldownMillis` | `0` | Cooldown after a sweep is sent, in milliseconds. |

### Void Compost

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Compost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-rift/2-void-compost.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Compost Cascade also draws compostable items from your ender chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsByLevel` | `16, 32, 64` | Most items drawn from the ender chest per cascade at levels 1, 2 and 3. |
| `itemsPerLevel` | `2` | Items drawn for each composter level they fill. |
| `levelsPerBoneMeal` | `7` | Levels past full for each bone meal paid out. |

### Chorus Luck

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chorus Luck" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-rift/3-chorus-luck.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Herbalist's Luck works on chorus plants: breaking one can drop an ender pearl.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.02, 0.04, 0.06` | Chance a broken chorus plant drops an ender pearl at levels 1, 2 and 3, from 0 to 1. |

## Seaborne

Herbalism leading Seaborne makes the Tidal Warden.

### Monsoon Fields

<div class="adapt-demo">
<video aria-label="First-person demonstration of Monsoon Fields" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-seaborne/1-monsoon-fields.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you are wet, Growth Aura reaches farther, and at the top level grows one more stage. From level 2, crops your Harvest Moon replants while wet come back a stage grown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `1.25, 1.5, 2` | Growth Aura reach while wet at levels 1, 2 and 3, as a multiple of its own radius. |
| `replantStagesByLevel` | `0, 1, 1` | Stages a crop replanted while wet comes back with at levels 1, 2 and 3. |
| `innerStageLevel` | `3` | Level from which the wet pulse also grows crops inside the aura's own radius. |
| `samples` | `12` | Spots one wet pulse samples, once a second. |
| `maxSweepRadius` | `12` | Farthest a wet sweep is checked for replanted crops, in blocks. |
| `foodPerStage` | `0.1` | Food each stage grown costs. |

### Fish Fertilizer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fish Fertilizer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-seaborne/2-fish-fertilizer.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Compost Cascade takes raw fish and seagrass from your inventory, and each fish fills several layers.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `layersPerFishByLevel` | `2, 3, 4` | Composter layers each raw fish fills at levels 1, 2 and 3. |
| `layersPerSeagrass` | `1` | Composter layers each seagrass fills. |

### Rain Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rain Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-seaborne/3-rain-shield.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 3 s, 2.5 s, 2 s at levels 1, 2 and 3.

In rain or water, a hit Hungry Shield takes costs no food and the rain soaks a little more of it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 2500, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `soakByLevel` | `1, 2, 3` | Damage the rain soaks from each hit at levels 1, 2 and 3. |
| `refundFoodByLevel` | `2, 3, 4` | Most food a single hit gets back at levels 1, 2 and 3. |

## Stealth

Herbalism leading Stealth makes the Silent Warden.

### Swarm Cover

<div class="adapt-demo">
<video aria-label="First-person demonstration of Swarm Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/1-swarm-cover.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

While you hold a flower, the bees around you swarm a mob that targets you, blinding it so it loses you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `beesByLevel` | `1, 2, 3` | Bees sent at levels 1, 2 and 3. |
| `blindMillisByLevel` | `1000, 2000, 3000` | How long the mob stays blind at levels 1, 2 and 3, in milliseconds. |
| `beeReach` | `10` | How far from you bees answer, in blocks. |

### Quiet Harvest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiet Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/2-quiet-harvest.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While hidden by Shadowmeld or Umbral Form, a hoe harvests and replants crops silently without breaking your cover.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cropsByLevel` | `4, 8, 16` | Crops you may pick silently each time you hide at levels 1, 2 and 3. |

### Night Snack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Night Snack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/3-night-snack.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Eating a golden carrot or glow berries while sneaking turns you invisible at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hiddenMillisByLevel` | `3000, 5000, 8000` | How long you stay hidden at levels 1, 2 and 3, in milliseconds. |

## Swords

Herbalism leading Swords makes the Bladed Warden.

### Swarm Blade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Swarm Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/1-swarm-blade.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 5 s.

With a flower in your off hand, the bees around you follow your sword's target and sting it, and the stings carry your Poisoned Blade poison.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `beesByLevel` | `2, 3, 4` | Most bees that join the attack at levels 1, 2 and 3. |
| `poisonShareByLevel` | `0.5, 0.75, 1` | Share of Poisoned Blade's poison time a sting carries at levels 1, 2 and 3, from 0 to 1. |
| `gatherRadius` | `10` | How far from you bees are called in, in blocks. |
| `swarmMillis` | `5000` | How long the bees keep attacking one target, in milliseconds. |
| `stingDamage` | `1` | Damage one sting deals. |
| `poisonAmplifier` | `0` | Poison amplifier a sting gives, 0 for Poison I. |

### Tangling Pulse

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tangling Pulse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/2-tangling-pulse.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s.

While you hold a sword, the growth pulse around you catches hostile mobs standing on grass or crops in roots and slows them, as Hamstring slows.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 5, 6` | Reach of the roots around you at levels 1, 2 and 3, in blocks. |
| `slowTicks` | `40` | How long a rooted mob stays slowed, in ticks. |
| `slowAmplifier` | `1` | Slowness amplifier the roots give, 0 for Slowness I. |
| `maxMobs` | `12` | Most mobs one pulse roots. |

### Rooted Stance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rooted Stance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/3-rooted-stance.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

With a sword in hand on grass, moss or farmland, Rooted Footing steadies you against knockback.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `resistanceByLevel` | `0.2, 0.35, 0.5` | Share of knockback taken away at levels 1, 2 and 3, from 0 to 1. |

## Taming

Herbalism leading Taming makes the Wild Warden.

### Shepherd's Field

First slot. Cooldown: 45 s.

Harvesting a crop that grew on its own feeds your pets and the animals you fed inside Wildgrowth's reach, one of your own produce each: they heal and graze in place without trampling, and never breed from it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillis` | `45000` | Cooldown after the ability fires, in milliseconds. |
| `animalsAtFirstLevel` | `3` | Most animals fed per harvest at level 1. |
| `animalsAtTopLevel` | `8` | Most animals fed per harvest at the top level. |
| `healAtFirstLevel` | `4` | Health each fed animal regains at level 1. |
| `healAtTopLevel` | `8` | Health each fed animal regains at the top level. |
| `grazeMillisAtFirstLevel` | `20000` | How long fed animals graze in place at level 1, in milliseconds. |
| `grazeMillisAtTopLevel` | `45000` | How long fed animals graze in place at the top level, in milliseconds. |
| `leash` | `3` | How far a grazing animal may wander before it walks back, in blocks. |

### Shared Supper

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Supper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-taming/2-shared-supper.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

When you eat, your pets nearby eat with you and heal for part of what the food gave you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | Reach to your pets at levels 1, 2 and 3, in blocks. |
| `shareByLevel` | `0.25, 0.4, 0.5` | Health each pet regains per food point the meal gave you at levels 1, 2 and 3. |

### Flower Lure

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flower Lure" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-taming/3-flower-lure.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Holding a flower, wild animals nearby follow you, and with a flower in your off hand Wild Empathy's instant tame comes easier.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 8, 10` | Reach animals follow you from at levels 1, 2 and 3, in blocks. |
| `tameBonusByLevel` | `0.1, 0.15, 0.2` | Chance of a second instant tame when Wild Empathy's own roll fails, at levels 1, 2 and 3, from 0 to 1. |
| `maxAnimals` | `8` | Most animals led at once. |

## TragOul

Herbalism leading TragOul makes the Sanguine Warden.

### Grave Compost

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Compost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/1-grave-compost.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Compost Cascade takes the rotten flesh, bones and Bone Harvest globes on the ground around it. Each globe grows the crops in its reach.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stagesPerGlobeByLevel` | `1, 2, 16` | Growth stages each globe gives the crops in reach at levels 1, 2 and 3. |
| `fullStages` | `16` | Stages at or above which a globe counts as growing crops fully. |
| `remainsPerLevel` | `2` | Rotten flesh or bones for each composter level. |
| `maxReach` | `8` | Farthest from the composter remains are taken and crops grown, in blocks, at most the cascade's own reach. |
| `maxCropsPerCascade` | `96` | Most crops one cascade grows from globes. |

### Blood Fertilizer

Second slot. No cooldown.

When your food is too low for Wildgrowth to pay, its growth goes on paid with blood from your Crimson Tide reservoir.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stepsPerBloodByLevel` | `2, 3, 4` | Growth steps one point of blood pays for at levels 1, 2 and 3. |
| `foodThreshold` | `10` | Food level at or under which blood pays instead, matching Wildgrowth's food floor. |
| `samplesPerPulse` | `8` | Spots looked at for a growing crop each pulse. |

### Hungry Reservoir

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hungry Reservoir" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/3-hungry-reservoir.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Hungry Shield no longer stops at your last 6 food: past that point it absorbs from your blood reservoir.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerBloodByLevel` | `1, 1.5, 2` | Damage soaked per point of blood at levels 1, 2 and 3. |

## Unarmed

Herbalism leading Unarmed makes the Iron-Fisted Warden.

### Well Fed Fists

<div class="adapt-demo">
<video aria-label="First-person demonstration of Well Fed Fists" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/1-well-fed-fists.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Food you eat past full with Herbalist's Hippo turns into strength in your hands: each extra point adds bare hand damage for a short time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerPointByLevel` | `0.25, 0.35, 0.5` | Bare hand damage added per point eaten past full at levels 1, 2 and 3. |
| `maxPointsByLevel` | `3, 4, 4` | Most points past full that count at levels 1, 2 and 3. |
| `durationMillis` | `20000` | How long the bonus lasts after the meal, in milliseconds. |

### Grounded Breath

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grounded Breath" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/2-grounded-breath.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While you Meditate, Hungry Shield refills: the meditation pulses also put food back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pulsesPerFoodByLevel` | `3, 2, 1` | Meditation pulses for each food refill at levels 1, 2 and 3. |
| `foodPerRefill` | `1` | Food each refill puts back. |

### Planted Feet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Planted Feet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/3-planted-feet.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Standing on farmland, grass or moss roots you: knockback barely moves you, and Disarm cannot take your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `resistanceByLevel` | `0.3, 0.5, 0.7` | Share of knockback taken away at levels 1, 2 and 3, from 0 to 1. |

## Fuel

An upgrade that overcharges with Herbalism's Fuel takes 3 seeds or crops. The settings are in `adaptations/adapt/herbalism/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `amount` | `3` | Seeds or crops taken per use. |

## See also

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Herbalism upgrades](/adapt/upgrades/herbalism). Skill: [Herbalism](/adapt/21-skill-herbalism).
