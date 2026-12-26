---
title: "Mutation Abilities - Golemancy"
description: "The abilities of every mutation Golemancy leads"
published: true
date: 2026-12-23T18:48:43.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Excavation](/adapt/mutation-abilities/excavation) · [All mutations](/adapt/mutation-abilities) · [Herbalism →](/adapt/mutation-abilities/herbalism)

Choose a partner below to see the three abilities you get when **Golemancy** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/golemancy/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/golemancy/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Golemancy leading Agility makes the **Fleet Artificer**. [Swap lead to Agility](/adapt/mutation-abilities/agility#golemancy)

[← Previous](/adapt/mutation-abilities/excavation#unarmed "Iron-Fisted Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#architect "Stonewrought Artificer")

### Living Ledge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Living Ledge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/1-living-ledge.fa611f5214a5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Living Ledge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/1-living-ledge.24ef9a02e3a3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Living Ledge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/1-living-ledge-pack.d45333a384a0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Living Ledge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/1-living-ledge-pack.f949799ba046-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Living Ledge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/1-living-ledge-plain.d2ffbcdc5d12-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Living Ledge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/1-living-ledge-plain.86271e2b52ee-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 2 s.

Hold Skyrunner's high jump beside an iron or copper golem and jump: it throws you far along your look and gives a spent dash charge and your wall latches back. Your golems also count as walls for your wall latch.

How to use: Hold your high jump next to your golem and jump, or latch onto it in the air.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `12, 17, 22` | Blocks of flat reach of a throw at levels 1, 2 and 3. |
| `heightByLevel` | `8, 11, 14` | Blocks of height of a throw straight up at levels 1, 2 and 3. |
| `golemCooldownMillisByLevel` | `6000, 5000, 4000` | Time each golem waits between two throws at levels 1, 2 and 3, in milliseconds. |
| `latchReleaseBonusByLevel` | `0.25, 0.4, 0.6` | Extra launch of a Wall Jump release off a golem at levels 1, 2 and 3. 0.25 is 25% harder. |
| `throwReach` | `2` | Blocks from a golem within which a held Super Jump is thrown. |
| `latchReach` | `1.2` | Blocks from a golem's side within which you latch onto it. |
| `braceTicks` | `4` | Ticks the golem crouches before it throws. |
| `braceRadius` | `2.5` | Blocks around the golem within which mobs are knocked back by its brace. |
| `braceKnockback` | `3` | Blocks a braced mob is knocked away. |
| `knockbackSpeedPerBlock` | `0.16` | Sideways speed per block of knockback, in blocks per tick. |
| `braceLift` | `0.35` | Upward speed of a braced mob. |
| `windChargePush` | `1.22` | Speed a wind charge's burst gives a player, in blocks per tick. |
| `launchCapShare` | `1.6` | Most launch speed as a share of a wind charge's push. |
| `throwAngleDegrees` | `25` | Degrees above level a forward throw leaves at. |
| `upPitchDegrees` | `60` | Degrees above level you must look to be thrown straight up. |
| `maxCarryTicks` | `12` | Most ticks a throw holds its forward speed against air drag to reach its full distance. |
| `fallMarginBlocks` | `4` | Blocks of fall above the throw's apex the landing still waives. |
| `waiverMillis` | `10000` | Longest a throw's landing waiver lasts, in milliseconds. |
| `settleMillis` | `250` | Time after a throw before touching ground ends the waiver, in milliseconds. |

### Pounce Order

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pounce Order" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/2-pounce-order.967b715fa533-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pounce Order" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/2-pounce-order.791c04fb93f8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pounce Order, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/2-pounce-order-pack.52f3dadcbebc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pounce Order, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/2-pounce-order-pack.334fcb982038-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pounce Order, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/2-pounce-order-plain.377278aabed8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pounce Order, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/2-pounce-order-plain.f948c79e941e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot.

Skyrunner air dash at a hostile creature and your golems pounce on it with you. Their landing hit is much stronger and slows the mobs around it.

How to use: Air dash while looking at a hostile creature.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lookRangeByLevel` | `16, 20, 24` | Blocks along your look a dash finds its creature within, at levels 1, 2 and 3. |
| `landingBonusByLevel` | `0.5, 0.75, 1` | Extra damage of a golem's landing over its punch at levels 1, 2 and 3. 0.5 is 50% more. |
| `slowMillisByLevel` | `1000, 1500, 2000` | How long the mobs beside a landing are slowed at levels 1, 2 and 3, in milliseconds. |
| `golemCooldownMillisByLevel` | `12000, 10000, 8000` | Time each golem waits between two pounces at levels 1, 2 and 3, in milliseconds. |
| `golemRadius` | `24` | Blocks from you within which your golems answer the dash. |
| `splashRadius` | `2.5` | Blocks around a landing within which mobs take the splash and the slow. |
| `splashShare` | `0.5` | Share of the landing hit the mobs beside it take. |
| `slowAmplifier` | `1` | Slowness amplifier of the splash; 1 is Slowness II. |
| `sicHoldMillis` | `10000` | How long the creature stays the golems' target, in milliseconds. |
| `crouchTicks` | `2` | Ticks a golem crouches before it leaps. |
| `apex` | `2.5` | Blocks above the higher end a golem's leap peaks at. |
| `landShortBlocks` | `0.8` | Blocks short of the creature, on the golem's side, a leap aims to land. |
| `hitReach` | `3` | Blocks from the creature within which a landed golem still strikes it. |
| `unarmedAttack` | `4` | Attack of a golem body with no attack of its own. |
| `snowballBurst` | `3` | Snowballs a frost golem throws point blank as it lands. |
| `snowballGapTicks` | `2` | Ticks between a frost golem's landing snowballs. |

### Feint Reply

<div class="adapt-demo">
<video aria-label="First-person demonstration of Feint Reply" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/3-feint-reply.12a9b4af3a53-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Feint Reply" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/3-feint-reply.7fe8dc3cfc53-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Feint Reply, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/3-feint-reply-pack.a5538279b92e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Feint Reply, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/3-feint-reply-pack.cc607932e819-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Feint Reply, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/3-feint-reply-plain.7d07c2d4f9ac-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Feint Reply, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/3-feint-reply-plain.7546828ad7a0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot.

When Untouchable sidesteps a shot or its Kip-Up throws you out of a hit, your nearest golem charges the attacker and its next hit lands much harder.

This ability is passive.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `16, 20, 24` | Blocks from you within which a golem answers at levels 1, 2 and 3. |
| `bonusByLevel` | `0.6, 0.8, 1` | Extra damage of the golem's next hit on the attacker at levels 1, 2 and 3. 0.6 is 60% more. |
| `golemCooldownMillis` | `4000` | Time each golem waits between two answers, in milliseconds. |
| `windowMillis` | `5000` | Time the golem's harder hit waits for, in milliseconds. |
| `speedTicks` | `60` | Ticks of Speed the answering golem gets. |
| `speedAmplifier` | `1` | Speed amplifier of the answering golem; 1 is Speed II. |
| `knockbackBlocks` | `3` | Blocks the harder hit knocks the attacker away from you. |
| `knockbackSpeedPerBlock` | `0.16` | Sideways speed per block of knockback, in blocks per tick. |
| `knockbackLift` | `0.35` | Upward speed of the knocked attacker. |

## Architect {#architect .pt-4 .pt-md-0}

Golemancy leading Architect makes the **Stonewrought Artificer**. [Swap lead to Architect](/adapt/mutation-abilities/architect#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#agility "Fleet Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#axes "Cleaving Artificer")

### Builder Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Builder Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/1-builder-golem.7490a94a444a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Builder Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/1-builder-golem.9a859eb4d51e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Builder Golem, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/1-builder-golem-pack.50e7d38a98cc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Builder Golem, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/1-builder-golem-pack.b3bae3aa816e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Builder Golem, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/1-builder-golem-plain.60d4616db04f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Builder Golem, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/1-builder-golem-plain.25c20f9b4336-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Skyhook](/adapt/upgrades/architect#skyhook-upgraded-architect-skyhook) and [Node Weaving](/adapt/34-skill-golemancy#node-weaving-golem-node-weaving).

Right-click a golem with a previewed Mason's Template and it builds the stamp from its home chest and your Deposit Nodes, keeping the site loaded while you are elsewhere in the world. More golems can join the same job.

How to use: Right-click a golem with a previewed Mason's Template.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerSecondByLevel` | `8, 16, 32` | Blocks each golem lays per second at levels 1, 2 and 3. |
| `maxBlocksByLevel` | `4096, 8192, 16384` | Most blocks one job lays at levels 1, 2 and 3. |
| `helpersByLevel` | `1, 2, 3` | More golems that can join a job at levels 1, 2 and 3. |
| `depositRadius` | `64` | Blocks around the build within which your Deposit Nodes pay for it. |
| `maxFootprintChunks` | `16` | Most chunks a stamp may cover; the job keeps them all loaded. |
| `maxBlocksPerTick` | `4` | Most blocks one job lays in one tick, across all its golems. |
| `golemReach` | `24` | Blocks from a working golem a block it lays may be. |
| `shortTicketTicks` | `40` | Ticks a Deposit Node chunk that did not load at once keeps its short ticket. |
| `outlineTicks` | `40` | Ticks between redraws of the stamp outline for players without the mod. |
| `orderSeconds` | `60` | Seconds after a template preview during which a golem can be given that stamp. |

### Mason's Watch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mason&#x27;s Watch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/2-masons-watch.f5579b26b275-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mason&#x27;s Watch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/2-masons-watch.3892d87691ac-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mason&#x27;s Watch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/2-masons-watch-pack.8c192d8d7a7f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Mason&#x27;s Watch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/2-masons-watch-pack.019d5fb604ed-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mason&#x27;s Watch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/2-masons-watch-plain.4686a4a90ae9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Mason&#x27;s Watch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/2-masons-watch-plain.4a1f135c18de-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Mark a build with your Chalk Line and give the line to a golem: it records the build and puts back any block that explosions, fire, mobs or lightning take out, using blocks from its chest. Changes made by players are kept.

How to use: Right-click one of your golems with the Chalk Line after marking two corners.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `planCapByLevel` | `4096, 16384, 65536` | Most recorded blocks in one site at levels 1, 2 and 3. |
| `sitesByLevel` | `1, 2, 3` | Sites you can keep at levels 1, 2 and 3. |
| `rateByLevel` | `4, 8, 16` | Blocks a mason puts back per second at levels 1, 2 and 3. |
| `storageRadius` | `64` | Blocks around the site within which your Deposit Nodes pay for repairs. |
| `maxSide` | `64` | Longest side of a site, in blocks; at most 64. |
| `masonReach` | `32` | Blocks from a cell the mason must stand within to put it back. |
| `playerFireRadius` | `8` | Blocks around a fire a player lit within which burnt blocks count as their own edit. |
| `playerFireMillis` | `60000` | How long fire a player lit counts as theirs, in milliseconds. |
| `shortTicketTicks` | `40` | Ticks a Deposit Node chunk that did not load at once keeps its short ticket. |
| `outlineTicks` | `60` | Ticks the recorded outline shows. |
| `saveTicks` | `100` | Ticks between saves of a changed site. |
| `reportTicks` | `100` | Ticks between two reports of missing blocks. |

### Siege Ladder

<div class="adapt-demo">
<video aria-label="First-person demonstration of Siege Ladder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/3-siege-ladder.f48d8049f6b8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Siege Ladder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/3-siege-ladder.c041d2a92890-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Siege Ladder, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/3-siege-ladder-pack.7ed006b1ff34-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Siege Ladder, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/3-siege-ladder-pack.527b6c41e93f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Siege Ladder, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/3-siege-ladder-plain.c675b79d0209-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Siege Ladder, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/3-siege-ladder-plain.05afaa21b2dc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot.

When your fighting golems cannot reach a mob on a ledge, pillar or across a gap, they build a scaffold ramp to it and climb up. Their first hit after the climb is stronger and knocks the mob down.

This ability is passive.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxRiseByLevel` | `6, 9, 12` | Most blocks of height a ramp climbs at levels 1, 2 and 3. |
| `maxGapByLevel` | `6, 9, 12` | Widest gap or water a bridge crosses at levels 1, 2 and 3, in blocks. |
| `rateByLevel` | `8, 12, 16` | Ramp blocks laid per second at levels 1, 2 and 3. |
| `blockCapByLevel` | `32, 48, 64` | Most blocks in one ramp at levels 1, 2 and 3. |
| `climbBonusByLevel` | `0.5, 0.75, 1` | Extra damage of the first hit after the climb at levels 1, 2 and 3. 0.5 is 50% more. |
| `golemCooldownMillisByLevel` | `8000, 6000, 4000` | Time each golem waits between two ramps at levels 1, 2 and 3, in milliseconds. |
| `unreachableMillis` | `2000` | How long the golem's path to its target must fail before it builds, in milliseconds. |
| `minRise` | `2` | Blocks above the golem's footing a target must stand to count as on a perch. |
| `fadeTicks` | `200` | Ticks a ramp stays after its fight ends. |
| `collapseStaggerTicks` | `2` | Ticks between two ramp blocks falling away, top first. |
| `giveUpMillis` | `10000` | How long a golem leaves a target alone after a ramp to it was refused, in milliseconds. |
| `climbWindowMillis` | `10000` | How long after the ramp is done the climb bonus waits for the first hit, in milliseconds. |
| `knockSpeed` | `0.9` | Speed the bonus hit knocks the target away with. |
| `knockLift` | `0.35` | Upward speed the bonus hit gives the target. |
| `maxSearchCells` | `2048` | Most cells the route search looks at. |
| `rampBlock` | `minecraft:bamboo_mosaic` | Block a ramp is built of. A block without gravity, so a broken ramp never falls as items. |

## Axes {#axes .pt-4 .pt-md-0}

Golemancy leading Axes makes the **Cleaving Artificer**. [Swap lead to Axes](/adapt/mutation-abilities/axes#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#architect "Stonewrought Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#blocking "Shielded Artificer")

### Felling Crew

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felling Crew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/1-felling-crew.621554fe645d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Felling Crew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/1-felling-crew.9a6584228994-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Felling Crew, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/1-felling-crew-pack.f5043cd6394b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Felling Crew, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/1-felling-crew-pack.0ca27efbe9d8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Felling Crew, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/1-felling-crew-plain.0a804d446ca6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Felling Crew, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/1-felling-crew-plain.0b66a1c2f5d2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Felling a natural tree with Wood-Miner sends your golems to fell the nearest natural trees around it, whole and at once, and replant them. What they drop goes to you, then to their cargo. A Lumber golem at a node fells whole trees from its first chop.

How to use: Fell a tree with Wood-Miner near your golems.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `groveRadiusByLevel` | `8, 12, 16` | Blocks from your tree your golems look for trees within at levels 1, 2 and 3. |
| `treesByLevel` | `3, 6, 10` | Most trees your golems fell in one grove at levels 1, 2 and 3. |
| `lumberLogsByLevel` | `64, 128, 256` | Most logs of one tree a golem fells whole, on a grove and at a Lumber node, at levels 1, 2 and 3. |
| `golemRadius` | `24` | Blocks from you within which golems join a grove. |
| `candidatesPerTree` | `4` | Candidate trunks scanned per tree to fell, so claimed or placed trees do not use up the count. |
| `verticalReach` | `6` | Blocks above and below your tree a trunk base may stand. |
| `trunkGap` | `2` | Blocks around your felled trunk, and around a refused trunk, no other trunk is taken from. |
| `stepTicks` | `4` | Ticks between two trees of a grove falling. |
| `swingTicks` | `20` | Ticks a golem holds its axe out when it fells. |

### Golem Cleave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/2-golem-cleave.7a2d6bba272d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/2-golem-cleave.3c66e5571a32-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Golem Cleave, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/2-golem-cleave-pack.de24cc50f9d5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Golem Cleave, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/2-golem-cleave-pack.6f2d607fc467-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Golem Cleave, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/2-golem-cleave-plain.c05d81331eb9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Golem Cleave, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/2-golem-cleave-plain.f89681b9b481-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your iron and bone golems' punches sunder armor and cleave every mob in the cone in front of them. Every third punch on one mob is a Heavy Blow that launches it and doubles the cone.

This ability is passive.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sunderCapByLevel` | `4, 5, 6` | Most Sunder stacks golem punches build on one target at levels 1, 2 and 3. |
| `coneShareByLevel` | `0.6, 0.8, 1` | Share of the punch the mobs in the cone take at levels 1, 2 and 3. |
| `shredPerStack` | `1` | Armor removed per Sunder stack when you have not learned Sunder; with Sunder your own value is used, at least this much. |
| `toughnessShredRatio` | `0.5` | Share of the armor shred also taken from armor toughness. |
| `sunderTicks` | `160` | Ticks the golem's Sunder stacks last. |
| `coneDegrees` | `90` | Width of the cone in front of the golem, in degrees. |
| `coneRange` | `3` | Blocks in front of the golem the cone reaches. |
| `targetCap` | `12` | Most mobs one punch sweeps besides the target. |
| `heavyEvery` | `3` | Punches on one mob that make the last one a Heavy Blow. |
| `heavyWindowMillis` | `4000` | Milliseconds the punches of a Heavy Blow must fall within, and the least time between two Heavy Blows on one mob. |
| `launchVelocity` | `0.55` | Upward speed a Heavy Blow gives the mob; 0.55 lifts it about 1.5 blocks. |
| `heavyArcScale` | `2` | Factor a Heavy Blow widens the cone by. |

### Relay Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Relay Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/3-relay-throw.7ce3a67ac48c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Relay Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/3-relay-throw.58a036282a70-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Relay Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/3-relay-throw-pack.6520281410fd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Relay Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/3-relay-throw-pack.b87e93842dac-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Relay Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/3-relay-throw-plain.35097b461805-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Relay Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/3-relay-throw-plain.25d8cd803e66-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Throwing Axe](/adapt/13-skill-axes#throwing-axe-axe-throwing-axe).

A thrown axe that hits a mob or lands near your golems is caught by the nearest golem and thrown on to the next hostile it can see. After its last relay it flies home with the throw cooldown reset.

How to use: Throw an axe near your golems.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `relaysByLevel` | `2, 3, 5` | Golem throws one axe throw relays through at levels 1, 2 and 3. |
| `catchRadius` | `6` | Blocks from where the axe lands or strikes within which a golem catches it. |
| `relayRange` | `12` | Blocks from the catching golem the next hostile is looked for within. |
| `relaySpeed` | `1.6` | Blocks per tick a relayed axe flies at. |
| `flightMargin` | `6` | Extra ticks a relayed axe may fly beyond its straight line. |
| `unarmedAttack` | `4` | Attack of a golem body with no attack of its own. |
| `sunderStacks` | `1` | Sunder stacks each relay hit adds when you hold Sundering Cleave. |
| `homeTicks` | `12` | Ticks after the last relay before the axe lands in your hand and the pickup cue plays. |
| `graceMillis` | `2000` | Milliseconds past a relay's flight before its throw counts as a new one. |

## Blocking {#blocking .pt-4 .pt-md-0}

Golemancy leading Blocking makes the **Shielded Artificer**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#axes "Cleaving Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#brewing "Distilled Artificer")

### Shieldbearing Golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shieldbearing Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/1-shieldbearing-golems.3dc959510432-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shieldbearing Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/1-shieldbearing-golems.9f63c725d135-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shieldbearing Golems, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/1-shieldbearing-golems-pack.f2aa48b5bd51-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shieldbearing Golems, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/1-shieldbearing-golems-pack.c667654b535a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shieldbearing Golems, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/1-shieldbearing-golems-plain.c40b61df7b49-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shieldbearing Golems, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/1-shieldbearing-golems-plain.4a682de0423d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while one of your Guardian golems (golems bound with a Guardian Core) is near you, a shot that hits you may be caught and sent back at the shooter instead. The golem must keep a shield in its home chest (the container you linked it to with the Crook). Each catch wears that shield down.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 6, 8` | Blocks from you within which a shield-bearing Guardian covers you at levels 1, 2 and 3. |
| `chanceByLevel` | `0.333, 0.5, 1` | Chance a shot at you is caught and sent back at levels 1, 2 and 3. 1 is every shot. |
| `playerShotChance` | `0.333` | Chance a shot from another player is caught and sent back, at every level. |
| `wearPerShot` | `1` | Durability a shield loses for each shot it returns. |
| `returnSpeed` | `1.2` | Smallest speed a returned shot flies back at. |

### Tower Shields

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tower Shields" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/2-tower-shields.51815c41dcf2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tower Shields" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/2-tower-shields.d376b64e3153-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tower Shields, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/2-tower-shields-pack.bbd3ac80542e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tower Shields, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/2-tower-shields-pack.4cd5ed7b161c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tower Shields, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/2-tower-shields-plain.12d0f71fd57c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tower Shields, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/2-tower-shields-plain.2a5f28a6cedd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Give an iron or bone golem a shield. It blocks most hits from its front, and every few seconds a Perfect Guard turns one aside and throws the attacker back.

How to use: Sneak + right-click a golem with a shield.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reductionByLevel` | `0.5, 0.7, 0.9` | Share of a frontal hit's damage the shield takes away at levels 1, 2 and 3. |
| `perfectEveryMillisByLevel` | `3000, 2500, 2000` | Milliseconds between Perfect Guards of one golem at levels 1, 2 and 3. |
| `arcDegrees` | `120` | Width in degrees of the golem's front that the shield covers. |
| `knockbackBlocks` | `3` | Blocks a Perfect Guard throws the attacker back. |
| `staggerTicks` | `40` | Ticks the attacker is slowed after a Perfect Guard. |
| `slowAmplifier` | `2` | Slowness amplifier after a Perfect Guard; 2 is Slowness III, about half speed. |
| `wearPerHit` | `1` | Durability the shield loses for each hit it blocks. |
| `repairPerHitPerLevel` | `1` | Durability Tempered Guard restores per level it holds on every blocked hit. |
| `counterShavePerLevel` | `0.1` | Share of the Perfect Guard gap each Counter Guard level takes off. |
| `counterShaveCap` | `0.4` | Most of the Perfect Guard gap Counter Guard can take off. |

### Bastion Rally

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bastion Rally" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/3-bastion-rally.c2c23ba48a8e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bastion Rally" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/3-bastion-rally.679a6c47b295-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bastion Rally, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/3-bastion-rally-pack.9bf9463dfadb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bastion Rally, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/3-bastion-rally-pack.67c210df8080-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bastion Rally, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/3-bastion-rally-plain.a95b0ebbdc41-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bastion Rally, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/3-bastion-rally-plain.6a19342e150b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Requires [Bastion Stance](/adapt/14-skill-blocking#bastion-stance-blocking-bastion-stance).

While you hold Bastion Stance, your golems come to a ring round you, take far less damage, heal and ignore knockback. When you lower your shield, the ring bashes outward.

How to use: Hold Bastion Stance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `24, 32, 48` | Blocks from you within which golems rally at levels 1, 2 and 3. |
| `reductionByLevel` | `0.4, 0.55, 0.7` | Share of damage rallied golems ignore at levels 1, 2 and 3. |
| `regenByLevel` | `2, 3, 4` | Health each rallied golem heals per second at levels 1, 2 and 3. |
| `ringTolerance` | `3` | Blocks from its formation slot within which a golem counts as in the ring and bashes. |
| `bashRadius` | `6` | Blocks from you within which the outward bash hits. |
| `bashKnockbackBlocks` | `5` | Blocks the outward bash throws what it hits. |
| `bashCooldownMillisByLevel` | `30000, 25000, 20000` | Milliseconds before the outward bash can happen again at levels 1, 2 and 3. |

## Brewing {#brewing .pt-4 .pt-md-0}

Golemancy leading Brewing makes the **Distilled Artificer**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#blocking "Shielded Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#chronos "Timeless Artificer")

### Brewmaster

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brewmaster" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/1-brewmaster.ed3d6318adb1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brewmaster" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/1-brewmaster.f4ea33340605-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brewmaster, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/1-brewmaster-pack.7c9731ff3e23-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Brewmaster, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/1-brewmaster-pack.0395fc81bc72-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brewmaster, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/1-brewmaster-plain.c49f8f1962a4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Brewmaster, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/1-brewmaster-plain.13e236053bc2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and right-click a brewing stand near your Sorter golem with a finished potion to set the stand's recipe. The Sorter then brews it from its home chest, every step from water to splash or lingering, and carries the potions home. Your Lingering Brew and Super Heated Brew apply as if you owned the stand.

How to use: Sneak + right-click a brewing stand with a potion.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `standsByLevel` | `2, 4, 8` | Most brewing stands one Sorter tends at levels 1, 2 and 3. |
| `radiusByLevel` | `4, 6, 8` | Blocks from the Sorter within which a stand is tended at levels 1, 2 and 3. |
| `setReach` | `6` | Blocks from a working Sorter within which a stand can be given its recipe. |
| `golemRadius` | `96` | Blocks from you within which Sorters tend stands. |
| `stepDelayMillis` | `1500` | Time a stand waits between two steps of the Sorter, in milliseconds. |

### Censer Walk

<div class="adapt-demo">
<video aria-label="First-person demonstration of Censer Walk" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/2-censer-walk.b221d6c460ec-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Censer Walk" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/2-censer-walk.eb8b217e5e7e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Censer Walk, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/2-censer-walk-pack.0adeb6126416-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Censer Walk, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/2-censer-walk-pack.690372d7c58f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Censer Walk, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/2-censer-walk-plain.ca55f8278af8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Censer Walk, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/2-censer-walk-plain.c4c77d6d6e9f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Splash or throw a lingering potion of yours onto one of your golems and it wears the brew as an aura. Helpful effects keep reaching you, your pets and your team near it, harmful ones keep dosing hostile mobs near it, refreshed every 3 seconds. Healing and Harming pay a quarter each refresh. Lingering Brew lengthens it, lingering potions by half again.

How to use: Throw a splash or lingering potion at your golem.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | Blocks around the golem the aura reaches at levels 1, 2 and 3. |
| `secondsByLevel` | `30, 45, 60` | Seconds a brew lasts on the golem at levels 1, 2 and 3, before duration multipliers. |
| `lingeringFactor` | `1.5` | Factor a lingering potion lengthens the aura by. |
| `maxSeconds` | `90` | Most seconds one brew can last on a golem after every multiplier. |
| `slotsByLevel` | `1, 1, 2` | Brews one golem holds at levels 1, 2 and 3; a new brew replaces the oldest. |
| `carriersByLevel` | `2, 3, 4` | Golems that carry a brew at once at levels 1, 2 and 3. |
| `pulseSeconds` | `3` | Seconds between two refreshes of the aura. |
| `instantParts` | `4` | Parts an instant brew such as Healing or Harming is split into, one paid each refresh. |
| `helpfulDoseTicks` | `80` | Ticks a refreshed helpful effect lasts. |
| `harmfulDoseTicks` | `60` | Ticks a refreshed harmful effect lasts. |
| `maxTargets` | `16` | Most creatures one refresh gives an effect to. |
| `lingerReach` | `3` | Blocks from where a lingering potion lands within which a golem soaks it. |

### Brewed Rune

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brewed Rune" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/3-brewed-rune.6d4662c50efb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brewed Rune" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/3-brewed-rune.9840cd80541b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brewed Rune, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/3-brewed-rune-pack.bdba16d99660-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Brewed Rune, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/3-brewed-rune-pack.ccc22628bc1d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brewed Rune, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/3-brewed-rune-plain.feafbcbe094b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Brewed Rune, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/3-brewed-rune-plain.a5414a9b247c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and right-click one of your golems with a drinkable potion of a helpful effect, such as Swiftness, Strength or Fire Resistance, to pour it in. The golem keeps that effect while it stays near you, and once it holds as many brews as it can, a new one replaces the oldest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `brewsByLevel` | `1, 2, 2` | Most brews one golem keeps at levels 1, 2 and 3. |
| `amplifierByLevel` | `0, 0, 1` | Effect amplifier of the brews at levels 1, 2 and 3; 0 is level I. |
| `effectTicks` | `100` | Ticks each refresh of a brew lasts. |
| `radius` | `24` | Blocks from you within which brewed golems keep their effects. |

## Chronos {#chronos .pt-4 .pt-md-0}

Golemancy leading Chronos makes the **Timeless Artificer**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#brewing "Distilled Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#crafting "Forged Artificer")

### Tick Keeper

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tick Keeper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/1-tick-keeper.51e5c076b7fa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tick Keeper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/1-tick-keeper.a6edcc1eae24-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tick Keeper, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/1-tick-keeper-pack.ccce59e51a90-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tick Keeper, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/1-tick-keeper-pack.511ac71ebff3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tick Keeper, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/1-tick-keeper-plain.dd2a9ed47556-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tick Keeper, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/1-tick-keeper-plain.76479069c9c3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Every golem in Work mode runs its node's whole work area in fast time while you are within range and active. Crops and saplings get extra random ticks, and furnaces, smokers, blast furnaces and brewing stands cook and brew faster. Where your Accelerate aura already runs a block faster, the higher speed applies. Crops it grows pay no harvest experience.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `2, 3, 4` | Tick speed of crops, saplings, furnaces, smokers, blast furnaces and brewing stands in a working golem's node area at levels 1, 2 and 3. |
| `ownerRange` | `128` | Blocks from you within which a golem's work area is sped up. |
| `idleLimitMillis` | `120000` | Milliseconds after your last block break or placement, attack, interaction, view turn, chat line or command the speed-up keeps running. |
| `ticksPerNodePerSecond` | `48` | Most blocks of one node area sped up or checked per second; a larger area is sampled. |
| `holdTicks` | `100` | Ticks a sped-up block keeps its speed before the next sample. |
| `areaMargin` | `3` | Blocks a golem may stand outside its node's area and still count as working it. |
| `nodeReach` | `24` | Blocks from a golem within which its nearest work node is found when it stands in none. |
| `cropChancePerSecond` | `0.004` | Chance per second that a crop gains a growth stage for each extra multiple of speed, on servers where blocks cannot be sped up directly. |

### Still Sentry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Still Sentry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/2-still-sentry.3829bf082e2d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Still Sentry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/2-still-sentry.8a34b0070651-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Still Sentry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/2-still-sentry-pack.4b6df59408ce-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Still Sentry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/2-still-sentry-pack.21f54727a7df-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Still Sentry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/2-still-sentry-plain.e6430737ccc0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Still Sentry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/2-still-sentry-plain.1e8fd196488a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A golem you tell to hold, or a Guardian working a Guard Node, projects a still field. Hostile mobs inside move and attack slower, and their shots lose most of their speed and drop. Bosses are slowed 15 percent and enemy players get Slowness I; boss shots fly on untouched.

How to use: Tell a golem to hold, or set a Guardian to work a Guard Node.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `5, 6, 8` | Radius of a golem's field in blocks at levels 1, 2 and 3. |
| `slowByLevel` | `0.4, 0.55, 0.7` | Share of a hostile mob's speed and attack rate the field takes at levels 1, 2 and 3. |
| `golemsByLevel` | `2, 3, 4` | Most golems that project a field at once at levels 1, 2 and 3. |
| `projectileDamp` | `0.9` | Share of a hostile shot's speed the field takes when it enters. |
| `dropTicks` | `20` | Ticks after entering the field before a stalled shot drops. |
| `stallMillis` | `5000` | Milliseconds a stalled shot is left alone before the field may stall it again. |
| `ownerRange` | `48` | Blocks from you within which a golem projects its field. |
| `guardNodeReach` | `24` | Blocks from a working Guardian within which one of your Guard Nodes lets it project a field. |
| `bossSlow` | `0.15` | Share of speed and attack rate the field takes from boss creatures. |
| `bossTypes` | `"minecraft:wither", "minecraft:warden", "minecraft:ender_dragon", "minecraft:elder_guardian"` | Creature types treated as bosses by the field. |
| `bossProjectiles` | `"minecraft:wither_skull", "minecraft:dragon_fireball"` | Projectile types the field never touches, the shots of bosses. |
| `playerSlowAmplifier` | `0` | Slowness level enemy players inside the field get, 0 for Slowness I. |
| `refreshTicks` | `12` | Ticks a slow lasts before the field refreshes it. |

### Iron Debt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/3-iron-debt.39ae35856e9c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/3-iron-debt.05a06cea41e4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Iron Debt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/3-iron-debt-pack.e35b8ac52d91-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Iron Debt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/3-iron-debt-pack.a8af09cd43b6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Iron Debt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/3-iron-debt-plain.ebcdbdc28d55-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Iron Debt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/3-iron-debt-plain.802f533fa521-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Borrowed Time](/adapt/16-skill-chronos#borrowed-time-chronos-borrowed-time).

While Borrowed Time is holding damage back, your nearest golem is charged part of every repayment pulse instead of you. A golem never drops below a floor of its health this way, and what it cannot take comes back to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of each repayment pulse charged to the golem at levels 1, 2 and 3. |
| `radiusByLevel` | `12, 16, 20` | Blocks from you within which a golem pays at levels 1, 2 and 3. |
| `floorFraction` | `0.2` | Share of its maximum health a golem always keeps. |

## Crafting {#crafting .pt-4 .pt-md-0}

Golemancy leading Crafting makes the **Forged Artificer**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#chronos "Timeless Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#discovery "Wayfaring Artificer")

### Assembly Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Assembly Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/1-assembly-golem.6be4f7d1bf6f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Assembly Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/1-assembly-golem.b84335bb51a5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Assembly Golem, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/1-assembly-golem-pack.6ec04a820b5e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Assembly Golem, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/1-assembly-golem-pack.28a2ce0db1b5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Assembly Golem, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/1-assembly-golem-plain.c9b1929d22e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Assembly Golem, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/1-assembly-golem-plain.790c3547c003-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Frame an item on a crafting table near your Sorter or Gatherer and it crafts that item from its home chest, making the parts it needs on the way.

How to use: Put an item in an item frame on a crafting table.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `craftMillisByLevel` | `2000, 1000, 500` | Milliseconds between two crafts at one table at levels 1, 2 and 3. |
| `depthByLevel` | `0, 2, 3` | Steps of parts the golem crafts on the way to the framed item at levels 1, 2 and 3; 0 crafts only the item itself. |
| `tablesByLevel` | `1, 1, 3` | Most framed tables one golem runs at levels 1, 2 and 3. |
| `tableRadius` | `4` | Blocks from the golem's home chest a framed table may stand. |
| `planBudget` | `256` | Most recipes the planner tries for one craft. |

### Scrap Hands

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scrap Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/2-scrap-hands.93d1db02c00b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Scrap Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/2-scrap-hands.2b9a55a57d1e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Scrap Hands, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/2-scrap-hands-pack.e737c8f0a3c0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Scrap Hands, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/2-scrap-hands-pack.a4312dcc45d2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Scrap Hands, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/2-scrap-hands-plain.2ad56c5bad86-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Scrap Hands, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/2-scrap-hands-plain.310f4eaf6e81-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your golems' punches tear weapons and armor off mobs. Disarmed archers must close in, bareheaded undead burn in daylight, and torn gear salvages into its main crafting material.

This ability is passive.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.2, 0.3, 0.4` | Chance a golem's punch tears off a piece at levels 1, 2 and 3. |
| `forcedHit` | `3` | Punches on one mob within the window that always tear a piece. |
| `hitWindowMillis` | `10000` | Milliseconds a mob's punch count lasts after its last punch. |
| `salvageByLevel` | `0.5, 0.75, 1` | Share of Deconstruction's salvage a torn piece drops at levels 1, 2 and 3. |
| `weaponOrder` | `"bow", "crossbow", "trident", "_sword", "_axe"` | Held items torn first: an item id path, or a suffix starting with an underscore. |
| `keepWeaponTypes` | `"piglin_brute"` | Mob kinds whose held weapon is part of what they are and is never torn. |

### Powder Gallery

<div class="adapt-demo">
<video aria-label="First-person demonstration of Powder Gallery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/3-powder-gallery.c2a8cfc65b57-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Powder Gallery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/3-powder-gallery.b88585370c03-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Powder Gallery, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/3-powder-gallery-pack.1a7eb3151a35-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Powder Gallery, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/3-powder-gallery-pack.5805dc105034-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Powder Gallery, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/3-powder-gallery-plain.16b7b07aba97-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Powder Gallery, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/3-powder-gallery-plain.61da8f5a930a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Iron and copper golems carrying firework rockets fire them at the mobs you are fighting, with extra damage. Rockets you craft can roll a masterwork extra star.

How to use: Give your golem starred rockets.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `intervalTicksByLevel` | `60, 50, 40` | Ticks between two rockets from one golem at levels 1, 2 and 3. |
| `fireMultiplierByLevel` | `1, 1.25, 1.5` | Factor on a rocket's own blast damage at levels 1, 2 and 3. |
| `gunnersByLevel` | `2, 3, 4` | Most golems firing at once at levels 1, 2 and 3. |
| `minRange` | `6` | Nearest a target may be to the golem, in blocks. |
| `maxRange` | `24` | Farthest a target may be from the golem, in blocks. |
| `ammoChestReach` | `16` | Blocks from the golem its home chest may stand to supply rockets. |
| `fightMillis` | `8000` | Milliseconds after a hit dealt or taken that a mob still counts as fought. |
| `shotSpeed` | `1.6` | Blocks per tick the rocket leaves the golem at. |
| `masterworkStarDamage` | `2` | Blast damage one extra star adds, as vanilla gives each star, before the level factor. |
| `shotLifeMillis` | `4000` | Milliseconds a fired rocket's blast still counts as the golem's. |

## Discovery {#discovery .pt-4 .pt-md-0}

Golemancy leading Discovery makes the **Wayfaring Artificer**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#crafting "Forged Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#enchanting "Runic Artificer")

### Pathfinder

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pathfinder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/1-pathfinder.4d1127e0796e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pathfinder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/1-pathfinder.685dc4d01679-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pathfinder, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/1-pathfinder-pack.167c706c2225-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pathfinder, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/1-pathfinder-pack.b53e7f6c7ea2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pathfinder, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/1-pathfinder-plain.3edea197f224-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pathfinder, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/1-pathfinder-plain.9c426444b4b3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3. Requires [Insight](/adapt/18-skill-discovery#insight-discovery-insight), [Keen Eye](/adapt/18-skill-discovery#keen-eye-discovery-keen-eye) and [Sixth Sense](/adapt/18-skill-discovery#sixth-sense-discovery-sixth-sense).

Send Sic at a far block and the spot is surveyed at once: every creature there glows for you with its Insight readout, spawners and unopened loot are outlined, and the nearest structure is named with its direction. Your nearest following golem then runs out at Speed II and holds the spot as a lookout, refreshing the survey around itself until you walk back to it. Players are never shown.

How to use: Send Sic while looking at a block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `64, 96, 128` | Blocks away the target block may be at levels 1, 2 and 3. Sic's own range limits it further. |
| `surveyRadiusByLevel` | `16, 24, 32` | Blocks around the target the survey covers at levels 1, 2 and 3. |
| `surveySeconds` | `20` | Seconds each outline and readout stays up. |
| `structureRadius` | `48` | Blocks around the target within which the nearest structure is named. |
| `maxMobs` | `48` | Most creatures marked by one survey. |
| `maxBlocks` | `32` | Most blocks outlined by one survey. |
| `spreadTicks` | `10` | Ticks the outlines of one survey are spread over. |
| `golemRadius` | `32` | Blocks from you within which a following golem answers. |
| `lookoutSeconds` | `60` | Seconds the lookout holds the spot. |
| `refreshTicks` | `40` | Ticks between the lookout's refreshes of the survey around itself. |
| `refreshOverlapTicks` | `10` | Extra ticks a refreshed outline outlasts the next refresh, so none flickers off. |
| `speedAmplifier` | `1` | Speed amplifier of the golem's run to the spot; 1 is Speed II. |
| `walkSpeed` | `1.2` | Path speed multiplier of the golem's run. |
| `arriveRadius` | `3` | Blocks from the spot within which the golem counts as arrived. |
| `recallRadius` | `8` | Blocks from the lookout within which you call it back by walking up. |
| `ringRadiusCap` | `12` | Widest ring of the survey cue, in blocks. |

### Hoarded Grit

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hoarded Grit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/2-hoarded-grit.140c835200a1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hoarded Grit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/2-hoarded-grit.f6027361353a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hoarded Grit, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/2-hoarded-grit-pack.3e411fd0be45-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hoarded Grit, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/2-hoarded-grit-pack.39dff54ef396-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hoarded Grit, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/2-hoarded-grit-plain.d585925b9c24-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hoarded Grit, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/2-hoarded-grit-plain.2bd20a7d2d83-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Requires [Experimental Resistance](/adapt/18-skill-discovery#experimental-resistance-discovery-xp-resist).

Experimental Resistance pays from the essence stored in your golems instead of your levels, nearest golem first, and removes more of the hit. With no essence left it spends levels as usual. Against players the cut is halved.

This ability is passive.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `essencePerLevelByLevel` | `20, 16, 12` | Essence taken from your golems for each level Experimental Resistance would cost, at levels 1, 2 and 3. |
| `floorReductionByLevel` | `0.45, 0.55, 0.65` | Least share of the hit a save paid this way removes at levels 1, 2 and 3. 0.45 is 45%. |
| `saveCooldownMillisByLevel` | `10000, 8000, 6000` | Wait before the next save while essence pays, at levels 1, 2 and 3, in milliseconds. |
| `playerFactor` | `0.5` | Share of the cut that stays when the hit came from another player. |

### Watchful Frames

<div class="adapt-demo">
<video aria-label="First-person demonstration of Watchful Frames" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/3-watchful-frames.aede5dcc3d5c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Watchful Frames" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/3-watchful-frames.5495ca9771df-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Watchful Frames, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/3-watchful-frames-pack.bbebf44305f2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Watchful Frames, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/3-watchful-frames-pack.d62e971b9fe7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Watchful Frames, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/3-watchful-frames-plain.60641630ec5e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Watchful Frames, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/3-watchful-frames-plain.0f50f0cecfdb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Insight](/adapt/18-skill-discovery#insight-discovery-insight).

A hostile creature that targets you from out of sight, or one of a species you have studied, is outlined through walls with its Insight readout, and your nearest following or guarding golem goes for it. Golems shove creepers that close in, and at level 3 creeper blasts near you hurt less.

This ability is passive.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `16, 20, 24` | Blocks from you within which a following or guarding golem answers at levels 1, 2 and 3. |
| `glowSeconds` | `6` | Seconds the creature stays outlined with its readout. |
| `maxRange` | `48` | Blocks from you within which a creature that targets you from out of sight counts. |
| `studiedRange` | `32` | Blocks from you within which a studied species counts even in plain view. |
| `viewConeDegrees` | `70` | Half angle of your view in degrees; a creature outside it counts as out of sight. |
| `perMobMillis` | `10000` | Wait before the same creature is flagged again, in milliseconds. |
| `holdMillis` | `8000` | How long the golem keeps the creature as its target, in milliseconds. |
| `speedTicks` | `60` | Ticks the golem's Speed effect lasts. |
| `speedAmplifier` | `1` | Speed amplifier of the golem's charge; 1 is Speed II. |
| `trackRadius` | `12` | Blocks from you within which a creeper that targeted you stays watched. |
| `shoveTrigger` | `4` | Blocks from you at which a golem shoves a watched creeper. |
| `golemShoveRadius` | `8` | Blocks from the creeper within which a golem can shove it. |
| `shoveDistance` | `4` | Blocks a shove throws the creeper. |
| `shoveAirTicks` | `12` | Ticks a shoved creeper is expected to stay in the air, which sets its speed. |
| `shoveLift` | `0.42` | Upward speed of a shove. |
| `shoveGapMillis` | `2000` | Wait before the same creeper is shoved again, in milliseconds. |
| `creeperReductionLevel` | `3` | Level from which creeper blasts hurt you less. |
| `creeperReduction` | `0.5` | Share of a creeper blast taken off, from 0 to 1. |
| `blastRadius` | `6` | Blocks from you within which a creeper blast is softened. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Golemancy leading Enchanting makes the **Runic Artificer**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#discovery "Wayfaring Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#excavation "Earthen Artificer")

### Essence Shelves

<div class="adapt-demo">
<video aria-label="First-person demonstration of Essence Shelves" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/1-essence-shelves.1470a106f744-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Essence Shelves" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/1-essence-shelves.ee37d9ee19e8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Essence Shelves, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/1-essence-shelves-pack.fa667e66888e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Essence Shelves, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/1-essence-shelves-pack.7cdd6604b199-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Essence Shelves, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/1-essence-shelves-plain.300cc743e2fe-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Essence Shelves, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/1-essence-shelves-plain.928c419b5f16-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you use an enchanting table, the essence (stored experience) your Gatherer golems (golems that pick up drops and deliver them) near it hold counts as extra bookshelves, up to a cap, raising the table's offers. The essence is not used up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `essencePerPowerByLevel` | `2, 2, 1` | Essence levels a golem needs for one point of table power at levels 1, 2 and 3. |
| `maxPowerByLevel` | `8, 12, 15` | Most table power golems give at levels 1, 2 and 3. |
| `radius` | `8` | Blocks from the table within which Gatherers count. |

### Bookbound Runes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bookbound Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/2-bookbound-runes.f0de9bb5f5fb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bookbound Runes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/2-bookbound-runes-pack.a053b9c16047-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bookbound Runes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/2-bookbound-runes-plain.ef87d051b7b5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Hold a single rune in your main hand and an enchanted book in your off hand, then sneak and right-click to use up the book and raise the rune's tier. The book needs an enchantment of at least a set level, and a top-tier rune cannot go higher.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `tiersByLevel` | `1, 1, 2` | Tiers a rune rises at levels 1, 2 and 3. |
| `bookLevelByLevel` | `2, 1, 1` | Lowest enchantment level the book must hold at levels 1, 2 and 3. |

### Orb Collector

<div class="adapt-demo">
<video aria-label="First-person demonstration of Orb Collector" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/3-orb-collector.7cbba2a44703-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Orb Collector" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/3-orb-collector.a2d5b35c88b2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Orb Collector, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/3-orb-collector-pack.2a5271481ef9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Orb Collector, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/3-orb-collector-pack.4470201fbd5c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Orb Collector, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/3-orb-collector-plain.5ef909d53586-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Orb Collector, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/3-orb-collector-plain.163882445dbd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: every second, your Gatherer golems (golems that pick up drops and deliver them) soak up the experience orbs around them, up to a cap, and give you that experience when you come close to them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 8, 10` | Blocks around a Gatherer it collects orbs from at levels 1, 2 and 3. |
| `capacityByLevel` | `100, 250, 500` | Most experience one Gatherer holds at levels 1, 2 and 3. |
| `handOffRadius` | `4` | Blocks from a Gatherer at which it hands you what it holds. |
| `reach` | `96` | Blocks from you within which Gatherers collect orbs. |

## Excavation {#excavation .pt-4 .pt-md-0}

Golemancy leading Excavation makes the **Earthen Artificer**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#enchanting "Runic Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#herbalism "Verdant Artificer")

### Digger Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Digger Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/1-digger-golem.b27a5a971a36-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Digger Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/1-digger-golem.2adc344a9e90-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Digger Golem, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/1-digger-golem-pack.3a160395957a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Digger Golem, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/1-digger-golem-pack.198e1d5fc6f7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Digger Golem, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/1-digger-golem-plain.9a89fa414472-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Digger Golem, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/1-digger-golem-plain.620b4e57bddc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a Breaker golem mines the blocks a Breaker Node lists. When one with a shovel in its home chest breaks a block, it also digs a few blocks of soft ground (dirt, sand, gravel and similar) around it. It puts them in its home chest. With Gravekeeper, sand and gravel it digs can turn up treasure.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spreadByLevel` | `3, 5, 9` | Soft blocks dug around each break at levels 1, 2 and 3. |
| `treasureShareByLevel` | `0.5, 0.75, 1` | Share of your Treasure Hunter chance the golem rolls at levels 1, 2 and 3. |

### Golem Stomp

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Stomp" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/2-golem-stomp.13674f065fe7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Stomp" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/2-golem-stomp.64dee87c61ac-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Golem Stomp, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/2-golem-stomp-pack.861d2b0a5765-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Golem Stomp, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/2-golem-stomp-pack.11bd4f79bd3e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Golem Stomp, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/2-golem-stomp-plain.b5271c5dd8e6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Golem Stomp, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/2-golem-stomp-plain.5aa3aec11b5a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot.

Passive: when one of your iron golems punches a mob, the mob is knocked up into the air and gets Slowness for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slowMillisByLevel` | `1500, 2500, 4000` | How long the slammed mob is slowed at levels 1, 2 and 3, in milliseconds. |
| `golemCooldownMillisByLevel` | `6500, 5000, 3500` | Time each golem waits between two stomps at levels 1, 2 and 3, in milliseconds. |
| `lift` | `0.6` | Upward speed given to the slammed mob. |
| `slowAmplifier` | `1` | Slowness amplifier; 0 is Slowness I. |

### Sinkhole Retreat

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sinkhole Retreat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/3-sinkhole-retreat.a6db302ed770-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sinkhole Retreat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/3-sinkhole-retreat.780ed2f3c0a5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sinkhole Retreat, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/3-sinkhole-retreat-pack.d49caf2bcfe3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sinkhole Retreat, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/3-sinkhole-retreat-pack.3053f2602346-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sinkhole Retreat, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/3-sinkhole-retreat-plain.cdbadf44797c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sinkhole Retreat, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/3-sinkhole-retreat-plain.3777b99a26e0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot.

Passive: when a hit leaves one of your golems low on health while it stands on dirt, sand, gravel, clay, mud, snow or similar soft ground, it sinks into the ground, cannot be hurt and heals for a few seconds, then climbs back out. Each golem can do this only once in a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `buriedMillisByLevel` | `8000, 6000, 5000` | How long the golem stays buried at levels 1, 2 and 3, in milliseconds. |
| `healPerSecondByLevel` | `2, 3, 4` | Health the buried golem heals each second at levels 1, 2 and 3. |
| `lowHealthShare` | `0.25` | Share of its maximum health below which a hit sends the golem under. |
| `golemCooldownMillis` | `60000` | Time each golem waits before it can burrow again, in milliseconds. |
| `depth` | `1.5` | Blocks below the surface the golem sinks. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Golemancy leading Herbalism makes the **Verdant Artificer**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#excavation "Earthen Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#hunter "Feral Artificer")

### Green Hands

<div class="adapt-demo">
<video aria-label="First-person demonstration of Green Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/1-green-hands.e2eee8b3af6c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Green Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/1-green-hands.9a786ed1b6ed-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Green Hands, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/1-green-hands-pack.94ab979d38a2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Green Hands, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/1-green-hands-pack.787286b16d3d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Green Hands, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/1-green-hands-plain.2a8abca34a2f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Green Hands, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/1-green-hands-plain.d11851507b92-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with Wildgrowth, your Harvester golems (golems that harvest and replant crops) in Work mode carry part of your growth aura, so crops around them grow faster. From level 2, when a Harvester's home chest holds a big stock of one kind of seed, the spare seeds slowly turn into bone meal.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Growth Aura a working Harvester carries at levels 1, 2 and 3. |
| `growChancePerAuraLevel` | `0.06` | Chance per Growth Aura level that a sampled crop grows a stage. |
| `auraRadius` | `4` | Blocks around the Harvester the aura reaches. |
| `samplesPerGolem` | `6` | Blocks sampled around each Harvester per pulse. |
| `compostLevel` | `2` | Level from which spare seeds are composted. |
| `seedReserve` | `64` | Seeds of a kind always kept in the chest for replanting. |
| `seedsPerBoneMeal` | `8` | Spare seeds turned into one bone meal. |
| `maxGolems` | `8` | Most Harvesters that carry the aura at once. |
| `radius` | `96` | Blocks from you within which Harvesters carry the aura. |

### Sowing Golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sowing Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/2-sowing-golems.664283fd6aac-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sowing Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/2-sowing-golems.d1c6c040fcc7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sowing Golems, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/2-sowing-golems-pack.6b2f8a497f17-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sowing Golems, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/2-sowing-golems-pack.6b1954a7dc2e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sowing Golems, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/2-sowing-golems-plain.c87f9fee3eb9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sowing Golems, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/2-sowing-golems-plain.39a9893bbc92-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: after each job a Harvester golem (a golem that harvests and replants crops) finishes, it plants the empty farmland near that spot with wheat seeds, carrots, potatoes or beetroot seeds from its home chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `tilesByLevel` | `8, 12, 16` | Most farmland tiles planted after each task at levels 1, 2 and 3. |
| `reach` | `4` | Blocks around the worked crop searched for empty farmland. |

### Mossy Frame

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mossy Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/3-mossy-frame.2fd493e33812-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mossy Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/3-mossy-frame.de20728add32-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mossy Frame, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/3-mossy-frame-pack.c2030909e07b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Mossy Frame, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/3-mossy-frame-pack.69ea6eb76e91-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mossy Frame, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/3-mossy-frame-plain.fce47c4157de-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Mossy Frame, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/3-mossy-frame-plain.edb42c52d9a1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your hurt golems standing on grass, moss, mycelium, podzol or rooted dirt heal a little every few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `2, 3, 5` | Health each rooted golem heals every five seconds at levels 1, 2 and 3. |
| `radius` | `48` | Blocks from you within which your golems are checked. |
| `maxGolems` | `16` | Most golems healed in one pulse. |

## Hunter {#hunter .pt-4 .pt-md-0}

Golemancy leading Hunter makes the **Feral Artificer**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#herbalism "Verdant Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#kinetics "Kinetic Artificer")

### Trail Golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trail Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/1-trail-golems.59e5af32a64c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Trail Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/1-trail-golems.d732021c6523-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trail Golems, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/1-trail-golems-pack.1b2c0a38fcf8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Trail Golems, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/1-trail-golems-pack.dc898fe08374-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trail Golems, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/1-trail-golems-plain.a75bd5088fe4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Trail Golems, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/1-trail-golems-plain.ff0aa9ff2633-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Blood Trail](/adapt/22-skill-hunter#blood-trail-hunter-blood-trail).

Passive: with Stalker's Trail, when your hit leaves a mob badly wounded, your nearest Guardian golems (golems bound with a Guardian Core) drop what they are doing and chase and attack it for several seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `12, 18, 24` | Blocks from you within which Guardians join the chase at levels 1, 2 and 3. |
| `golemsByLevel` | `2, 4, 64` | Most Guardians sent after one wounded mob at levels 1, 2 and 3. |
| `woundShare` | `0.5` | Share of its health left at which a mob counts as wounded into a trail. |
| `chaseMillis` | `10000` | How long Guardians follow the trail before they return, in milliseconds. |

### Clean Cull

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clean Cull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/2-clean-cull.cb5eab945ee9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Clean Cull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/2-clean-cull.425d7daca1fd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Clean Cull, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/2-clean-cull-pack.dfdb2f905ccb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Clean Cull, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/2-clean-cull-pack.6c19f9bd327e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Clean Cull, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/2-clean-cull-plain.81aca23af06a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Clean Cull, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/2-clean-cull-plain.64f7c937790a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Trophy Skinner](/adapt/22-skill-hunter#trophy-skinner-hunter-trophy-skinner).

Passive: with Stalker's Trail, animals your Rancher golems (golems that tend animals at a Pasture Node) cull can drop bonus trophy items, leather for most animals, and sometimes a few bones.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.75, 0.9, 1` | Share of your Trophy Skinner chances a cull rolls at levels 1, 2 and 3. |

### Giant Killers

<div class="adapt-demo">
<video aria-label="First-person demonstration of Giant Killers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/3-giant-killers.e9a018d92410-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Giant Killers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/3-giant-killers.c65293608a65-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Giant Killers, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/3-giant-killers-pack.f33d19e3367f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Giant Killers, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/3-giant-killers-pack.03bb8558b13c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Giant Killers, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/3-giant-killers-plain.2089f513a2ee-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Giant Killers, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/3-giant-killers-plain.65621d97332e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Big Game Hunter](/adapt/22-skill-hunter#big-game-hunter-hunter-big-game).

Passive: your golems' hits and shots deal bonus damage to ravagers, iron golems, wardens, elder guardians and bosses. The bonus is a share of the big game damage bonus your Apex Predator level gives.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.75, 1, 1.25` | Share of your Big Game Hunter damage bonus your golems deal, at levels 1, 2 and 3. 1 is all of it. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Golemancy leading Kinetics makes the **Kinetic Artificer**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#hunter "Feral Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#nether "Infernal Artificer")

### Golem Springboard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Springboard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/1-golem-springboard.3923431668d5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Springboard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/1-golem-springboard.2791aa68de76-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Golem Springboard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/1-golem-springboard-pack.66ffba0790b5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Golem Springboard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/1-golem-springboard-pack.1f92d14535b5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Golem Springboard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/1-golem-springboard-plain.170ba8133508-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Golem Springboard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/1-golem-springboard-plain.bff9984f9429-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your own golem counts as a slime block for you: land on it or right beside it to bounce back up with no fall damage. A mace smash from that bounce counts the arc as fall.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bounceByLevel` | `1.5, 2, 2.5` | Bounce height as a multiple of the fall at levels 1, 2 and 3. |
| `arcByLevel` | `0.5, 0.75, 1` | Share of the bounce height a mace smash counts as fall at levels 1, 2 and 3. |
| `maxBounceHeight` | `24` | Highest bounce, in blocks. |
| `maxBounceSpeed` | `2.2` | Highest upward speed a bounce gives. |
| `gravity` | `0.08` | Downward speed gained per tick in a fall, used to turn a height into a launch speed. |
| `arcMillis` | `4000` | How long after a bounce a mace smash still counts the arc, in milliseconds. |
| `smashFall` | `1.5` | Fall distance from which a smash counts as a mace smash. |
| `searchRadius` | `4` | Blocks around you searched for your golem. |
| `topMargin` | `0.6` | How far over the golem's head or under its feet your feet may be, in blocks. |
| `edgeMargin` | `1.5` | How far past the golem's edge a landing still counts, in blocks. |

### Ground Pound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ground Pound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/2-ground-pound.3c4cee316ad2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ground Pound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/2-ground-pound.4399320ba6b4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ground Pound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/2-ground-pound-pack.8549123100c4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ground Pound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/2-ground-pound-pack.7c3e82dbdf2d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ground Pound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/2-ground-pound-plain.c65511304fd7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ground Pound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/2-ground-pound-plain.581fbc8b2686-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot.

Passive: when one of your iron golems punches a mob, that mob and a few mobs right next to it are thrown away from you. Players, pets and golems are never thrown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `2, 3, 4` | About how far a punched mob is thrown at levels 1, 2 and 3, in blocks. |
| `golemCooldownMillisByLevel` | `5000, 3500, 2500` | Time each golem waits between two throwing punches at levels 1, 2 and 3, in milliseconds. |
| `speedPerBlock` | `0.16` | Sideways speed given per block of throw. |
| `lift` | `0.35` | Upward speed given to each thrown mob. |
| `packRadius` | `2.5` | Blocks around the punched mob within which its pack is thrown too. |
| `maxNeighbours` | `3` | Most other mobs thrown with the punched one. |

### Pocket Rider

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Rider" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/3-pocket-rider.8a14e774a98b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pocket Rider" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/3-pocket-rider.a938156d1e42-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pocket Rider, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/3-pocket-rider-pack.f61d92607069-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pocket Rider, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/3-pocket-rider-pack.6b0554c99c46-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pocket Rider, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/3-pocket-rider-plain.118d467cca2e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pocket Rider, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/3-pocket-rider-plain.3f19313a00c1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While Mass Shift has you in Pocket form (shrunk: sneak, look down and press swap hands), right-click one of your copper golems to ride it. It keeps working and moves faster while you ride.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `0.2, 0.35, 0.5` | Extra speed share your copper golem gets with you aboard at levels 1, 2 and 3. |
| `pocketScale` | `0.75` | Largest size at which you count as in Pocket form, as your scale. |
| `steerSpeed` | `0.2` | Walking speed of the golem you steer, in blocks per tick before its speed share. |
| `hop` | `0.42` | Upward speed of the golem's hop when you press the rider key. |

## Nether {#nether .pt-4 .pt-md-0}

Golemancy leading Nether makes the **Infernal Artificer**. [Swap lead to Nether](/adapt/mutation-abilities/nether#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#kinetics "Kinetic Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#pickaxes "Deep Artificer")

### Golem Barterer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Barterer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/1-golem-barterer.0b169d2e1ef4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Barterer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/1-golem-barterer.7ebecea8d0d6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Golem Barterer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/1-golem-barterer-pack.03a05949f16c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Golem Barterer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/1-golem-barterer-pack.d2ec7e4d5f0d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Golem Barterer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/1-golem-barterer-plain.efe922ac375a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Golem Barterer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/1-golem-barterer-plain.b24d277d50fd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each of your golems with gold ingots in its home chest drops one at the feet of a piglin near it now and then. The piglin barters with it as if you had thrown it, so Piglin Broker counts the trade as yours.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `tossMillisByLevel` | `8000, 5000, 3000` | Time each golem waits between two tosses at levels 1, 2 and 3, in milliseconds. |
| `piglinsByLevel` | `1, 2, 3` | Most piglins one golem tosses to at a time at levels 1, 2 and 3. |
| `piglinRadius` | `8` | Blocks around the golem it looks for piglins. |
| `radius` | `96` | Blocks from you within which golems barter. |

### Basalt Breakers

<div class="adapt-demo">
<video aria-label="First-person demonstration of Basalt Breakers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/2-basalt-breakers.1c42b8a84f85-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Basalt Breakers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/2-basalt-breakers.68c1f0a756cb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Basalt Breakers, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/2-basalt-breakers-pack.563537081ce8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Basalt Breakers, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/2-basalt-breakers-pack.41931373a4af-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Basalt Breakers, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/2-basalt-breakers-plain.ec36b534f1ba-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Basalt Breakers, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/2-basalt-breakers-plain.2d8ae10a0f48-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your Breaker golems (golems that mine the blocks a Breaker Node lists) clear basalt, blackstone and netherrack faster. Each block one breaks builds toward a bonus break, which instantly takes the nearest of those rocks its node lists, if one is close to the golem.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fasterByLevel` | `0.25, 0.5, 0.75` | How much faster Breakers clear Nether rock at levels 1, 2 and 3: each block they break there banks this share of one more basalt, blackstone or netherrack break. 0.25 is 25% faster. |
| `reach` | `3` | How far from the golem a banked break reaches, in blocks. |

### Ghast Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ghast Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/3-ghast-guard.0a64700bc7f2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ghast Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/3-ghast-guard.54e5f878d1d1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ghast Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/3-ghast-guard-pack.709902c86781-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ghast Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/3-ghast-guard-pack.f6b5e322e3ba-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ghast Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/3-ghast-guard-plain.52a0795beefa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ghast Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/3-ghast-guard-plain.ca5b2711cc4d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot.

Passive: when a ghast's fireball is about to hit you while one of your Guardian golems (golems bound with a Guardian Core) is near you, the golem knocks it back toward the ghast and the hit never lands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | Blocks from you within which a Guardian knocks fireballs back at levels 1, 2 and 3. |
| `golemCooldownMillisByLevel` | `7000, 5000, 3000` | Time each Guardian waits between two knocks at levels 1, 2 and 3, in milliseconds. |
| `returnSpeed` | `1.2` | Speed of a knocked back fireball. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Golemancy leading Pickaxes makes the **Deep Artificer**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#nether "Infernal Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#ranged "Far-Sighted Artificer")

### Miner's Core

<div class="adapt-demo">
<video aria-label="First-person demonstration of Miner's Core" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/1-miners-core.39fa41522fd4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Miner&#x27;s Core" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/1-miners-core.b74c44b2aabb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Miner's Core, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/1-miners-core-pack.b93cad502da5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Miner&#x27;s Core, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/1-miners-core-pack.5090d376a1ee-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Miner's Core, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/1-miners-core-plain.1b97df09e918-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Miner&#x27;s Core, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/1-miners-core-plain.e85c94c5fdb3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a Breaker golem with a pickaxe in its home chest breaks a block, it also mines the ore connected to that block and puts it in its home chest, wearing that pickaxe down. From level 2 iron, gold and copper come out as ingots, and from level 3 the pickaxe never breaks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `veinByLevel` | `8, 16, 24` | Most connected ore blocks mined after each break at levels 1, 2 and 3. |
| `smeltLevel` | `2` | Level from which iron, gold and copper come out smelted. |
| `durabilityFloorLevel` | `3` | Level from which the golem's pickaxe never drops below 1 durability. |

### Golem Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/2-golem-survey.8077b3f67012-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/2-golem-survey.8d6b36d915f8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Golem Survey, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/2-golem-survey-pack.e590d117eaa1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Golem Survey, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/2-golem-survey-pack.0be4ded8038b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Golem Survey, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/2-golem-survey-plain.e4598bf44f40-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Golem Survey, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/2-golem-survey-plain.aafbd3249935-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot.

Passive: when a Breaker golem (a golem that mines the blocks a Breaker Node lists) breaks a block, the ore around the golem gets an outline you can see through blocks for a while, as Quarry Sense shows you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 9, 12` | Blocks around the golem the scan reaches at levels 1, 2 and 3; half of it up and down. |
| `glowMillisByLevel` | `15000, 25000, 35000` | How long found ore glows at levels 1, 2 and 3, in milliseconds. |
| `golemCooldownMillisByLevel` | `35000, 25000, 18000` | Time each golem waits between two scans at levels 1, 2 and 3, in milliseconds. |
| `maxChecked` | `8000` | Most blocks one scan looks at. |
| `maxShown` | `24` | Most ore blocks one scan shows. |

### Tempered Frames

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tempered Frames" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/3-tempered-frames.1edf4f042658-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tempered Frames" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/3-tempered-frames.dbaf0e0d4e16-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tempered Frames, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/3-tempered-frames-pack.53d066f3956a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tempered Frames, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/3-tempered-frames-pack.5b6d98b39874-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tempered Frames, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/3-tempered-frames-plain.1c7c7bf21fe8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tempered Frames, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/3-tempered-frames-plain.0516a7d312d5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each block a Breaker golem (a golem with a Breaker Core, which mines what a Breaker Node lists) breaks adds a stack, up to a cap, and gives it Resistance that grows stronger with more stacks. Its stacks are lost after a few seconds without a break.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxStacksByLevel` | `3, 4, 5` | Most Stone Skin stacks one golem builds at levels 1, 2 and 3. |
| `decayMillis` | `10000` | Time without a break after which a golem's stacks are lost, in milliseconds. |
| `stacksPerAmplifier` | `2` | Stacks needed for each Resistance level above the first. |
| `maxAmplifier` | `1` | Highest Resistance amplifier; 1 is Resistance II. |

## Ranged {#ranged .pt-4 .pt-md-0}

Golemancy leading Ranged makes the **Far-Sighted Artificer**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#pickaxes "Deep Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#rift "Rifted Artificer")

### Archer Golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Archer Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/1-archer-golems.44e313fedbbd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Archer Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/1-archer-golems.8642f9400751-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Archer Golems, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/1-archer-golems-pack.fb48ee246976-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Archer Golems, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/1-archer-golems-pack.0947b958fbfe-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Archer Golems, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/1-archer-golems-plain.aab080105e63-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Archer Golems, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/1-archer-golems-plain.ccbe68e344aa-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: every few seconds your iron golems and Guardian golems near you shoot the nearest hostile mob they can see, each shot using one arrow from your inventory. With Stormshot the shots hit harder and pass through hostile mobs behind the target, and Arrow Recovery sometimes gives the arrow back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `1, 2, 3` | Most golems that shoot in one volley at levels 1, 2 and 3. |
| `rangeByLevel` | `8, 12, 16` | Blocks from each golem it shoots at, at levels 1, 2 and 3. |
| `shotMillisByLevel` | `3000, 2500, 2000` | Time between two volleys at levels 1, 2 and 3, in milliseconds. |
| `escortRadius` | `24` | Blocks from you within which golems join a volley. |
| `arrowDamage` | `4` | Damage of one golem arrow before Force Shot. |
| `forceBonusPerLevel` | `0.15` | Extra damage share per level of Force Shot you have. |
| `maxPierced` | `3` | Most extra mobs one arrow passes through with Arrow Piercing. |
| `pierceReach` | `3` | Blocks past the target a pierced mob can stand. |
| `recoveryChancePerLevel` | `0.15` | Chance per level of Arrow Recovery that a spent arrow comes back to you. |
| `maxScanned` | `48` | Most nearby entities a golem looks through for a target. |

### Pinning Snow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pinning Snow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/2-pinning-snow.9e18166cb1e3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pinning Snow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/2-pinning-snow.7bf66d8db741-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pinning Snow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/2-pinning-snow-pack.5cf8407f0cc7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pinning Snow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/2-pinning-snow-pack.80d07835c418-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pinning Snow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/2-pinning-snow-plain.d2a18eb4cc33-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pinning Snow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/2-pinning-snow-plain.a0b9fc9d8383-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Pinning Shot](/adapt/26-skill-ranged#pinning-shot-ranged-pinning-shot).

Passive: with Hunter's Web, each snowball from your frost golems pins the mob it hits, giving it Slowness for part of the time Hunter's Web pins a target. The same mob is pinned again only after a short pause.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Pinning Shot slow time the snowballs carry, at levels 1, 2 and 3. |
| `reapplyMillis` | `1000` | Time before snowballs can pin the same target again, in milliseconds. |

### Returned Fire

<div class="adapt-demo">
<video aria-label="First-person demonstration of Returned Fire" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/3-returned-fire.c91ab8a90c95-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Returned Fire" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/3-returned-fire.0d48136efcdf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Returned Fire, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/3-returned-fire-pack.c61f84fe54ca-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Returned Fire, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/3-returned-fire-pack.38873b642d8a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Returned Fire, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/3-returned-fire-plain.7dd99bb4236a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Returned Fire, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/3-returned-fire-plain.03fd10f03033-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when an arrow shot by a mob hits one of your Guardian golems (golems bound with a Guardian Core), the shooter takes a share of that arrow's damage back, as long as it is within range of the golem.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnedByLevel` | `0.45, 0.65, 0.85` | Share of the arrow's damage the shooter takes back, at levels 1, 2 and 3. |
| `maxRange` | `32` | Farthest shooter the golem can send an arrow back to, in blocks. |

## Rift {#rift .pt-4 .pt-md-0}

Golemancy leading Rift makes the **Rifted Artificer**. [Swap lead to Rift](/adapt/mutation-abilities/rift#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#ranged "Far-Sighted Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#seaborne "Tidal Artificer")

### Void Deposit

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Deposit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/1-void-deposit.1dee3b11a89d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void Deposit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/1-void-deposit.9cccd39bed84-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Void Deposit, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/1-void-deposit-pack.91f861c764bf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Void Deposit, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/1-void-deposit-pack.213defcf0f3d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Void Deposit, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/1-void-deposit-plain.fac49c5347ba-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Void Deposit, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/1-void-deposit-plain.a3e120c06ccb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a golem whose home chest is an ender chest puts everything it carries into your own ender chest each time it finishes a job. Only a few of your golems can deliver this way.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `2, 4, 6` | Most golems that deliver into your ender chest at levels 1, 2 and 3. |

### Pocket Stasis

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Stasis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/2-pocket-stasis.615da8428041-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pocket Stasis, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/2-pocket-stasis-pack.8dea5a434fc6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pocket Stasis, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/2-pocket-stasis-plain.dc727a386607-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you pack a golem into a Dormant Golem with the Crook, the block moves from your inventory into your ender chest, so you can take it out at any ender chest and wake the golem there. Your ender chest holds only a few Dormant Golems this way.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heldByLevel` | `2, 4, 6` | Most Dormant Golems your ender chest holds this way at levels 1, 2 and 3. |

### Magnet Gatherers

<div class="adapt-demo">
<video aria-label="First-person demonstration of Magnet Gatherers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/3-magnet-gatherers.c4a8b7c75c3b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Magnet Gatherers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/3-magnet-gatherers.e87bba792903-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Magnet Gatherers, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/3-magnet-gatherers-pack.01a3e1d12d19-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Magnet Gatherers, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/3-magnet-gatherers-pack.e6c084e35736-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Magnet Gatherers, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/3-magnet-gatherers-plain.024883521e00-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Magnet Gatherers, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/3-magnet-gatherers-plain.5a0316031ee1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: every second, your Gatherer golems (golems that pick up drops and deliver them) in Work mode pull the dropped items around them toward themselves.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 10, 14` | Blocks around a Gatherer its pull reaches at levels 1, 2 and 3. |
| `pullSpeed` | `0.4` | Speed drops are pulled at. |
| `closeEnough` | `1` | Blocks from the golem at which a drop is left alone. |
| `maxItems` | `16` | Most drops one Gatherer pulls per pulse. |
| `maxGolems` | `8` | Most Gatherers that pull at once. |
| `reach` | `96` | Blocks from you within which Gatherers pull. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Golemancy leading Seaborne makes the **Tidal Artificer**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#rift "Rifted Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#stealth "Silent Artificer")

### Fortune Anglers

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fortune Anglers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/1-fortune-anglers.e83ba54e0fe3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fortune Anglers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/1-fortune-anglers.08e40f59fd20-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fortune Anglers, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/1-fortune-anglers-pack.40bad7d41ead-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Fortune Anglers, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/1-fortune-anglers-pack.53cbd2fbaaba-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fortune Anglers, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/1-fortune-anglers-plain.79cf6e56a9e4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Fortune Anglers, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/1-fortune-anglers-plain.916d9af4fe32-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Fisher's Fantasy](/adapt/28-skill-seaborne#fishers-fantasy-seaborne-fishers-fantasy).

Passive: with Deep Fortune, each catch an Angler golem (a golem that fishes at a Fishing Node) lands may add an extra fish to its home chest, and your Angler golems wait less for a bite.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Fisher's Fantasy chance the golem rolls at levels 1, 2 and 3. |
| `shorterWaitByLevel` | `0.15, 0.3, 0.45` | How much shorter the golem waits for a bite with Fish Whisperer at levels 1, 2 and 3. |
| `chancePerFantasyLevel` | `0.08` | Chance per Fisher's Fantasy level of one extra catch. |

### Swimming Gatherers

<div class="adapt-demo">
<video aria-label="First-person demonstration of Swimming Gatherers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/2-swimming-gatherers.9f02fd7242ee-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Swimming Gatherers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/2-swimming-gatherers.2582f225695f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Swimming Gatherers, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/2-swimming-gatherers-pack.7ec0879ebeb4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Swimming Gatherers, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/2-swimming-gatherers-pack.5e833c457253-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Swimming Gatherers, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/2-swimming-gatherers-plain.40d327b36841-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Swimming Gatherers, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/2-swimming-gatherers-plain.dfea438fb05c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: every second, your Gatherer golems (golems that pick up drops and deliver them) in Work mode pull items floating or sunk in water near them toward themselves, and get Dolphin's Grace while they are in water.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 12, 16` | Blocks around a Gatherer it reaches drops in water at levels 1, 2 and 3. |
| `pullSpeed` | `0.3` | Speed drops in water are drawn in at. |
| `graceTicks` | `40` | Ticks of Dolphin's Grace a Gatherer in water gets each pulse. |
| `maxItems` | `16` | Most drops one Gatherer draws in per pulse. |
| `maxGolems` | `8` | Most Gatherers that wade at once. |
| `radius` | `96` | Blocks from you within which Gatherers wade. |

### Brine Golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brine Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/3-brine-golems.3d0423315588-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brine Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/3-brine-golems.2fe5e29cff75-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brine Golems, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/3-brine-golems-pack.42b51b995300-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Brine Golems, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/3-brine-golems-pack.96449b342c79-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brine Golems, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/3-brine-golems-plain.f560eff4df17-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Brine Golems, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/3-brine-golems-plain.c385d2a8d3b6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your golems standing in water or out in the rain get Regeneration while they are hurt and take less damage from every source. Frost golems are left out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `regenerationByLevel` | `0, 0, 1` | Regeneration amplifier given to wet golems at levels 1, 2 and 3; 0 is Regeneration I. |
| `reductionByLevel` | `0.15, 0.25, 0.4` | Share of damage wet golems ignore at levels 1, 2 and 3. |
| `regenerationTicks` | `60` | Ticks each Regeneration lasts; it is renewed while the golem stays wet. |
| `radius` | `48` | Blocks from you within which your golems are checked. |
| `maxGolems` | `16` | Most golems given Regeneration in one pulse. |

## Stealth {#stealth .pt-4 .pt-md-0}

Golemancy leading Stealth makes the **Silent Artificer**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#seaborne "Tidal Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#swords "Bladed Artificer")

### Silent Sentry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silent Sentry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/1-silent-sentry.477b79edb67b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Silent Sentry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/1-silent-sentry.ab05b8515fcd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Silent Sentry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/1-silent-sentry-pack.e3ecd8de6633-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Silent Sentry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/1-silent-sentry-pack.bc6558e8a73e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Silent Sentry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/1-silent-sentry-plain.390ea95d8f64-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Silent Sentry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/1-silent-sentry-plain.c02514fbd7ae-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot.

Passive: your Guardian golems (golems bound with a Guardian Core) near you turn invisible and silent. When a mob targets you, the nearest hidden Guardian appears behind it and attacks, and with Death Mark its first hit deals bonus damage. That golem then waits a while before it hides again.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the ambush bonus the first hit deals at levels 1, 2 and 3. |
| `golemCooldownMillisByLevel` | `30000, 20000, 15000` | Time each Guardian waits before it hides again after an ambush at levels 1, 2 and 3, in milliseconds. |
| `ambushBonusPerAssassinateLevel` | `0.5` | Extra damage share of the first hit per level of Assassinate you have, before the level share. |
| `hideRadius` | `24` | Blocks from you within which Guardians hide. |
| `ambushRadius` | `16` | Blocks from you within which a hidden Guardian answers a mob targeting you. |
| `behindDistance` | `1.5` | Blocks behind the mob the Guardian appears. |
| `commandMillis` | `10000` | How long the Guardian stays on the ambushed mob, in milliseconds. |

### Smoking Frame

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smoking Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/2-smoking-frame.6372414e117f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Smoking Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/2-smoking-frame.8cb9933eb7d0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Smoking Frame, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/2-smoking-frame-pack.94405688423d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Smoking Frame, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/2-smoking-frame-pack.df2fccecbd3c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Smoking Frame, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/2-smoking-frame-plain.b9181a48303f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Smoking Frame, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/2-smoking-frame-plain.1d6f350dc43c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot.

Passive: when one of your golems takes a heavy hit (one that costs it a large share of its health), it puffs out a smoke cloud that gives Blindness to its attacker and the mobs around it. If you stand close to the golem, you turn invisible for as long as the cloud lasts.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cloudMillisByLevel` | `3000, 5000, 7000` | How long the cloud blinds and hides at levels 1, 2 and 3, in milliseconds. |
| `golemCooldownMillisByLevel` | `30000, 20000, 14000` | Time each golem waits between two clouds at levels 1, 2 and 3, in milliseconds. |
| `heavyHitShare` | `0.1` | Share of the golem's maximum health one hit must take to count as heavy. |
| `heavyHitMinimum` | `4` | Smallest hit that counts as heavy, in health. |
| `cloudRadius` | `3` | Blocks around the golem the cloud covers. |
| `maxBlinded` | `8` | Most mobs one cloud blinds. |

### Shared Shadow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Shadow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/3-shared-shadow.6761d5fa5d4e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shared Shadow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/3-shared-shadow.02997d4e246e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shared Shadow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/3-shared-shadow-pack.2f8b9d8dbedf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shared Shadow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/3-shared-shadow-pack.229220b752a9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shared Shadow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/3-shared-shadow-plain.0ac0d79e0f99-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shared Shadow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/3-shared-shadow-plain.d824a0ef99b0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Shadowmeld](/adapt/29-skill-stealth#shadowmeld-stealth-shadowmeld).

Passive: while Umbral Form keeps you invisible (sneaking unseen), your nearest golems in Follow mode turn invisible too and mobs cannot target them. They reappear as soon as your invisibility ends.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `2, 4, 6` | Most following golems hidden with you at levels 1, 2 and 3. |
| `followRadius` | `16` | Blocks from you within which a following golem is hidden. |

## Swords {#swords .pt-4 .pt-md-0}

Golemancy leading Swords makes the **Bladed Artificer**. [Swap lead to Swords](/adapt/mutation-abilities/swords#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#stealth "Silent Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#taming "Wild Artificer")

### Drilled Golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drilled Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/1-drilled-golems.e4091386ac49-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Drilled Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/1-drilled-golems.30cb5fac57eb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Drilled Golems, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/1-drilled-golems-pack.ea1053aa05a4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Drilled Golems, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/1-drilled-golems-pack.c31b92f64899-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Drilled Golems, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/1-drilled-golems-plain.69199b105c14-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Drilled Golems, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/1-drilled-golems-plain.f4c2b39e57a1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot.

Your golems fighting beside you while you hold a sword strike with your sword skills: Bloody Blade bleeds, Poisoned Blade poisons and Hamstring slows.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.65, 0.85, 1` | Share of your own level of each sword adaptation the golem fights with, at levels 1, 2 and 3. |
| `golemCooldownMillis` | `3000` | Time each golem waits between two hits that carry your sword effects, in milliseconds. |
| `ownerRadius` | `16` | Blocks from the golem within which you must stand, sword in hand. |
| `bleedDamagePerPulse` | `1` | Bleed damage dealt each second while a bleed lasts. |
| `bleedPulsesPerLevel` | `1` | Seconds a bleed lasts per level of Bloody Blade the golem fights with. |
| `poisonTicksPerLevel` | `40` | Poison ticks per level of Poisoned Blade the golem fights with. |
| `slowTicksPerLevel` | `30` | Slowness ticks per level of Hamstring the golem fights with. |
| `strongSlowLevel` | `3` | Hamstring level, after the share, from which the slow is Slowness II. |

### Golem Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/2-golem-riposte.6e900c0bddee-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/2-golem-riposte.d11958f69c78-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Golem Riposte, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/2-golem-riposte-pack.80b4aa3f6ec4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Golem Riposte, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/2-golem-riposte-pack.57395a87ef4e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Golem Riposte, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/2-golem-riposte-plain.d53ce676d970-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Golem Riposte, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/2-golem-riposte-plain.62fe041fb8ce-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Passive: when a mob hits one of your Guardian golems (golems bound with a Guardian Core) near you, Riposte Window opens on that mob as if you had blocked it. Your next sword hit on it before the window closes deals bonus damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `coverRadius` | `8` | Blocks from you within which a Guardian's hit counts as meant for you. |

### Golem Whetstone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Whetstone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/3-golem-whetstone.db49890a3fd3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Whetstone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/3-golem-whetstone.65ed43f3e66f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Golem Whetstone, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/3-golem-whetstone-pack.f73978441fa6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Golem Whetstone, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/3-golem-whetstone-pack.627227e49c64-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Golem Whetstone, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/3-golem-whetstone-plain.b653f77845c5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Golem Whetstone, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/3-golem-whetstone-plain.8b9ecc5fc56c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot.

Stand by one of your copper golems working beside a grindstone with a sword in hand and it sharpens the blade, as Whetstone Ritual does, so it hits harder for a while after you head out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sharpMillisByLevel` | `1800000, 2700000, 3600000` | How long a sharpened sword stays sharp at levels 1, 2 and 3, in milliseconds. |
| `golemCooldownMillis` | `60000` | Time each golem waits between two swords, in milliseconds. |
| `bonusDamage` | `1.5` | Extra damage a sharp sword deals per hit. |
| `grindstoneReach` | `3` | Blocks from the golem a grindstone may stand. |
| `ownerReach` | `4` | Blocks from you a copper golem may stand to sharpen the sword in your hand. |

## Taming {#taming .pt-4 .pt-md-0}

Golemancy leading Taming makes the **Wild Artificer**. [Swap lead to Taming](/adapt/mutation-abilities/taming#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#swords "Bladed Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#tragoul "Sanguine Artificer")

### Kennel Core

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kennel Core" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-taming/1-kennel-core.dc301584a05f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Kennel Core" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-taming/1-kennel-core.8876aad25a85-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Kennel Core, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-taming/1-kennel-core-pack.8e82d05ee9b3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Kennel Core, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-taming/1-kennel-core-pack.6893ca343d0d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Kennel Core, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-taming/1-kennel-core-plain.2222ac9f6409-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Kennel Core, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-taming/1-kennel-core-plain.08db45c37fe8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Passive: animals you feed their breeding food or breed become yours to keep. Every so often each of your Rancher golems (golems that tend animals at a Pasture Node) heals your hurt pets and kept animals around its home, and walks kept animals that wandered off back home.

| Key | Default | What it does |
|---|---|---|
| `radiusAtFirstLevel` | `10` | Keeper reach around its home at level 1, in blocks. |
| `radiusAtTopLevel` | `18` | Keeper reach around its home at the top level, in blocks. |
| `strayReach` | `16` | How far past its reach a keeper still finds its strays, in blocks. |
| `healAtFirstLevel` | `3` | Health each tended animal regains per round at level 1. |
| `healAtTopLevel` | `6` | Health each tended animal regains per round at the top level. |
| `animalsAtFirstLevel` | `6` | Most animals each keeper tends per round at level 1. |
| `animalsAtTopLevel` | `16` | Most animals each keeper tends per round at the top level. |
| `roundMillisAtFirstLevel` | `20000` | Time between keeper rounds at level 1, in milliseconds. |
| `roundMillisAtTopLevel` | `10000` | Time between keeper rounds at the top level, in milliseconds. |

### Pet Warden

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Warden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-taming/2-pet-warden.5d0001223776-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pet Warden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-taming/2-pet-warden.9894538153d1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pet Warden, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-taming/2-pet-warden-pack.0ad705cb67a7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pet Warden, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-taming/2-pet-warden-pack.0443207103e5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pet Warden, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-taming/2-pet-warden-plain.9ca7ac9281bb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pet Warden, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-taming/2-pet-warden-plain.30b3376b7693-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a mob hurts one of your pets, your nearest Guardian golem (a golem bound with a Guardian Core) within range of that pet goes after the mob and attacks it for several seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `20, 26, 32` | Blocks from the hurt pet within which a Guardian takes up its defence at levels 1, 2 and 3. |
| `commandMillis` | `15000` | How long the Guardian stays on the attacker before it returns, in milliseconds. |

### Stasis Kennel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stasis Kennel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-taming/3-stasis-kennel.4deaedd020ae-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stasis Kennel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-taming/3-stasis-kennel-pack.78214f627fd9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stasis Kennel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-taming/3-stasis-kennel-plain.288b02d275c4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Stasis](/adapt/34-skill-golemancy#stasis-golem-stasis).

Right-click one of your pets with the Artificer's Crook to freeze it where it stands: it cannot move or be hurt until you right-click it with the Crook again. Only a few pets can be held this way at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petsByLevel` | `2, 4, 6` | Pets held in stasis at once at levels 1, 2 and 3. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Golemancy leading TragOul makes the **Sanguine Artificer**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#taming "Wild Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#unarmed "Iron-Fisted Artificer")

### Bone Legion

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Legion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/1-bone-legion.7cd90b0daeb3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Legion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/1-bone-legion.0e1c27bb164e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bone Legion, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/1-bone-legion-pack.42a843d2dd1f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bone Legion, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/1-bone-legion-pack.ece7130da7cd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bone Legion, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/1-bone-legion-plain.c863d964bd59-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bone Legion, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/1-bone-legion-plain.739d9f62a980-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Right-click one of your skeletal servants while holding a Blank Animus Core or a Guardian Core to make it a bone golem with that core. Its time runs down only while it stands idle, and when time runs out it crumbles and drops the core. It still counts toward your servant limit.

| Key | Default | What it does |
|---|---|---|
| `capAtFirstLevel` | `1` | Most legionnaires at level 1. They still count toward your servant cap. |
| `capAtTopLevel` | `3` | Most legionnaires at the top level. They still count toward your servant cap. |
| `lifeMillisAtFirstLevel` | `30000` | Idle lifetime of a legionnaire at level 1, in milliseconds. |
| `lifeMillisAtTopLevel` | `60000` | Idle lifetime of a legionnaire at the top level, in milliseconds. |
| `surveyMillis` | `10000` | Time between searches for legionnaires loaded from disk, in milliseconds. |
| `cooldownMillis` | `0` | Cooldown between two enlistments, in milliseconds. |

### Bone Shift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Shift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/2-bone-shift.bdd66ffbd070-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Shift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/2-bone-shift.35e97a151e8c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bone Shift, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/2-bone-shift-pack.5062996c4fbb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bone Shift, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/2-bone-shift-pack.ce55539dcfce-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bone Shift, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/2-bone-shift-plain.33fae2600eed-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bone Shift, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/2-bone-shift-plain.bd5e011cbb0d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Skeletal Servant](/adapt/32-skill-tragoul#skeletal-servant-tragoul-skeletal-servant).

Passive: when one of your golems dies near you, a skeletal servant rises where it fell and fights for you for a while. It counts toward your skeletal servant limit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shiftTicksByLevel` | `400, 800, 1200` | How long the servant fights at levels 1, 2 and 3, in ticks. |
| `ownerReach` | `64` | Farthest you can be from the fallen golem for a servant to rise, in blocks. |

### Painful Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Painful Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/3-painful-guard.c4befe13120e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Painful Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/3-painful-guard.5e1ab160949d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Painful Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/3-painful-guard-pack.c9cb3c3b8b77-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Painful Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/3-painful-guard-pack.b4b68f16eac4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Painful Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/3-painful-guard-plain.98c9a6335062-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Painful Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/3-painful-guard-plain.f9ef2b9417b9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each time a mob hits or shoots one of your Guardian golems (golems bound with a Guardian Core, which fight for you), the mob loses some health and the golem heals by the same amount. Hits from players do not count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainByLevel` | `1.5, 2, 3` | Health drained from the attacker and given to the golem per hit, at levels 1, 2 and 3. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Golemancy leading Unarmed makes the **Iron-Fisted Artificer**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#tragoul "Sanguine Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#agility "Fleet Warden")

### Brawler Frame

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brawler Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/1-brawler-frame.663e3876738f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brawler Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/1-brawler-frame.aa746dafa4d0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brawler Frame, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/1-brawler-frame-pack.95fac0b76f06-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Brawler Frame, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/1-brawler-frame-pack.aeee13db070b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brawler Frame, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/1-brawler-frame-plain.eb1b6b7d8e8b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Brawler Frame, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/1-brawler-frame-plain.0ab430d7bab8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each of your iron golems counts its punches, and when it lands enough in a row, that punch hurls the mob away from it. A pause of a few seconds between punches starts the count over.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `punchesByLevel` | `5, 4, 3` | Golem punches in a run before the last one hurls the target, at levels 1, 2 and 3. |
| `comboWindowMillis` | `4000` | Longest pause between two punches that keeps the run going, in milliseconds. |
| `hurlSpeed` | `1.1` | Sideways speed of the hurl. |
| `hurlLift` | `0.5` | Upward speed of the hurl. |
| `liftTicks` | `12` | Ticks the golem holds the target overhead before the throw, where held throws run. |
| `liftMass` | `6` | Heaviest target the golem can lift overhead, in hold mass. |
| `landingDamage` | `4` | Damage the thrown target takes when it lands, where held throws run. |

### Golem Clap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/2-golem-clap.4a8a5196cf6f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/2-golem-clap.c7070557c2a6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Golem Clap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/2-golem-clap-pack.7abc60e1ce3b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Golem Clap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/2-golem-clap-pack.38dbc94cc72e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Golem Clap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/2-golem-clap-plain.f1995567b910-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Golem Clap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/2-golem-clap-plain.339d6df2ddb9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 9 s, 7 s, 5 s at levels 1, 2 and 3.

Passive: when enough hostile mobs crowd close around you and one of your Guardian golems (golems bound with a Guardian Core) is nearby, the golem claps and knocks them all back away from you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `9000, 7000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `swarmSize` | `3` | Hostiles that must be close around you before the golem claps. |
| `swarmRadius` | `4` | Blocks around you that count as close. |
| `guardianRadius` | `10` | Blocks from you within which a Guardian can clap. |
| `force` | `1.1` | Sideways speed of the clap. |
| `upwardForce` | `0.35` | Upward speed of the clap. |
| `maxPushed` | `12` | Most hostiles one clap pushes. |

### Opening Bell

<div class="adapt-demo">
<video aria-label="First-person demonstration of Opening Bell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/3-opening-bell.2326be30df5c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Opening Bell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/3-opening-bell.938beb923439-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Opening Bell, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/3-opening-bell-pack.56c9ee829e76-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Opening Bell, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/3-opening-bell-pack.c7162e91d3e7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Opening Bell, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/3-opening-bell-plain.f5b791b96ff0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Opening Bell, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/3-opening-bell-plain.238302ac51f8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Passive: when one of your iron golems takes a hit right beside you, your next punch with an empty hand within a few seconds deals bonus damage. The bonus grows with your Titan Fists level.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `armedMillis` | `3000` | How long after the golem's hit your bare hand punch counts, in milliseconds. |
| `besideRadius` | `4` | Blocks from you within which the golem counts as beside you. |

## Fuel

An upgrade that overcharges with Golemancy's Fuel takes 1 copper or iron nugget. The settings are in `adaptations/adapt/golemancy/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `amount` | `1` | Nuggets taken per use. |

## See also

[← Excavation](/adapt/mutation-abilities/excavation) · [All mutations](/adapt/mutation-abilities) · [Herbalism →](/adapt/mutation-abilities/herbalism)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Golemancy upgrades](/adapt/upgrades/golemancy). Skill: [Golemancy](/adapt/34-skill-golemancy).
