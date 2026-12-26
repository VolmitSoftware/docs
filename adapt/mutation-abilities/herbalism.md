---
title: "Mutation Abilities - Herbalism"
description: "The abilities of every mutation Herbalism leads"
published: true
date: 2026-12-23T18:48:43.000Z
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

### Trail Mix

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trail Mix" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/1-trail-mix.6bd84651f40b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Trail Mix" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/1-trail-mix.871106991632-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trail Mix, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/1-trail-mix-pack.e413d8384be2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Trail Mix, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/1-trail-mix-pack.10c37b843217-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trail Mix, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/1-trail-mix-plain.9efc603a89bc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Trail Mix, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/1-trail-mix-plain.35f52ff76074-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Iron Stomach](/adapt/upgrades/herbalism#iron-stomach-upgraded-herbalism-iron-stomach) and [Slipstream](/adapt/upgrades/agility#slipstream-upgraded-agility-slipstream).

Meals are eaten in a fraction of the time and leave your run speed up. On 26.x servers you keep sprinting while you eat. For a while after a player hits you, you eat at normal speed.

How to use: Eat any Hungry Hippo food; golden apples, chorus fruit, suspicious stew and honey eat at normal speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `biteTicksByLevel` | `10, 8, 6` | Ticks a fast bite takes at levels 1, 2 and 3; vanilla takes 32. |
| `biteSpacingMillisByLevel` | `3000, 2500, 2000` | Least time between fast bites at levels 1, 2 and 3, in milliseconds. |
| `pvpLockMillis` | `5000` | How long after a player hits you bites stay at vanilla speed, in milliseconds. |
| `pvpSpacingMillis` | `6000` | Spacing between fast bites while a player hit is this recent, in milliseconds. |
| `slipstreamFloorByLevel` | `0.2, 0.4, 0.6` | Slipstream run bonus a finished meal leaves at least, at levels 1, 2 and 3, as a share of walking speed. |
| `useSpeedMultiplier` | `1` | Move speed multiplier while a fast bite lasts on 26.x, where the bite also keeps the sprint. |
| `fallbackSpeedBonus` | `4` | Speed added while a fast bite lasts where the client cannot sprint while eating, as a multiple of your speed; 4 undoes vanilla's eating slowdown. |
| `excludedFoods` | `"minecraft:golden_apple", "minecraft:enchanted_golden_apple", "minecraft:chorus_fruit", "minecraft:suspicious_stew", "minecraft:honey_bottle", "minecraft:potion"` | Foods that always eat at vanilla speed. |

### Thistledown

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thistledown" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/2-thistledown.be6d9080c9b5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thistledown" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/2-thistledown.a6f00ae89ce0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Thistledown, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/2-thistledown-pack.9da2fd92f306-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Thistledown, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/2-thistledown-pack.7bcbba895cc9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Thistledown, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/2-thistledown-plain.cab6d3e39b3d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Thistledown, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/2-thistledown-plain.dcbddbf11a08-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Skyrunner](/adapt/upgrades/agility#skyrunner-upgraded-agility-skyrunner).

Hold jump after an air dash, high jump or wall kick to drift on the wind, keeping your speed. Costs a seed.

How to use: Hold jump while falling after an air dash, high jump or wall kick; hold sneak instead on servers older than 1.21.2.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `driftTicksByLevel` | `60, 80, 100` | Longest drift at levels 1, 2 and 3, in ticks. |
| `pvpDriftTicks` | `30` | Longest drift while a player hit is recent, in ticks. |
| `pvpWindowMillis` | `5000` | How long after a player hits you the short drift applies, in milliseconds. |
| `fallPerTick` | `0.08` | Fastest fall while drifting, in blocks per tick. |
| `gravityScale` | `0.1` | Share of normal gravity while drifting on a vanilla client. |
| `topUpTicks` | `2` | Ticks between server speed top-ups on a vanilla client. |
| `eligibleMillis` | `3000` | How long after an Air Dash, Super Jump or wall kick a drift can still start, in milliseconds. |
| `seedCost` | `1` | Seeds or crops each drift costs. |

### Canopy Spring

<div class="adapt-demo">
<video aria-label="First-person demonstration of Canopy Spring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/3-canopy-spring.dafd5b400eea-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Canopy Spring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/3-canopy-spring.e9f87debbdb7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Canopy Spring, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/3-canopy-spring-pack.a8b810b543fd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Canopy Spring, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/3-canopy-spring-pack.affc73f79f60-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Canopy Spring, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/3-canopy-spring-plain.53729a2d74b4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Canopy Spring, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-agility/3-canopy-spring-plain.3e1d8cedd86e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Skyrunner](/adapt/upgrades/agility#skyrunner-upgraded-agility-skyrunner).

Leaves, cane and bamboo work as walls for your air charges, and leaves, hay and ripe crops catch your fall and spring your next jump.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `refreshPerTouchByLevel` | `1, 1, 2` | Mid-air charges a latch on leaves, cane or bamboo refills at levels 1, 2 and 3. |
| `airtimeCapByLevel` | `3, 4, 6` | Most charges plants refill in one airtime at levels 1, 2 and 3. |
| `hayRefreshesPerAirtime` | `1` | Charges hay refills in one airtime. |
| `jumpScaleByLevel` | `1.5, 2, 2.5` | Height of the sprung jump at levels 1, 2 and 3, as a multiple of the spring height and of a Super Jump's height. |
| `springHeight` | `2` | Height of a plain jump sprung at a scale of 1, in blocks; a Super Jump's own height. |
| `jumpWindowTicks` | `12` | Ticks after a caught landing in which a jump springs. |
| `runHoldMillis` | `1500` | How long a caught landing keeps the Slipstream run bonus, in milliseconds. |
| `reach` | `0.6` | Blocks from the body's centre a side plant can be and still count as touched. |
| `fallbackCrumbs` | `5` | Crumbs of the block shown to players without the client mod. |

## Architect {#architect .pt-4 .pt-md-0}

Herbalism leading Architect makes the **Stonewrought Warden**. [Swap lead to Architect](/adapt/mutation-abilities/architect#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#agility "Fleet Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#axes "Cleaving Warden")

### Grafted Template

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grafted Template" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/1-grafted-template.11ab1181ce38-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grafted Template" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/1-grafted-template.0dc13d0807d7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Grafted Template, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/1-grafted-template-pack.4cd60c11c4ae-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Grafted Template, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/1-grafted-template-pack.7885be26e1dd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Grafted Template, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/1-grafted-template-plain.c5b129482d21-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Grafted Template, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/1-grafted-template-plain.f203ca9e5e98-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Skyhook](/adapt/upgrades/architect#skyhook-upgraded-architect-skyhook).

Mason's Template can copy trees, hedges and flower beds. Stamping them grows the living blocks you lack from saplings, seeds and bone meal.

How to use: Copy and stamp with a Mason's Template as usual. Logs you lack cost 1 matching sapling per 6 and 1 bone meal per 3, leaves 1 bone meal per 16, small flowers, grass, ferns and moss 1 bone meal per few; crops are planted from your seeds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `logsPerSapling` | `6` | Logs one sapling pays for. |
| `logsPerBoneMeal` | `3` | Logs one bone meal pays for. |
| `leavesPerBoneMeal` | `16` | Leaves one bone meal pays for. |
| `flowersPerBoneMealByLevel` | `4, 6, 8` | Small flowers, short grass, ferns and moss one bone meal pays for at levels 1, 2 and 3. |
| `grownCapByLevel` | `128, 320, 640` | Most blocks one stamp grows at levels 1, 2 and 3. |
| `logSuffixes` | `"_log", "_wood", "_stem", "_hyphae"` | Block id endings that count as logs, grown from the sapling of the same wood. |
| `saplingOverrides` | `"mangrove=mangrove_propagule", "crimson=crimson_fungus", "warped=warped_fungus", "pale_oak=pale_oak_sapling"` | Woods whose sapling is not named &lt;wood&gt;_sapling, as wood=sapling. |
| `growablePlants` | `"dandelion", "poppy", "blue_orchid", "allium", "azure_bluet", "red_tulip", "orange_tulip", "white_tulip", "pink_tulip", "oxeye_daisy", "cornflower", "lily_of_the_valley", "short_grass", "fern", "moss_block", "moss_carpet"` | Small flowers, grasses, ferns and moss a stamp grows from bone meal. |
| `excludedFlowers` | `"wither_rose", "torchflower", "pitcher_plant", "open_eyeblossom", "closed_eyeblossom", "torchflower_crop", "pitcher_crop"` | Flowers bone meal cannot make; a stamp never grows them, so they must be carried. |
| `copiedOnly` | `"wheat", "carrots", "potatoes", "beetroots", "melon_stem", "pumpkin_stem", "nether_wart", "sweet_berry_bush", "vine", "glow_lichen", "brown_mushroom", "red_mushroom"` | Living blocks a copy keeps but a stamp never grows: crops planted from your seeds at age 0, vines and mushrooms. |
| `fallbackPuffs` | `24` | Most growth particles the plain view shows per stamp. |

### Overgrowth

<div class="adapt-demo">
<video aria-label="First-person demonstration of Overgrowth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/2-overgrowth.0789ef13a247-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Overgrowth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/2-overgrowth.0fb069dfcebc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Overgrowth, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/2-overgrowth-pack.e30efcec0695-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Overgrowth, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/2-overgrowth-pack.c0a5710a43f4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Overgrowth, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/2-overgrowth-plain.c113346b93fe-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Overgrowth, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/2-overgrowth-plain.1907649fd0f2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Wrecking Hand](/adapt/upgrades/architect#wrecking-hand-upgraded-architect-wrecking-hand).

Adds living palettes to Wrecking Hand: grass and flowers, moss, hanging vines, or mossy and cracked stone, paid in bone meal.

How to use: Sneak + right-click the air with bone meal to pick Meadow, Moss, Overgrown or Ruin, then with the off hand empty and a Mason's Template set to replace in your hotbar, sneak + left-click your build or guide.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerBoneMealByLevel` | `4, 6, 8` | Blocks changed per bone meal at levels 1, 2 and 3. |
| `ruinDensityByLevel` | `0.2, 0.35, 0.5` | Share of exposed stone bricks and cobble Ruin swaps at levels 1, 2 and 3, from 0 to 1. |
| `depthByLevel` | `1, 2, 3` | How deep into a wall Ruin reaches from an open face at levels 1, 2 and 3, in blocks. |
| `noiseScale` | `3` | Size of the weathering patches, in blocks. |
| `meadowSoil` | `"dirt", "coarse_dirt", "rooted_dirt"` | Blocks Meadow turns to grass when their top is open. |
| `meadowFlowerDensity` | `0.45` | Share of open grass tops Meadow plants, from 0 to 1. |
| `meadowGrassShare` | `0.5` | Share of Meadow plantings that are short grass rather than flowers, from 0 to 1. |
| `meadowFlowers` | `"dandelion", "poppy", "oxeye_daisy", "azure_bluet", "cornflower"` | Flowers Meadow plants where no biome entry matches. |
| `biomeFlowers` | `"flower_forest=allium,azure_bluet,cornflower,lily_of_the_valley,oxeye_daisy,red_tulip,orange_tulip,white_tulip,pink_tulip", "meadow=allium,azure_bluet,cornflower,dandelion,oxeye_daisy,poppy", "swamp=blue_orchid", "plains=dandelion,poppy,azure_bluet,oxeye_daisy,cornflower", "sunflower_plains=dandelion,poppy,azure_bluet,oxeye_daisy,cornflower", "forest=dandelion,poppy,lily_of_the_valley"` | Flowers per biome, as biome=flower,flower. Only flowers bone meal can make. |
| `stoneTops` | `"stone", "cobblestone", "stone_bricks", "mossy_cobblestone", "mossy_stone_bricks", "cracked_stone_bricks", "andesite", "diorite", "granite", "deepslate", "cobbled_deepslate", "tuff", "smooth_stone"` | Blocks Moss treats as stone and cobble tops. |
| `mossBlockShare` | `0.35` | Share of open stone tops Moss turns into moss blocks instead of carpeting, from 0 to 1. |
| `darkLight` | `7` | Brightest light a face may have for Moss to grow glow lichen on it. |
| `lichenDensity` | `0.5` | Share of dark faces Moss grows glow lichen on, from 0 to 1. |
| `overgrownTopDensity` | `0.5` | Share of open tops Overgrown carpets with moss, from 0 to 1. |
| `vineDensity` | `0.55` | Share of open wall faces Overgrown hangs growth on, from 0 to 1. |
| `sprigShare` | `0.2` | Share of hung growth that is a leaf sprig instead of a vine, from 0 to 1. |
| `sprigLeaves` | `azalea_leaves` | Leaves used for sprigs, placed persistent so they never decay. |
| `ruinSwaps` | `"stone_bricks=mossy_stone_bricks,cracked_stone_bricks", "cobblestone=mossy_cobblestone", "stone_brick_stairs=mossy_stone_brick_stairs", "stone_brick_slab=mossy_stone_brick_slab", "stone_brick_wall=mossy_stone_brick_wall", "cobblestone_stairs=mossy_cobblestone_stairs", "cobblestone_slab=mossy_cobblestone_slab", "cobblestone_wall=mossy_cobblestone_wall", "deepslate_bricks=cracked_deepslate_bricks", "deepslate_tiles=cracked_deepslate_tiles", "polished_blackstone_bricks=cracked_polished_blackstone_bricks"` | Ruin swaps, as block=choice,choice; a choice keeps the block's shape. |
| `strokeMillis` | `1000` | How long after its first block a stroke is still gathering blocks, in milliseconds. |
| `fallbackPuffs` | `24` | Most growth particles the plain view shows per stroke. |

### Living Mortar

<div class="adapt-demo">
<video aria-label="First-person demonstration of Living Mortar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/3-living-mortar.d293ee72d831-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Living Mortar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/3-living-mortar.ff6a4635f700-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Living Mortar, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/3-living-mortar-pack.f73588d97f36-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Living Mortar, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/3-living-mortar-pack.22eb4748c01e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Living Mortar, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/3-living-mortar-plain.33238e2f267a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Living Mortar, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-architect/3-living-mortar-plain.0bcb09f6fb29-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Master Builder](/adapt/upgrades/architect#master-builder-upgraded-architect-master-builder).

Blocks of your builds destroyed by explosions, fire or mobs grow back after a few seconds, paid from your building supply.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `regrowMillisByLevel` | `20000, 12000, 6000` | How long a destroyed block waits before it grows back at levels 1, 2 and 3, in milliseconds. |
| `trackedCapByLevel` | `8192, 32768, 131072` | Most placed blocks tracked per player at levels 1, 2 and 3. |
| `perSecond` | `64` | Most blocks one player's builds regrow per second. |
| `slowFactor` | `2` | How much longer wither and dragon damage waits to regrow. |
| `slowSources` | `"wither", "wither_skull", "ender_dragon"` | Entities whose damage regrows slowly. |
| `growTicks` | `10` | Ticks a block takes to grow from its centre before it stands. |
| `supplyAttempts` | `30` | Times a block that waits for supply is tried before it is given up. |
| `supplyRetryTicks` | `200` | Ticks between supply tries for a block the supply lacks. |
| `livingBlocks` | `"grass_block", "moss_block", "moss_carpet", "vine", "glow_lichen", "short_grass", "fern", "azalea", "flowering_azalea", "mushroom_stem", "brown_mushroom_block", "red_mushroom_block"` | Blocks that regrow free as plants, besides crops and flowers. |
| `livingSuffixes` | `"_leaves", "_log", "_wood", "_hyphae", "_sapling", "_wart_block"` | Block id endings that regrow free as plants. |
| `excludedBlocks` | `"tnt", "redstone_wire", "redstone_torch", "redstone_wall_torch", "repeater", "comparator", "observer", "piston", "sticky_piston", "piston_head", "lever", "daylight_detector", "target", "tripwire", "tripwire_hook", "note_block", "redstone_lamp", "redstone_block", "rail", "powered_rail", "detector_rail", "activator_rail", "sculk_sensor", "calibrated_sculk_sensor", "lightning_rod", "crafter", "spawner", "trial_spawner", "vault", "end_portal_frame", "respawn_anchor", "bedrock"` | Blocks that never regrow. |
| `excludedSuffixes` | `"_bed", "_button", "_pressure_plate", "_shulker_box", "_sign", "_banner", "_head", "_skull"` | Block id endings that never regrow. |
| `rigReach` | `32` | Blocks within which players see the plain-view growth. |

## Axes {#axes .pt-4 .pt-md-0}

Herbalism leading Axes makes the **Cleaving Warden**. [Swap lead to Axes](/adapt/mutation-abilities/axes#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#architect "Stonewrought Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#blocking "Shielded Warden")

### Cleaver's Supper

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cleaver&#x27;s Supper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/1-cleavers-supper.f140c696a9da-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cleaver&#x27;s Supper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/1-cleavers-supper.aee86cd4ce93-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cleaver&#x27;s Supper, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/1-cleavers-supper-pack.20767c7aee65-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Cleaver&#x27;s Supper, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/1-cleavers-supper-pack.aca5d39d33cb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cleaver&#x27;s Supper, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/1-cleavers-supper-plain.90599345883e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Cleaver&#x27;s Supper, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/1-cleavers-supper-plain.013ee49f1672-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave) and [Iron Stomach](/adapt/upgrades/herbalism#iron-stomach-upgraded-herbalism-iron-stomach).

Each monster your axe arc hits feeds you, so Iron Stomach stays full in a crowd. A kill by the swing adds 1 more.

How to use: Hit monsters with an axe; Sundering Cleave's arc and Worldsplitter's return strikes count. Swings at least 0.6 s apart.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `foodPerMobByLevel` | `0.5, 0.75, 1` | Food and saturation each natural hostile mob struck restores, at levels 1, 2 and 3. |
| `capPerSwingByLevel` | `3, 4, 5` | Most food and saturation one swing restores, at levels 1, 2 and 3. |
| `killBonus` | `1` | Food and saturation added once when a mob the swing struck dies to you, on top of the cap. |
| `swingGapMillis` | `600` | Least time between two swings that feed you, in milliseconds. |
| `killWindowTicks` | `2` | Ticks after a feeding swing in which a kill of a struck mob still adds the kill bonus. |

### Lumber Moon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lumber Moon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/2-lumber-moon.57f40955b1e7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lumber Moon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/2-lumber-moon.0b157e99d1f9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lumber Moon, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/2-lumber-moon-pack.7a6981530b72-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lumber Moon, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/2-lumber-moon-pack.4ebebf4b840b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lumber Moon, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/2-lumber-moon-plain.4aabf95f9925-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lumber Moon, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/2-lumber-moon-plain.a6a846b41cc8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 3 s. Requires [Timberfall](/adapt/upgrades/axes#timberfall-upgraded-axes-timberfall) and [Harvest Moon](/adapt/upgrades/herbalism#harvest-moon-upgraded-herbalism-harvest-moon).

Right-click a tree with an axe to fell every tree around you at once and replant the stumps. Stalks and gourds are reaped too.

How to use: Right-click a log, melon, pumpkin, sugar cane, bamboo, cactus or ripe cocoa with an axe. Shares Harvest Moon's cooldown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 8, 10` | Reach from the clicked block that trunks, gourds and stalks are taken from at levels 1, 2 and 3, in blocks. |
| `treesByLevel` | `4, 6, 8` | Most trees one stroke fells at levels 1, 2 and 3; a 2x2 tree counts once. |
| `heightRange` | `6` | Blocks above and below the clicked block the column scan reads. |
| `scanLogs` | `512` | Most logs read when a trunk is checked against the trees already taken. |
| `stalksPerDurability` | `4` | Stalk, gourd and cocoa blocks reaped for one point of axe durability. |
| `stalksPerTick` | `64` | Most stalk, gourd and cocoa blocks reaped in one tick. |
| `ringBlocksPerTick` | `1` | Blocks the ring and the felling wave travel per tick from the clicked block. |
| `replantWaitTicks` | `40` | Ticks after a fell begins that unplanted saplings are handed to you. |

### Honeyed Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Honeyed Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/3-honeyed-edge.0027d5a418dd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Honeyed Edge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/3-honeyed-edge-pack.ed83986a88aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Honeyed Edge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-axes/3-honeyed-edge-plain.1177130266f7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave).

Sundering Cleave coats what it hits in honey: slowed, unable to jump, and stuck fast once heavily shredded.

How to use: Hit creatures with an axe; Sundering Cleave's arc and Worldsplitter's return strikes count. A mob at 3 shred stacks sticks once per coat.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `coatTicksByLevel` | `60, 80, 100` | Ticks a coat lasts on a creature at levels 1, 2 and 3. |
| `stuckTicksByLevel` | `20, 30, 40` | Ticks a heavily shredded hostile mob is stuck fast at levels 1, 2 and 3. |
| `stuckShred` | `3` | Shred stacks a coated hostile mob needs to be stuck fast. |
| `refreshMillis` | `2000` | Least time between two coats on one creature, in milliseconds. |
| `slownessAmplifier` | `1` | Slowness amplifier on a coated creature that is not a player or a boss (1 is Slowness II); one higher where the game has no jump strength attribute. |
| `knockbackResistance` | `1` | Knockback resistance a coat adds to a creature that is not a player or a boss. |
| `playerCoatTicks` | `30` | Ticks of Slowness I a coated player gets; players can still jump and are never stuck. |
| `bossTypes` | `"minecraft:wither", "minecraft:ender_dragon", "minecraft:warden", "minecraft:elder_guardian"` | Creature types that get Slowness I only, as namespaced ids. |

## Blocking {#blocking .pt-4 .pt-md-0}

Herbalism leading Blocking makes the **Shielded Warden**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#axes "Cleaving Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#brewing "Distilled Warden")

### Hedgerow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hedgerow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/1-hedgerow.01ae1c0ea4ae-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hedgerow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/1-hedgerow.6ac066e6aefb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hedgerow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/1-hedgerow-pack.739ed06b6510-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hedgerow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/1-hedgerow-pack.cd3ef70139f2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hedgerow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/1-hedgerow-plain.b4b6c5f73f04-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hedgerow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/1-hedgerow-plain.8294a3d328e7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s. Requires [Living Wall](/adapt/upgrades/blocking#living-wall-upgraded-blocking-living-wall).

Planting Living Wall grows a hedge from your saplings or seeds: wide cover against mobs and arrows, and monsters in front cannot jump.

How to use: Plant Living Wall with 4 saplings or 8 seeds or crops on you. The hedge withers when you take the shield back, and the next waits 20 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `5, 7, 9` | Hedge width in blocks at levels 1, 2 and 3, centred on the shield. |
| `heightByLevel` | `3, 4, 4` | Hedge height in blocks at levels 1, 2 and 3. |
| `lifeMillisByLevel` | `30000, 45000, 60000` | Longest the hedge stands at levels 1, 2 and 3, in milliseconds; it withers sooner when the wall comes down. |
| `slowDepthByLevel` | `4, 5, 6` | How far in front of the hedge hostile mobs cannot jump and are slowed at levels 1, 2 and 3, in blocks. |
| `saplingCost` | `4` | Saplings one hedge costs, taken before seeds. |
| `fuelCost` | `8` | Seeds or crops one hedge costs when you carry too few saplings. |
| `cooldownMillis` | `20000` | Wait after a hedge withers before the next can grow, in milliseconds. |
| `growTicks` | `40` | Ticks the hedge takes to grow from the shield to its tips. |
| `shrinkTicks` | `20` | Ticks the hedge takes to shrink back when it withers. |
| `zoneIntervalTicks` | `10` | Ticks between passes over the band in front of the hedge. |
| `zoneEffectTicks` | `15` | Ticks each pass keeps a mob slowed. |
| `slownessAmplifier` | `1` | Slowness amplifier in front of the hedge (1 is Slowness II); one higher where the game has no jump strength attribute. |
| `plants` | `"minecraft:dandelion", "minecraft:poppy", "minecraft:blue_orchid", "minecraft:allium", "minecraft:azure_bluet", "minecraft:red_tulip", "minecraft:orange_tulip", "minecraft:white_tulip", "minecraft:pink_tulip", "minecraft:oxeye_daisy", "minecraft:cornflower", "minecraft:lily_of_the_valley", "minecraft:pink_petals"` | Plants the hedge may grow over besides air, grass and snow, as namespaced ids; each comes back when the hedge withers. |

### Gut Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gut Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/2-gut-guard.74f1f2886a54-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Gut Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/2-gut-guard.8c568b76ab58-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Gut Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/2-gut-guard-pack.460916ab4543-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Gut Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/2-gut-guard-pack.577e97dffb70-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Gut Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/2-gut-guard-plain.ea6857dec381-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Gut Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/2-gut-guard-plain.b4ba8ab4a015-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Iron Stomach](/adapt/upgrades/herbalism#iron-stomach-upgraded-herbalism-iron-stomach).

Axe blows no longer disable your shield; they cost food instead. Hits that get round your raised shield are eaten by Iron Stomach.

How to use: Hold your shield raised. At Iron Stomach's food floor an axe disables it as usual.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `disableFoodByLevel` | `4, 3, 2` | Food and saturation one prevented disable costs at levels 1, 2 and 3; at Iron Stomach's floor the shield is disabled as usual. |
| `shareBonusByLevel` | `0.15, 0.2, 0.25` | Share Iron Stomach adds to a hit that gets round your raised shield at levels 1, 2 and 3, never past its own cap. |
| `ringPitch` | `0.6` | Pitch of the shield's ring on a prevented disable. |

### Spore Boss

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spore Boss" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/3-spore-boss.ff6c06e35a66-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spore Boss" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/3-spore-boss.caa4e56521de-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spore Boss, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/3-spore-boss-pack.155b20e5f1d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Spore Boss, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/3-spore-boss-pack.4e879efe6828-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spore Boss, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/3-spore-boss-plain.df07164eda0e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Spore Boss, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-blocking/3-spore-boss-plain.250c0a3fcef6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot.

Blocked hits store spore charges in your shield; a shield bash releases them as a poison cloud that weakens the crowd and breaks their aim.

How to use: Block hits (one charge a second, lost after 10 seconds without a block), then land a Bulwark Bash or Tempered Aegis bash. One release every 6 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxChargesByLevel` | `3, 4, 5` | Most spore charges the shield holds at levels 1, 2 and 3. |
| `poisonAmpByLevel` | `0, 0, 1` | Poison amplifier on hostile mobs at levels 1, 2 and 3 (0 is Poison I). |
| `weaknessAmplifier` | `1` | Weakness amplifier on hostile mobs (1 is Weakness II). |
| `mobEffectTicks` | `120` | Ticks of Poison and Weakness on a hostile mob. |
| `playerEffectTicks` | `60` | Ticks of Poison I and Weakness I on a player in the cloud. |
| `baseRadius` | `2` | Cloud radius before charges, in blocks. |
| `radiusPerCharge` | `1` | Radius each charge adds, in blocks. |
| `cloudTicks` | `80` | Ticks the cloud lingers. |
| `pulseTicks` | `10` | Ticks between the cloud's passes over the creatures in it. |
| `keepTargetWithin` | `4` | Hostile mobs in the cloud drop any target farther than this from you, in blocks. |
| `knockdownCharges` | `3` | Charges a burst needs to leave the bashed mob unable to attack. |
| `knockdownTicks` | `30` | Ticks the bashed mob cannot attack after a big burst. |
| `chargeSpacingMillis` | `1000` | Least time between two charges, in milliseconds. |
| `chargeFadeMillis` | `10000` | Charges are lost this long after the last blocked hit, in milliseconds. |
| `releaseCooldownMillis` | `6000` | Wait between two releases, in milliseconds. |

## Brewing {#brewing .pt-4 .pt-md-0}

Herbalism leading Brewing makes the **Distilled Warden**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#blocking "Shielded Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#chronos "Timeless Warden")

### Steeped Meal

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steeped Meal" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/1-steeped-meal.8c2fc09d11cc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Steeped Meal" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/1-steeped-meal.65e83a96221b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Steeped Meal, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/1-steeped-meal-pack.267f51d9cd53-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Steeped Meal, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/1-steeped-meal-pack.e988dc5bc434-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Steeped Meal, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/1-steeped-meal-plain.0199b365fc44-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Steeped Meal, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/1-steeped-meal-plain.bef16a1eb2d9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Herbalist's Hippo](/adapt/21-skill-herbalism#herbalists-hippo-herbalism-hippo).

Every food point a Herbalist's Hippo meal restores adds time to each helpful potion effect on you, until it has gained its own starting length. Resistance, Regeneration, Absorption and Health Boost are never extended.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `secondsPerFoodByLevel` | `10, 15, 20` | Seconds added to every beneficial potion effect per food point a meal restores, at levels 1, 2 and 3. |
| `maxExtensionShare` | `1` | Most time meals may add to one effect, as a share of the length it started with. |
| `excludedEffects` | `"minecraft:resistance", "minecraft:regeneration", "minecraft:absorption", "minecraft:health_boost"` | Effects meals never extend, as namespaced ids. |
| `restoreCheckTicks` | `2` | Ticks after the first bite before the restored food is counted. |
| `ringTicks` | `40` | Ticks the potion ring pulses on the screen after a meal. |

### Fermented Gut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fermented Gut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/2-fermented-gut.c383d919205f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fermented Gut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/2-fermented-gut.ea6f34f58489-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fermented Gut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/2-fermented-gut-pack.328f0eb184db-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Fermented Gut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/2-fermented-gut-pack.22d17e51b4f5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fermented Gut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/2-fermented-gut-plain.b8cf2662c198-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Fermented Gut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/2-fermented-gut-plain.ed3c4829adba-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Herbalist's Hippo](/adapt/21-skill-herbalism#herbalists-hippo-herbalism-hippo).

Harmful effects from mobs, clouds and other people's potions are removed after a moment, and you get their opposite for part of the time left: poison becomes regeneration, slowness becomes speed, weakness becomes strength. Each flip costs 2 food, and effects other players cause are only cleansed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `delayTicksByLevel` | `40, 30, 20` | Ticks a harmful effect lasts before it is removed or flipped, at levels 1, 2 and 3. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the harmful effect's remaining time the opposite effect lasts, at levels 1, 2 and 3. |
| `capTicksByLevel` | `300, 400, 600` | Longest the opposite effect may last, in ticks, at levels 1, 2 and 3. |
| `perTypeGapTicksByLevel` | `400, 300, 200` | Ticks before the same effect type may flip again, at levels 1, 2 and 3. |
| `foodCost` | `2` | Food points each flip costs. |
| `foodFloor` | `6` | Lowest food level a flip may leave you at. |
| `maxInverseAmplifier` | `4` | Highest amplifier the opposite effect may have, 0 being level one. |
| `flipCueTicks` | `14` | Ticks the flip cue plays for. |
| `markGraceMillis` | `1000` | Milliseconds a granted effect stays marked after it should have ended. |
| `untouchedEffects` | `"minecraft:bad_omen", "minecraft:trial_omen", "minecraft:raid_omen", "minecraft:instant_damage"` | Harmful effects left alone, as namespaced ids. |

### Physic Garden

<div class="adapt-demo">
<video aria-label="First-person demonstration of Physic Garden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/3-physic-garden.b3edc1af076f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Physic Garden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/3-physic-garden.ba14e23ab25c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Physic Garden, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/3-physic-garden-pack.1038d344e6aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Physic Garden, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/3-physic-garden-pack.deb07d77f932-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Physic Garden, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/3-physic-garden-plain.52a51e04fda9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Physic Garden, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-brewing/3-physic-garden-plain.944cd06b671f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Master Distiller](/adapt/upgrades/brewing#master-distiller-upgraded-brewing-master-distiller).

A lingering potion you throw onto soil or crops grows into a flower bed that keeps giving its effects to everything standing in it for minutes. Harmful effects reach only hostile mobs and players the region lets you fight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | Radius of the bed in blocks at levels 1, 2 and 3. |
| `lifeTicksByLevel` | `1200, 1800, 2400` | How long the bed lasts in ticks at levels 1, 2 and 3. |
| `gardensByLevel` | `1, 2, 3` | Beds you may keep at once at levels 1, 2 and 3; a new one ends your oldest. |
| `pulseTicks` | `40` | Ticks between pulses. |
| `effectTicks` | `80` | Ticks each pulse's lasting effects run for. |
| `instantEveryPulses` | `2` | Pulses between instant effects. |
| `instantShare` | `0.5` | Share of an instant effect's normal strength each application has. |
| `healthPerLevel` | `4` | Health Instant Health restores per level before the share applies. |
| `damagePerLevel` | `6` | Damage Instant Damage deals per level before the share applies. |
| `maxInstantAmplifier` | `4` | Highest amplifier an instant effect counts at. |
| `growTicks` | `12` | Ticks the bed takes to grow out to its full radius. |
| `waves` | `4` | Growth waves from the impact to the rim. |
| `flowerShare` | `0.65` | Share of columns that get a flower. |
| `climb` | `1` | Blocks above the landing point a flower may stand. |
| `drop` | `2` | Blocks below the landing point a flower may stand. |
| `verticalReach` | `2` | Blocks above and below the bed's centre that still count as inside it. |
| `pulseVisualTicks` | `16` | Ticks a pulse's mist stays drawn. |

## Chronos {#chronos .pt-4 .pt-md-0}

Herbalism leading Chronos makes the **Timeless Warden**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#brewing "Distilled Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#crafting "Forged Warden")

### Sap Clock

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sap Clock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/1-sap-clock.87838e1a1e6f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sap Clock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/1-sap-clock.2c2e76d4187b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sap Clock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/1-sap-clock-pack.733d15c56f1a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sap Clock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/1-sap-clock-pack.1c7df4d82f7e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sap Clock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/1-sap-clock-plain.ec8cef6c6819-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sap Clock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/1-sap-clock-plain.6140d609633d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Growth Aura](/adapt/21-skill-herbalism#growth-aura-herbalism-growth-aura).

Monsters inside your growth aura move, attack and shoot slower.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slowAmpByLevel` | `0, 1, 1` | Slowness strength on hostile mobs in the aura at levels 1, 2 and 3; 0 is Slowness I. |
| `attackSlowByLevel` | `0.2, 0.3, 0.4` | Share of melee swings a slowed mob loses at levels 1, 2 and 3. |
| `projectileScaleByLevel` | `0.6, 0.5, 0.4` | Speed a hostile mob's shot keeps inside the aura at levels 1, 2 and 3. |
| `pvpAttackSlowByLevel` | `0.1, 0.15, 0.2` | Attack speed players in the aura lose where PvP is allowed, at levels 1, 2 and 3. |
| `bossScale` | `0.5` | Share of the slow a boss takes. |
| `effectTicks` | `25` | Ticks each sweep's slow lasts; sweeps run each second, so it ends about a second after a mob leaves. |
| `shotTrailTicks` | `12` | Ticks the spore trail follows a slowed shot. |
| `shotMemoryMillis` | `30000` | How long a slowed shot is remembered so it is scaled only once, in milliseconds. |

### Autumn Fuse

<div class="adapt-demo">
<video aria-label="First-person demonstration of Autumn Fuse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/2-autumn-fuse.3f1b03d518a5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Autumn Fuse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/2-autumn-fuse.5c5c92fd53eb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Autumn Fuse, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/2-autumn-fuse-pack.af56806c3de5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Autumn Fuse, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/2-autumn-fuse-pack.b3629c698fba-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Autumn Fuse, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/2-autumn-fuse-plain.9f1b5533118c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Autumn Fuse, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/2-autumn-fuse-plain.2ec42553fd04-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Frozen Moment](/adapt/upgrades/chronos#frozen-moment-upgraded-chronos-frozen-moment).

Your Time Bomb ages the monsters it catches: they lose a share of their health over a few seconds and weaken.

How to use: Throw a Time Bomb with Frozen Moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 5, 6` | Blocks from the burst a mob must stand within at levels 1, 2 and 3. |
| `shareByLevel` | `0.2, 0.3, 0.4` | Share of a hostile mob's current health it loses at levels 1, 2 and 3. |
| `capByLevel` | `16, 24, 32` | Most damage one hostile mob takes from one burst at levels 1, 2 and 3. |
| `bossScale` | `0.25` | Share of the aging a boss takes. |
| `pvpShare` | `0.1` | Share of a player's current health they lose where PvP is allowed. |
| `pvpCap` | `4` | Most damage one player takes from one burst. |
| `agingTicks` | `80` | Ticks the aging, weakness and slowness last. |
| `pulses` | `4` | Damage pulses the aging is split into. |
| `weaknessAmplifier` | `1` | Weakness strength on aged mobs; 1 is Weakness II. |
| `playerWeaknessAmplifier` | `0` | Weakness strength on aged players; 0 is Weakness I. |
| `slownessAmplifier` | `0` | Slowness strength on aged mobs; 0 is Slowness I. |
| `gateMillis` | `10000` | Milliseconds before the same mob can be aged again. |

### Deferred Wounds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deferred Wounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/3-deferred-wounds.131b5b4547c9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Deferred Wounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/3-deferred-wounds.4c140052f010-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Deferred Wounds, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/3-deferred-wounds-pack.8a94177eeb27-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Deferred Wounds, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/3-deferred-wounds-pack.cd5451b43950-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Deferred Wounds, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/3-deferred-wounds-plain.c77934d136ba-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Deferred Wounds, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-chronos/3-deferred-wounds-plain.637e230dd184-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Iron Stomach](/adapt/upgrades/herbalism#iron-stomach-upgraded-herbalism-iron-stomach) and [Second Chance](/adapt/upgrades/chronos#second-chance-upgraded-chronos-second-chance).

Damage that gets past Iron Stomach lands over a few seconds instead of at once, and food you eat in that time cancels it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spreadTicksByLevel` | `60, 80, 100` | Ticks a deferred hit is spread over at levels 1, 2 and 3. |
| `poolCapByLevel` | `12, 16, 20` | Most pending damage held at once at levels 1, 2 and 3; more lands at once. |
| `sliceTicks` | `5` | Ticks between landed slices. |
| `meterPips` | `10` | Pips of the HUD meter that shows the pending damage. |

## Crafting {#crafting .pt-4 .pt-md-0}

Herbalism leading Crafting makes the **Forged Warden**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#chronos "Timeless Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#discovery "Wayfaring Warden")

### Fieldfletch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fieldfletch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/1-fieldfletch.bb8b84092ce4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fieldfletch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/1-fieldfletch-pack.d29754d7748f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fieldfletch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/1-fieldfletch-plain.89d963ed7eac-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Craft tipped arrows from crops: eight arrows around a poisonous potato, sweet berries, glow berries, nether wart or chorus fruit. With Field Workshop and an Artisan's Ledger, craft a stack of them anywhere.

How to use: Put eight arrows around the crop at a crafting table. With Field Workshop and a Ledger carried, sneak + right-click the air holding the crop.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `tips` | `chorus_fruit = art.arcane.adapt.content.mutation.pairs.herbalism.Fieldfletch$Tip@45c73e09, glow_berries = art.arcane.adapt.content.mutation.pairs.herbalism.Fieldfletch$Tip@21a14c45, nether_wart = art.arcane.adapt.content.mutation.pairs.herbalism.Fieldfletch$Tip@1b7648f, poisonous_potato = art.arcane.adapt.content.mutation.pairs.herbalism.Fieldfletch$Tip@70c68e4e, sweet_berries = art.arcane.adapt.content.mutation.pairs.herbalism.Fieldfletch$Tip@64a74723` | The effect each tip crop gives its arrows, keyed by the crop's item name. |
| `ledgerCrafts` | `8` | Most crafts of eight arrows one sneaking right-click with the Artisan's Ledger makes. |

### Herbal Temper

<div class="adapt-demo">
<video aria-label="First-person demonstration of Herbal Temper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/2-herbal-temper.7dfc6aefa644-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Herbal Temper, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/2-herbal-temper-pack.f1c504039e5d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Herbal Temper, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/2-herbal-temper-plain.18c788c84397-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Grand Artisan](/adapt/upgrades/crafting#grand-artisan-upgraded-crafting-grand-artisan).

Reforge with crops to choose the bonus: hold eight nether wart, cocoa beans or glow berries for weapons, or sweet berries, melon slices, pumpkins or kelp for armor, in your off hand while you reforge.

How to use: Reforge at a smithing table with Grand Artisan, eight of a temper crop in your off hand, and take the tempered roll.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `familyByCrop` | `cocoa_beans = art.arcane.adapt.content.mutation.pairs.herbalism.HerbalTemper$Family@18a9e8db, glow_berries = art.arcane.adapt.content.mutation.pairs.herbalism.HerbalTemper$Family@24032706, kelp = art.arcane.adapt.content.mutation.pairs.herbalism.HerbalTemper$Family@72d2470, melon_slice = art.arcane.adapt.content.mutation.pairs.herbalism.HerbalTemper$Family@6d13cd6d, nether_wart = art.arcane.adapt.content.mutation.pairs.herbalism.HerbalTemper$Family@521032a6, pumpkin = art.arcane.adapt.content.mutation.pairs.herbalism.HerbalTemper$Family@3a2b1f24, sweet_berries = art.arcane.adapt.content.mutation.pairs.herbalism.HerbalTemper$Family@3e455d01` | The bonus each temper crop gives, keyed by the crop's item name. |
| `weightByLevel` | `3, 0, 0` | How many times the base chance the temper lands at levels 1, 2 and 3; 0 means it always lands. |
| `baseFamilyChance` | `0.15` | Base chance a temper lands, which the level weight multiplies; the Masterwork Edge's own chance. |
| `topRollFromLevel` | `3` | Level from which the temper always rolls the top of its range. |
| `cropCost` | `8` | Crops a tempered reforge takes from the off hand, on top of its normal cost. |

### Green Poultice

<div class="adapt-demo">
<video aria-label="First-person demonstration of Green Poultice" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/3-green-poultice.ef79f15c35dc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Green Poultice" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/3-green-poultice.97e8759863e1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Green Poultice, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/3-green-poultice-pack.1870cbde3ea3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Green Poultice, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/3-green-poultice-pack.f2da46103991-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Green Poultice, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/3-green-poultice-plain.5feb3ada96f9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Green Poultice, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-crafting/3-green-poultice-plain.57bff1d26718-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Unlocks the green poultice: paper, two flowers and bone meal. Press one on to heal and clear poison, wither and hunger.

How to use: Right-click with a green poultice in either hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `4, 6, 8` | Health one poultice heals at levels 1, 2 and 3, in half hearts. |
| `yieldByLevel` | `2, 2, 3` | Poultices one craft makes at levels 1, 2 and 3. |
| `stackSize` | `16` | Largest stack of poultices. |
| `healTicks` | `20` | Ticks the heal is spread over. |
| `healPulses` | `4` | Heal pulses spread over the heal time. |

## Discovery {#discovery .pt-4 .pt-md-0}

Herbalism leading Discovery makes the **Wayfaring Warden**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#crafting "Forged Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#enchanting "Runic Warden")

### Terroir

<div class="adapt-demo">
<video aria-label="First-person demonstration of Terroir" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/1-terroir.f05758f167a3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Terroir" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/1-terroir.adadf3188858-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Terroir, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/1-terroir-pack.7af6fe6f0a8c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Terroir, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/1-terroir-pack.68ed3872cb29-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Terroir, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/1-terroir-plain.eeab25885080-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Terroir, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/1-terroir-plain.864b9ec14e77-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Field Notes](/adapt/18-skill-discovery#field-notes-discovery-field-notes).

Food you forage from natural plants remembers its biome. Eating it protects you from that biome's dangers for a few minutes, and every biome you have visited adds to the time.

How to use: Eat berries, glow berries, leaf apples, melon slices, chorus fruit or mushroom stew you picked from natural plants. Desert, badlands, savanna and nether: Fire Resistance. Snowy and frozen: no freezing and Speed on snow and ice. Swamp, mangrove and jungle: Poison immunity. Ocean, beach and river: Water Breathing and Dolphin's Grace. Dark forest, lush caves and deep dark: Night Vision and Darkness immunity. Mountains: no fall damage below 8 blocks. The End: Slow Falling. Plains, forest and meadow: Regeneration for 20 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wardTicksByLevel` | `3600, 6000, 9600` | How long a ward lasts at levels 1, 2 and 3, in ticks. |
| `maxWardsByLevel` | `1, 2, 3` | Wards from different biomes held at once at levels 1, 2 and 3. |
| `perBiomeBonusTicks` | `200` | Ticks every biome you have visited adds to each ward. |
| `bonusCapTicks` | `2400` | Most ticks visited biomes can add to a ward. |
| `regenTicks` | `400` | Ticks of Regeneration I a plains, forest or meadow meal gives. |
| `safeFallBlocks` | `8` | Fall height in blocks the mountain ward takes no damage below. |
| `frostSpeedAmplifier` | `0` | Speed amplifier the frost ward gives on snow and ice, 0 for Speed I. |
| `altitudeBiomes` | `"windswept", "peaks", "mountain"` | Biome name parts that give the mountain ward. |
| `frostBiomes` | `"snowy", "frozen", "ice_spikes"` | Biome name parts that give the frost ward. |
| `fireBiomes` | `"desert", "badlands", "savanna", "nether_wastes", "soul_sand_valley", "crimson_forest", "warped_forest", "basalt_deltas"` | Biome name parts that give the fire ward. |
| `marshBiomes` | `"swamp", "mangrove", "jungle"` | Biome name parts that give the poison ward. |
| `tideBiomes` | `"ocean", "beach", "river"` | Biome name parts that give the water ward. |
| `shadowBiomes` | `"dark_forest", "lush_caves", "deep_dark"` | Biome name parts that give the dark ward. |
| `voidBiomes` | `"the_end", "end_highlands", "end_midlands", "end_barrens", "small_end_islands"` | Biome name parts that give the end ward. |
| `groveBiomes` | `"plains", "forest", "meadow", "cherry"` | Biome name parts that give the meadow ward. |

### Whispering Grass

<div class="adapt-demo">
<video aria-label="First-person demonstration of Whispering Grass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/2-whispering-grass.a147280672de-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Whispering Grass, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/2-whispering-grass-pack.43d6d7b0e4b8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Whispering Grass, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/2-whispering-grass-plain.27ba1f55df02-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Omniscience](/adapt/upgrades/discovery#omniscience-upgraded-discovery-omniscience).

Creatures moving through or standing in grass, crops, flowers or leaves near you are outlined for you alone, sneaking players from closer in.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `24, 32, 48` | How far plants tell you of creatures at levels 1, 2 and 3, in blocks. |
| `sneakRadiusByLevel` | `12, 16, 24` | How far sneaking players are outlined at levels 1, 2 and 3, in blocks. |
| `maxOutlines` | `24` | Most creatures outlined at once. |
| `glowTicks` | `40` | How long each outline lasts, in ticks. |
| `minSkyLight` | `1` | Least sky light at your feet to count as outdoors; lush caves always count. |
| `rustleVolume` | `0.3` | Volume of the rustle when a hostile creature is first outlined. |
| `maxRemembered` | `512` | Creatures whose last position is kept to tell who is moving. |
| `forgetTicks` | `200` | Ticks after which a creature's remembered position is dropped. |

### Tasting Notes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tasting Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/3-tasting-notes.f2c56eb5b9d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tasting Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/3-tasting-notes.652d5c3ba3de-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tasting Notes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/3-tasting-notes-pack.13db0ee171e9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tasting Notes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/3-tasting-notes-pack.ce106594ce28-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tasting Notes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/3-tasting-notes-plain.71c67eec8aa8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tasting Notes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-discovery/3-tasting-notes-plain.8148a51a275a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each new food you taste is noted for good. Every six notes add a heart, rare foods counting double.

How to use: Eat any food type you have not eaten before. Enchanted golden apples, golden carrots, pufferfish, chorus fruit, glow berries, honey bottles and suspicious stew count twice.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `foodsPerHeart` | `6` | Notes needed for each extra heart. |
| `heartCapByLevel` | `2, 3, 4` | Most extra hearts at levels 1, 2 and 3. |
| `rareFoods` | `"minecraft:enchanted_golden_apple", "minecraft:golden_carrot", "minecraft:pufferfish", "minecraft:chorus_fruit", "minecraft:glow_berries", "minecraft:honey_bottle", "minecraft:pitcher_pod", "minecraft:suspicious_stew"` | Foods that count double, as namespaced ids. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Herbalism leading Enchanting makes the **Runic Warden**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#discovery "Wayfaring Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#excavation "Earthen Warden")

### Harvest Lore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Harvest Lore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/1-harvest-lore.25356c0bae22-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Harvest Lore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/1-harvest-lore.995deeacfa51-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Harvest Lore, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/1-harvest-lore-pack.90d0dd1376ca-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Harvest Lore, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/1-harvest-lore-pack.a9b6e4eff7f5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Harvest Lore, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/1-harvest-lore-plain.f73f876a0e6d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Harvest Lore, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/1-harvest-lore-plain.d91aaf01e5ba-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Harvest Moon](/adapt/upgrades/herbalism#harvest-moon-upgraded-herbalism-harvest-moon) and [Soulforged](/adapt/upgrades/enchanting#soulforged-upgraded-enchanting-soulforged).

Every crop that grew on its own and falls to a Harvest Moon sweep pays experience orbs at your feet. A chargeable enchanted book in hand or on the hotbar takes it at double rate through Echo of Knowledge, and Soulforged charges from the orbs.

How to use: Sweep a ripe field with Harvest Moon. Up to 3000 points an hour.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pointsPerCropByLevel` | `2, 3, 4` | Experience points each natural crop pays at levels 1, 2 and 3. |
| `hourlyCap` | `3000` | Most experience points a player is paid in any rolling hour. |
| `bookChargeFactor` | `2` | How many charge points a carried enchanted book gains for each experience point paid. |

### Spellseed

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spellseed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/2-spellseed.90b0bb40d2ae-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spellseed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/2-spellseed.97352a7a833d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spellseed, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/2-spellseed-pack.b6931b3861aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Spellseed, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/2-spellseed-pack.0915d1d84856-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spellseed, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/2-spellseed-plain.44ae5f1eae56-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Spellseed, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/2-spellseed-plain.66ffc910cec7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Plant a book with one enchantment on farmland inside your Growth Aura or Wildgrowth. It ripens while you stay within 64 blocks, and breaking it ripe returns the book one level higher, up to the vanilla maximum.

How to use: Right-click farmland with a single-enchantment book. Planting costs the anvil's price for combining two copies, less a discount.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `growMillisByLevel` | `720000, 540000, 360000` | Growth time of a planted book at levels 1, 2 and 3, in milliseconds, before the aura's speed-up. |
| `levelDiscountByLevel` | `1, 2, 3` | Levels taken off the anvil price of planting at levels 1, 2 and 3. |
| `maxPlantedByLevel` | `1, 2, 3` | Books you can have planted at once at levels 1, 2 and 3. |
| `ownerRange` | `64` | How near the planter must stay for a book to grow, in blocks. |
| `auraSpeedPerStage` | `1` | Extra growth speed for each growth stage per sample the aura gives, while the seed stands inside it. |
| `saveEverySeconds` | `30` | Seconds between saves of a planted book's progress. |
| `glyphEverySeconds` | `3` | Seconds between glyph puffs over a growing book. |
| `orphanLockMillis` | `300000` | How long the planted book stays locked to its owner after something else destroys the sprout, in milliseconds. |
| `defaultAnvilMultiplier` | `2` | Anvil multiplier for an enchantment not in the list below. |
| `anvilMultipliers` | `"protection=1", "fire_protection=1", "feather_falling=1", "blast_protection=2", "projectile_protection=1", "thorns=4", "respiration=2", "aqua_affinity=2", "depth_strider=2", "sharpness=1", "smite=1", "bane_of_arthropods=1", "knockback=1", "fire_aspect=2", "looting=2", "sweeping_edge=2", "efficiency=1", "silk_touch=4", "unbreaking=1", "fortune=2", "power=1", "punch=2", "flame=2", "infinity=4", "luck_of_the_sea=2", "lure=2", "loyalty=1", "impaling=2", "riptide=2", "channeling=4", "multishot=2", "piercing=1", "quick_charge=1", "soul_speed=4", "swift_sneak=4", "mending=2", "frost_walker=2", "density=1", "breach=2", "wind_burst=2", "lunge=2"` | The anvil's book multiplier per enchantment, as path=multiplier. |

### Bramble Mail

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bramble Mail" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/3-bramble-mail.7e99bcbb5c63-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bramble Mail" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/3-bramble-mail.31acd8280758-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bramble Mail, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/3-bramble-mail-pack.2b3682f9b1cf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bramble Mail, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/3-bramble-mail-pack.e6eed48b43ff-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bramble Mail, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/3-bramble-mail-plain.ff6e0c2d54de-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bramble Mail, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-enchanting/3-bramble-mail-plain.a3cb11a06938-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Iron Stomach](/adapt/upgrades/herbalism#iron-stomach-upgraded-herbalism-iron-stomach).

While you wear Thorns, a share of every melee hit Iron Stomach absorbs is thrown back at the attacker as thorns damage. It costs no armor durability and each Thorns level adds 1 more, up to 10 a hit.

How to use: Wear any armor piece with Thorns and take a melee hit with Iron Stomach paying from your food. The same attacker is hit back once every half second.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.25, 0.4, 0.6` | Share of the damage Iron Stomach absorbed that the attacker takes at levels 1, 2 and 3, from 0 to 1. |
| `perThornsLevel` | `1` | Extra damage thrown back for each Thorns level worn. |
| `cap` | `10` | Most damage one hit throws back. |
| `perAttackerMillis` | `500` | Least time before the same attacker is thrown back at again, in milliseconds. |

## Excavation {#excavation .pt-4 .pt-md-0}

Herbalism leading Excavation makes the **Earthen Warden**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#enchanting "Runic Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#golemancy "Clockwork Warden")

### Earthen Gut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earthen Gut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/1-earthen-gut.1e732b1d7695-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Earthen Gut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/1-earthen-gut.b99fee69559e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Earthen Gut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/1-earthen-gut-pack.9483045fba04-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Earthen Gut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/1-earthen-gut-pack.746280ef65a6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Earthen Gut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/1-earthen-gut-plain.a32820804d14-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Earthen Gut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/1-earthen-gut-plain.8049a6189854-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Iron Stomach](/adapt/upgrades/herbalism#iron-stomach-upgraded-herbalism-iron-stomach) and [Landshaper](/adapt/upgrades/excavation#landshaper-upgraded-excavation-landshaper).

Natural earth you dig with a shovel is banked as loam. When your food runs to its floor, Iron Stomach keeps taking its share of hits from the loam.

How to use: Dig natural dirt, sand, gravel, clay or mud with a shovel.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `64, 128, 192` | Most loam the bank holds at levels 1, 2 and 3. |
| `damagePerLoam` | `1` | Damage one loam pays. |
| `soilBlocks` | `"dirt", "grass_block", "coarse_dirt", "podzol", "mycelium", "rooted_dirt", "sand", "red_sand", "gravel", "clay", "mud", "muddy_mangrove_roots", "soul_soil", "soul_sand"` | Natural blocks that bank loam when dug with a shovel. |
| `beltHeight` | `0.9` | Height above the feet the banked soil flies to, in blocks. |

### Sod Mortar

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sod Mortar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/2-sod-mortar.6a9513afebc2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sod Mortar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/2-sod-mortar.89867bf37de3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sod Mortar, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/2-sod-mortar-pack.5cb840347005-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sod Mortar, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/2-sod-mortar-pack.688611334f9d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sod Mortar, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/2-sod-mortar-plain.6eac36ccf32f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sod Mortar, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/2-sod-mortar-plain.31dec38f551f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 4 s, 3.5 s, 3 s at levels 1, 2 and 3. Requires [Clod Hurler](/adapt/20-skill-excavation#clod-hurler-excavation-clod-hurler).

Clod Hurler spends banked loam to throw a sod bomb that bursts, knocks mobs back and tangles them in grass.

How to use: Dig natural earth with a shovel while a hostile is in Clod Hurler's range.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3500, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `loamByLevel` | `4, 6, 8` | Loam one throw spends at levels 1, 2 and 3. |
| `radiusByLevel` | `2, 2.5, 3` | Burst radius at levels 1, 2 and 3, in blocks. |
| `damageByLevel` | `5, 7, 9` | Damage the burst deals at levels 1, 2 and 3. |
| `knockSpeed` | `0.6` | Sideways speed mobs are thrown back with, about 2 blocks. |
| `liftSpeed` | `0.42` | Upward speed mobs are thrown with, about 1 block. |
| `slowTicks` | `60` | Ticks of Slowness mobs in the burst get. |
| `slowAmplifier` | `1` | Slowness amplifier for mobs; 1 is Slowness II. |
| `playerSlowTicks` | `30` | Ticks of Slowness players in the burst get. |
| `playerSlowAmplifier` | `0` | Slowness amplifier for players; 0 is Slowness I. |
| `loamPerKill` | `2` | Loam each natural hostile the burst kills gives back. |
| `maxSprouts` | `9` | Most grass and ferns one burst grows. |
| `fernChance` | `0.3` | Chance each sprout is a fern instead of short grass, from 0 to 1. |
| `sproutGround` | `"grass_block", "dirt", "coarse_dirt", "podzol", "rooted_dirt", "moss_block"` | Ground the burst grows grass on. |
| `launchLift` | `0.4` | Height above the dug block's centre the sod leaves from, in blocks. |

### Rootway

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rootway" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/3-rootway.05d5d3ac59c9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rootway" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/3-rootway.01f99f51bff8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rootway, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/3-rootway-pack.95e521cf6b23-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rootway, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/3-rootway-pack.5b997be438c9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rootway, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/3-rootway-plain.90686556d194-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rootway, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-excavation/3-rootway-plain.036d3178a16f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3. Requires [Landshaper](/adapt/upgrades/excavation#landshaper-upgraded-excavation-landshaper).

Sneak and swap hands with a shovel to sink and travel through soil, roots and trunks, surfacing ahead. Paid with loam.

How to use: Sneak + swap hands with a shovel on natural soft ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `12, 18, 24` | Farthest the travel reaches, in blocks, at levels 1, 2 and 3. |
| `loamCost` | `4` | Loam one travel costs. |
| `foodCost` | `2` | Food one travel costs when the bank is short. |
| `minDistance` | `2` | Shortest travel that still surfaces, in blocks. |
| `surfaceUp` | `4` | Blocks above foot level the travel may surface. |
| `surfaceDown` | `2` | Blocks below foot level the travel may surface. |
| `softBlocks` | `"dirt", "grass_block", "coarse_dirt", "podzol", "mycelium", "rooted_dirt", "sand", "red_sand", "gravel", "clay", "mud", "snow", "snow_block", "soul_soil", "soul_sand", "moss_block"` | Natural soft ground the travel starts on and passes through. |
| `livingBlocks` | `"mangrove_roots", "muddy_mangrove_roots", "hanging_roots"` | Roots and other living blocks the travel passes through, besides logs and leaves. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Herbalism leading Golemancy makes the **Clockwork Warden**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#excavation "Earthen Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#hunter "Feral Warden")

### Iron Granary

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Granary" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/1-iron-granary.e3c5b24ed948-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Granary" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/1-iron-granary.251d2ab66af7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Iron Granary, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/1-iron-granary-pack.2be4d9784de1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Iron Granary, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/1-iron-granary-pack.ad619fee2ec6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Iron Granary, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/1-iron-granary-plain.df5b344f97af-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Iron Granary, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/1-iron-granary-plain.27f45e63f668-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Iron Stomach](/adapt/upgrades/herbalism#iron-stomach-upgraded-herbalism-iron-stomach) and [Forgemaster](/adapt/upgrades/golemancy#forgemaster-upgraded-golemancy-forgemaster).

Your golems pay part of every hit from crops in their home chest or your inventory.

This ability is passive. Each crop pays for 4 damage, taken from the golem's home chest at any distance, then a node of yours within 16 blocks of it, then your inventory while it is within 16 blocks of you. With no crops it takes the full hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.65, 0.8` | Share of each hit paid in crops at levels 1, 2 and 3, from 0 to 0.95. |
| `damagePerItem` | `4` | Damage one crop item pays for. |
| `ownerRange` | `16` | Blocks from you a golem may be to draw crops from your inventory. |
| `nodeRadius` | `16` | Blocks from the golem a node of yours may be to pay when the home chest runs short. |
| `stockCacheMillis` | `5000` | Milliseconds a golem whose chest and nodes ran dry skips looking in them again. |

### Granary Fed

<div class="adapt-demo">
<video aria-label="First-person demonstration of Granary Fed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/2-granary-fed.d7725f497672-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Granary Fed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/2-granary-fed.7489bc9a0b61-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Granary Fed, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/2-granary-fed-pack.9d1c5dc5e5ea-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Granary Fed, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/2-granary-fed-pack.a34674280d19-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Granary Fed, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/2-granary-fed-plain.c95a1dc04440-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Granary Fed, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/2-granary-fed-plain.cfa529d1b713-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Forgemaster](/adapt/upgrades/golemancy#forgemaster-upgraded-golemancy-forgemaster).

Your golems eat crops from their chest or node, and while fed they work faster and hit harder.

This ability is passive. Each golem eats 1 crop a minute from its home chest or a node of yours within 16 blocks, 1 every 30 seconds while it has a target. A golem with nothing to eat loses the bonus.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `workBonusByLevel` | `0.3, 0.45, 0.6` | Extra work speed of a fed golem at levels 1, 2 and 3, as a share. |
| `damageBonusByLevel` | `0.2, 0.35, 0.5` | Extra attack damage of a fed golem at levels 1, 2 and 3, as a share. |
| `mealMillis` | `60000` | Milliseconds one crop keeps a golem fed. |
| `combatMealMillis` | `30000` | Milliseconds one crop keeps a golem fed while it has a target. |
| `feedCheckMillis` | `20000` | Milliseconds between feed checks. |
| `nodeRadius` | `16` | Blocks from the golem a node of yours may be to feed it when the home chest is empty. |
| `glintTicks` | `100` | Most ticks the green glint shows on a fed golem's hands after it eats. |

### Straw Frame

<div class="adapt-demo">
<video aria-label="First-person demonstration of Straw Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/3-straw-frame.4297d868fd8a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Straw Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/3-straw-frame.368f43c5b57c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Straw Frame, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/3-straw-frame-pack.80e6a4891cf2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Straw Frame, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/3-straw-frame-pack.03d226407bdb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Straw Frame, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/3-straw-frame-plain.c87e1a903e58-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Straw Frame, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-golemancy/3-straw-frame-plain.ca72e8835c0b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Forgemaster](/adapt/upgrades/golemancy#forgemaster-upgraded-golemancy-forgemaster).

Build straw golems from two hay bales and a carved pumpkin. They work like your other golems but do not use your binding cap.

How to use: Stack two hay bales and place a carved pumpkin on top. Straw golems fight in melee, take Harvester, Gatherer and Rancher cores, never melt, take triple fire damage, heal on grass, moss and farmland, and drop their 2 hay bales when they die.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraByLevel` | `2, 3, 4` | Straw golems you may keep on top of your Animus Binding cap at levels 1, 2 and 3; hardCapPerPlayer still counts them. |
| `healthByLevel` | `40, 60, 80` | Maximum health of a straw golem built at levels 1, 2 and 3. |
| `damageByLevel` | `6, 8, 10` | Melee damage a straw golem adds at levels 1, 2 and 3. |
| `fireScale` | `3` | Multiplier on fire and lava damage a straw golem takes. |
| `allowedCores` | `"harvester", "gatherer", "rancher"` | Cores a straw golem may take besides an empty one; Golemancy's allowed cores for frost bodies still apply. |
| `hayDrops` | `2` | Hay bales a straw golem drops when it dies. |
| `regenMillis` | `2000` | Milliseconds between straw golem regen and trail checks. |
| `regenAmount` | `1` | Health a straw golem regains per check on living ground. |
| `livingGround` | `"minecraft:grass_block", "minecraft:moss_block", "minecraft:farmland"` | Blocks a straw golem heals standing on. |
| `trailStep` | `1` | Blocks a straw golem must walk between checks to leave a chaff trail. |

## Hunter {#hunter .pt-4 .pt-md-0}

Herbalism leading Hunter makes the **Feral Warden**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#golemancy "Clockwork Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#kinetics "Kinetic Warden")

### Wild Vigor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wild Vigor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/1-wild-vigor.8f40f0ef2996-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wild Vigor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/1-wild-vigor.3afc4933bc23-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Wild Vigor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/1-wild-vigor-pack.6e05ce7b7af8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Wild Vigor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/1-wild-vigor-pack.e141f3307779-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wild Vigor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/1-wild-vigor-plain.058beeb5f8a3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Wild Vigor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/1-wild-vigor-plain.64e269c82760-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Blood Frenzy](/adapt/upgrades/hunter#blood-frenzy-upgraded-hunter-blood-frenzy).

Blood Frenzy no longer leaves you hungry: each frenzy feeds you instead, and it fires even on an empty stomach.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `foodByLevel` | `1, 2, 3` | Food points each frenzy restores at levels 1, 2 and 3. |
| `spacingMillis` | `1000` | Shortest gap between two frenzy meals, in milliseconds. |
| `eatVolume` | `0.35` | Volume of the eating sound on each meal. |

### Leash Ivy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Leash Ivy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/2-leash-ivy.5b5efcbfadc0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Leash Ivy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/2-leash-ivy.9dfc6e0accd2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Leash Ivy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/2-leash-ivy-pack.73f2b21f5327-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Leash Ivy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/2-leash-ivy-pack.69a43050267e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Leash Ivy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/2-leash-ivy-plain.5fd80f5bd821-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Leash Ivy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/2-leash-ivy-plain.50bef8e1c0d5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Apex Predator](/adapt/upgrades/hunter#apex-predator-upgraded-hunter-apex-predator).

A creature you ramp to 3 Apex Predator stacks is tethered by ivy and cannot run far from where it was caught.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 7, 6` | How far a tethered creature may stray from the anchor at levels 1, 2 and 3, in blocks. |
| `ticksByLevel` | `120, 160, 200` | How long the tether lasts at levels 1, 2 and 3, in ticks. |
| `stackThreshold` | `3` | Apex Predator stacks on one creature that set the tether. |
| `perMobGapMillis` | `20000` | Shortest gap before the same creature can be caught again, in milliseconds. |
| `yankSpeed` | `0.5` | Speed of the pull back toward the anchor at the tether's edge, in blocks per tick. |
| `edgeSlowTicks` | `20` | Length of the Slowness at the tether's edge, in ticks. |
| `edgeSlowAmplifier` | `1` | Amplifier of the Slowness at the tether's edge, 1 for Slowness II. |
| `playerTicks` | `60` | Length of the Slowness I and glow a ramped player gets, in ticks. |
| `glowOnlyTypes` | `"minecraft:phantom", "minecraft:ghast", "minecraft:blaze"` | Creature types that only glow and are never tethered. |
| `tuftReach` | `4.5` | How far from the tuft a swing can reach it, in blocks. |
| `tuftHitRadius` | `0.6` | How close a swing must pass to the tuft's centre to hit it, in blocks. |
| `endTicks` | `10` | Ticks the tuft takes to wither when the tether ends. |

### Hollow Hunger

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hollow Hunger" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/3-hollow-hunger.026acf3e3ca9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hollow Hunger" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/3-hollow-hunger.2c919cc0858e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hollow Hunger, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/3-hollow-hunger-pack.baed794fa0f5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hollow Hunger, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/3-hollow-hunger-pack.f71f1a8b06f4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hollow Hunger, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/3-hollow-hunger-plain.94e5e238fe8f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hollow Hunger, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-hunter/3-hollow-hunger-plain.1b1fc10929c9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Blood Frenzy](/adapt/upgrades/hunter#blood-frenzy-upgraded-hunter-blood-frenzy) and [Iron Stomach](/adapt/upgrades/herbalism#iron-stomach-upgraded-herbalism-iron-stomach).

Blood Frenzy also grows with your missing food, so Iron Stomach's spending winds up the frenzy.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `factorByLevel` | `0.8, 0.9, 1` | Share of the missing food that counts as a wound at levels 1, 2 and 3. |
| `maxFoodShare` | `0.7` | Most of the food bar that can count as missing, as a share; 0.7 is Iron Stomach's floor of 6. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Herbalism leading Kinetics makes the **Kinetic Warden**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#hunter "Feral Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#nether "Infernal Warden")

### Vine Lash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vine Lash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/1-vine-lash.0ec86766305a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Vine Lash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/1-vine-lash.34366e6ccc5c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Vine Lash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/1-vine-lash-pack.1584eba908c6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Vine Lash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/1-vine-lash-pack.1c52a6d71557-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Vine Lash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/1-vine-lash-plain.fc07c93535b1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Vine Lash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/1-vine-lash-plain.bd82f9e7bc8d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3. Requires [Iron Stomach](/adapt/upgrades/herbalism#iron-stomach-upgraded-herbalism-iron-stomach).

Sneak-right-click a creature with a mace or spear to pull it in. Your next hit spends food to land as a full smash or charge, with no fall.

How to use: Sneak + right-click a creature with a mace or spear in your main hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `8, 12, 16` | How far the lash reaches at levels 1, 2 and 3, in blocks. |
| `maxHeightByLevel` | `3, 5, 7` | Highest smash a mace hit is paid up to at levels 1, 2 and 3, in blocks of fall. |
| `foodPerBlock` | `2` | Food one block of smash height costs. |
| `spearFood` | `4` | Food a lashed spear hit costs for Lancer's capped speed bonus. |
| `playerMaxHeight` | `4` | Highest smash a hit on a player counts as, in blocks. |
| `cometMinHeight` | `2.5` | Smash height from which Comet's armour strip and shockwave apply where no vanilla smash is posted, in blocks. |
| `playerPullShare` | `0.5` | Share of the pull a player feels; players are pushed once, never held. |
| `chargeWindowMillis` | `2000` | How long a mark waits for your next hit, in milliseconds. |
| `pullTicks` | `8` | Ticks the pull takes to bring a creature in. |
| `pullDistance` | `1.5` | Blocks in front of you a pulled creature stops. |
| `pullLift` | `0.08` | Upward speed added each pull tick so creatures clear small steps, in blocks per tick. |
| `aimWidth` | `0.3` | Width of the aim ray, in blocks. |
| `lashTicks` | `3` | Ticks the vine takes to reach the creature. |

### Bulrush

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bulrush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/2-bulrush.a86d50c242cf-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bulrush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/2-bulrush.576dd30471d6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bulrush, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/2-bulrush-pack.ca0ef5bf4cab-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bulrush, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/2-bulrush-pack.2ccd415d6302-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bulrush, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/2-bulrush-plain.e0f8e3497024-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bulrush, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/2-bulrush-plain.8405c016c232-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Iron Stomach](/adapt/upgrades/herbalism#iron-stomach-upgraded-herbalism-iron-stomach) and [Lancer](/adapt/upgrades/kinetics#lancer-upgraded-kinetics-lancer).

A spear or mace charge ploughs through a crowd: your stomach pays for every blow that would stop you, and whatever you run into is thrown aside.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shoveByLevel` | `3, 4, 5` | How far a creature you run into is thrown aside at levels 1, 2 and 3, in blocks. |
| `shoveDamageByLevel` | `4, 6, 8` | Damage a creature you run into takes at levels 1, 2 and 3. |
| `shoveSpacingMillis` | `2000` | Least time before the same creature can be shoved again, in milliseconds. |
| `playerShove` | `1.5` | How far a player you run into is pushed, in blocks; players take no damage. |
| `minSpeed` | `0.12` | Horizontal speed the charge needs, in blocks per tick; Lancer's charge speed. |
| `reach` | `1.2` | Blocks ahead of you a creature is run into. |
| `forcePerBlock` | `0.18` | Push speed per block of shove, in blocks per tick. |
| `shoveLift` | `0.25` | Upward speed added to a shove, in blocks per tick. |
| `strideMillis` | `250` | How long a measured stride counts as your current speed, in milliseconds. |

### Coiled Gut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Coiled Gut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/3-coiled-gut.155bf6f92c25-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Coiled Gut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/3-coiled-gut.8b998f6d835b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Coiled Gut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/3-coiled-gut-pack.57ad8c922a7b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Coiled Gut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/3-coiled-gut-pack.15da53e10f81-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Coiled Gut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/3-coiled-gut-plain.d499f38e5f7f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Coiled Gut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-kinetics/3-coiled-gut-plain.d551076f344d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Iron Stomach](/adapt/upgrades/herbalism#iron-stomach-upgraded-herbalism-iron-stomach).

Damage your stomach absorbs is stored as force, and your next mace or spear hit within a few seconds lets it go.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.8, 1, 1.2` | Share of the stored damage a release adds at levels 1, 2 and 3. |
| `capByLevel` | `10, 15, 20` | Most bonus damage one release adds at levels 1, 2 and 3. |
| `windowMillis` | `5000` | How long stored force waits for the next absorbed hit or a release, in milliseconds. |
| `meterPips` | `10` | Pips of the HUD meter that shows the store. |

## Nether {#nether .pt-4 .pt-md-0}

Herbalism leading Nether makes the **Infernal Warden**. [Swap lead to Nether](/adapt/mutation-abilities/nether#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#kinetics "Kinetic Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#pickaxes "Deep Warden")

### Wither Garden

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wither Garden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/1-wither-garden.d0a54aa38055-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wither Garden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/1-wither-garden.ed783c76ae2a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Wither Garden, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/1-wither-garden-pack.7afc93828eab-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Wither Garden, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/1-wither-garden-pack.5d38673a85dc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wither Garden, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/1-wither-garden-plain.377b35055594-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Wither Garden, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/1-wither-garden-plain.39f5cb4bc497-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Monsters you kill while they burn or wither, and skulls you throw, bloom wither roses that wither anything walking through them. A kill inside the roses blooms the next patch, up to 3 in a chain.

How to use: Kill a burning or withered monster, or land a Wither King skull. Roses last a while and break without drops.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rosesByLevel` | `3, 5, 8` | Wither roses in one patch at levels 1, 2 and 3. |
| `lifeTicksByLevel` | `200, 300, 400` | How long a patch lasts at levels 1, 2 and 3, in ticks. |
| `maxPatches` | `3` | Most patches one player keeps at once; the oldest wilts for a new one. |
| `maxChain` | `3` | Most patches one kill's chain grows, counting the first. |
| `reach` | `2` | Blocks from the body or impact a rose may grow. |
| `witherTicks` | `40` | Duration of the Wither a touching mob gets, in ticks, refreshed while it stays. |
| `witherAmplifier` | `1` | Wither amplifier a touching mob gets; 1 is Wither II. |
| `roseStingTicks` | `40` | Longest vanilla rose Wither I, in ticks, lifted from the owner and allies standing in a patch. |

### Twisting Ascent

<div class="adapt-demo">
<video aria-label="First-person demonstration of Twisting Ascent" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/2-twisting-ascent.db8c35e498ff-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Twisting Ascent, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/2-twisting-ascent-pack.5e8c56bd9930-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Twisting Ascent, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/2-twisting-ascent-plain.93ad58cee94c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 9 s, 6 s at levels 1, 2 and 3. Requires [Hellwalker](/adapt/upgrades/nether#hellwalker-upgraded-nether-hellwalker).

Sneak and swap hands to grow a column of vines: twisting vines up when you look up, weeping vines down beside the ledge when you look down. Hold jump or sneak to climb it fast.

How to use: Sneak, look up or down, and press the swap hands key. Costs 1 food.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 9000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heightByLevel` | `12, 18, 24` | Column height in blocks at levels 1, 2 and 3. |
| `lifeTicksByLevel` | `200, 300, 400` | How long a column lasts at levels 1, 2 and 3, in ticks. |
| `climbPerTick` | `0.6` | Blocks per tick a rider moves while holding jump or sneak in the column. |
| `foodCost` | `1` | Food points one column costs. |
| `lookDegrees` | `25` | Degrees above or below level the player must look for an up or down column. |
| `shortest` | `2` | Fewest vines a column must grow to be worth the cost. |

### Kindling Field

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kindling Field" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/3-kindling-field.ba823552b9ae-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Kindling Field" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/3-kindling-field.1045a2c1963d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Kindling Field, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/3-kindling-field-pack.091370fc2ea4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Kindling Field, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/3-kindling-field-pack.8213f512cb5e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Kindling Field, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/3-kindling-field-plain.d4bd6631a952-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Kindling Field, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-nether/3-kindling-field-plain.159277caaf0f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Brimstone](/adapt/upgrades/nether#brimstone-upgraded-nether-brimstone).

Mobs you set on fire spread it through grass and crops to other mobs standing in plants, without burning the plants.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 5, 6` | Blocks around a burning mob the fire reaches at levels 1, 2 and 3. |
| `igniteTicksByLevel` | `80, 100, 120` | Ticks a mob the fire reaches burns at levels 1, 2 and 3. |
| `arriveDamageByLevel` | `2, 3, 4` | Fire damage a mob takes the moment the fire reaches it at levels 1, 2 and 3. |
| `generations` | `3` | Generations the fire passes on from the mob you lit; the mob you lit is the first. |
| `capByLevel` | `12, 16, 20` | Most mobs one lit mob's chain catches at levels 1, 2 and 3. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Herbalism leading Pickaxes makes the **Deep Warden**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#nether "Infernal Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#ranged "Far-Sighted Warden")

### Cave Garden

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cave Garden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/1-cave-garden.a213ea9503c3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cave Garden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/1-cave-garden.c1347bf52702-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cave Garden, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/1-cave-garden-pack.41e089b4c106-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Cave Garden, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/1-cave-garden-pack.43852335e243-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cave Garden, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/1-cave-garden-plain.b9cbe8f103c2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Cave Garden, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/1-cave-garden-plain.dbc112d1fd54-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Growth Aura](/adapt/21-skill-herbalism#growth-aura-herbalism-growth-aura).

Passive: while there are blocks above your head, such as underground, a pulse around you puts glow berries on cave vines, spreads moss onto stone next to moss and makes hanging dripstone grow longer. At level 3 it also grows amethyst buds on budding amethyst. Needs Wildgrowth.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerPulseByLevel` | `3, 5, 8` | Most cave blocks grown each pulse at levels 1, 2 and 3. |
| `amethystLevel` | `3` | Level from which amethyst buds grow on budding amethyst. |
| `radius` | `8` | Reach of the pulse around you, in blocks. |
| `samplesPerPulse` | `48` | Spots looked at each pulse, every two seconds. |

### Moss Bloom

<div class="adapt-demo">
<video aria-label="First-person demonstration of Moss Bloom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/2-moss-bloom.d865e1a6daa0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Moss Bloom, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/2-moss-bloom-pack.25c5aa63c0e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Moss Bloom, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/2-moss-bloom-plain.2b3a0d937a7c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 8 s, 5 s at levels 1, 2 and 3. Requires [Spore Bloom](/adapt/21-skill-herbalism#spore-bloom-herbalism-spore-bloom).

Sneak and place a moss block on stone, deepslate, tuff, andesite, diorite or granite to spread moss around it. Exposed blocks of those kinds nearby turn into moss blocks, and cobblestone and stone bricks turn mossy.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 8000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 3, 4` | Reach of the bloom at levels 1, 2 and 3, in blocks. |
| `maxBlocks` | `96` | Most blocks one bloom turns. |

### Miner's Lunch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Miner's Lunch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/3-miners-lunch.8ce2ef1a2f8c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Miner&#x27;s Lunch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/3-miners-lunch.6efc36c8ba26-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Miner's Lunch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/3-miners-lunch-pack.725dc2df7d71-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Miner&#x27;s Lunch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/3-miners-lunch-pack.5170fb5b59dc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Miner's Lunch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/3-miners-lunch-plain.c910dd7090d4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Miner&#x27;s Lunch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-pickaxe/3-miners-lunch-plain.fa56002737c8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Herbalist's Hippo](/adapt/21-skill-herbalism#herbalists-hippo-herbalism-hippo).

Passive: eating glow berries below sea level gives you Haste for a while. Needs Iron Stomach (the upgrade that makes food fill you more).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `amplifierByLevel` | `0, 1, 1` | Haste amplifier at levels 1, 2 and 3, 0 for Haste I. |
| `millisByLevel` | `45000, 90000, 180000` | How long the Haste lasts at levels 1, 2 and 3, in milliseconds. |

## Ranged {#ranged .pt-4 .pt-md-0}

Herbalism leading Ranged makes the **Far-Sighted Warden**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#pickaxes "Deep Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#rift "Rifted Warden")

### Hive Mark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hive Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/1-hive-mark.98afd1b0101b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hive Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/1-hive-mark.63d11f948852-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hive Mark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/1-hive-mark-pack.c34a28fe4048-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hive Mark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/1-hive-mark-pack.c11047fab559-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hive Mark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/1-hive-mark-plain.6f6940db0596-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hive Mark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/1-hive-mark-plain.06dcaeb48230-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 4 s.

Your arrow marks the mob it hits: bees rise from the plants around you to hunt it, and it glows honey-gold through walls for you while they do.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 4000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `beesByLevel` | `2, 4, 6` | Most bees sent after the mob at levels 1, 2 and 3. |
| `chaseMillisByLevel` | `6000, 9000, 12000` | How long the bees chase the shot mob at levels 1, 2 and 3, in milliseconds. |
| `gatherRadius` | `10` | How far from you wild bees are called in, in blocks. |
| `plantReach` | `3` | How far from your feet a plant can raise bees, in blocks. |
| `markRange` | `32` | Farthest a shot mob can be from you and still be marked, in blocks. |
| `stingDamage` | `1` | Damage one sting deals. |

### Seeded Arrows

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seeded Arrows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/2-seeded-arrows.67c3f66d980f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Seeded Arrows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/2-seeded-arrows.b3996360cec0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Seeded Arrows, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/2-seeded-arrows-pack.edc449422856-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Seeded Arrows, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/2-seeded-arrows-pack.ceb014b28982-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Seeded Arrows, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/2-seeded-arrows-plain.5621f966a71c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Seeded Arrows, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/2-seeded-arrows-plain.734d7ae9b393-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Growth Aura](/adapt/21-skill-herbalism#growth-aura-herbalism-growth-aura).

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
<video aria-label="First-person demonstration of Fed Quiver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/3-fed-quiver.f2519cf5f156-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fed Quiver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/3-fed-quiver.8d0f2a24c105-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fed Quiver, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/3-fed-quiver-pack.1b7a33d5a0a8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Fed Quiver, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/3-fed-quiver-pack.aabd4c05dc1a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fed Quiver, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/3-fed-quiver-plain.3bd233291984-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Fed Quiver, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-ranged/3-fed-quiver-plain.a1ca594ba55c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Hungry Shield](/adapt/21-skill-herbalism#hungry-shield-herbalism-hungry-shield).

Passive: when an arrow hits you and Iron Stomach takes food for the hit (it pays part of each hit from your food bar), the arrow may land in your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.5, 0.75, 1` | Chance the arrow is caught at levels 1, 2 and 3, from 0 to 1. |

## Rift {#rift .pt-4 .pt-md-0}

Herbalism leading Rift makes the **Rifted Warden**. [Swap lead to Rift](/adapt/mutation-abilities/rift#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#ranged "Far-Sighted Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#seaborne "Tidal Warden")

### Rift Harvest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-rift/1-rift-harvest.43b5fa4dad92-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rift Harvest, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-rift/1-rift-harvest-pack.78b7b86eef54-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rift Harvest, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-rift/1-rift-harvest-plain.0e8efc8ead74-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Void Compost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-rift/2-void-compost.0bb304f46160-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Void Compost, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-rift/2-void-compost-pack.d59985eb6811-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Void Compost, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-rift/2-void-compost-plain.c3b39f116f63-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Compost Cascade](/adapt/21-skill-herbalism#compost-cascade-herbalism-compost-cascade).

Compost ordinary items from your ender chest. Extra full measures produce bone meal. Incomplete measures and special items stay in the chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsByLevel` | `16, 32, 64` | Most items drawn from the ender chest per cascade at levels 1, 2 and 3. |
| `itemsPerLevel` | `2` | Items drawn for each composter level they fill. |
| `levelsPerBoneMeal` | `6` | Levels past full for each bone meal paid out. |

### Chorus Luck

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chorus Luck" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-rift/3-chorus-luck.b9e36f1b7b75-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Chorus Luck" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-rift/3-chorus-luck.c2f51b61679a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Chorus Luck, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-rift/3-chorus-luck-pack.d67d0afec2ba-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Chorus Luck, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-rift/3-chorus-luck-pack.fa5d4d2a5e57-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Chorus Luck, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-rift/3-chorus-luck-plain.b1a04161f67b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Chorus Luck, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-rift/3-chorus-luck-plain.4a52b676c36c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: breaking a chorus plant or chorus flower can drop an ender pearl. Needs Harvest Moon (the upgrade that took over Herbalist's Luck).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.05, 0.1, 0.2` | Chance a broken chorus plant drops an ender pearl at levels 1, 2 and 3, from 0 to 1. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Herbalism leading Seaborne makes the **Tidal Warden**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#rift "Rifted Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#stealth "Silent Warden")

### Monsoon Fields

<div class="adapt-demo">
<video aria-label="First-person demonstration of Monsoon Fields" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-seaborne/1-monsoon-fields.d91331db9932-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Monsoon Fields, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-seaborne/1-monsoon-fields-pack.17ce00e3296b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Monsoon Fields, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-seaborne/1-monsoon-fields-plain.754bf6a740d8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you stand in water or rain and have Wildgrowth, a second growth pulse grows crops farther out around you, for a little food per stage. At level 3 it also grows crops close to you. From level 2, crops your Harvest Moon sweep replants while you are wet come back a stage grown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `1.25, 1.5, 2` | Growth Aura reach while wet at levels 1, 2 and 3, as a multiple of its own radius. |
| `replantStagesByLevel` | `1, 1, 2` | Stages a crop replanted while wet comes back with at levels 1, 2 and 3. |
| `innerStageLevel` | `3` | Level from which the wet pulse also grows crops inside the aura's own radius. |
| `samples` | `12` | Spots one wet pulse samples, once a second. |
| `maxSweepRadius` | `12` | Farthest a wet sweep is checked for replanted crops, in blocks. |
| `foodPerStage` | `0.1` | Food each stage grown costs. |

### Fish Fertilizer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fish Fertilizer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-seaborne/2-fish-fertilizer.9e5f7db847e4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fish Fertilizer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-seaborne/2-fish-fertilizer-pack.cc0c345f526a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fish Fertilizer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-seaborne/2-fish-fertilizer-plain.7601d7e338cc-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Compost Cascade](/adapt/21-skill-herbalism#compost-cascade-herbalism-compost-cascade).

Passive: when you sneak and right-click a composter to run Harvest Moon's composter cascade, raw fish and seagrass from your inventory go in first. Each fish fills several layers of the composter and each seagrass one, until it is full.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `layersPerFishByLevel` | `4, 6, 8` | Composter layers each raw fish fills at levels 1, 2 and 3. |
| `layersPerSeagrass` | `1` | Composter layers each seagrass fills. |

### Rain Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rain Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-seaborne/3-rain-shield.37ec36452d65-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rain Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-seaborne/3-rain-shield.48075695e488-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rain Shield, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-seaborne/3-rain-shield-pack.dd2b7d43c1bc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rain Shield, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-seaborne/3-rain-shield-pack.b95de2dd200d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rain Shield, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-seaborne/3-rain-shield-plain.780237a38f97-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rain Shield, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-seaborne/3-rain-shield-plain.86844bc0cde8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 3 s, 2.5 s, 2 s at levels 1, 2 and 3. Requires [Hungry Shield](/adapt/21-skill-herbalism#hungry-shield-herbalism-hungry-shield).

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
<video aria-label="First-person demonstration of Swarm Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/1-swarm-cover.42497291d3f3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Swarm Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/1-swarm-cover.5ea931943809-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Swarm Cover, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/1-swarm-cover-pack.73c6c325e10d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Swarm Cover, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/1-swarm-cover-pack.ab39173138c4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Swarm Cover, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/1-swarm-cover-plain.c0da2600c402-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Swarm Cover, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/1-swarm-cover-plain.c19d59615504-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 15 s, 11 s, 8 s at levels 1, 2 and 3.

When a mob locks on to you while you sneak, bees rise from the plants around you and swarm it, blinding it so it loses you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 11000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `beesByLevel` | `1, 2, 4` | Bees sent at levels 1, 2 and 3. |
| `blindMillisByLevel` | `1000, 2000, 3000` | How long the mob stays blind at levels 1, 2 and 3, in milliseconds. |
| `beeReach` | `10` | How far from you wild bees answer, in blocks. |
| `plantReach` | `3` | How far from your feet a plant can raise bees, in blocks. |

### Quiet Harvest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiet Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/2-quiet-harvest.e8afca87cff9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quiet Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/2-quiet-harvest.39701eaa3718-ingame.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quiet Harvest, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/2-quiet-harvest-pack.f2064621793f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quiet Harvest, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/2-quiet-harvest-plain.9730ee859186-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Harvest Moon](/adapt/upgrades/herbalism#harvest-moon-upgraded-herbalism-harvest-moon).

While invisible from Umbral Form or a potion, sneak and right-click a ripe crop with a hoe to pick it in silence. One seed or piece of produce goes back into the soil if the plant drops one. The rest goes into your inventory. Each time you turn invisible, you can pick a few crops.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cropsByLevel` | `8, 16, 24` | Crops you may pick silently each time you hide at levels 1, 2 and 3. |

### Night Snack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Night Snack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/3-night-snack.ee1621597b11-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Night Snack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/3-night-snack.73c1eceed49b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Night Snack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/3-night-snack-pack.39d3f1ffbbca-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Night Snack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/3-night-snack-pack.f4b1e1e81a86-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Night Snack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/3-night-snack-plain.9996db305600-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Night Snack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-stealth/3-night-snack-plain.46ed1d5fcdf8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 22 s, 15 s at levels 1, 2 and 3.

Eat a golden carrot or glow berries while sneaking to turn invisible for a few seconds. While it lasts, mobs cannot start targeting you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 22000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hiddenMillisByLevel` | `5000, 8000, 12000` | How long you stay hidden at levels 1, 2 and 3, in milliseconds. |

## Swords {#swords .pt-4 .pt-md-0}

Herbalism leading Swords makes the **Bladed Warden**. [Swap lead to Swords](/adapt/mutation-abilities/swords#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#stealth "Silent Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#taming "Wild Warden")

### Swarm Blade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Swarm Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/1-swarm-blade.364355010119-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Swarm Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/1-swarm-blade.c949615e0312-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Swarm Blade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/1-swarm-blade-pack.a3458bd0aef8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Swarm Blade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/1-swarm-blade-pack.678854783a39-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Swarm Blade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/1-swarm-blade-plain.4436757dde2c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Swarm Blade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/1-swarm-blade-plain.dab375ed7685-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 5 s.

Strike a mob among grass, flowers or crops and bees rise from the plants to guard that spot, stinging it and any monster that comes close with your Poisoned Blade poison.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `beesByLevel` | `2, 3, 4` | Most bees that join the attack at levels 1, 2 and 3. |
| `poisonShareByLevel` | `0.5, 0.75, 1` | Share of Poisoned Blade's poison time a sting carries at levels 1, 2 and 3, from 0 to 1. |
| `gatherRadius` | `10` | How far from you wild bees are called in, in blocks. |
| `plantReach` | `3` | How far from the struck mob a plant can raise bees, in blocks. |
| `swarmReach` | `4` | How far from their plant the bees guard and sting, in blocks. |
| `swarmMillis` | `5000` | How long the bees guard the patch, in milliseconds. |
| `stingDamage` | `1` | Damage one sting deals. |
| `poisonAmplifier` | `0` | Poison amplifier a sting gives, 0 for Poison I. |

### Tangling Pulse

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tangling Pulse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/2-tangling-pulse.a54e46065dc7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tangling Pulse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/2-tangling-pulse.d6a5ff054064-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tangling Pulse, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/2-tangling-pulse-pack.03ec10045c8b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tangling Pulse, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/2-tangling-pulse-pack.04ec87612aed-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tangling Pulse, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/2-tangling-pulse-plain.008831d60f85-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tangling Pulse, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/2-tangling-pulse-plain.8d5bffbbe95e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 9 s, 7 s, 5 s at levels 1, 2 and 3. Requires [Growth Aura](/adapt/21-skill-herbalism#growth-aura-herbalism-growth-aura).

Passive: while you hold a sword and have Wildgrowth, roots catch the hostile mobs near you that stand in crops or on grass, dirt, moss or farmland, giving them Slowness for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `9000, 7000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 5, 6` | Reach of the roots around you at levels 1, 2 and 3, in blocks. |
| `slowTicks` | `40` | How long a rooted mob stays slowed, in ticks. |
| `slowAmplifier` | `1` | Slowness amplifier the roots give, 0 for Slowness I. |
| `maxMobs` | `12` | Most mobs one pulse roots. |

### Rooted Stance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rooted Stance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/3-rooted-stance.d6c4043cd03e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rooted Stance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/3-rooted-stance.b062fd29e2ae-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rooted Stance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/3-rooted-stance-pack.d19be9109a30-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rooted Stance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/3-rooted-stance-pack.d6a74251ad1e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rooted Stance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/3-rooted-stance-plain.61d829da025a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rooted Stance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-swords/3-rooted-stance-plain.421155293956-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you hold a sword and stand on farmland, grass, moss, mycelium or dirt, you take less knockback. Needs Rooted Footing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `resistanceByLevel` | `0.3, 0.5, 0.75` | Share of knockback taken away at levels 1, 2 and 3, from 0 to 1. |

## Taming {#taming .pt-4 .pt-md-0}

Herbalism leading Taming makes the **Wild Warden**. [Swap lead to Taming](/adapt/mutation-abilities/taming#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#swords "Bladed Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#tragoul "Sanguine Warden")

### Shepherd's Field

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shepherd's Field" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-taming/1-shepherds-field.90a9c05bb17e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shepherd's Field, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-taming/1-shepherds-field-pack.4506ffb53e99-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shepherd's Field, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-taming/1-shepherds-field-plain.4461bcae7fa6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s.

Harvest a ripe crop to feed and heal nearby pets and livestock you have fed before. At top rank one harvest can tend twelve animals.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillis` | `20000` | Cooldown after the ability fires, in milliseconds. |
| `animalsAtFirstLevel` | `5` | Most animals fed per harvest at level 1. |
| `animalsAtTopLevel` | `12` | Most animals fed per harvest at the top level. |
| `healAtFirstLevel` | `4` | Health each fed animal regains at level 1. |
| `healAtTopLevel` | `12` | Health each fed animal regains at the top level. |
| `grazeMillisAtFirstLevel` | `20000` | How long fed animals graze in place at level 1, in milliseconds. |
| `grazeMillisAtTopLevel` | `45000` | How long fed animals graze in place at the top level, in milliseconds. |
| `leash` | `3` | How far a grazing animal may wander before it walks back, in blocks. |

### Shared Supper

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Supper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-taming/2-shared-supper.638e455184a6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shared Supper, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-taming/2-shared-supper-pack.ff7a901b2b05-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shared Supper, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-taming/2-shared-supper-plain.494c5cbe6cdf-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you eat, each hurt pet near you heals a little for every hunger point the meal restored.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `12, 18, 24` | Reach to your pets at levels 1, 2 and 3, in blocks. |
| `shareByLevel` | `0.5, 0.75, 1` | Health each pet regains per food point the meal gave you at levels 1, 2 and 3. |

### Flower Lure

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flower Lure" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-taming/3-flower-lure.4e5f6d187ca0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Flower Lure" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-taming/3-flower-lure.5145b1c2b497-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Flower Lure, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-taming/3-flower-lure-pack.5fdaae7c3971-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Flower Lure, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-taming/3-flower-lure-pack.e47445af04c3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Flower Lure, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-taming/3-flower-lure-plain.2687f61fc5c7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Flower Lure, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-taming/3-flower-lure-plain.d9a84e264058-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Wild Empathy](/adapt/31-skill-taming#wild-empathy-tame-wild-empathy).

A flower draws a herd of wild animals. Carry breeding food to lead only the animals that eat it. An off-hand flower gives Wild Empathy a second chance to tame, guaranteed at top rank.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | Reach animals follow you from at levels 1, 2 and 3, in blocks. |
| `tameBonusByLevel` | `0.25, 0.5, 1` | Chance of a second instant tame when Wild Empathy's own roll fails, at levels 1, 2 and 3, from 0 to 1. |
| `maxAnimals` | `8` | Most animals led at once. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Herbalism leading TragOul makes the **Sanguine Warden**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#taming "Wild Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#unarmed "Iron-Fisted Warden")

### Grave Compost

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Compost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/1-grave-compost.82b715899765-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Grave Compost, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/1-grave-compost-pack.90d6bcd7ed5c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Grave Compost, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/1-grave-compost-plain.1c124cfd5df4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Compost Cascade](/adapt/21-skill-herbalism#compost-cascade-herbalism-compost-cascade).

Compost Cascade also takes the rotten flesh in your inventory and the flesh, bones and Bone Harvest globes on the ground around it. Each globe grows the crops in its reach.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stagesPerGlobeByLevel` | `2, 4, 16` | Growth stages each globe gives the crops in reach at levels 1, 2 and 3. |
| `fullStages` | `16` | Stages at or above which a globe counts as growing crops fully. |
| `remainsPerLevel` | `2` | Rotten flesh or bones for each composter level. |
| `maxReach` | `8` | Farthest from the composter remains are taken and crops grown, in blocks, at most the cascade's own reach. |
| `maxCropsPerCascade` | `96` | Most crops one cascade grows from globes. |

### Blood Fertilizer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Fertilizer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/2-blood-fertilizer.c5ab90d80975-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blood Fertilizer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/2-blood-fertilizer.d3609426514f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blood Fertilizer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/2-blood-fertilizer-pack.4d2e4bec153d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blood Fertilizer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/2-blood-fertilizer-pack.a403f26cc272-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blood Fertilizer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/2-blood-fertilizer-plain.bad990a61378-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blood Fertilizer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/2-blood-fertilizer-plain.425dc271249e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Wildgrowth](/adapt/upgrades/herbalism#wildgrowth-upgraded-herbalism-wildgrowth).

Crouch with a hoe to spend blood on nearby crops. Blood also feeds Wildgrowth when food runs low. Only successful growth costs blood.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stepsPerBloodByLevel` | `2, 3, 4` | Growth steps one point of blood pays for at levels 1, 2 and 3. |
| `foodThreshold` | `10` | Food level at or under which blood pays instead, matching Wildgrowth's food floor. |
| `samplesPerPulse` | `8` | Spots looked at for a growing crop each pulse. |

### Hungry Reservoir

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hungry Reservoir" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/3-hungry-reservoir.fe780861dd24-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hungry Reservoir" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/3-hungry-reservoir.f7d93da90e5c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hungry Reservoir, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/3-hungry-reservoir-pack.ae7f551d5c13-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hungry Reservoir, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/3-hungry-reservoir-pack.8987fd7d6d9b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hungry Reservoir, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/3-hungry-reservoir-plain.008d9351442a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hungry Reservoir, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-tragoul/3-hungry-reservoir-plain.45b51dcb7fab-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Iron Stomach](/adapt/upgrades/herbalism#iron-stomach-upgraded-herbalism-iron-stomach) and [Crimson Tide](/adapt/upgrades/tragoul#crimson-tide-upgraded-tragoul-crimson-tide).

Sneak and right-click the air with an empty hand to turn stored blood into food. If food runs out, blood can cover the rest of Iron Stomach's share of a non-player hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mealByLevel` | `4, 6, 10` | Maximum food points restored per empty-hand use. |
| `damagePerBloodByLevel` | `1, 1.5, 2` | Damage soaked per point of blood at levels 1, 2 and 3. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Herbalism leading Unarmed makes the **Iron-Fisted Warden**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#herbalism)

[← Previous](/adapt/mutation-abilities/herbalism#tragoul "Sanguine Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#agility "Fleet Predator")

### Well Fed Fists

<div class="adapt-demo">
<video aria-label="First-person demonstration of Well Fed Fists" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/1-well-fed-fists.a3edf8c8507a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Well Fed Fists" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/1-well-fed-fists.7aa8e86d447d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Well Fed Fists, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/1-well-fed-fists-pack.2f6004761236-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Well Fed Fists, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/1-well-fed-fists-pack.11019cd99b62-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Well Fed Fists, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/1-well-fed-fists-plain.db092c225a46-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Well Fed Fists, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/1-well-fed-fists-plain.10d89b889aa0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Herbalist's Hippo](/adapt/21-skill-herbalism#herbalists-hippo-herbalism-hippo).

Passive: when a food you eat would fill your food bar past full, each hunger point that does not fit adds damage to your punches with an empty hand for a while, up to a cap. Needs Iron Stomach.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerPointByLevel` | `0.25, 0.35, 0.5` | Bare hand damage added per point eaten past full at levels 1, 2 and 3. |
| `maxPointsByLevel` | `4, 5, 6` | Most points past full that count at levels 1, 2 and 3. |
| `durationMillis` | `20000` | How long the bonus lasts after the meal, in milliseconds. |

### Grounded Breath

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grounded Breath" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/2-grounded-breath.addab7b3eb0c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grounded Breath" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/2-grounded-breath.3c3a80b1c32c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Grounded Breath, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/2-grounded-breath-pack.630700e47820-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Grounded Breath, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/2-grounded-breath-pack.3f24959bece2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Grounded Breath, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/2-grounded-breath-plain.75106b84db89-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Grounded Breath, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/2-grounded-breath-plain.829e36366889-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Meditation](/adapt/33-skill-unarmed#meditation-unarmed-meditation) and [Hungry Shield](/adapt/21-skill-herbalism#hungry-shield-herbalism-hungry-shield).

Passive: sneak and stand still with both hands empty, as you do to Meditate, and you get back one hunger point every few seconds until your food bar is full. Needs Iron Stomach.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pulsesPerFoodByLevel` | `3, 2, 1` | Meditation pulses for each food refill at levels 1, 2 and 3. |
| `foodPerRefill` | `1` | Food each refill puts back. |

### Planted Feet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Planted Feet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/3-planted-feet.e42da09137ef-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Planted Feet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/3-planted-feet.5257fb7efb7b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Planted Feet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/3-planted-feet-pack.bd40600a32b3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Planted Feet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/3-planted-feet-pack.921d07dcbe29-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Planted Feet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/3-planted-feet-plain.84c3a6e9ccd4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Planted Feet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/herbalism-unarmed/3-planted-feet-plain.f26463433e20-observer.webm" muted loop playsinline controls preload="none"></video>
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
