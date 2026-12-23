---
title: "Mutation Abilities - Golemancy"
description: "The abilities of every mutation Golemancy leads"
published: true
date: 2026-12-23T13:11:10.001Z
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

**Pounce Order**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pounce Order" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/2-pounce-order.014a9b54db4b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pounce Order" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/2-pounce-order.ab1e6d77f1ef-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Living Ledge**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Living Ledge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/1-living-ledge.9a77e9a54714-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Living Ledge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/1-living-ledge.9b340d8a2254-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Feint Reply**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Feint Reply" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/3-feint-reply.12a9b4af3a53-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Feint Reply" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/3-feint-reply.1ec0181ab7e0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Running Frames

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Frames" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/1-running-frames.7f1008583ab8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you sprint, your golems in Follow mode get a share of your speed boost and hop over fences, walls and one-block steps to keep up. From level 2, frost golems leave a trail of snow where they run.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedShareByLevel` | `0.7, 0.85, 1` | Share of your sprint speed bonus following golems get at levels 1, 2 and 3. |
| `snowTrailLevel` | `2` | Level from which frost golems lay a snow trail while they run with you. |
| `followRadius` | `24` | Blocks from you within which following golems run with you. |
| `hop` | `0.5` | Upward speed of a golem's hop over a fence or wall. |

### Sidestep Frames

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sidestep Frames" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/2-sidestep-frames.d7a2c0053ff2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your golems in Follow mode and your Guardian golems (golems bound with a Guardian Core) have a chance to dodge a projectile. The shot does no damage, and the golem slides aside and turns to face the shooter.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dodgeChanceByLevel` | `0.15, 0.25, 0.35` | Chance a golem slips a shot at levels 1, 2 and 3. 0.15 is 15%. |
| `golemCooldownMillisByLevel` | `3000, 2000, 1000` | Time each golem waits between two dodges at levels 1, 2 and 3, in milliseconds. |
| `nudge` | `0.35` | Sideways speed of the dodge. |

### Climbing Frames

<div class="adapt-demo">
<video aria-label="First-person demonstration of Climbing Frames" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-agility/3-climbing-frames.9762f2b29902-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your golems climb ladders, vines, scaffolding and other climbable blocks on their way somewhere, and they take no damage from short falls. Longer falls hurt them less.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `safeDropByLevel` | `3, 6, 10` | Blocks of fall a golem takes no harm from at levels 1, 2 and 3; longer falls hurt that much less. |
| `climbShareByLevel` | `0.6, 0.8, 1` | Share of the climbing speed golems climb at, at levels 1, 2 and 3. |
| `climbSpeed` | `0.2` | Upward speed of a full speed climb, about Ladder Slide's. |
| `vanillaSafeDrop` | `3` | Blocks of fall that never hurt, on top of the safe drop. |
| `radius` | `48` | Blocks from you within which your golems get climbing help. |

## Architect {#architect .pt-4 .pt-md-0}

Golemancy leading Architect makes the **Stonewrought Artificer**. [Swap lead to Architect](/adapt/mutation-abilities/architect#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#agility "Fleet Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#axes "Cleaving Artificer")

**Siege Ladder**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Siege Ladder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/3-siege-ladder.f48d8049f6b8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Siege Ladder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/3-siege-ladder.c041d2a92890-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Mason's Watch**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mason&#x27;s Watch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/2-masons-watch.f5579b26b275-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mason&#x27;s Watch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/2-masons-watch.d215171412fb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Builder Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Builder Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/1-builder-golem.7490a94a444a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Builder Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/1-builder-golem.4a550d6cfa65-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 45 s.

Right-click a spot with a Mason's Template (Skyhook's build copier) to preview its copy there, then soon after right-click one of your golems with it. The golem builds the copy block by block from your nearest Deposit Node (the container your golems deliver to) and stops if you walk too far away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillis` | `45000` | Cooldown after the ability fires, in milliseconds. |
| `blocksAtFirstLevel` | `216` | Most blocks one golem lays for one order at level 1. |
| `blocksAtTopLevel` | `2744` | Most blocks one golem lays for one order at the top level. |
| `blocksPerSecondAtFirstLevel` | `1` | Blocks a golem lays per second at level 1. |
| `blocksPerSecondAtTopLevel` | `4` | Blocks a golem lays per second at the top level. |
| `nodeRadius` | `16` | Blocks around the golem searched for your Deposit Node. |
| `golemReach` | `24` | Blocks from the golem a placement may be. |
| `leashBlocks` | `32` | Blocks you may move from the golem before it stops building. |
| `orderSeconds` | `60` | Seconds after a template preview during which a golem can be given that stamp. |

### Demolition Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Demolition Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/2-demolition-golem.0ff2c7379c8a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and right-click one of your Breaker golems with an empty hand to have it take down the player-placed blocks around it, from the top down, a few each second, and put them in its home chest. Natural blocks, chests and other blocks that store items or data are left alone.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `areaByLevel` | `4, 6, 8` | Blocks out from the golem it clears at levels 1, 2 and 3. |
| `blocksPerSecondByLevel` | `1, 2, 3` | Placed blocks removed each second at levels 1, 2 and 3. |
| `height` | `8` | Blocks above the golem's feet it reaches. |
| `maxBlocks` | `512` | Most blocks one demolition queues. |
| `maxJobMillis` | `600000` | Longest a demolition runs, in milliseconds. |

### Runner Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Runner Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-architect/3-runner-golem.b806f61db716-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 12 s, 6 s at levels 1, 2 and 3.

Passive: when you place the last block of a stack, a Gatherer golem (a golem that picks up drops and delivers them) near you takes a stack of that block from its home chest and puts it straight into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 12000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `16, 24, 32` | Blocks from you within which a Gatherer answers at levels 1, 2 and 3. |

## Axes {#axes .pt-4 .pt-md-0}

Golemancy leading Axes makes the **Cleaving Artificer**. [Swap lead to Axes](/adapt/mutation-abilities/axes#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#architect "Stonewrought Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#blocking "Shielded Artificer")

**Relay Throw**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Relay Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/3-relay-throw.7ce3a67ac48c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Relay Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/3-relay-throw.58a036282a70-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Felling Crew**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felling Crew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/1-felling-crew.621554fe645d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Felling Crew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/1-felling-crew.c43d1ac0eeea-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Woodsman Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Woodsman Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/1-woodsman-golem.537716e3e837-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a Lumber golem (a golem that fells trees at a Lumber Node) chops a log, the logs connected to it come down too and go to its home chest. From level 2 it also clears the tree's leaves, and from level 3 your working Lumber golems hit nearby hostile mobs with a thrown axe every few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `logsByLevel` | `16, 32, 64` | Most logs felled after each chop at levels 1, 2 and 3. |
| `leafLevel` | `2` | Level from which the crown's leaves are cleared too. |
| `maxLeaves` | `64` | Most leaves cleared after each felling. |
| `throwLevel` | `3` | Level from which Lumber golems throw their axe at hostiles. |
| `throwMillis` | `4000` | Time between two axe throws of your golems, in milliseconds. |
| `throwDamage` | `6` | Damage of a thrown axe. |
| `throwRange` | `10` | Blocks from a golem it throws at. |
| `reach` | `96` | Blocks from you within which Lumber golems throw. |

### Golem Cleave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/2-golem-cleave.7a2d6bba272d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/2-golem-cleave.c05f79646254-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each punch from one of your iron golems gives the mob a shred stack (lowers its armor and armor toughness for a few seconds), up to a cap. With Sundering Cleave, the punch also deals part of its damage to other mobs in an arc in front of the golem.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sunderCapByLevel` | `2, 3, 4` | Most Sunder stacks golem punches build on one target at levels 1, 2 and 3. |
| `coneShareByLevel` | `0.5, 0.75, 1` | Share of your Cleave cone's reach, targets and damage the golem uses at levels 1, 2 and 3. |
| `shredPerStack` | `1` | Armor removed per Sunder stack when you have not learned Sunder; with Sunder your own value is used. |
| `toughnessShredRatio` | `0.5` | Share of the armor shred also taken from armor toughness. |
| `sunderTicks` | `120` | Ticks the golem's Sunder stacks last. |

### Timber Mending

<div class="adapt-demo">
<video aria-label="First-person demonstration of Timber Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-axes/3-timber-mending.384eceda653c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each log you break with an axe heals your hurt golems near that log a little.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `2, 3, 4` | Health each hurt golem nearby heals per log at levels 1, 2 and 3. |
| `radius` | `12` | Blocks from the log within which golems mend. |
| `maxGolems` | `8` | Most golems one log mends. |

## Blocking {#blocking .pt-4 .pt-md-0}

Golemancy leading Blocking makes the **Shielded Artificer**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#axes "Cleaving Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#brewing "Distilled Artificer")

**Tower Shields**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tower Shields" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/2-tower-shields.51815c41dcf2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tower Shields" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/2-tower-shields.d376b64e3153-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Shieldbearing Golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shieldbearing Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/1-shieldbearing-golems.3dc959510432-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shieldbearing Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/1-shieldbearing-golems.8c645c89ac74-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while one of your Guardian golems (golems bound with a Guardian Core) is near you, a shot that hits you may be caught and sent back at the shooter instead. The golem must keep a shield in its home chest (the container you linked it to with the Crook). Each catch wears that shield down.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 6, 8` | Blocks from you within which a shield-bearing Guardian covers you at levels 1, 2 and 3. |
| `chanceByLevel` | `0.333, 0.5, 1` | Chance a shot at you is caught and sent back at levels 1, 2 and 3. 1 is every shot. |
| `wearPerShot` | `1` | Durability a shield loses for each shot it returns. |
| `returnSpeed` | `1.2` | Smallest speed a returned shot flies back at. |

### Formation Wall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Formation Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/2-formation-wall.9bdbc5721bcb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a shot that hits you deals less damage if it passed one of your golems in Follow mode on the way, so golems standing between you and the shooter work as a wall.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reductionByLevel` | `0.15, 0.25, 0.35` | Share of a shot's damage taken away when it passes a golem at levels 1, 2 and 3. |
| `formationRadius` | `8` | Blocks from you within which following golems form the wall. |
| `wallWidth` | `1.2` | Sideways distance from a shot's path within which a golem blocks it, in blocks. |
| `wallHeight` | `2.5` | Height distance from a shot's path within which a golem blocks it, in blocks. |

### Bastion Rally

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bastion Rally" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/3-bastion-rally.c2c23ba48a8e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bastion Rally" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-blocking/3-bastion-rally.3ed1cda287a6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While you sneak with a shield raised and have Living Wall, your hurt golems near you heal a little every second and take less knockback.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 10, 12` | Blocks from you within which golems rally at levels 1, 2 and 3. |
| `knockbackCutByLevel` | `0.15, 0.2, 0.25` | Share of knockback rallied golems ignore at levels 1, 2 and 3. |
| `healPerSecond` | `1` | Health each rallied golem heals per second, the rate golems heal at home. |

## Brewing {#brewing .pt-4 .pt-md-0}

Golemancy leading Brewing makes the **Distilled Artificer**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#blocking "Shielded Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#chronos "Timeless Artificer")

**Brewmaster**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brewmaster" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/1-brewmaster.f8f01ec4b85b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brewmaster" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/1-brewmaster.15215361025e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Censer Walk**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Censer Walk" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/2-censer-walk.b221d6c460ec-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Censer Walk" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/2-censer-walk.eb8b217e5e7e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Alchemist Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Alchemist Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/1-alchemist-golem.fda3ef67d158-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: your Sorter golems (golems that sort items into containers) in Work mode keep the brewing stands next to them running from their home chest. They add blaze powder, fill empty slots with water bottles, add nether wart and put finished potions in the home chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `standsByLevel` | `1, 2, 3` | Most brewing stands one golem tends at levels 1, 2 and 3. |
| `standReach` | `3` | Blocks from the golem a stand may stand. |
| `radius` | `96` | Blocks from you within which Sorters tend stands. |

### Medic Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Medic Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/2-medic-golem.f09f1ad13edb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Passive: a Guardian golem (a golem bound with a Guardian Core) near you uses splash potions from its home chest. When your health runs low it throws Healing or Regeneration at you, and in a fight it throws Harming, Poison, Slowness or Weakness at the mob it is attacking. Each throw uses one potion.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `8, 10, 12` | Blocks within which a Guardian throws at levels 1, 2 and 3. |
| `lowHealthShare` | `0.4` | Share of your maximum health at or below which the Guardian throws healing. |
| `heal` | `4` | Health a splash of Healing gives. |
| `strongHeal` | `8` | Health a splash of Healing II gives. |
| `harm` | `6` | Damage a splash of Harming deals. |
| `strongHarm` | `12` | Damage a splash of Harming II deals. |
| `effectTicks` | `400` | Ticks a thrown lasting effect such as Poison or Regeneration lasts. |

### Brewed Rune

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brewed Rune" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/3-brewed-rune.55f866334e15-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brewed Rune" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-brewing/3-brewed-rune.9840cd80541b-observer.webm" muted loop playsinline controls preload="none"></video>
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

**Iron Debt**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/3-iron-debt.bf8b4e2a1ed2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/3-iron-debt.bd3393eaf0cb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Still Sentry**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Still Sentry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/2-still-sentry.3829bf082e2d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Still Sentry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/2-still-sentry.8a34b0070651-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Tick Keeper

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tick Keeper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/1-tick-keeper.51e5c076b7fa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tick Keeper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/1-tick-keeper.bd889feeae23-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: your golems near you that are set to Work mode, busy or idle, carry a small version of your time aura, Time Lord's area that speeds things up. Furnaces, smokers, blast furnaces and brewing stands around them run faster, and nearby crops grow, at a share of your aura's rate.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 3, 4` | Blocks around a working golem its aura reaches at levels 1, 2 and 3. |
| `rateByLevel` | `0.4, 0.7, 1` | Share of your Accelerate's rate the aura applies each second at levels 1, 2 and 3. |
| `maxBlocksPerGolem` | `256` | Most blocks visited around each working golem per second. A level 3 aura spans 243 blocks. |
| `maxGolems` | `8` | Most working golems that carry the aura at once. |
| `radius` | `64` | Blocks from you within which working golems carry the aura. |

### Dormant Hours

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dormant Hours" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/2-dormant-hours.f1406d8bc697-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you carry Dormant Golems (golems packed into blocks with the Crook) and a chrono bottle, each Dormant Golem adds a little stored time to the bottle every minute, until the bottle reaches a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bankedMillisPerHourByLevel` | `10000, 20000, 30000` | Time banked per hour a Dormant Golem sleeps at levels 1, 2 and 3, in milliseconds. |
| `capMillisByLevel` | `300000, 600000, 900000` | Most time the bottle fills to from sleeping golems at levels 1, 2 and 3, in milliseconds. |

### Golem Collateral

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Collateral" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-chronos/3-golem-collateral.4de016309093-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you take damage while one of your golems is near you, the nearest golem takes part of the hit in your place: a share of what Borrowed Time would delay (deal to you over the next few seconds). The golem never drops below a set share of its health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.2, 0.35, 0.5` | Share of the debt Borrowed Time would hold back that the golem pays instead, at levels 1, 2 and 3. |
| `golemFloor` | `0.25` | Share of its maximum health a golem always keeps. |
| `radius` | `8` | Blocks from you within which a golem pays. |

## Crafting {#crafting .pt-4 .pt-md-0}

Golemancy leading Crafting makes the **Forged Artificer**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#chronos "Timeless Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#discovery "Wayfaring Artificer")

**Scrap Hands**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scrap Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/2-scrap-hands.93d1db02c00b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Scrap Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/2-scrap-hands.2b9a55a57d1e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Assembly Golem**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Assembly Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/1-assembly-golem.6be4f7d1bf6f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Assembly Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/1-assembly-golem.b572ea6d60f4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Powder Gallery**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Powder Gallery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/3-powder-gallery.c2a8cfc65b57-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Powder Gallery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/3-powder-gallery.83b639dde93e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Bench Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bench Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/1-bench-golem.501d7adccaa6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a Sorter golem sorts items into containers. When one finishes a job with a crafting table close by, it compacts full stacks in its home chest into blocks. This covers ingots, gems, raw ores, nuggets, coal, redstone, wheat, slime balls, bone meal and dried kelp.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `1, 2, 4` | Most stacks compacted after each job at levels 1, 2 and 3. |
| `tableReach` | `3` | Blocks from the golem a crafting table may stand. |

### Scrapper Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scrapper Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/2-scrapper-golem.ffa57e5447e0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a Gatherer golem picks up drops and delivers them. With shears in its home chest, it takes apart the damaged iron, gold, copper, chainmail, diamond and netherite tools and armor it picks up. It puts the materials in its home chest. The more worn an item is, the less comes back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsPerMinuteByLevel` | `1, 2, 3` | Most items one golem takes apart a minute at levels 1, 2 and 3. |
| `returnByLevel` | `0.5, 0.5, 0.75` | Share of the materials left in the item that comes back at levels 1, 2 and 3. |

### Tinkered Repairs

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tinkered Repairs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-crafting/3-tinkered-repairs.ea74ddac6e68-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: iron and copper ingots, iron and copper blocks, snow blocks and bone meal you craft carry your stamp. Healing one of your golems by right-clicking it with a stamped item heals it more.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healMultiplierByLevel` | `1.25, 1.5, 2` | Heal multiplier for a mend with an item you crafted, at levels 1, 2 and 3. |
| `windowMillis` | `250` | How long after the click the mend counts, in milliseconds. |

## Discovery {#discovery .pt-4 .pt-md-0}

Golemancy leading Discovery makes the **Wayfaring Artificer**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#crafting "Forged Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#enchanting "Runic Artificer")

**Pathfinder**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pathfinder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/1-pathfinder.4d1127e0796e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pathfinder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/1-pathfinder.83978380bcc4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Watchful Frames**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Watchful Frames" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/3-watchful-frames.aede5dcc3d5c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Watchful Frames" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/3-watchful-frames.48a8b2ec5fb3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Hoarded Grit**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hoarded Grit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/2-hoarded-grit.37d5242fc5c9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hoarded Grit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/2-hoarded-grit.21e5c4d5612c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Scout Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scout Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/1-scout-golem.c6e5ea872f18-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: your golems in Follow mode scan around themselves, and chests and spawners near them get an outline only you can see for a few seconds. At level 3, a golem that finds a chest walks to it and waits there until you catch up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `12, 18, 24` | Blocks around the golem it searches at levels 1, 2 and 3. |
| `waitLevel` | `3` | Level from which the golem waits at the first chest it finds. |
| `catchUpRadius` | `6` | Blocks from the chest at which you count as caught up. |
| `glimmerTicks` | `60` | Ticks each outline lasts. |
| `maxHighlights` | `8` | Most outlines shown per scan. |
| `followRadius` | `32` | Blocks from you within which following golems scout. |

### Dig Site Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dig Site Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/2-dig-site-golem.dbabd933c26a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a Breaker golem mines the blocks a Breaker Node lists. When one with a brush in its home chest breaks a block, it checks the nearest suspicious sand or gravel around it. It may find an Archaeologist reward, which goes in its home chest. Each block is checked once and stays for you to brush.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Archaeologist bonus chance the golem rolls at levels 1, 2 and 3. |
| `reach` | `4` | Blocks around the golem searched for suspicious sand and gravel. |
| `rememberedSites` | `4096` | Most worked sites remembered so each pays only once. |

### Stoneset Golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stoneset Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-discovery/3-stoneset-golems.c84d3d375dab-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your golems gain bonus armor from the hard blocks around them, a share of what World Armor would give you in the same spot. Harder blocks, such as stone, deepslate and obsidian, give more.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the World Armor you would get at the golem's spot that the golem gets, at levels 1, 2 and 3. |
| `radius` | `48` | Blocks from you within which your golems are armored. |
| `maxGolems` | `16` | Most golems armored in one pulse. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Golemancy leading Enchanting makes the **Runic Artificer**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#discovery "Wayfaring Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#excavation "Earthen Artificer")

### Essence Shelves

<div class="adapt-demo">
<video aria-label="First-person demonstration of Essence Shelves" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/1-essence-shelves.1470a106f744-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Essence Shelves" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/1-essence-shelves.a236abe147e7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you use an enchanting table, the essence (stored experience) your Gatherer golems (golems that pick up drops and deliver them) near it hold counts as extra bookshelves, up to a cap, raising the table's offers. The essence is not used up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `essencePerPowerByLevel` | `3, 2, 2` | Essence levels a golem needs for one point of table power at levels 1, 2 and 3. |
| `maxPowerByLevel` | `6, 10, 15` | Most table power golems give at levels 1, 2 and 3. |
| `radius` | `8` | Blocks from the table within which Gatherers count. |

### Bookbound Runes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bookbound Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/2-bookbound-runes.f0de9bb5f5fb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Hold a single rune in your main hand and an enchanted book in your off hand, then sneak and right-click to use up the book and raise the rune's tier. The book needs an enchantment of at least a set level, and a top-tier rune cannot go higher.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `tiersByLevel` | `1, 1, 2` | Tiers a rune rises at levels 1, 2 and 3. |
| `bookLevelByLevel` | `3, 2, 1` | Lowest enchantment level the book must hold at levels 1, 2 and 3. |

### Orb Collector

<div class="adapt-demo">
<video aria-label="First-person demonstration of Orb Collector" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/3-orb-collector.351c1540ced5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Orb Collector" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-enchanting/3-orb-collector.eeb8bb42f770-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Digger Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/1-digger-golem.08ed0b4cf049-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Digger Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/1-digger-golem.68d0bb808cb7-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="Third-person demonstration of Golem Stomp" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/2-golem-stomp.78c9373df1e5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when one of your iron golems punches a mob, the mob is knocked up into the air and gets Slowness for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slowMillisByLevel` | `1000, 2000, 3000` | How long the slammed mob is slowed at levels 1, 2 and 3, in milliseconds. |
| `golemCooldownMillisByLevel` | `8000, 6000, 4000` | Time each golem waits between two stomps at levels 1, 2 and 3, in milliseconds. |
| `lift` | `0.6` | Upward speed given to the slammed mob. |
| `slowAmplifier` | `1` | Slowness amplifier; 0 is Slowness I. |

### Sinkhole Retreat

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sinkhole Retreat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/3-sinkhole-retreat.a6db302ed770-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sinkhole Retreat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-excavation/3-sinkhole-retreat.452eb4e48a14-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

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
<video aria-label="Third-person demonstration of Green Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/1-green-hands.a8d41163f730-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="Third-person demonstration of Sowing Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/2-sowing-golems.2615d147f1b0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: after each job a Harvester golem (a golem that harvests and replants crops) finishes, it plants the empty farmland near that spot with wheat seeds, carrots, potatoes or beetroot seeds from its home chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `tilesByLevel` | `4, 8, 12` | Most farmland tiles planted after each task at levels 1, 2 and 3. |
| `reach` | `4` | Blocks around the worked crop searched for empty farmland. |

### Mossy Frame

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mossy Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/3-mossy-frame.13d0415b85b8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mossy Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-herbalism/3-mossy-frame.5f26825df743-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your hurt golems standing on grass, moss, mycelium, podzol or rooted dirt heal a little every few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `1, 2, 3` | Health each rooted golem heals every five seconds at levels 1, 2 and 3. |
| `radius` | `48` | Blocks from you within which your golems are checked. |
| `maxGolems` | `16` | Most golems healed in one pulse. |

## Hunter {#hunter .pt-4 .pt-md-0}

Golemancy leading Hunter makes the **Feral Artificer**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#herbalism "Verdant Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#kinetics "Kinetic Artificer")

### Trail Golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trail Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/1-trail-golems.59e5af32a64c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Trail Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/1-trail-golems.f3ddc9e64558-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with Stalker's Trail, when your hit leaves a mob badly wounded, your nearest Guardian golems (golems bound with a Guardian Core) drop what they are doing and chase and attack it for several seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `12, 18, 24` | Blocks from you within which Guardians join the chase at levels 1, 2 and 3. |
| `golemsByLevel` | `1, 2, 64` | Most Guardians sent after one wounded mob at levels 1, 2 and 3. |
| `woundShare` | `0.5` | Share of its health left at which a mob counts as wounded into a trail. |
| `chaseMillis` | `10000` | How long Guardians follow the trail before they return, in milliseconds. |

### Clean Cull

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clean Cull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/2-clean-cull.1f8758169004-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Clean Cull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/2-clean-cull.57331e4cbb6c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: with Stalker's Trail, animals your Rancher golems (golems that tend animals at a Pasture Node) cull can drop bonus trophy items, leather for most animals, and sometimes a few bones.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Trophy Skinner chances a cull rolls at levels 1, 2 and 3. |

### Giant Killers

<div class="adapt-demo">
<video aria-label="First-person demonstration of Giant Killers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/3-giant-killers.e9a018d92410-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Giant Killers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-hunter/3-giant-killers.3751680a1cdc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your golems' hits and shots deal bonus damage to ravagers, iron golems, wardens, elder guardians and bosses. The bonus is a share of the big game damage bonus your Apex Predator level gives.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Big Game Hunter damage bonus your golems deal, at levels 1, 2 and 3. 1 is all of it. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Golemancy leading Kinetics makes the **Kinetic Artificer**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#hunter "Feral Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#nether "Infernal Artificer")

### Golem Springboard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Springboard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/1-golem-springboard.515eb187460d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Springboard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/1-golem-springboard.ea835b29765d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: fall onto one of your own golems, without sneaking, to take no fall damage and bounce back up higher than you fell. A mace smash within a few seconds of the bounce counts part of the bounce height as fall distance, so it hits harder.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bounceByLevel` | `1.25, 1.5, 2` | Bounce height as a multiple of the fall at levels 1, 2 and 3. |
| `arcByLevel` | `0.5, 0.75, 1` | Share of the bounce height a mace smash counts as fall at levels 1, 2 and 3. |
| `maxBounceHeight` | `24` | Highest bounce, in blocks. |
| `maxBounceSpeed` | `2.2` | Highest upward speed a bounce gives. |
| `gravity` | `0.08` | Downward speed gained per tick in a fall, used to turn a height into a launch speed. |
| `arcMillis` | `4000` | How long after a bounce a mace smash still counts the arc, in milliseconds. |
| `smashFall` | `1.5` | Fall distance from which a smash counts as a mace smash. |
| `searchRadius` | `4` | Blocks around you searched for your golem. |
| `topMargin` | `0.6` | How far above or below the golem's top your feet may be, in blocks. |
| `edgeMargin` | `0.4` | How far past the golem's edge you may land, in blocks. |

### Ground Pound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ground Pound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/2-ground-pound.3c4cee316ad2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ground Pound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/2-ground-pound.31802180320f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when one of your iron golems punches a mob, that mob and a few mobs right next to it are thrown away from you. Players, pets and golems are never thrown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `2, 3, 4` | About how far a punched mob is thrown at levels 1, 2 and 3, in blocks. |
| `golemCooldownMillisByLevel` | `6000, 5000, 4000` | Time each golem waits between two throwing punches at levels 1, 2 and 3, in milliseconds. |
| `speedPerBlock` | `0.16` | Sideways speed given per block of throw. |
| `lift` | `0.35` | Upward speed given to each thrown mob. |
| `packRadius` | `2.5` | Blocks around the punched mob within which its pack is thrown too. |
| `maxNeighbours` | `3` | Most other mobs thrown with the punched one. |

### Pocket Rider

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Rider" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/3-pocket-rider.8a14e774a98b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pocket Rider" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-kinetics/3-pocket-rider.a365cb9fd8c4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While Mass Shift has you in Pocket form (shrunk: sneak, look down and press swap hands), right-click one of your copper golems to ride it. It keeps working and moves faster while you ride.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `0.1, 0.2, 0.3` | Extra speed share your copper golem gets with you aboard at levels 1, 2 and 3. |
| `pocketScale` | `0.75` | Largest size at which you count as in Pocket form, as your scale. |

## Nether {#nether .pt-4 .pt-md-0}

Golemancy leading Nether makes the **Infernal Artificer**. [Swap lead to Nether](/adapt/mutation-abilities/nether#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#kinetics "Kinetic Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#pickaxes "Deep Artificer")

### Golem Barterer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Barterer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/1-golem-barterer.0b169d2e1ef4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Barterer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/1-golem-barterer.7ebecea8d0d6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each of your golems with gold ingots in its home chest drops one at the feet of a piglin near it now and then. The piglin barters with it as if you had thrown it, so Piglin Broker counts the trade as yours.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `tossMillisByLevel` | `10000, 8000, 5000` | Time each golem waits between two tosses at levels 1, 2 and 3, in milliseconds. |
| `piglinsByLevel` | `1, 2, 3` | Most piglins one golem tosses to at a time at levels 1, 2 and 3. |
| `piglinRadius` | `8` | Blocks around the golem it looks for piglins. |
| `radius` | `96` | Blocks from you within which golems barter. |

### Basalt Breakers

<div class="adapt-demo">
<video aria-label="First-person demonstration of Basalt Breakers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/2-basalt-breakers.1c42b8a84f85-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Basalt Breakers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/2-basalt-breakers.68c1f0a756cb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your Breaker golems (golems that mine the blocks a Breaker Node lists) clear basalt, blackstone and netherrack faster. Each block one breaks builds toward a bonus break, which instantly takes the nearest of those rocks its node lists, if one is close to the golem.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fasterByLevel` | `0.25, 0.5, 0.75` | How much faster Breakers clear Nether rock at levels 1, 2 and 3: each block they break banks this share of one more basalt, blackstone or netherrack break. 0.25 is 25% faster. |
| `reach` | `3` | How far from the golem a banked break reaches, in blocks. |

### Ghast Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ghast Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/3-ghast-guard.0a64700bc7f2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ghast Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-nether/3-ghast-guard.54e5f878d1d1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a ghast's fireball is about to hit you while one of your Guardian golems (golems bound with a Guardian Core) is near you, the golem knocks it back toward the ghast and the hit never lands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | Blocks from you within which a Guardian knocks fireballs back at levels 1, 2 and 3. |
| `golemCooldownMillisByLevel` | `10000, 8000, 6000` | Time each Guardian waits between two knocks at levels 1, 2 and 3, in milliseconds. |
| `returnSpeed` | `1.2` | Speed of a knocked back fireball. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Golemancy leading Pickaxes makes the **Deep Artificer**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#nether "Infernal Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#ranged "Far-Sighted Artificer")

### Miner's Core

<div class="adapt-demo">
<video aria-label="First-person demonstration of Miner's Core" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/1-miners-core.340c0a7ecb3d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Miner&#x27;s Core" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/1-miners-core.ecfa91f32917-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a Breaker golem with a pickaxe in its home chest breaks a block, it also mines the ore connected to that block and puts it in its home chest, wearing that pickaxe down. From level 2 iron, gold and copper come out as ingots, and from level 3 the pickaxe never breaks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `veinByLevel` | `4, 8, 16` | Most connected ore blocks mined after each break at levels 1, 2 and 3. |
| `smeltLevel` | `2` | Level from which iron, gold and copper come out smelted. |
| `durabilityFloorLevel` | `3` | Level from which the golem's pickaxe never drops below 1 durability. |

### Golem Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/2-golem-survey.24cbd1fccc50-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/2-golem-survey.41e2c1216988-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a Breaker golem (a golem that mines the blocks a Breaker Node lists) breaks a block, the ore around the golem gets an outline you can see through blocks for a while, as Quarry Sense shows you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 9, 12` | Blocks around the golem the scan reaches at levels 1, 2 and 3; half of it up and down. |
| `glowMillisByLevel` | `10000, 15000, 20000` | How long found ore glows at levels 1, 2 and 3, in milliseconds. |
| `golemCooldownMillisByLevel` | `60000, 45000, 30000` | Time each golem waits between two scans at levels 1, 2 and 3, in milliseconds. |
| `maxChecked` | `8000` | Most blocks one scan looks at. |
| `maxShown` | `24` | Most ore blocks one scan shows. |

### Tempered Frames

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tempered Frames" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/3-tempered-frames.19a8500a6e70-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tempered Frames" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-pickaxe/3-tempered-frames.066fb05c8b31-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each block a Breaker golem (a golem with a Breaker Core, which mines what a Breaker Node lists) breaks adds a stack, up to a cap, and gives it Resistance that grows stronger with more stacks. Its stacks are lost after a few seconds without a break.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxStacksByLevel` | `2, 3, 4` | Most Stone Skin stacks one golem builds at levels 1, 2 and 3. |
| `decayMillis` | `10000` | Time without a break after which a golem's stacks are lost, in milliseconds. |
| `stacksPerAmplifier` | `2` | Stacks needed for each Resistance level above the first. |
| `maxAmplifier` | `1` | Highest Resistance amplifier; 1 is Resistance II. |

## Ranged {#ranged .pt-4 .pt-md-0}

Golemancy leading Ranged makes the **Far-Sighted Artificer**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#pickaxes "Deep Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#rift "Rifted Artificer")

### Archer Golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Archer Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/1-archer-golems.44e313fedbbd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Archer Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/1-archer-golems.9f87129a24a5-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="Third-person demonstration of Pinning Snow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-ranged/2-pinning-snow.db2e042b1b78-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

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
</div>

Third slot. No cooldown.

Passive: when an arrow shot by a mob hits one of your Guardian golems (golems bound with a Guardian Core), the shooter takes a share of that arrow's damage back, as long as it is within range of the golem.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnedByLevel` | `0.3, 0.45, 0.6` | Share of the arrow's damage the shooter takes back, at levels 1, 2 and 3. |
| `maxRange` | `32` | Farthest shooter the golem can send an arrow back to, in blocks. |

## Rift {#rift .pt-4 .pt-md-0}

Golemancy leading Rift makes the **Rifted Artificer**. [Swap lead to Rift](/adapt/mutation-abilities/rift#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#ranged "Far-Sighted Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#seaborne "Tidal Artificer")

### Void Deposit

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Deposit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/1-void-deposit.1dee3b11a89d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void Deposit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/1-void-deposit.207c75ec3182-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a golem whose home chest is an ender chest puts everything it carries into your own ender chest each time it finishes a job. Only a few of your golems can deliver this way.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `1, 2, 3` | Most golems that deliver into your ender chest at levels 1, 2 and 3. |

### Pocket Stasis

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Stasis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/2-pocket-stasis.615da8428041-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you pack a golem into a Dormant Golem with the Crook, the block moves from your inventory into your ender chest, so you can take it out at any ender chest and wake the golem there. Your ender chest holds only a few Dormant Golems this way.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heldByLevel` | `1, 2, 3` | Most Dormant Golems your ender chest holds this way at levels 1, 2 and 3. |

### Magnet Gatherers

<div class="adapt-demo">
<video aria-label="First-person demonstration of Magnet Gatherers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/3-magnet-gatherers.c4a8b7c75c3b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Magnet Gatherers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-rift/3-magnet-gatherers.77e8571d3739-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: every second, your Gatherer golems (golems that pick up drops and deliver them) in Work mode pull the dropped items around them toward themselves.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 6, 8` | Blocks around a Gatherer its pull reaches at levels 1, 2 and 3. |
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
<video aria-label="Third-person demonstration of Fortune Anglers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/1-fortune-anglers.ca206b00ccd1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with Deep Fortune, each catch an Angler golem (a golem that fishes at a Fishing Node) lands may add an extra fish to its home chest, and your Angler golems wait less for a bite.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Fisher's Fantasy chance the golem rolls at levels 1, 2 and 3. |
| `shorterWaitByLevel` | `0.1, 0.2, 0.3` | How much shorter the golem waits for a bite with Fish Whisperer at levels 1, 2 and 3. |
| `chancePerFantasyLevel` | `0.08` | Chance per Fisher's Fantasy level of one extra catch. |

### Swimming Gatherers

<div class="adapt-demo">
<video aria-label="First-person demonstration of Swimming Gatherers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/2-swimming-gatherers.3800c35e7f2c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Swimming Gatherers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/2-swimming-gatherers.ec249859f248-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: every second, your Gatherer golems (golems that pick up drops and deliver them) in Work mode pull items floating or sunk in water near them toward themselves, and get Dolphin's Grace while they are in water.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 9, 12` | Blocks around a Gatherer it reaches drops in water at levels 1, 2 and 3. |
| `pullSpeed` | `0.3` | Speed drops in water are drawn in at. |
| `graceTicks` | `40` | Ticks of Dolphin's Grace a Gatherer in water gets each pulse. |
| `maxItems` | `16` | Most drops one Gatherer draws in per pulse. |
| `maxGolems` | `8` | Most Gatherers that wade at once. |
| `radius` | `96` | Blocks from you within which Gatherers wade. |

### Brine Golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brine Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/3-brine-golems.e91b0ecc2f5f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brine Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-seaborne/3-brine-golems.0e4bc146d895-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your golems standing in water or out in the rain get Regeneration while they are hurt and take less damage from every source. Frost golems are left out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `regenerationByLevel` | `0, 0, 1` | Regeneration amplifier given to wet golems at levels 1, 2 and 3; 0 is Regeneration I. |
| `reductionByLevel` | `0.05, 0.1, 0.15` | Share of damage wet golems ignore at levels 1, 2 and 3. |
| `regenerationTicks` | `60` | Ticks each Regeneration lasts; it is renewed while the golem stays wet. |
| `radius` | `48` | Blocks from you within which your golems are checked. |
| `maxGolems` | `16` | Most golems given Regeneration in one pulse. |

## Stealth {#stealth .pt-4 .pt-md-0}

Golemancy leading Stealth makes the **Silent Artificer**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#seaborne "Tidal Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#swords "Bladed Artificer")

### Silent Sentry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silent Sentry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/1-silent-sentry.477b79edb67b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Silent Sentry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/1-silent-sentry.9e19bfd905b8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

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
</div>

Second slot. No cooldown.

Passive: when one of your golems takes a heavy hit (one that costs it a large share of its health), it puffs out a smoke cloud that gives Blindness to its attacker and the mobs around it. If you stand close to the golem, you turn invisible for as long as the cloud lasts.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cloudMillisByLevel` | `2000, 3000, 4000` | How long the cloud blinds and hides at levels 1, 2 and 3, in milliseconds. |
| `golemCooldownMillisByLevel` | `40000, 30000, 20000` | Time each golem waits between two clouds at levels 1, 2 and 3, in milliseconds. |
| `heavyHitShare` | `0.1` | Share of the golem's maximum health one hit must take to count as heavy. |
| `heavyHitMinimum` | `4` | Smallest hit that counts as heavy, in health. |
| `cloudRadius` | `3` | Blocks around the golem the cloud covers. |
| `maxBlinded` | `8` | Most mobs one cloud blinds. |

### Shared Shadow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Shadow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/3-shared-shadow.6761d5fa5d4e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shared Shadow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-stealth/3-shared-shadow.02997d4e246e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while Umbral Form keeps you invisible (sneaking unseen), your nearest golems in Follow mode turn invisible too and mobs cannot target them. They reappear as soon as your invisibility ends.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `1, 2, 3` | Most following golems hidden with you at levels 1, 2 and 3. |
| `followRadius` | `16` | Blocks from you within which a following golem is hidden. |

## Swords {#swords .pt-4 .pt-md-0}

Golemancy leading Swords makes the **Bladed Artificer**. [Swap lead to Swords](/adapt/mutation-abilities/swords#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#stealth "Silent Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#taming "Wild Artificer")

**Drilled Golems**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drilled Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/1-drilled-golems.e4091386ac49-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Drilled Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/1-drilled-golems.0260fd45a8ec-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Drilled Skeletons

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drilled Skeletons" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/1-drilled-skeletons.b568ef2bd0aa-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when one of your bone golems hits a mob while holding a sword, the hit makes it bleed (damage every second for a few seconds), poisons it and gives it Slowness. Bleed and poison grow with your Witherblade level and Slowness with your Hamstring level. Each golem does this once every few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.7, 1` | Share of your own level of each sword adaptation the golem fights with, at levels 1, 2 and 3. |
| `golemCooldownMillis` | `3000` | Time each golem waits between two hits that carry your sword effects, in milliseconds. |
| `bleedDamagePerPulse` | `1` | Bleed damage dealt each second while a bleed lasts. |
| `bleedPulsesPerLevel` | `1` | Seconds a bleed lasts per level of Bloody Blade the golem fights with. |
| `poisonTicksPerLevel` | `40` | Poison ticks per level of Poisoned Blade the golem fights with. |
| `slowTicksPerLevel` | `30` | Slowness ticks per level of Hamstring the golem fights with. |
| `strongSlowLevel` | `3` | Hamstring level, after the share, from which the slow is Slowness II. |

### Golem Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/2-golem-riposte.6e900c0bddee-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/2-golem-riposte.d11958f69c78-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Passive: when a mob hits one of your Guardian golems (golems bound with a Guardian Core) near you, Riposte Window opens on that mob as if you had blocked it. Your next sword hit on it before the window closes deals bonus damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `coverRadius` | `8` | Blocks from you within which a Guardian's hit counts as meant for you. |

### Golem Whetstone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Whetstone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/3-golem-whetstone.db49890a3fd3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Whetstone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-swords/3-golem-whetstone.5e294e8e35dc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your copper golems standing near their home chest with a grindstone close by sharpen the swords in that chest, one at a time. A sharpened sword deals a little extra damage per hit for a long while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sharpMillisByLevel` | `1200000, 1800000, 2400000` | How long a sharpened sword stays sharp at levels 1, 2 and 3, in milliseconds. |
| `golemCooldownMillis` | `60000` | Time each golem waits between two swords, in milliseconds. |
| `bonusDamage` | `1.5` | Extra damage a sharp sword deals per hit. |
| `homeReach` | `6` | Blocks from its home chest a golem counts as at home. |
| `grindstoneReach` | `3` | Blocks from the golem a grindstone may stand. |
| `radius` | `96` | Blocks from you within which golems sharpen. |

## Taming {#taming .pt-4 .pt-md-0}

Golemancy leading Taming makes the **Wild Artificer**. [Swap lead to Taming](/adapt/mutation-abilities/taming#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#swords "Bladed Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#tragoul "Sanguine Artificer")

### Kennel Core

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kennel Core" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-taming/1-kennel-core.3a5b5ad4c96a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Kennel Core" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-taming/1-kennel-core.215e673149d1-observer.webm" muted loop playsinline controls preload="none"></video>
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
</div>

Second slot. No cooldown.

Passive: when a mob hurts one of your pets, your nearest Guardian golem (a golem bound with a Guardian Core) within range of that pet goes after the mob and attacks it for several seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `16, 20, 24` | Blocks from the hurt pet within which a Guardian takes up its defence at levels 1, 2 and 3. |
| `commandMillis` | `15000` | How long the Guardian stays on the attacker before it returns, in milliseconds. |

### Stasis Kennel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stasis Kennel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-taming/3-stasis-kennel.4deaedd020ae-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Right-click one of your pets with the Artificer's Crook to freeze it where it stands: it cannot move or be hurt until you right-click it with the Crook again. Only a few pets can be held this way at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petsByLevel` | `1, 2, 3` | Pets held in stasis at once at levels 1, 2 and 3. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Golemancy leading TragOul makes the **Sanguine Artificer**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#taming "Wild Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#unarmed "Iron-Fisted Artificer")

### Bone Legion

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Legion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/1-bone-legion.5807e457c5b7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Legion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/1-bone-legion.0e1c27bb164e-observer.webm" muted loop playsinline controls preload="none"></video>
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
</div>

Second slot. No cooldown.

Passive: when one of your golems dies near you, a skeletal servant rises where it fell and fights for you for a while. It counts toward your skeletal servant limit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shiftTicksByLevel` | `200, 400, 600` | How long the servant fights at levels 1, 2 and 3, in ticks. |
| `ownerReach` | `64` | Farthest you can be from the fallen golem for a servant to rise, in blocks. |

### Painful Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Painful Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/3-painful-guard.c4befe13120e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Painful Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-tragoul/3-painful-guard.7c9436804e63-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each time a mob hits or shoots one of your Guardian golems (golems bound with a Guardian Core, which fight for you), the mob loses some health and the golem heals by the same amount. Hits from players do not count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainByLevel` | `1, 1.5, 2` | Health drained from the attacker and given to the golem per hit, at levels 1, 2 and 3. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Golemancy leading Unarmed makes the **Iron-Fisted Artificer**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#golemancy)

[← Previous](/adapt/mutation-abilities/golemancy#tragoul "Sanguine Artificer") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/herbalism#agility "Fleet Warden")

### Brawler Frame

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brawler Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/1-brawler-frame.663e3876738f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brawler Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/1-brawler-frame.d2e6411d627a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each of your iron golems counts its punches, and when it lands enough in a row, that punch hurls the mob away from it. A pause of a few seconds between punches starts the count over.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `punchesByLevel` | `6, 5, 4` | Golem punches in a run before the last one hurls the target, at levels 1, 2 and 3. |
| `comboWindowMillis` | `4000` | Longest pause between two punches that keeps the run going, in milliseconds. |
| `hurlSpeed` | `1.1` | Sideways speed of the hurl. |
| `hurlLift` | `0.5` | Upward speed of the hurl. |

### Golem Clap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/2-golem-clap.4a8a5196cf6f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/2-golem-clap.d77c72fa7ec6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Passive: when enough hostile mobs crowd close around you and one of your Guardian golems (golems bound with a Guardian Core) is nearby, the golem claps and knocks them all back away from you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `swarmSize` | `3` | Hostiles that must be close around you before the golem claps. |
| `swarmRadius` | `4` | Blocks around you that count as close. |
| `guardianRadius` | `10` | Blocks from you within which a Guardian can clap. |
| `force` | `1.1` | Sideways speed of the clap. |
| `upwardForce` | `0.35` | Upward speed of the clap. |
| `maxPushed` | `12` | Most hostiles one clap pushes. |

### Opening Bell

<div class="adapt-demo">
<video aria-label="First-person demonstration of Opening Bell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/3-opening-bell.2326be30df5c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Opening Bell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/golemancy-unarmed/3-opening-bell.75f8a5bd97c4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Passive: when one of your iron golems takes a hit right beside you, your next punch with an empty hand within a few seconds deals bonus damage. The bonus grows with your Titan Fists level.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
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
