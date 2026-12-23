---
title: "Mutation Abilities - Herbalism"
description: "The abilities of every mutation Herbalism leads"
published: true
date: 2026-12-23T15:28:19.186Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Golemancy](/adapt/mutation-abilities/golemancy) · [All mutations](/adapt/mutation-abilities) · [Hunter →](/adapt/mutation-abilities/hunter)

Choose a partner below to see the three abilities you get when **Herbalism** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/herbalism/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/herbalism/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Herbalism leading Agility makes the **Fleet Warden**. [Swap lead to Agility](/adapt/mutation-abilities/agility#herbalism)

[← Previous](/adapt/mutation-abilities/golemancy#unarmed "Iron-Fisted Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#architect "Stonewrought Warden")

**Canopy Spring**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Canopy Spring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/3-canopy-spring.98dbdeacec2b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Canopy Spring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/3-canopy-spring.879aaaa87739-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Trail Mix**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trail Mix" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/1-trail-mix.285964a3397a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Trail Mix" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/1-trail-mix.4e1afe2dde39-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Thistledown**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thistledown" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/2-thistledown.a4caa4ffe540-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thistledown" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/2-thistledown.50ecae40a297-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Second Breakfast

<div class="adapt-demo">
<video aria-label="First-person demonstration of Second Breakfast" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/1-second-breakfast.5857a89825a7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Passive: eating any food gives you Speed, and for a while sprinting and sprint jumps cost no hunger. The Speed is stronger at the top level. Needs Iron Stomach (the upgrade that makes food fill you more).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fillByLevel` | `0.5, 0.75, 1` | Share of top running speed the meal fills at once at levels 1, 2 and 3, from 0 to 1. |
| `topSpeedAmplifier` | `1` | Speed amplifier a full fill gives; a partial fill gives its share, rounded down. |
| `freeSprintMillisByLevel` | `10000, 20000, 30000` | How long sprinting costs no hunger after the meal at levels 1, 2 and 3, in milliseconds. |

### Hungry Sidestep

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hungry Sidestep" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/2-hungry-sidestep.8f9233a1a62a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

Passive: when Iron Stomach (it pays part of each hit from your food bar) takes food for a melee hit, the blow pushes you a step to the side and back, out of the attacker's reach.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `nudgeBlocksByLevel` | `1.5, 2, 2.5` | How far the sidestep carries you at levels 1, 2 and 3, in blocks. |
| `velocityPerBlock` | `0.35` | Velocity given per block of sidestep. |

### Grown Footholds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grown Footholds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/3-grown-footholds.caf3cc37074e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you cling to a wall (sneak against it in midair, from Skyrunner), vines grow down the wall from where you hang, so you can climb back down. Each vine costs a little food, and it happens once per climb, until you land. Needs Wildgrowth.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `vinesByLevel` | `4, 6, 8` | Most vine blocks grown under you per climb at levels 1, 2 and 3. |
| `foodPerVine` | `0.25` | Food each vine block costs, as the growth aura charges. |
| `foodFloor` | `6` | Food level the cost never takes you under. |

## Architect {#architect .pt-4 .pt-md-0}

Herbalism leading Architect makes the **Stonewrought Warden**. [Swap lead to Architect](/adapt/mutation-abilities/architect#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#agility "Fleet Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#axes "Cleaving Warden")

**Living Mortar**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Living Mortar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/3-living-mortar.f9c10bbedddd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Living Mortar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/3-living-mortar.803135dc8ba6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Overgrowth**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Overgrowth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/2-overgrowth.549bf00dbb40-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Overgrowth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/2-overgrowth.1560e4bd07d1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Grafted Template**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grafted Template" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/1-grafted-template.9319bf47c50b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grafted Template" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/1-grafted-template.99e3e52f8ca3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Overgrowth Pass

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Overgrowth Pass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/1-overgrowth-pass.4a5066366dce-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you start a Spore Bloom (sneak and place a red or brown mushroom on mycelium or podzol), cobblestone, stone bricks and their walls that you placed nearby turn mossy. Some of them also grow a vine underneath. Only blocks you placed recently change.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 6, 8` | Reach of the weathering around the bloom at levels 1, 2 and 3, in blocks. |
| `vineChanceByLevel` | `0.2, 0.35, 0.5` | Chance a weathered block with air under it grows a hanging vine at levels 1, 2 and 3, from 0 to 1. |
| `maxBlocks` | `128` | Most blocks one bloom weathers. |

### Row Sowing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Row Sowing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/2-row-sowing.826fad6f6fe4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and right-click with seeds while a Chalk Wand (Master Builder's wand) with a drawn guide sits in your off hand or hotbar. The seeds are planted one per spot on the farmland along that guide, or on soul sand for nether wart. Needs Wildgrowth.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `tilesByLevel` | `16, 32, 48` | Most tiles planted along the guide at levels 1, 2 and 3. |
| `cooldownTicks` | `20` | Seed cooldown after a row is sown, in ticks. |

### Planter Boxes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Planter Boxes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/3-planter-boxes.33bada01dde7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you have Wildgrowth (an aura that grows crops around you), crops on dirt, farmland, grass or soul sand that you placed yourself can grow an extra stage every moment. Only soil you placed recently and within the aura's reach counts.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.333, 0.5, 1` | Chance each crop on your own soil grows an extra stage per pulse at levels 1, 2 and 3, from 0 to 1. |
| `maxCropsPerPulse` | `32` | Most crops one pulse grows an extra stage. |

## Axes {#axes .pt-4 .pt-md-0}

Herbalism leading Axes makes the **Cleaving Warden**. [Swap lead to Axes](/adapt/mutation-abilities/axes#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#architect "Stonewrought Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#blocking "Shielded Warden")

**Honeyed Edge**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Honeyed Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/3-honeyed-edge.e15a1ba08308-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Cleaver's Supper**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cleaver&#x27;s Supper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/1-cleavers-supper.54bf47021970-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cleaver&#x27;s Supper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/1-cleavers-supper.c1613dda3719-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Lumber Moon**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lumber Moon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/2-lumber-moon.97259e62bb1b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lumber Moon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/2-lumber-moon.abbb9401f573-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Orchard Shake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Orchard Shake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/1-orchard-shake.82503849607a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each Harvest Moon sweep (right-click a ripe crop with a hoe) also shakes the trees near the crop you clicked. Their leaves give you what they would drop, such as saplings, sticks and apples, straight into your inventory and stay up. A shaken tree needs a long rest first.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 6, 8` | Reach around the sweep trees are shaken in at levels 1, 2 and 3, in blocks. |
| `treeCooldownMillisByLevel` | `600000, 420000, 300000` | Time before one tree can be shaken again at levels 1, 2 and 3, in milliseconds. |
| `leavesPerTree` | `8` | Leaves rolled for drops on each shaken tree. |
| `maxTrees` | `8` | Most trees one sweep shakes. |

### Grove Aura

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grove Aura" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/2-grove-aura.eb38f5ca3a9e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you have Wildgrowth, saplings and mangrove propagules near you get a growth step every so often, as from bone meal, until they grow into trees.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `intervalMillisByLevel` | `20000, 15000, 10000` | Time between sapling stages at levels 1, 2 and 3, in milliseconds. |
| `radius` | `8` | How far from you saplings are aged, in blocks. |
| `heightRange` | `3` | How far above and below you saplings are looked for, in blocks. |
| `saplingsPerPulse` | `6` | Most saplings aged per stage. |

### Melon Sweep

<div class="adapt-demo">
<video aria-label="First-person demonstration of Melon Sweep" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/3-melon-sweep.08c836013eb3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Break a melon or pumpkin with an axe to also harvest the melons and pumpkins linked to it through their stems, straight into your inventory. The stems stay to grow more.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fruitByLevel` | `8, 16, 24` | Most fruits one break harvests at levels 1, 2 and 3. |

## Blocking {#blocking .pt-4 .pt-md-0}

Herbalism leading Blocking makes the **Shielded Warden**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#axes "Cleaving Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#brewing "Distilled Warden")

**Spore Boss**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spore Boss" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/3-spore-boss.5c0d7ce82782-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spore Boss" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/3-spore-boss.5e573766b90a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Hedgerow**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hedgerow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/1-hedgerow.e2c834bbfc6d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hedgerow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/1-hedgerow.d35e1038e151-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Gut Guard**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gut Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/2-gut-guard.a43304a97d5f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Gut Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/2-gut-guard.efea6816f770-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Well-Fed Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Well-Fed Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/1-well-fed-guard.487449dfde4d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: for a few seconds after you eat any food, your shield takes no durability damage. Each hit you block in that time gives you absorption (extra health that soaks damage), drawn from the saturation the meal gave, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `5000, 8000, 10000` | How long the guard lasts after a meal at levels 1, 2 and 3, in milliseconds. |
| `absorptionByLevel` | `2, 4, 6` | Most absorption one meal gives at levels 1, 2 and 3. |
| `leastAbsorption` | `1` | Absorption a meal gives at least, even when it added no saturation. |

### Mushroom Wall

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Mushroom Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/2-mushroom-wall.0598b87ae8ae-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 15 s, 20 s at levels 1, 2 and 3.

Sneak and place a red or brown mushroom while you hold a shield in your off hand to grow a wall of mushroom blocks, two blocks high, just in front of you. It uses the mushroom, and the wall disappears after a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `3, 4, 5` | Wall width at levels 1, 2 and 3, in blocks. |
| `lastsMillisByLevel` | `10000, 15000, 20000` | How long the wall stands at levels 1, 2 and 3, in milliseconds; also the least time before the next wall. |

### Rooted Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rooted Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/3-rooted-shield.e2aac54dab0a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you raise a shield standing on farmland, grass, moss, mycelium or dirt, you take no knockback. Melee hits and projectiles from your sides are blocked as well, within a wider arc than a shield normally covers.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arcDegreesByLevel` | `240, 270, 300` | Whole guard arc at levels 1, 2 and 3, in degrees; a shield alone guards 180. |

## Brewing {#brewing .pt-4 .pt-md-0}

Herbalism leading Brewing makes the **Distilled Warden**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#blocking "Shielded Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#chronos "Timeless Warden")

**Fermented Gut**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fermented Gut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/2-fermented-gut.4b40bbf96fde-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fermented Gut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/2-fermented-gut.7f87be122c54-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Physic Garden**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Physic Garden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/3-physic-garden.725382639aa6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Physic Garden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/3-physic-garden.ca03c46bb0b0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Steeped Meal

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steeped Meal" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/1-steeped-meal.999dc140734e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Steeped Meal" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/1-steeped-meal.fb1196fa68b1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each food you eat gives back lost time to the beneficial potion effects on you, a set amount for every hunger point the meal restored. An effect never runs longer than it did when it started. Needs Iron Stomach (the upgrade that makes food fill you more).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `millisPerFoodByLevel` | `4000, 6000, 8000` | Potion time added per food point restored at levels 1, 2 and 3, in milliseconds. |

### Wild Pantry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wild Pantry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/2-wild-pantry.1d819b41d9fa-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: breaking grass can drop a spider eye, breaking a melon can drop a glistering melon slice, and breaking a ripe carrot crop can, more rarely, drop a golden carrot. Needs Harvest Moon (the upgrade that took over Herbalist's Luck), and the chance grows with its level.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of Herbalist's Luck's chance used for ingredients at levels 1, 2 and 3. |
| `goldenCarrotShare` | `0.25` | Share of that chance a ripe carrot rolls a golden carrot with. |

### Spore Cloud

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Spore Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/3-spore-cloud.c36c92825eda-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Start a Spore Bloom (sneak and place a red or brown mushroom on mycelium or podzol) with a lingering potion in your off hand to use the bottle and leave its cloud over the bloom's center. Every mob and player in the cloud except you gets the potion's effects while it lasts.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cloudMillisByLevel` | `5000, 8000, 10000` | How long the cloud hangs at levels 1, 2 and 3, in milliseconds. |
| `radius` | `3` | Reach of the cloud around the bloom's center, in blocks. |

## Chronos {#chronos .pt-4 .pt-md-0}

Herbalism leading Chronos makes the **Timeless Warden**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#brewing "Distilled Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#crafting "Forged Warden")

**Autumn Fuse**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Autumn Fuse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/2-autumn-fuse.3b7510b90195-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Autumn Fuse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/2-autumn-fuse.22b3d8a831a5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Sap Clock**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sap Clock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/1-sap-clock.4570a1253649-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sap Clock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/1-sap-clock.309c84d3f30f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Deferred Wounds**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deferred Wounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/3-deferred-wounds.7fa7d7f1311e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Deferred Wounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/3-deferred-wounds.e2c2377eeddb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Head Start

<div class="adapt-demo">
<video aria-label="First-person demonstration of Head Start" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/1-head-start.29b6f03d76df-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: crops your Harvest Moon sweep replants (right-click a ripe crop with a hoe) come back a few growth stages along instead of from seed, never fully ripe. The same goes for crops replanted when you sneak and right-click a composter.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stagesByLevel` | `1, 2, 3` | Growth stages a replanted crop starts at, at levels 1, 2 and 3; never its last stage. |
| `compostScanBudget` | `24576` | Most blocks looked at around a composter when it replants. |

### Echo Harvest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/2-echo-harvest.92bdeff9b81b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: after a Harvest Moon sweep (right-click a ripe crop with a hoe to harvest and replant the crops around it), the harvest runs on down the row, away from you. Every moment it harvests and replants the next ripe crop in that line, until the row ends or you stop holding a hoe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chainByLevel` | `2, 4, 6` | Most crops the echo harvests down the row at levels 1, 2 and 3. |
| `echoTicks` | `10` | Ticks between one echoed harvest and the next. |
| `rowReach` | `16` | Most blocks down the row the echo looks for its next ripe crop. |

### Dandelion Drift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dandelion Drift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/3-dandelion-drift.5fabcf3a8dc7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak while falling with a flower in either hand to drift down slowly, as with Slow Falling. It costs one hunger point (half a drumstick) for every few blocks you sink, and ends when you stop sneaking, put the flower away or run out of food.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerFoodByLevel` | `6, 8, 10` | Blocks drifted for each food point at levels 1, 2 and 3. |

## Crafting {#crafting .pt-4 .pt-md-0}

Herbalism leading Crafting makes the **Forged Warden**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#chronos "Timeless Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#discovery "Wayfaring Warden")

**Green Poultice**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Green Poultice" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/3-green-poultice.6affa1eb2ec1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Green Poultice" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/3-green-poultice.98a75cdee71b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Herbal Temper**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Herbal Temper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/2-herbal-temper.67c173476453-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Fieldfletch**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fieldfletch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/1-fieldfletch.63ed437d0934-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Field Baker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Baker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/1-field-baker.48342c5e0b10-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Hold a crafting table in your off hand during a Harvest Moon sweep (right-click a ripe crop with a hoe), and part of the harvest comes out cooked. Wheat comes out as bread, potatoes as baked potatoes and beetroots as beetroot soup, using bowls you carry. From level 2, Provisioner adds one more of each.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the harvest baked at levels 1, 2 and 3. |
| `provisionerLevel` | `2` | Level from which Provisioner adds portions. |
| `extraPortions` | `1` | Portions Provisioner adds to each batch. |

### Hand-Baked Meals

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hand-Baked Meals" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/2-hand-baked-meals.374eeef4d0a3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: food you craft yourself, such as bread or pumpkin pie, is noted as yours. Eating one of those foods gives you extra hunger points and saturation.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `1, 2, 3` | Extra food and saturation each meal gives at levels 1, 2 and 3. |

### Baling Composter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Baling Composter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/3-baling-composter.3ca96a5e4631-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you sneak and right-click a composter to run Harvest Moon's composter cascade, loose wheat, melon slices and dried kelp around it and in your inventory are packed into hay bales, melons and dried kelp blocks. The blocks and any loose leftovers go to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pullRadiusByLevel` | `3, 4, 5` | How far around the composter loose produce is pulled in at levels 1, 2 and 3, in blocks. |

## Discovery {#discovery .pt-4 .pt-md-0}

Herbalism leading Discovery makes the **Wayfaring Warden**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#crafting "Forged Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#enchanting "Runic Warden")

**Whispering Grass**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Whispering Grass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/2-whispering-grass.3b346d849849-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Terroir**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Terroir" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/1-terroir.1668633bf057-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Terroir" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/1-terroir.a0e7701d0b3d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Heirloom Crops

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heirloom Crops" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/1-heirloom-crops.30b2d1939fff-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: your Harvest Moon sweeps (right-click a ripe crop with a hoe) keep a lifetime count of each kind of produce they gather. The more of one kind you have swept, the more extra of it each sweep gives, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perBank` | `64` | Crops of one kind swept for each bank of yield. |
| `yieldPerBank` | `0.05` | Extra yield each bank adds, from 0 to 1. |
| `capByLevel` | `0.15, 0.25, 0.35` | Most extra yield one crop can bank at levels 1, 2 and 3, from 0 to 1. |

### Field Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/2-field-survey.3ebd3d87cacb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you have Wildgrowth, ripe crops, ripe berry bushes, bee nests and beehives around you get an outline only you can see, renewed every few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `16, 24, 32` | Reach of the survey at levels 1, 2 and 3, in blocks. |
| `maxOutlines` | `8` | Most blocks outlined per survey, every three seconds. |
| `samplesPerPulse` | `48` | Spots looked at for ripe crops per survey. |
| `glowTicks` | `60` | How long each outline glows, in ticks. |

### Tasting Notes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tasting Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/3-tasting-notes.973cb619e288-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tasting Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/3-tasting-notes.8067750c78c8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: every kind of food you eat is noted the first time. For every few different foods you have tasted, each meal gives one more hunger point, up to a cap. Needs Iron Stomach (the upgrade that makes food fill you more).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `foodsPerBonusByLevel` | `10, 7, 5` | New foods tasted for each bonus point at levels 1, 2 and 3. |
| `maxBonus` | `3` | Most food points the tasting bonus adds to a meal. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Herbalism leading Enchanting makes the **Runic Warden**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#discovery "Wayfaring Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#excavation "Earthen Warden")

**Bramble Mail**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bramble Mail" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/3-bramble-mail.4f7ae85a25b1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bramble Mail" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/3-bramble-mail.5286c6debed6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Spellseed**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spellseed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/2-spellseed.50a21073de74-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spellseed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/2-spellseed.456c87802ea0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Harvest Lore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Harvest Lore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/1-harvest-lore.aae617c627ae-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Harvest Lore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/1-harvest-lore.445c7ba36295-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: your Harvest Moon sweeps (right-click a ripe crop with a hoe) drop an experience point for every few crops harvested. With Soulforged and an enchanted book in your main hand, that experience charges the book instead, and each full charge raises one of its enchantments a level.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cropsPerPointByLevel` | `5, 4, 3` | Crops picked for each experience point at levels 1, 2 and 3. |
| `chargeFactorByLevel` | `1.5, 2, 2` | How many times Echo of Knowledge's charge rate that experience charges a held book at levels 1, 2 and 3. |
| `chargeThreshold` | `120` | Charge an enchantment needs to rise, as Echo of Knowledge counts it. |

### Lore Compost

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lore Compost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/2-lore-compost.7fd8376b8f2b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and right-click a composter with enchanted gear or an enchanted book in your off hand to compost it. The item is used up and you get experience for each of its enchantment levels. Needs Harvest Moon, which runs the composter cascade.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of Grindstone Recovery's bonus paid per enchantment level at levels 1, 2 and 3, from 0 to 1. |

### Blue Petals

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blue Petals" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/3-blue-petals.30ace348ca25-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: breaking a flower can drop a lapis lazuli, and cornflowers drop it more often than other flowers. Needs Harvest Moon (the upgrade that took over Herbalist's Luck).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.01, 0.02, 0.03` | Chance a broken flower drops lapis lazuli at levels 1, 2 and 3, from 0 to 1. |
| `cornflowerFactor` | `2` | How many times as likely a cornflower drops lapis. |

## Excavation {#excavation .pt-4 .pt-md-0}

Herbalism leading Excavation makes the **Earthen Warden**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#enchanting "Runic Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#golemancy "Clockwork Warden")

**Sod Mortar**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sod Mortar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/2-sod-mortar.43d964ee7a70-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sod Mortar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/2-sod-mortar.7020a51ca41f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Rootway**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rootway" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/3-rootway.59b7b531c954-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rootway" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/3-rootway.ee2dd4a27c33-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Earthen Gut**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earthen Gut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/1-earthen-gut.baa1887929e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Earthen Gut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/1-earthen-gut.64369e4db6e1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Root Hunter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Root Hunter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/1-root-hunter.99befe98f320-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each ripe potato, carrot or beetroot crop your Harvest Moon sweep harvests (right-click a ripe crop with a hoe) can turn up a buried treasure from the soil. The farmland stays in place, and one sweep finds only a few. Needs Gravekeeper.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of Treasure Hunter's chance each root crop rolls with at levels 1, 2 and 3, from 0 to 1. |
| `maxFindsPerSweep` | `4` | Most treasures one sweep unearths. |

### Shovel Sowing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shovel Sowing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/2-shovel-sowing.d13c457cce5a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and right-click dirt or grass with seeds while a shovel is in your hotbar to till the ground around that spot into farmland and plant the seeds. Each spot uses one seed and one point of the shovel's durability. Needs Wildgrowth.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `tilesByLevel` | `4, 8, 12` | Most tiles tilled and sown per click at levels 1, 2 and 3. |
| `cooldownTicks` | `10` | Seed cooldown after a patch is sown, in ticks. |

### Soft Ground Footing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soft Ground Footing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/3-soft-ground-footing.550480883fbc-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: Rooted Footing (part of your fall damage is paid from your food bar instead of your health) also works when you land on sand, gravel, clay, mud and other soft ground. Every fall it softens costs less food.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `savingByLevel` | `0.2, 0.35, 0.5` | Share of the food a softened fall costs that is saved at levels 1, 2 and 3, from 0 to 1. |
| `foodPerDamage` | `1.8` | Food per point of fall damage softened before the saving, as Rooted Footing charges. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Herbalism leading Golemancy makes the **Clockwork Warden**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#excavation "Earthen Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#hunter "Feral Warden")

**Iron Granary**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Granary" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/1-iron-granary.7fda8e21cf20-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Granary" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/1-iron-granary.f52244e02054-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Straw Frame**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Straw Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/3-straw-frame.529c583851e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Straw Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/3-straw-frame.f1aafa251313-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Granary Fed**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Granary Fed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/2-granary-fed.72cb7e10665d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Granary Fed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/2-granary-fed.5bb365b2d9ba-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Harvest Crew

<div class="adapt-demo">
<video aria-label="First-person demonstration of Harvest Crew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/1-harvest-crew.5fe23b4df560-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you do a Harvest Moon sweep (right-click a ripe crop with a hoe) while one of your Harvester golems is nearby, your Harvesters walk to the field. The produce goes straight into your nearest Deposit Node (the container your golems deliver to).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `callRadiusByLevel` | `16, 24, 32` | How far from the sweep Harvester golems answer at levels 1, 2 and 3, in blocks. |
| `depositRadius` | `48` | How far from the sweep a Deposit Node may be, in blocks. |
| `maxGolems` | `8` | Most golems that come to one sweep. |

### Shared Compost

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Compost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/2-shared-compost.7655a5e24268-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you sneak and right-click a composter right next to one of your Deposit Nodes to run Harvest Moon's composter cascade, compostable items in the node are composted too. The node gets bone meal back for each of your Harvester golems working nearby.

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

<div class="adapt-demo">
<video aria-label="First-person demonstration of Homegrown Heads" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/3-homegrown-heads.38beb4277088-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each pumpkin you break is noted. Build a snow golem with a carved pumpkin or jack o'lantern while you have one noted, and the golem starts with extra health, using up one noted pumpkin. Needs Forgemaster.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthBonusByLevel` | `0.2, 0.35, 0.5` | Extra health share the golem starts with at levels 1, 2 and 3, from 0 to 1. |

## Hunter {#hunter .pt-4 .pt-md-0}

Herbalism leading Hunter makes the **Feral Warden**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#golemancy "Clockwork Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#kinetics "Kinetic Warden")

**Leash Ivy**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Leash Ivy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/2-leash-ivy.db03d3d4ff22-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Leash Ivy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/2-leash-ivy.79cbdc3e3e9f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Hollow Hunger**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hollow Hunger" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/3-hollow-hunger.2a9ac78fca99-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hollow Hunger" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/3-hollow-hunger.2191498f4b30-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Wild Vigor**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wild Vigor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/1-wild-vigor.be36e6215f0b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wild Vigor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/1-wild-vigor.fc789f562f78-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Forager's Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Forager's Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/1-foragers-edge.c5b7de4c4858-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 min.

Passive: food that drops from ripe crops you break, such as carrots, potatoes or berries, is noted as yours. Eating one of those foods gives you Strength and Speed for a few seconds. With Harvest Moon, only the crop you click counts, not the whole sweep.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 60000, 60000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `buffMillisByLevel` | `5000, 10000, 15000` | How long Strength and Speed last at levels 1, 2 and 3, in milliseconds. |
| `strengthAmplifier` | `0` | Strength amplifier, 0 for Strength I. |
| `speedAmplifier` | `0` | Speed amplifier, 0 for Speed I. |

### Thorn Hedge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thorn Hedge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/2-thorn-hedge.c96861347d4b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: sweet berry bushes you plant sting hostile mobs inside them for extra damage and Slowness. A stung mob also leaves a blood trail that only you can see, for a few seconds.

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
<video aria-label="First-person demonstration of Blood Meal" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/3-blood-meal.b172fbfe07dd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s.

Passive: when you kill a mob, the growing crops around its body each grow one stage. Needs Wildgrowth.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 6, 8` | Reach around the body at levels 1, 2 and 3, in blocks. |
| `stagesPerCrop` | `1` | Growth stages each crop gains. |
| `maxCrops` | `48` | Most crops one kill grows. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Herbalism leading Kinetics makes the **Kinetic Warden**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#hunter "Feral Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#nether "Infernal Warden")

**Bulrush**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bulrush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/2-bulrush.ae2b0d27bb24-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bulrush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/2-bulrush.87ad51b6ef1f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Vine Lash**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vine Lash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/1-vine-lash.06cd473d6f9f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Vine Lash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/1-vine-lash.efc2472c3c13-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Coiled Gut**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Coiled Gut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/3-coiled-gut.887cff659eb0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Coiled Gut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/3-coiled-gut.86d3514ad6ed-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Stomp Harvest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stomp Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/1-stomp-harvest.8a588e68e27f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Land on farmland from a fall high enough to hurt to harvest and replant the ripe crops around you, as a Harvest Moon sweep does. No hoe is needed, and the produce drops on the ground. Needs Harvest Moon.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fallBlocksByLevel` | `6, 5, 4` | Least fall that harvests at levels 1, 2 and 3, in blocks. |
| `radiusByLevel` | `3, 4, 5` | Harvest reach around the landing at levels 1, 2 and 3, in blocks. |
| `maxCrops` | `121` | Most crops one landing harvests. |

### Fed Spring

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fed Spring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/2-fed-spring.7725e407ece6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each food you eat gives you Jump Boost for a while, so you jump higher.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `1, 2, 3` | Extra jump height at levels 1, 2 and 3, in blocks; each block is two Jump Boost levels. |
| `lastsMillisByLevel` | `20000, 30000, 40000` | How long the spring lasts at levels 1, 2 and 3, in milliseconds. |

### Skating Bloom

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skating Bloom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/3-skating-bloom.a0b9bf5fa5bd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you sprint along the ground, the growing crops right around your path grow, costing a little food for each stage. It stops when your food runs low. Needs Wildgrowth.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stepsByLevel` | `1, 1, 2` | Growth steps each crop gains at levels 1, 2 and 3. |
| `radiusByLevel` | `1, 2, 3` | Reach around your path at levels 1, 2 and 3, in blocks. |
| `pulseMillis` | `250` | Least time between pulses along the path, in milliseconds. |
| `foodPerStep` | `0.1` | Food each growth step costs. |

## Nether {#nether .pt-4 .pt-md-0}

Herbalism leading Nether makes the **Infernal Warden**. [Swap lead to Nether](/adapt/mutation-abilities/nether#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#kinetics "Kinetic Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#pickaxes "Deep Warden")

**Kindling Field**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kindling Field" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/3-kindling-field.ad50a8f8d9ef-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Kindling Field" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/3-kindling-field.49e8521446e6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Wither Garden**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wither Garden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/1-wither-garden.9a49653703b1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wither Garden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/1-wither-garden.c40f4c0ec900-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Twisting Ascent**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Twisting Ascent" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/2-twisting-ascent.45e455a335a8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Hellgarden

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellgarden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/1-hellgarden.987c43d8c920-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you have Wildgrowth (an aura that grows crops around you), a crimson fungus on crimson nylium or a warped fungus on warped nylium within its reach grows into a huge fungus. Only a few grow in each stretch of time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fungiPerWindowByLevel` | `1, 2, 3` | Most huge fungi grown per window at levels 1, 2 and 3. |
| `windowMillis` | `30000` | Length of the window the fungus count resets after, in milliseconds. |
| `samplesPerPulse` | `48` | Spots looked at for a fungus each pulse, every five seconds. |

### Nylium Bloom

<div class="adapt-demo">
<video aria-label="First-person demonstration of Nylium Bloom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/2-nylium-bloom.bb3112560460-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s.

Sneak and right-click netherrack with a crimson or warped fungus to use the fungus and turn the netherrack around that spot into crimson or warped nylium, spreading outward ring by ring. Only netherrack with air above it changes.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 5, 7` | Reach of the bloom at levels 1, 2 and 3, in blocks. |
| `maxBlocks` | `160` | Most netherrack blocks one bloom turns. |

### Rooted in Ash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rooted in Ash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/3-rooted-in-ash.d18d32f7fe06-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: Rooted Footing (part of your fall damage is paid from your food bar instead of your health) also works when you land on crimson or warped nylium, soul soil or soul sand. Falls there cost less food per point of damage softened.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `foodCostByLevel` | `0.75, 0.6, 0.5` | Share of Rooted Footing's food cost a fall on Nether ground costs at levels 1, 2 and 3. |
| `foodPerDamage` | `1.8` | Food per point of fall damage softened before the reduction, as Rooted Footing charges. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Herbalism leading Pickaxes makes the **Deep Warden**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#nether "Infernal Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#ranged "Far-Sighted Warden")

### Cave Garden

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cave Garden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/1-cave-garden.c967b0bb576d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cave Garden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/1-cave-garden.c321b974840b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while there are blocks above your head, such as underground, a pulse around you puts glow berries on cave vines, spreads moss onto stone next to moss and makes hanging dripstone grow longer. At level 3 it also grows amethyst buds on budding amethyst. Needs Wildgrowth.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerPulseByLevel` | `1, 2, 3` | Most cave blocks grown each pulse at levels 1, 2 and 3. |
| `amethystLevel` | `3` | Level from which amethyst buds grow on budding amethyst. |
| `radius` | `8` | Reach of the pulse around you, in blocks. |
| `samplesPerPulse` | `48` | Spots looked at each pulse, every two seconds. |

### Moss Bloom

<div class="adapt-demo">
<video aria-label="First-person demonstration of Moss Bloom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/2-moss-bloom.bd907356035a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Sneak and place a moss block on stone, deepslate, tuff, andesite, diorite or granite to spread moss around it. Exposed blocks of those kinds nearby turn into moss blocks, and cobblestone and stone bricks turn mossy.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 3, 4` | Reach of the bloom at levels 1, 2 and 3, in blocks. |
| `maxBlocks` | `96` | Most blocks one bloom turns. |

### Miner's Lunch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Miner's Lunch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/3-miners-lunch.c8be52c782b6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Miner&#x27;s Lunch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/3-miners-lunch.b09d4da118b9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: eating glow berries below sea level gives you Haste for a while. Needs Iron Stomach (the upgrade that makes food fill you more).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `amplifierByLevel` | `0, 0, 1` | Haste amplifier at levels 1, 2 and 3, 0 for Haste I. |
| `millisByLevel` | `15000, 20000, 30000` | How long the Haste lasts at levels 1, 2 and 3, in milliseconds. |

## Ranged {#ranged .pt-4 .pt-md-0}

Herbalism leading Ranged makes the **Far-Sighted Warden**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#pickaxes "Deep Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#rift "Rifted Warden")

### Hive Mark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hive Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/1-hive-mark.e5e22be061c0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hive Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/1-hive-mark.78bd7dd18d91-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 4 s, 6 s, 8 s at levels 1, 2 and 3.

Shoot a mob while you hold a flower to send a few of the bees near you after it. They sting it for a few seconds, then fly back to you. Needs Wildgrowth.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 6000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `beesByLevel` | `2, 4, 6` | Most bees sent after the mob at levels 1, 2 and 3. |
| `chaseMillisByLevel` | `4000, 6000, 8000` | How long the bees chase the shot mob at levels 1, 2 and 3, in milliseconds. |
| `gatherRadius` | `10` | How far from you bees are called in, in blocks. |
| `stingDamage` | `1` | Damage one sting deals. |

### Seeded Arrows

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seeded Arrows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/2-seeded-arrows.a5f8d876ac48-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Seeded Arrows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/2-seeded-arrows.c79d134e56da-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: an arrow you shoot into farmland makes a few of the crops around it grow a stage every second, for a while, at a little food per stage. It stops once the arrow is gone or your food runs low. Needs Wildgrowth.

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
<video aria-label="First-person demonstration of Fed Quiver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/3-fed-quiver.35870f9334e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fed Quiver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/3-fed-quiver.ab4e6e8879c6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when an arrow hits you and Iron Stomach takes food for the hit (it pays part of each hit from your food bar), the arrow may land in your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.3, 0.5, 0.7` | Chance the arrow is caught at levels 1, 2 and 3, from 0 to 1. |

## Rift {#rift .pt-4 .pt-md-0}

Herbalism leading Rift makes the **Rifted Warden**. [Swap lead to Rift](/adapt/mutation-abilities/rift#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#ranged "Far-Sighted Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#seaborne "Tidal Warden")

### Rift Harvest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-rift/1-rift-harvest.7d4058eb375b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: produce from your Harvest Moon sweeps (right-click a ripe crop with a hoe) goes into your ender chest, or into the containers beside your chosen Rift Anchor (Pocket Realm's travel block). Seeds stay with you. Sneak and right-click one of your anchors with a hoe to choose it, and again to unchoose it.

| Key | Default | What it does |
|---|---|---|
| `stacksAtFirstLevel` | `4` | Produce stacks one sweep sends at level 1. |
| `stacksAtTopLevel` | `16` | Produce stacks one sweep sends at the top level. |
| `cooldownMillis` | `0` | Cooldown after a sweep is sent, in milliseconds. |

### Void Compost

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Compost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-rift/2-void-compost.63d39c0c3b93-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you sneak and right-click a composter to run Harvest Moon's composter cascade, compostable items from your ender chest are composted too. They fill the composter, and anything past full comes out as bone meal.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsByLevel` | `16, 32, 64` | Most items drawn from the ender chest per cascade at levels 1, 2 and 3. |
| `itemsPerLevel` | `2` | Items drawn for each composter level they fill. |
| `levelsPerBoneMeal` | `7` | Levels past full for each bone meal paid out. |

### Chorus Luck

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chorus Luck" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-rift/3-chorus-luck.7f21e6409b25-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Chorus Luck" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-rift/3-chorus-luck.3072447d895e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: breaking a chorus plant or chorus flower can drop an ender pearl. Needs Harvest Moon (the upgrade that took over Herbalist's Luck).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.02, 0.04, 0.06` | Chance a broken chorus plant drops an ender pearl at levels 1, 2 and 3, from 0 to 1. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Herbalism leading Seaborne makes the **Tidal Warden**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#rift "Rifted Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#stealth "Silent Warden")

### Monsoon Fields

<div class="adapt-demo">
<video aria-label="First-person demonstration of Monsoon Fields" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-seaborne/1-monsoon-fields.19df5178f4e7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you stand in water or rain and have Wildgrowth, a second growth pulse grows crops farther out around you, for a little food per stage. At level 3 it also grows crops close to you. From level 2, crops your Harvest Moon sweep replants while you are wet come back a stage grown.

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
<video aria-label="First-person demonstration of Fish Fertilizer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-seaborne/2-fish-fertilizer.3e3455219e12-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you sneak and right-click a composter to run Harvest Moon's composter cascade, raw fish and seagrass from your inventory go in first. Each fish fills several layers of the composter and each seagrass one, until it is full.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `layersPerFishByLevel` | `2, 3, 4` | Composter layers each raw fish fills at levels 1, 2 and 3. |
| `layersPerSeagrass` | `1` | Composter layers each seagrass fills. |

### Rain Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rain Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-seaborne/3-rain-shield.a10505156d97-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rain Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-seaborne/3-rain-shield.9b2cb8010cdd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 3 s, 2.5 s, 2 s at levels 1, 2 and 3.

Passive: while you are in water or rain, each hit you take loses a flat amount of damage. The food Iron Stomach takes for that hit (it pays part of each hit from your food bar) is given back, up to a limit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 2500, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `soakByLevel` | `1, 2, 3` | Damage the rain soaks from each hit at levels 1, 2 and 3. |
| `refundFoodByLevel` | `2, 3, 4` | Most food a single hit gets back at levels 1, 2 and 3. |

## Stealth {#stealth .pt-4 .pt-md-0}

Herbalism leading Stealth makes the **Silent Warden**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#seaborne "Tidal Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#swords "Bladed Warden")

### Swarm Cover

<div class="adapt-demo">
<video aria-label="First-person demonstration of Swarm Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/1-swarm-cover.0f89167b9681-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Swarm Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/1-swarm-cover.7ab972b1055c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Passive: while you hold a flower, a mob that starts targeting you is swarmed by bees near you. It is blinded for a moment and loses track of you. It only works when bees are close by.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `beesByLevel` | `1, 2, 3` | Bees sent at levels 1, 2 and 3. |
| `blindMillisByLevel` | `1000, 2000, 3000` | How long the mob stays blind at levels 1, 2 and 3, in milliseconds. |
| `beeReach` | `10` | How far from you bees answer, in blocks. |

### Quiet Harvest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiet Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/2-quiet-harvest.431ffac5d8a1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quiet Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/2-quiet-harvest.b4472374bfe9-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While invisible from Umbral Form or a potion, sneak and right-click a ripe crop with a hoe to pick it in silence. One seed or piece of produce goes back into the soil if the plant drops one. The rest goes into your inventory. Each time you turn invisible, you can pick a few crops.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cropsByLevel` | `4, 8, 16` | Crops you may pick silently each time you hide at levels 1, 2 and 3. |

### Night Snack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Night Snack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/3-night-snack.e0769f02d30f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Night Snack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/3-night-snack.138d7873d9f5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Eat a golden carrot or glow berries while sneaking to turn invisible for a few seconds. While it lasts, mobs cannot start targeting you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hiddenMillisByLevel` | `3000, 5000, 8000` | How long you stay hidden at levels 1, 2 and 3, in milliseconds. |

## Swords {#swords .pt-4 .pt-md-0}

Herbalism leading Swords makes the **Bladed Warden**. [Swap lead to Swords](/adapt/mutation-abilities/swords#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#stealth "Silent Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#taming "Wild Warden")

### Swarm Blade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Swarm Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/1-swarm-blade.153b705c4a11-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Swarm Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/1-swarm-blade.b102294be260-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 5 s.

Hit a mob with a sword while you hold a flower in your off hand to send a few of the bees near you at it. They sting it for a few seconds, and with Witherblade each sting also poisons it. Needs Wildgrowth.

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
<video aria-label="First-person demonstration of Tangling Pulse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/2-tangling-pulse.59751cdd0f6e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tangling Pulse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/2-tangling-pulse.3c6ecbd979da-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s.

Passive: while you hold a sword and have Wildgrowth, roots catch the hostile mobs near you that stand in crops or on grass, dirt, moss or farmland, giving them Slowness for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 5, 6` | Reach of the roots around you at levels 1, 2 and 3, in blocks. |
| `slowTicks` | `40` | How long a rooted mob stays slowed, in ticks. |
| `slowAmplifier` | `1` | Slowness amplifier the roots give, 0 for Slowness I. |
| `maxMobs` | `12` | Most mobs one pulse roots. |

### Rooted Stance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rooted Stance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/3-rooted-stance.f54cc03d87c0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rooted Stance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/3-rooted-stance.6a4727986668-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you hold a sword and stand on farmland, grass, moss, mycelium or dirt, you take less knockback. Needs Rooted Footing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `resistanceByLevel` | `0.2, 0.35, 0.5` | Share of knockback taken away at levels 1, 2 and 3, from 0 to 1. |

## Taming {#taming .pt-4 .pt-md-0}

Herbalism leading Taming makes the **Wild Warden**. [Swap lead to Taming](/adapt/mutation-abilities/taming#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#swords "Bladed Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#tragoul "Sanguine Warden")

### Shepherd's Field

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shepherd's Field" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-taming/1-shepherds-field.e9547950b42d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 45 s.

Passive: when you break a ripe crop, your pets and the animals you have fed nearby each eat one of their foods from your inventory. They heal, graze around their spot for a while without trampling farmland, and do not breed from it. Needs Wildgrowth.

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
<video aria-label="First-person demonstration of Shared Supper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-taming/2-shared-supper.82c1ef4bd249-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you eat, each hurt pet near you heals a little for every hunger point the meal restored.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | Reach to your pets at levels 1, 2 and 3, in blocks. |
| `shareByLevel` | `0.25, 0.4, 0.5` | Health each pet regains per food point the meal gave you at levels 1, 2 and 3. |

### Flower Lure

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flower Lure" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-taming/3-flower-lure.d1648d71b210-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Flower Lure" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-taming/3-flower-lure.126552b8758a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you hold a flower and have Wildgrowth, untamed animals near you walk over to you. With a flower in your off hand, right-clicking a tameable animal with its taming food has an extra chance to tame it at once, using one food.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 8, 10` | Reach animals follow you from at levels 1, 2 and 3, in blocks. |
| `tameBonusByLevel` | `0.1, 0.15, 0.2` | Chance of a second instant tame when Wild Empathy's own roll fails, at levels 1, 2 and 3, from 0 to 1. |
| `maxAnimals` | `8` | Most animals led at once. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Herbalism leading TragOul makes the **Sanguine Warden**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#taming "Wild Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#unarmed "Iron-Fisted Warden")

### Grave Compost

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Compost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/1-grave-compost.f79d0474c2d2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you sneak and right-click a composter to run Harvest Moon's composter cascade, rotten flesh and bones lying on the ground nearby are composted too. Bone Harvest globes (dropped by your kills) lying there are used up, and each one grows the crops around the composter.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stagesPerGlobeByLevel` | `1, 2, 16` | Growth stages each globe gives the crops in reach at levels 1, 2 and 3. |
| `fullStages` | `16` | Stages at or above which a globe counts as growing crops fully. |
| `remainsPerLevel` | `2` | Rotten flesh or bones for each composter level. |
| `maxReach` | `8` | Farthest from the composter remains are taken and crops grown, in blocks, at most the cascade's own reach. |
| `maxCropsPerCascade` | `96` | Most crops one cascade grows from globes. |

### Blood Fertilizer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Fertilizer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/2-blood-fertilizer.f77e19a6d2d2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blood Fertilizer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/2-blood-fertilizer.8c8647fedc28-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: once your food is too low for Wildgrowth (the aura that grows crops around you) to pay, crops in its reach keep growing on blood from Crimson Tide's reservoir (your stored overhealing). Each point of blood pays for a few growth steps.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stepsPerBloodByLevel` | `2, 3, 4` | Growth steps one point of blood pays for at levels 1, 2 and 3. |
| `foodThreshold` | `10` | Food level at or under which blood pays instead, matching Wildgrowth's food floor. |
| `samplesPerPulse` | `8` | Spots looked at for a growing crop each pulse. |

### Hungry Reservoir

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hungry Reservoir" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/3-hungry-reservoir.55b79b6eba3b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hungry Reservoir" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/3-hungry-reservoir.9b067c0bd7f3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Iron Stomach (it pays part of each hit from your food bar) runs out of food to spend, the rest of its share of each hit is paid from Crimson Tide's blood reservoir (your stored overhealing) instead of your health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerBloodByLevel` | `1, 1.5, 2` | Damage soaked per point of blood at levels 1, 2 and 3. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Herbalism leading Unarmed makes the **Iron-Fisted Warden**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#tragoul "Sanguine Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#agility "Fleet Predator")

### Well Fed Fists

<div class="adapt-demo">
<video aria-label="First-person demonstration of Well Fed Fists" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/1-well-fed-fists.fe365ce495e4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Well Fed Fists" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/1-well-fed-fists.a5336d081af2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a food you eat would fill your food bar past full, each hunger point that does not fit adds damage to your punches with an empty hand for a while, up to a cap. Needs Iron Stomach.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerPointByLevel` | `0.25, 0.35, 0.5` | Bare hand damage added per point eaten past full at levels 1, 2 and 3. |
| `maxPointsByLevel` | `3, 4, 4` | Most points past full that count at levels 1, 2 and 3. |
| `durationMillis` | `20000` | How long the bonus lasts after the meal, in milliseconds. |

### Grounded Breath

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grounded Breath" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/2-grounded-breath.e4ba9393b78f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grounded Breath" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/2-grounded-breath.0c0b63a16749-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: sneak and stand still with both hands empty, as you do to Meditate, and you get back one hunger point every few seconds until your food bar is full. Needs Iron Stomach.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pulsesPerFoodByLevel` | `3, 2, 1` | Meditation pulses for each food refill at levels 1, 2 and 3. |
| `foodPerRefill` | `1` | Food each refill puts back. |

### Planted Feet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Planted Feet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/3-planted-feet.67202f7bfa72-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Planted Feet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/3-planted-feet.e34ca5a15c47-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you stand on farmland, grass, moss, mycelium or dirt, you take less knockback, and a hit that knocks the item out of your off hand puts it straight back.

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

[← Golemancy](/adapt/mutation-abilities/golemancy) · [All mutations](/adapt/mutation-abilities) · [Hunter →](/adapt/mutation-abilities/hunter)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Herbalism upgrades](/adapt/upgrades/herbalism). Skill: [Herbalism](/adapt/21-skill-herbalism).
