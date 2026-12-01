---
title: "Progression and costs"
description: "Adaptation prices, knowledge per level, power, and time-to-level estimates"
published: true
date: 2026-11-28T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-23T00:00:00.000Z
---
Skill XP raises skill levels. Skill levels pay knowledge, which buys adaptation levels. Every skill level also adds master XP, and master levels set how many adaptations a player can hold at once. All values below are the defaults.

<!-- generated from the live registry: begin -->

## Cost tiers

Every adaptation belongs to one of five tiers. The tier sets its knowledge price per level.

| Tier | Level 1 | Level 2 | Level 3 | Level 4 | Level 5 | Levels 1-5 total | Single-level adaptation |
|---|---|---|---|---|---|---|---|
| Minor | 2 | 2 | 2 | 3 | 3 | 12 | 3 |
| Utility | 4 | 4 | 5 | 6 | 7 | 26 | 6 |
| Core | 6 | 6 | 8 | 10 | 12 | 42 | 10 |
| Strong | 11 | 11 | 14 | 17 | 20 | 73 | 16 |
| Keystone | 17 | 16 | 21 | 26 | 31 | 111 | 24 |

## Knowledge and XP by skill level

| Skill level | Knowledge for reaching it | Knowledge earned in total | Total skill XP needed |
|---|---|---|---|
| 1 | 0 | 0 | 1,300 |
| 2 | 3 | 3 | 2,800 |
| 3 | 3 | 6 | 4,500 |
| 4 | 3 | 9 | 6,400 |
| 5 | 3 | 12 | 8,500 |
| 6 | 2 | 14 | 10,800 |
| 7 | 2 | 16 | 13,300 |
| 8 | 2 | 18 | 16,000 |
| 9 | 2 | 20 | 18,900 |
| 10 | 2 | 22 | 22,000 |
| 15 | 2 | 32 | 40,500 |
| 20 | 2 | 42 | 64,000 |
| 25 | 2 | 52 | 92,500 |
| 30 | 2 | 62 | 126,000 |
| 40 | 3 | 92 | 208,000 |
| 50 | 3 | 122 | 310,000 |

## Power

Power limits how many adaptations a player holds at once. Every learned adaptation uses 1 power, whatever its level; raising a held adaptation further costs knowledge only. Maximum power is 1.6 times the square root of the master level, rounded down. Every skill level a player reaches adds 489 master XP plus 44 for each level that skill had before. Master levels use the same XP curve as skills.

| Master level | Total master XP needed | Adaptations held at most |
|---|---|---|
| 1 | 1,300 | 1 |
| 3 | 4,500 | 2 |
| 6 | 10,800 | 3 |
| 10 | 22,000 | 5 |
| 15 | 40,500 | 6 |
| 25 | 92,500 | 8 |
| 40 | 208,000 | 10 |
| 60 | 432,000 | 12 |
| 100 | 1,120,000 | 16 |

## How long milestones take

Estimates only, simulated hour by hour with the default XP curve, knowledge, and power rules. The same rows are in [progression-times.csv](/adapt-assets/progression-times.csv).

### Assumptions

| Player | Skill XP per hour | Split across skills | Main skill |
|---|---|---|---|
| Ordinary | 4,500 | 30% / 25% / 15% / 10% / 10% / 10% | the 30% skill |
| Focused | 7,000 | 70% / 10% / 10% / 10% | the 70% skill |

Each skill level reached adds 489 master XP plus 44 for each level the skill had before. Knowledge counts only the main skill.

### Adaptations held

| Milestone | Ordinary | Focused |
|---|---|---|
| 1 adaptation | 1 h | 1 h |
| 2 adaptations | 3 h | 2 h |
| 3 adaptations | 5 h | 3 h |
| 4 adaptations | 10 h | 6 h |
| 5 adaptations | 16 h | 12 h |
| 6 adaptations | 29 h | 19 h |
| 8 adaptations | 74 h | 51 h |
| 10 adaptations | 169 h | 115 h |
| 12 adaptations | 340 h | 225 h |

### Knowledge in the main skill

| Milestone | Ordinary | Focused |
|---|---|---|
| First level of a Minor adaptation (2 knowledge) | 3 h (main skill level 2) | 1 h (main skill level 3) |
| First level of a Utility adaptation (4 knowledge) | 4 h (main skill level 3) | 1 h (main skill level 3) |
| First level of a Core adaptation (6 knowledge) | 4 h (main skill level 3) | 1 h (main skill level 3) |
| First level of a Strong adaptation (11 knowledge) | 7 h (main skill level 5) | 2 h (main skill level 5) |
| First level of a Keystone adaptation (17 knowledge) | 12 h (main skill level 8) | 4 h (main skill level 9) |
| A Core adaptation at level 5 (42 knowledge) | 48 h (main skill level 20) | 14 h (main skill level 20) |
| A Strong adaptation at level 5 (73 knowledge) | 116 h (main skill level 34) | 32 h (main skill level 34) |
| A Keystone adaptation at level 5 (111 knowledge) | 206 h (main skill level 47) | 57 h (main skill level 47) |
| Three Core adaptations at level 5 (126 knowledge) | 247 h (main skill level 52) | 68 h (main skill level 52) |

### Snapshot

| After | Ordinary | Focused |
|---|---|---|
| 7 h | skills 5 / 4 / 3 / 2 / 2 / 2; master level 5; 3 adaptations; 12 knowledge | skills 13 / 3 / 3 / 3; master level 7; 4 adaptations; 28 knowledge |
| 20 h | skills 11 / 10 / 7 / 5 / 5 / 5; master level 11; 5 adaptations; 24 knowledge | skills 25 / 7 / 7 / 7; master level 14; 6 adaptations; 52 knowledge |
| 50 h | skills 20 / 18 / 13 / 10 / 10 / 10; master level 20; 7 adaptations; 42 knowledge | skills 43 / 13 / 13 / 13; master level 24; 7 adaptations; 101 knowledge |
| 100 h | skills 31 / 28 / 20 / 16 / 16 / 16; master level 29; 8 adaptations; 65 knowledge | skills 64 / 21 / 21 / 21; master level 36; 9 adaptations; 164 knowledge |
| 200 h | skills 46 / 41 / 31 / 24 / 24 / 24; master level 42; 10 adaptations; 110 knowledge | skills 93 / 31 / 31 / 31; master level 52; 11 adaptations; 251 knowledge |
| 500 h | skills 76 / 69 / 52 / 41 / 41 / 41; master level 68; 13 adaptations; 200 knowledge | skills 150 / 53 / 53 / 53; master level 85; 14 adaptations; 422 knowledge |

## Estimated time to level one skill

Estimates only. Each row assumes every hour is spent on that skill's activity as shown, with the default configuration, before repeat-location decay, farm limits, XP boosts, and multipliers.

| Skill | Assumed hour | XP per hour (ordinary / focused) | Level 5 (ordinary / focused) | Level 10 (ordinary / focused) | Level 25 (ordinary / focused) | Level 50 (ordinary / focused) |
|---|---|---|---|---|---|---|
| Agility | Ordinary: 2,000 blocks on foot, a quarter sprinting. Focused: sprinting all hour. | 1,200 / 6,500 | 7.1 h / 1.3 h | 18 h / 3.4 h | 77 h / 14 h | 258 h / 48 h |
| Architect | Ordinary: 200 blocks placed. Focused: 1,300 blocks placed. | 900 / 6,000 | 9.4 h / 1.4 h | 24 h / 3.7 h | 103 h / 15 h | 344 h / 52 h |
| Axes | Ordinary: 60 logs and 20 axe hits. Focused: 600 logs. | 1,300 / 3,600 | 6.5 h / 2.4 h | 17 h / 6.1 h | 71 h / 26 h | 238 h / 86 h |
| Blocking | Ordinary: 30 hits blocked. Focused: 200 hits blocked in a fight. | 900 / 6,000 | 9.4 h / 1.4 h | 24 h / 3.7 h | 103 h / 15 h | 344 h / 52 h |
| Brewing | Ordinary: 5 potions used. Focused: 40 potions used. | 500 / 4,000 | 17 h / 2.1 h | 44 h / 5.5 h | 185 h / 23 h | 620 h / 78 h |
| Chronos | Ordinary: Moving most of the hour. Focused: the same with a clock in the off hand. | 3,000 / 15,000 | 2.8 h / 34 min | 7.3 h / 1.5 h | 31 h / 6.2 h | 103 h / 21 h |
| Crafting | Ordinary: 30 crafts. Focused: 400 crafts of mid-value items. | 300 / 4,000 | 28 h / 2.1 h | 73 h / 5.5 h | 308 h / 23 h | 1,033 h / 78 h |
| Discovery | Ordinary: 150 new chunks, 3 untouched chests, 20 new things. Focused: 1,500 chunks, 15 chests, 60 new things. | 900 / 5,000 | 9.4 h / 1.7 h | 24 h / 4.4 h | 103 h / 19 h | 344 h / 62 h |
| Enchanting | Ordinary: 2 table enchants. Focused: 40 table enchants. | 300 / 6,000 | 28 h / 1.4 h | 73 h / 3.7 h | 308 h / 15 h | 1,033 h / 52 h |
| Excavation | Ordinary: 200 blocks dug. Focused: 2,500 blocks dug. | 400 / 5,000 | 21 h / 1.7 h | 55 h / 4.4 h | 231 h / 19 h | 775 h / 62 h |
| Golemancy | Ordinary: One golem working. Focused: several golems building, binding, and working. | 500 / 3,000 | 17 h / 2.8 h | 44 h / 7.3 h | 185 h / 31 h | 620 h / 103 h |
| Herbalism | Ordinary: 40 mature crops and 10 meals. Focused: 250 mature crops. | 1,700 / 8,750 | 5.0 h / 58 min | 13 h / 2.5 h | 54 h / 11 h | 182 h / 35 h |
| Hunter | Ordinary: 15 natural mob kills. Focused: 80 natural mob kills. | 1,650 / 8,800 | 5.2 h / 58 min | 13 h / 2.5 h | 56 h / 11 h | 188 h / 35 h |
| Kinetics | Ordinary: A few falls and knockbacks. Focused: mace or spear combat. | 300 / 3,500 | 28 h / 2.4 h | 73 h / 6.3 h | 308 h / 26 h | 1,033 h / 89 h |
| Nether | Ordinary: 5 Nether mobs and 10 quartz ore. Focused: 30 Nether mobs and 60 quartz ore. | 800 / 4,700 | 11 h / 1.8 h | 28 h / 4.7 h | 116 h / 20 h | 388 h / 66 h |
| Pickaxe | Ordinary: 300 stone and 10 ores. Focused: 1,500 blocks and 40 ores. | 2,700 / 12,000 | 3.1 h / 43 min | 8.1 h / 1.8 h | 34 h / 7.7 h | 115 h / 26 h |
| Ranged | Ordinary: 40 shots, 20 hits, 5 kills. Focused: 300 shots, 150 hits, 40 kills. | 1,100 / 7,000 | 7.7 h / 1.2 h | 20 h / 3.1 h | 84 h / 13 h | 282 h / 44 h |
| Rift | Ordinary: 5 pearls and 2 portal trips. Focused: 60 pearls. | 400 / 4,500 | 21 h / 1.9 h | 55 h / 4.9 h | 231 h / 21 h | 775 h / 69 h |
| Seaborne | Ordinary: 2 minutes swimming and 3 fish. Focused: fishing all hour. | 600 / 7,000 | 14 h / 1.2 h | 37 h / 3.1 h | 154 h / 13 h | 517 h / 44 h |
| Stealth | Ordinary: 10 unaware openers. Focused: 30 sneaking openers and 30 sneaking kills. | 1,600 / 9,000 | 5.3 h / 57 min | 14 h / 2.4 h | 58 h / 10 h | 194 h / 34 h |
| Swords | Ordinary: 15 kills with a sword. Focused: 80 kills with a sword. | 2,400 / 12,800 | 3.5 h / 40 min | 9.2 h / 1.7 h | 39 h / 7.2 h | 129 h / 24 h |
| Taming | Ordinary: 4 breedings and 3 pet kills. Focused: 30 breedings and pet combat. | 300 / 3,500 | 28 h / 2.4 h | 73 h / 6.3 h | 308 h / 26 h | 1,033 h / 89 h |
| TragOul | Ordinary: 60 health taken. Focused: 300 health taken in fights. | 860 / 5,000 | 9.9 h / 1.7 h | 26 h / 4.4 h | 108 h / 19 h | 360 h / 62 h |
| Unarmed | Ordinary: 3 kills bare-handed. Focused: 50 kills bare-handed. | 1,200 / 20,000 | 7.1 h / 26 min | 18 h / 1.1 h | 77 h / 4.6 h | 258 h / 16 h |

## Adaptations

The same data is available as a spreadsheet: [adaptation-costs.csv](/adapt-assets/adaptation-costs.csv).

### Agility

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Featherfoot | Passive: while you sprint, you do not trample farmland. Each higher level adds one more: pressure plates stop triggering under you, then sweet berry bushes stop slowing and hurting you, then powder snow stops freezing you. | 4 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2, 3 | 9 | no |
| Ladder Slide | Passive: on a ladder, vine or other climbable block except scaffolding, look up to climb fast and look down to slide down fast. Look ahead for normal control, or sneak to stop. The top and bottom two blocks of a column stay normal, and a fast slide never ends in fall damage. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | no |
| Marathoner | Passive: sprinting and sprint-jumping use up your food bar more slowly, so you can run farther before you get hungry. Walking, swimming and fighting cost hunger as usual. | 5 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2, 3, 3 | 12 | no |
| Vault | Jump while moving toward a fence right in front of you to leap high enough to clear it. It works on every kind of fence, not on walls or fence gates. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | no |
| Armor-Up | Passive: while you sprint, you build bonus armor up to a cap over a few seconds. When you stop sprinting, or sneak, swim, fly or glide, the armor drains away over a few seconds. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Kip-Up | Jump right after a mob, player or projectile hits you to be pushed onward the way you are moving, or the way you face if you stand still, with a short burst of speed. It has a cooldown. | 4 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6 | 19 | no |
| Roll Landing | Sneak while falling, just before you land, to roll. Part of the fall damage is paid from your food bar instead of your health, as far as your food allows. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Slipstream Slide | Sneak while sprinting to drop flat and slide forward the way you look, keeping your speed and fitting under one-block gaps. Each slide costs a little hunger. At the top level, mobs you slide through are slowed for a moment. | 4 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6 | 19 | no |
| Air Dash | Sprint and jump, then left-click the air to dash forward the way you look. Each sprint-jump gives you dash charges (one per dash, more at the top level) that refill when you land. Each dash costs a little hunger, and an empty food bar stops it. | 4 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10 | 30 | no |
| Cat Reflexes | Passive: while you sprint, a projectile that would hit you can miss instead, and you sidestep a little to one side. It does nothing while you walk or stand still. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Super Jump | Hold sneak and jump to leap much higher than a normal jump, higher at each level. Your jumps go back to normal as soon as you stop sneaking. | 4 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10 | 30 | no |
| Wall Jump | In the air beside a wall, hold sneak to cling to it and stop falling, then let go of sneak to jump up off it. Move backward as you let go to push away from the wall. Each airtime allows a set number of wall jumps, refilled when you land, and clinging slowly uses them up. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Wind Up | Passive: the longer you sprint without a break, the faster you run, up to a top speed after a few seconds. Stopping, sneaking, flying, gliding, swimming or riding resets it. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |

### Architect

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Smart Shape | Sneak and left-click a block with an empty main hand to turn it to its next facing, or, for logs and pillars, its next axis. Each click turns it one step further. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | no |
| Stonecutter Savant | Sneak and left-click with an empty hand while you carry a stonecutter to open a stonecutter screen wherever you are. The stonecutter stays in your inventory. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | no |
| Chalk Line | Craft Chalk Wands, one more kind per level: Straightedge, Polyline Wand, Circle Compass and Arc Bow. Hold one, left-click a block to set the start and right-click blocks to set the next points, and a guide of block markers only you see appears while you hold that wand. Sneak and click the air to clear it. | 4 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6 | 19 | no |
| Mason's Eraser | Passive: hitting a block you placed recently breaks it at once, and the block, with anything stored in it, goes back into your inventory instead of dropping. Only your own placements count, and only for a short time after you place them. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Scaffolder | Passive: blocks you place while sneaking become scaffolds that vanish on their own after a while and come back to your inventory, with anything stored in them. Breaking a scaffold yourself works as normal, and you can have only so many at once. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Silk-Touch Glass | Passive: glass blocks and panes you break with an empty hand, or with an item that is not a tool, drop as themselves instead of shattering. Tinted glass is not covered. | 1 | Utility | 2 | 2 | 1 | 6 | 6 | 6 | yes |
| Steady Hands | Passive: each block you place while sneaking with air under it gives you a few seconds of bridging safety: no knockback while you keep sneaking, a longer fall before you take damage, and slightly faster mining. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Brickbat | Punch a mob with a plain block in your hand, or left-click the air while aiming at one in range, to throw one block from the stack at it instead. Heavier blocks such as obsidian hit harder, knock back and take longer before the next throw. The block drops where it lands, but glass and ice shatter. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Elevator | Craft Elevator Blocks and place two or more in one column, up to a set distance apart. Stand on one and jump to rise to the next one above, or sneak to drop to the next one below. Explosions never destroy them, and a broken one drops as an Elevator Block again. | 1 | Core | 3 | 4 | 1 | 10 | 10 | 10 | no |
| Magic Foundation | Sneak to make tinted glass form under your feet, and keep sneaking to walk out over air on it, up to a set number of blocks. Each block vanishes after a few seconds, and releasing sneak ends it and starts a cooldown. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Redstone Remote | Craft the Redstone Remote, then sneak and left-click a block with it to bind it to that block. Right-click with the remote from any distance to send a short redstone pulse to that block, as a button would. The remote cannot be placed as a torch. | 1 | Core | 3 | 4 | 1 | 10 | 10 | 10 | yes |
| Supply Line | Passive: when you place the last block of the stack in your hand, the same block refills that hand from loose stacks in your inventory, then from bundles, backpacks and shulker boxes you carry. Refills are limited per minute. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Builder's Wand | Sneak while holding a block that matches the block you look at, and a preview shows the matching blocks around it on that face. Place your block on that face to also lay one in front of each of them, paid from your stack. If the stack is too small for the whole face, only your one block is placed. | 1 | Strong | 5 | 6 | 1 | 16 | 16 | 16 | no |

### Axes

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Axe Drop to Inventory | Passive: blocks you break with this skill's tool send their drops straight into your inventory. Anything that does not fit falls at your feet. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | no |
| Lucy's Log-Swapper | Craft logs of one overworld wood into the same number of logs of another wood, so one kind of tree can supply every kind of log you need. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | yes |
| Bark Hide | Passive: each log you break with an axe adds a stack of bark, two hearts of absorption, up to a cap. Hits wear the absorption down as usual, and every stack ends once you go a while without breaking a log. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Leaf-Miner | Sneak and break leaves with an axe to also break the touching leaves of the same kind around them, up to a cap. Mangrove roots work the same way, and everything drops its items as usual. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Shield Splitter | Passive: your axe hits on a mob or player blocking with a shield deal bonus damage. A blocking player's shield also stays disabled for at least a set time, longer than a normal axe hit at higher levels. | 4 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6 | 19 | no |
| Cleave | Passive: when you hit a mob or player with an axe, up to a few other targets in a short arc in front of you also take a share of the hit. A swing that cleaves costs extra axe durability. | 3 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8 | 20 | no |
| Sunder | Passive: each axe hit on a mob or player adds a shred stack, which lowers its armor and armor toughness, up to a cap. All stacks fade when you stop hitting that target for a few seconds. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Throwing Axe | Left-click the air with an axe in your main hand to throw it as a spinning projectile that deals a share of the axe's melee damage to what it hits. The axe then drops where it lands, or flies back to your hand at the top level. Each throw costs axe durability. | 4 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10 | 30 | no |
| Axe Chop | Right-click a log with an axe to break the highest log of its trunk, as if you had broken it yourself. Each click takes more logs at higher levels, and every log costs axe durability. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |
| Axe Ground Smash | Jump, then sneak in midair with an axe in your main hand and land still sneaking to smash the ground. Every mob and player around you, except your pets, takes damage and is knocked back, most at the center. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |
| Wood-Miner | Sneak and break a log with an axe to also break every log of the same kind within range, up to a cap. With Drop to Inventory, what they drop goes straight into your inventory. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |

### Blocking

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Chains of Mephistopheles | Craft chainmail helmets, chestplates, leggings and boots, armor that has no crafting recipe in vanilla. Learning it cannot be undone. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | yes |
| Craftable Horse Armor | Craft horse armor in leather, iron, gold or diamond. Learning it cannot be undone. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | yes |
| Craftable Saddle | Craft saddles for horses, donkeys, mules, camels, pigs and striders. Learning it cannot be undone. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | yes |
| Phalanx Crafter | Craft shields with an extra recipe. At level 2, reinforce a shield into a Netherite-Reinforced Shield: it has far more durability, comes out fully repaired and keeps its enchantments and banner design. A shield with no design gets a default one. | 2 | Minor | 1 | 1 | 0.5 | 2 | 2, 2 | 4 | no |
| Bastion Stance | Sneak while blocking with a shield to resist knockback, explosion knockback included. Projectiles that hit you in that pose deal less damage, and some are stopped completely. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Interpose | Sneak while blocking with a shield near another player at low health, and part of each hit they take lands on your shield as lost durability instead. Each cover also costs you a little hunger. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Shield Wall | Passive: while you block with a shield, facing incoming shots, other players behind you take less damage from those projectiles. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Shieldbearer's Resolve | Passive: when an axe hit disables your shield, the shield comes back sooner and you get Resistance while it is down. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Tempered Guard | Passive: each time a hit you block wears your shield, there is a chance to repair some durability on the shield and on your first damaged armor piece, boots first. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Bulwark Bash | Sprint, jump and hit a target while falling, with a shield in your off hand, to bash it. The target takes extra damage and is knocked back and slowed, and everything else around it is knocked back and slowed too. Each bash puts your shield on cooldown. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Counter Guard | Passive: each hit you take while blocking with a shield adds a counter stack, up to a cap. With stacks stored, each hit you take while holding a shield has a chance to strike back at the attacker, or a projectile's shooter, for damage that grows with your stacks. Each strike spends a stack. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Mirror Block | Passive: a projectile that hits you while you block with a shield may fly back the way it came, carrying a share of its damage. A projectile that was already sent back cannot be sent back again. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Multi-Armor | Left-click an elytra onto a chestplate in your inventory, or the reverse, to merge them. Worn, the item is a chestplate on the ground and becomes the elytra when you fall a few blocks. Sneak and drop it to split it apart. If it is destroyed, everything merged into it is lost. | 1 | Strong | 5 | 6 | 1 | 16 | 16 | 16 | no |
| Perfect Guard | Raise your shield just before a hit lands, facing the attacker, to cancel the hit. The attacker is staggered: pushed back and given Slowness and Weakness for a moment. It has a short cooldown. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |

### Brewing

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Bottled Blindness | Brew Potions of Blindness: whoever drinks one or is hit by its splash sees only a few blocks ahead and cannot sprint. A level II version lasts a shorter time. Load the stand by hand, since hoppers do not start these brews. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | yes |
| Bottled Darkness | Brew Potions of Darkness: whoever drinks one or is hit by its splash sees the world fade dark in slow pulses. Load the stand by hand, since hoppers do not start these brews. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | yes |
| Bottled Decay | Brew Potions of Wither: whoever drinks one or is hit by its splash loses health over time, and it can kill. A level II version drains faster for a shorter time. Load the stand by hand, since hoppers do not start these brews. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | yes |
| Bottled Fatigue | Brew Potions of Mining Fatigue: whoever drinks one or is hit by its splash mines and swings much more slowly. A level II version is stronger and shorter. Load the stand by hand, since hoppers do not start these brews. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | yes |
| Bottled Hunger | Brew Potions of Hunger: whoever drinks one or is hit by its splash loses food faster. A level II version drains faster for a shorter time. Load the stand by hand, since hoppers do not start these brews. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | yes |
| Bottled Nausea | Brew Potions of Nausea: whoever drinks one or is hit by its splash sees the screen warp and sway. A level II version lasts a shorter time. Load the stand by hand, since hoppers do not start these brews. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | yes |
| Bottled Absorption | Brew Potions of Absorption, which give you extra hearts that soak up damage for a while. A level II version gives more extra hearts for a shorter time. Load the stand by hand, since hoppers do not start these brews. | 1 | Utility | 2 | 2 | 1 | 6 | 6 | 6 | yes |
| Bottled Haste | Brew Potions of Haste, which make you mine and swing faster while they last. A level II version is stronger and shorter. Load the stand by hand, since hoppers do not start these brews. | 1 | Utility | 2 | 2 | 1 | 6 | 6 | 6 | yes |
| Bottled Life | Brew Potions of Health Boost, which add extra hearts to your maximum health while they last. The new hearts start empty until you heal. A level II version adds more. Load the stand by hand, since hoppers do not start these brews. | 1 | Utility | 2 | 2 | 1 | 6 | 6 | 6 | yes |
| Bottled Resistance | Brew Potions of Resistance, which cut the damage you take while they last. A level II version cuts more for a shorter time. Load the stand by hand, since hoppers do not start these brews. | 1 | Utility | 2 | 2 | 1 | 6 | 6 | 6 | yes |
| Bottled Saturation | Brew Potions of Saturation, which fill your food bar and saturation the moment you drink them. A level II version fills more. Load the stand by hand, since hoppers do not start these brews. | 1 | Utility | 2 | 2 | 1 | 6 | 6 | 6 | yes |
| Lingering Brew | Passive: potions brewed in a brewing stand you placed last longer, by a flat amount plus a share of their length, more at higher levels. Instant effects such as Healing are unchanged. It works only while you are online. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Super Heated Brew | Passive: brewing stands you placed brew faster for each fire or lava block touching them below or on their four sides, and lava speeds them more than fire. It works only while you are online. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |

### Chronos

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Deja Vu | Passive: a hit of the same kind as the last damage you took (falling, fire, a mob's attack, an arrow and so on) deals less damage if it lands within a few seconds of it. Each repeat keeps the memory fresh, and a different kind of damage replaces it. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Pocket Watch | Sneak while falling, with a clock anywhere in your inventory, to drift down slowly for a limited time per fall. The time refills when you land. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Aberrant Touch | Passive: each melee hit adds one level of Slowness to the target and makes it last longer, up to a cap, and costs a little hunger. A few quick hits in a row on one target root it (stop it in place) for a moment. Players get weaker, shorter Slowness than mobs. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Accelerate | Passive: every few seconds, a few random blocks around you are picked and sped up: a crop may grow one stage, and a furnace, smoker, blast furnace or brewing stand skips part of its cooking or brewing time. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Borrowed Time | Passive: part of every hit you take is held back and dealt to you later instead, in small payments once a second over the next several seconds. Delayed damage is never delayed again, and the payments do not knock you back. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Overtime | Passive: beneficial potion effects you receive last longer, up to a cap per effect. At the top level, harmful effects on you also wear off sooner. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Temporal Echo | Passive: when you shoot an arrow or throw a snowball, egg or ender pearl, a copy launches from you a moment later in the same direction, a little slower. Echoed pearls never teleport you. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Instant Recall | Click with a clock in your hand to rewind: you are pulled back along your path to where you stood a few seconds ago, with the health and hunger you had then. Each recall uses up the clock and then costs a share of your health, never killing you. Your inventory is not rewound. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |
| Rewind | Sneak and press swap hands to mark where you stand, along with your health and hunger. Sneak and press it again before the mark fades to jump back there with that health and hunger. Each rewind costs hunger points and has a cooldown. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |
| Stasis Field | Sneak and right-click with an amethyst shard to open a stasis field around you: a sphere where mobs slow to a crawl and cannot jump, and arrows and other projectiles hang in the air until it ends. Each cast uses the shard and has a cooldown. Players, your pets and your minions are not slowed. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |
| Time Bomb | Craft Time Bombs and right-click to throw one. Where it lands, a field opens for a few seconds: mobs and projectiles inside freeze in place, and players inside move, mine and attack slower and hang in place if caught in midair. Throws have a cooldown, and your pets are spared. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |
| Time in a Bottle | Craft a chrono bottle (the Time in a Bottle item) and carry it: it slowly fills with stored time, up to a cap. Right-click a furnace, smoker, blast furnace, brewing stand, campfire, crop, sapling or baby animal with it to spend that time making it cook, brew, grow or age faster. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |
| Hourglass Guard | Passive: when a hit would kill you, you are left at half a heart instead and cannot be hurt for a moment, and mobs and players around you are slowed. This has a long cooldown. | 3 | Keystone | 7 | 6 | 0.7 | 17 | 17, 16, 21 | 54 | no |

### Crafting

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Bulk Artisan | Shift-click a crafting result to craft the full batch as usual, then keep crafting it with matching materials from your inventory, up to a cap of extra items per click. | 5 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2, 3, 3 | 12 | no |
| Compactor | Sneak and press swap hands while looking at a crafting table to pack the ingots, gems, raw ores, coal, redstone, lapis and glowstone dust you carry into their blocks. A material needs at least a full stack to start, and leftovers too few for a block stay loose. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | no |
| Craftable Leather | Put the item shown in this adaptation's recipe on a lit campfire to cook it into leather, so you get leather without hunting animals. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | yes |
| Crafting XP | Passive: taking an item you crafted from the result slot drops experience orbs, more at higher levels. It has a cooldown, the amount does not grow with how many you craft at once, and conversions such as ingots to blocks give nothing. | 7 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2, 3, 3, 4, 4 | 20 | no |
| Craftable Skulls | Craft mob heads: skeleton skull, wither skeleton skull, zombie head, creeper head and dragon head. Wear one or place it as a block, and use wither skeleton skulls to summon the Wither. | 1 | Utility | 2 | 2 | 1 | 6 | 6 | 6 | yes |
| Provisioner | Passive: crafting food can give you extra portions, and so can food finishing in a furnace or smoker near you, where the extra portions go into its output. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Thrifty Hands | Passive: when you craft something from at least three different materials, you may get one of those materials back. A shift-click batch refunds at most one. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Masterwork | Passive: each tool (pickaxe, axe, shovel, hoe, sword), armor piece or wolf armor you craft may come out Masterwork, with bonus durability shown as Masterwork on the item. A Masterwork piece may also gain a free level one enchantment, and at full level a small attack damage or armor bonus (Masterwork Edge). | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Ore Reconstruction | Craft ore blocks: every overworld ore in both its stone and deepslate form, plus nether gold ore, nether quartz ore and ancient debris. Use them for building or to put ore where you want it. | 1 | Core | 3 | 4 | 1 | 10 | 10 | 10 | yes |
| Portable Tables | Right-click or left-click the air while holding a crafting table, anvil, grindstone, stonecutter, cartography table or loom to use it without placing it. Each open costs hunger and puts that item on a short cooldown, and items you leave inside are lost when you close it. | 1 | Core | 3 | 4 | 1 | 10 | 10 | 10 | yes |
| Tinkerer | Passive: when you repair two damaged tools, weapons or armor pieces of the same type by crafting them together, the result keeps the higher level of every enchantment on either. Below full level, a failed roll loses one random enchantment. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| A Boutilier's Backpacks | Craft a Backpack, then right-click while holding it to open its own storage, which holds several full stacks. Recraft an empty Backpack to switch it between plain slots and bundle-style storage counted by weight. A Backpack cannot go inside another Backpack. | 1 | Strong | 5 | 6 | 1 | 16 | 16 | 16 | yes |
| Deconstruction | Drop an item, then sneak and right-click it with shears to break it into half of the material it was mostly made from. Armor must be fully repaired first, and each use wears down the shears. | 1 | Keystone | 8 | 8 | 1 | 24 | 24 | 24 | no |

### Discovery

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Insight | Passive: look at a mob or player within range to see its health, armor, attack and owner. Higher levels add its potion effects, then its speed and jump, then its defenses and detection range, and at the top level short readouts of the mobs and players around it. | 5 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2, 3, 3 | 12 | no |
| Relic Appraiser | Sneak and right-click while holding a music disc, mob head or skull, armor trim template or pottery sherd to appraise it for skill XP, more for rarer kinds, plus some skill XP in one random other skill. Each item can be appraised once, and a head keeps its mark when placed and broken. | 5 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2, 3, 3 | 12 | no |
| Archaeologist | Passive: each suspicious sand or gravel you finish brushing has a chance to give you a bonus reward on top of the normal find: brick, clay, bone, flint, string or coal, or sometimes a diamond, emerald, gold ingots or amethyst shards. | 6 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7, 8 | 34 | no |
| Cartographer Pulse | Sneak and right-click with a compass to point it at the nearest structure of your chosen kind, villages and other jigsaw structures by default. A glowing line only you see shows the direction, and chat gives its coordinates. | 4 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6 | 19 | no |
| Keen Eye | Passive: chests and spawners ahead of you that you have a clear line of sight to get a glowing outline only you can see. The scan repeats every second or so as you look around. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Sixth Sense | Passive: your action bar names the nearest structure around you with its direction and distance, and a short line only you see points to each new one. Your experience bar fills as you get closer, without changing your experience. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Trailblazer | Passive: the first time you enter each biome or structure type, you earn skill XP, more for a structure, and get a short burst of speed. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Villager Attraction | Right-click a villager to trade: there is a chance you get Hero of the Village prices while its trade screen is open. Each time this works it spends experience levels, and without enough levels the villager shakes its head instead. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| World Armor | Passive: you gain bonus armor from the blocks around you, more the harder they are, such as stone, deepslate or obsidian. In open air or among soft blocks you get little or none. | 3 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5 | 13 | no |
| Field Notes | Passive: each kill of a kind of mob banks a little extra damage for your hits against that kind, up to a cap per kind. Your first kill of each kind also pays a large skill XP bounty. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Better Mending | Sneak and left-click with a damaged Mending item in your main hand to spend your experience points repairing it. Each click repairs a set amount of durability per point, up to a limit of points per click. | 6 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20, 23 | 96 | no |
| Experimental Resistance | Passive: when a hit would leave you at low health or kill you, some of your experience levels are spent to cut its damage by a share. Without enough levels the hit lands in full. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |
| Polymath | Passive: each of your skills at or above a set level raises all the skill XP you earn by a share, up to a cap. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |
| Experimental Unity | Passive: each time you gain experience, one of your skills picked at random also gains some skill XP, and Discovery gains a little. | 7 | Keystone | 7 | 6 | 0.7 | 17 | 17, 16, 21, 26, 31, 36, 41 | 188 | no |

### Enchanting

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| XP Return | Passive: each enchant you make at an enchanting table gives back some experience as orbs at your feet. It has a cooldown, so enchants made close together return only once. | 7 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2, 3, 3, 4, 4 | 20 | no |
| Arcane Siphon | Passive: killing a mob that wears or holds enchanted gear gives you Enchanting skill XP for each different enchantment on that gear and may drop one of those enchantments as a book. Players count only once this adaptation is at its top level. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Lapis Return | Passive: after you enchant at an enchanting table, some of the lapis lazuli the enchant used may come back to your inventory, more at higher levels but never more than it took. Refunds have a cooldown. | 3 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5 | 13 | no |
| Rune Sight | Passive: when you put an item in an enchanting table, your action bar names the enchantment behind each offer, with its level and cost. At first only the top offer is shown, and more are shown as you level up. | 3 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5 | 13 | no |
| Anvil Savant | Passive: combining, repairing and renaming items at an anvil costs you fewer experience levels. The anvil shows the lowered cost before you take the result. | 4 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10 | 30 | no |
| Bookshelf Attunement | Passive: enchanting table offers come out as if more bookshelves stood around the table, higher in level and in cost. | 4 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10 | 30 | no |
| Curse Cleansing | Put an item with Curse of Binding or Curse of Vanishing in a grindstone, then sneak while taking the result. You get the item back with only its curses removed, keeping its other enchantments, name and damage, plus Enchanting skill XP for each curse. | 4 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10 | 30 | no |
| Grindstone Recovery | Passive: when you take a grindstone result that strips enchantments, you may also get one of them back as an enchanted book, plus some bonus experience. Curses never come back. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Offer Reroll | Sneak and right-click an enchanting table, or sneak and right-click the air while looking at one nearby, to replace its offers with new ones. Each reroll uses lapis lazuli and experience levels. | 4 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10 | 30 | no |
| Tome Rebinding | Look at an anvil and drop an enchanted book that holds two or more enchantments to split it into single-enchantment books, for experience levels. At lower levels one enchantment may be lost in the split. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Echo of Knowledge | Passive: experience you collect while holding an enchanted book in your main hand also charges the book, and you still keep the experience. When the charge fills, one of the book's enchantments rises a level, up to the vanilla maximum. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |
| Quick-Click Enchant | Pick up an enchanted book and left-click it onto an item in your inventory to apply its enchantments, with no anvil and no experience levels. Enchantments the item cannot take stay on the book, and an item cannot go over a cap on total enchantment levels. | 7 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20, 23, 26 | 122 | no |
| Infusion Transfer | Put gear in the left anvil slot and an enchanted item or book in the right, then right-click the gear with an empty cursor to move the highest enchantment it can take onto it, for experience levels. The right item may be destroyed, and if it survives it keeps its other enchantments. | 5 | Keystone | 7 | 6 | 0.7 | 17 | 17, 16, 21, 26, 31 | 111 | no |
| Soul Link | Sneak and right-click an anvil while holding an enchanted item to link it, one item at a time. When you die, the linked item stays out of your drops and comes back when you respawn, for a cost in experience levels. Without enough levels it drops as usual. | 5 | Keystone | 7 | 6 | 0.7 | 17 | 17, 16, 21, 26, 31 | 111 | no |

### Excavation

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Shovel Drop to Inventory | Passive: blocks you break with this skill's tool send their drops straight into your inventory. Anything that does not fit falls at your feet. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | no |
| Grave Digger | Passive: digging dirt or grass with a shovel can turn up bone loot such as bones, bone meal or a skeleton skull. Rarely it also opens a grave, raising a zombie or skeleton that attacks you. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Hasty Excavator | Passive: when you start breaking any block, you break blocks faster for a few seconds, long enough to finish slow ones. Each level adds more speed. | 3 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5 | 13 | no |
| Mudlark | Passive: digging clay, mud, soul sand or soul soil with a shovel can drop an extra clay ball or block of the same kind. While you stand in water or out in a storm, you dig faster with a shovel. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Soft Fall | Passive: when you land on soft ground such as dirt, grass, sand, gravel, clay, mud, soul sand or snow, you take less fall damage. Higher levels cut more, up to all of it. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Burrow | Sneak and right-click soft ground such as dirt, sand or gravel with a shovel to dig a shaft straight down, one block at a time, stopping at a block that is not soft ground, above lava or above a drop. Each burrow costs hunger and shovel durability per block. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Clod Hurler | Dig soft ground such as dirt, sand or gravel with a shovel while a hostile mob is in sight and in range, and the dug block flies at the nearest one as a clod that damages it. Stronger shovels, heavier blocks and longer throws hit harder, and the block's drop then flies back into your inventory. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Earth Mover | Sneak and right-click with a shovel to send a wave of earth out around you that damages hostile mobs, throws them up and away and slows them. Better shovels deal more damage, and each wave costs hunger. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Seismic Ping | Passive: breaking any block with a shovel or pickaxe has a chance to make a nearby ore glow for a moment, through the ground and in a color only you can see. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Treasure Hunter | Passive: digging sand, gravel, mud or clay with a shovel can turn up treasure such as bones, flint, clay balls, a pottery sherd or, rarely, an emerald. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| OMNI - T.O.O.L. | Hold a tool on your cursor and shift-click it onto another tool in your inventory to merge them into one omni-tool, which switches to the right tool as you mine or fight. Sneak and drop it to split it back into its tools. Merged tools never break, but a nearly worn-out one stops working. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |
| Super-Seeing Spelunker | Sneak while holding glow berries in your main hand and an ore block in your off hand to outline every block of that ore around you, through the ground and seen only by you. A scan that finds ore uses one glow berry, and scans have a cooldown. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |
| Tunneler | Sneak and dig soft ground such as dirt, sand or gravel with a shovel to also break the blocks around it in a 3 by 3 plane, upright across your view or flat when you look steeply up or down. Each extra block costs shovel durability. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |

### Golemancy

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Animus Binding | Hold an Animus Core, sneak and right-click a snow, copper or iron golem a player built, and stay near it until the ritual ends. A Blank Animus Core makes a Companion that follows and guards you, and a role core makes a worker. Craft the Artificer's Crook and right-click your golem with it to set its mode and home chest. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Bone Frame | Passive: your Trag'oul skeletal servants answer your Artificer's Crook signals, show you their status while you hold the Crook, and give Golemancy XP for their kills. You can bind a servant as a bone golem with a Blank Animus Core or a Guardian Core. From level 2, runes you set in the Bone Lattice, in your golem roster, apply to every servant you summon. | 3 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5 | 13 | no |
| Golem Mending | Right-click your golem with its healing item to heal it: a copper ingot for a copper golem, a snow block for a frost golem, bone meal for a skeletal servant or bone golem. Higher levels add regeneration near you and at home, and later a golem that dies leaves a Shattered Core: hold it, sneak and right-click a freshly built golem of the same kind to rebuild it as it was. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Node Weaving | Hold a node, sneak and right-click a block face to attach it. A node marks a work area for your working golems or, as a Deposit Node on a chest, a place to deliver. Hold the Artificer's Crook to see your nodes, right-click one with it to set its channel, filter and area, and sneak and left-click it with the Crook to take it back. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Overseer | Hold the Artificer's Crook, sneak and left-click the air to pick a signal (Follow, Hold, Home or Work), then left-click the air to send it to your golems nearby. Higher levels add Sic, which sends your fighting golems after the target you look at, a channel for the Crook, a Rally that calls far golems to you, and a formation that gives you armor. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Angler Core | Bind a golem with an Angler Core (hold the core, sneak and right-click the golem), put a fishing rod in its home chest and attach a Fishing Node to the side of a block facing open water. The golem fishes there and delivers each catch. Higher levels add luck, a junk filter, faster catches in the rain and double catches. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Breaker Core | Bind a golem with a Breaker Core (hold the core, sneak and right-click the golem) and attach a Breaker Node, listing the blocks to mine in its filter. The golem breaks those blocks in the node's area and delivers the drops. Higher levels mine harder blocks, and Silk Touch, Fortune and blocks above iron tier need a matching pickaxe in its home chest. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Copper Frame | Passive: you can bind copper golems, and your bound copper golems get extra health, carrying room and speed. They never turn into statues as they oxidize, and each oxidation stage gives them armor but slows them. Higher levels double that armor, add Speed II when lightning strikes near them and remove the slowdown. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Frost Frame | Passive: your bound frost golems get extra health, and their snowballs deal real damage to their target and to hostile mobs. Rain and water never hurt them, and warm biomes hurt them less, then not at all. Higher levels add Slowness on hit, a chance of an extra snowball and a freeze after several quick hits. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Gatherer Core | Bind a golem with a Gatherer Core (hold the core, sneak and right-click the golem) to have it pick up dropped items around its home, or in the areas of your Collection Nodes, and deliver them to a Deposit Node or its home chest. Higher levels store experience orbs as essence you take from its window, pull items in and grab them from farther away. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Guardian Core | Bind a golem with a Guardian Core (hold the core, sneak and right-click the golem) and it attacks hostile mobs around you while it follows you, around its home, or in the area of a Guard Node you place. Higher levels draw mobs off you onto it, send it after whatever hurts you, cut your damage near it and give it Resistance at low health. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Harvester Core | Bind a golem with a Harvester Core (hold the core, sneak and right-click the golem) and attach a Harvest Node with its area over your field. The golem harvests ripe crops there, replants them from the drops and delivers the harvest. Higher levels add more crops, bone meal from its home chest on young crops, tilling, and a chance of extra drops. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Iron Frame | Passive: you can bind iron golems, and your bound iron golems get extra health, armor and attack damage, and heal more from an iron ingot. Higher levels make their punches also hit nearby hostile mobs and add Colossus Form, a toggle in the golem's window that grows it to full size with more attack, though it takes no jobs while grown. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Lumber Core | Bind a golem with a Lumber Core (hold the core, sneak and right-click the golem) and attach a Lumber Node with its area over the base of your trees. The golem fells natural trees there from the top down and delivers the logs, and never cuts builds made of logs. Higher levels replant saplings, sweep leaves and fell wide trees and huge fungi. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Rancher Core | Bind a golem with a Rancher Core (hold the core, sneak and right-click the golem) and attach a Pasture Node over your pen. The golem breeds pairs, with breeding food from its home chest, until each species reaches the node's keep count. Higher levels shear sheep, milk into buckets from its home chest, and let iron golems cull adults above the keep count. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Sorter Core | Bind a copper golem with a Sorter Core (hold the core, sneak and right-click the golem) and attach an Input Node to a chest or barrel. The golem empties that container into the containers around it that already hold each item. Higher levels sort by item group, add Filter Nodes for chosen items and restocking, and let you fetch items from the Input Node's window. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Stasis | Hold the Artificer's Crook, sneak and right-click one of your golems to pack it into a Dormant Golem block in your inventory. Place the block anywhere to wake the golem with its cores, runes, cargo and health. Higher levels pack instantly, heal golems while packed and let you recall a golem from your roster. | 3 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8 | 20 | no |
| Golem Masterwork | Infuse a Masterwork Heart at the Animus Plinth, open a golem's window (right-click it with the Artificer's Crook), pick up the Heart and click the Masterwork slot. That golem becomes a masterwork with an extra rune slot and more health, and higher levels give it a second core slot and runes that act one tier higher. | 3 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14 | 36 | no |
| Runic Augments | Build an Animus Plinth: a lodestone with a chiseled copper block two blocks out on each side. Sneak and right-click it to set a Blank Rune and the infusion items on it, then right-click the lodestone with the Artificer's Crook to infuse a rune. Click a rune into an empty slot in a golem's window to give it speed, carrying, fire, reach, channels, more drops or armor. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |

### Herbalism

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Herbalist's Myconid | Craft mycelium, the ground of mushroom fields, which you otherwise only collect with Silk Touch. Spore Bloom spreads from it. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | yes |
| Herbalist's Terralid | Craft grass blocks, which you otherwise only collect with Silk Touch. Grass spreads from them onto nearby dirt in the light. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | yes |
| Hoe Drop to Inventory | Passive: blocks you break with this skill's tool send their drops straight into your inventory. Anything that does not fit falls at your feet. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | no |
| Mushroom Maker | Craft red and brown mushroom blocks, and mushroom stems from them, which you otherwise only get with Silk Touch. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | yes |
| Spore Bloom | Sneak and place a red or brown mushroom on mycelium or podzol to start a bloom instead: the dirt and grass around it turn into that same ground, spreading outward, and flowers on it become mushrooms. Each bloom uses mushrooms and some food. | 5 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2, 3, 3 | 12 | no |
| Webby Creator | Craft cobwebs, which you otherwise only get with shears or Silk Touch. A placed cobweb slows any mob or player that walks into it. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | yes |
| Bee Shepherd | Passive: while you hold a flower in either hand, a pulse every few seconds grows the crops around you and pulls nearby bees toward you. Each pulse costs some food, and every bee near you lets it grow more crops. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Herbalist's Hippo | Passive: every food you eat gives you extra hunger points and the same amount of extra saturation on top of its own, so each meal fills you more. | 7 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7, 8, 9 | 43 | no |
| Herbalist's Luck | Passive: breaking grass can drop melon seeds, pumpkin seeds or cocoa beans, and breaking a flower can drop a potato, carrot, beetroot or apple. | 7 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7, 8, 9 | 43 | no |
| Rooted Footing | Passive: you never trample farmland. When you land on farmland, grass, moss, mycelium or dirt, part of the fall damage is paid from your food bar instead of your health. | 1 | Utility | 2 | 2 | 1 | 6 | 6 | 6 | yes |
| Seed Sower | Sneak and right-click with seeds, a carrot, a potato or nether wart to plant it on the empty farmland around the spot you look at, or on soul sand for nether wart. Each spot uses one item. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Compost Cascade | Sneak and right-click a composter to compost the drops lying around it and the compostable items you carry, and to harvest and replant the ripe crops nearby. The compost grows the young crops around it, fills the composter and pays out bone meal, sometimes with a rare extra item. | 6 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12, 13 | 55 | no |
| Harvest & Replant | Right-click a fully grown crop with a hoe to harvest it and replant it from its own seeds. From level 2 the ripe crops around it are harvested and replanted too. Each use costs hoe durability and puts the hoe on a short cooldown. | 3 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8 | 20 | no |
| Growth Aura | Passive: an aura around you slowly grows the crops and other growing plants near you that have open sky above them. Each growth costs a little food, and it stops when your food runs low. | 7 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20, 23, 26 | 122 | no |
| Hungry Shield | Passive: part of each hit you take is paid from your food bar instead of your health, until your food runs low. It starts with contact, drowning, suffocation and freezing damage. Later levels add melee, then fire and lava, then projectiles and explosions, then magic, poison and wither. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |

### Hunter

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Blood Trail | Passive: when your melee hit leaves a mob badly wounded, it leaves a glowing blood trail along its path that only you can see, as long as you stay close enough. The trail fades after a while. | 5 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2, 3, 3 | 12 | no |
| Hunter's Heights | Passive: when you take damage, you jump higher and can fall farther without taking damage, for a few seconds. Each time also gives you a short, strong Hunger effect, and with an empty food bar you get Poison instead. | 5 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2, 3, 3 | 12 | no |
| Items Drop to Inventory | Passive: drops from mobs you kill go straight into your inventory, and so do drops from blocks you break while holding a sword. Anything that does not fit falls at your feet. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | no |
| Hunter's Luck | Passive: when you take damage, you gain extra luck for a few seconds, which improves fishing and loot. Each time also gives you a short, strong Hunger effect. With an empty food bar you get Poison and bad luck instead. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Hunter's Speed | Passive: when you take damage, you get a burst of speed that pushes you along as you move, for a few seconds. Each time also gives you a short, strong Hunger effect, and with an empty food bar you get Poison instead. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Snare Line | Craft the Hunter's Snare, then right-click a block with it to set it on top. A hostile mob that comes close is rooted (stopped in place) for a few seconds, and each snare roots a few mobs before it is used up. You can keep only a few snares set, and each breaks after a while. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Trophy Skinner | Passive: a kill you make while sneaking, or with a projectile from far enough away, may drop extra trophy materials from that mob, such as bones, string, gunpowder or leather, and sometimes its head. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Vanishing Step | Passive: when you take damage, you turn invisible for a few seconds, longer at higher levels. Each time also gives you a short, strong Hunger effect, and with an empty food bar you get Poison instead. It does not restart while you are already invisible. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Adrenaline | Passive: your melee hits deal extra damage while you are below full health. The bonus grows as your health falls and is largest near death. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Big Game Hunter | Passive: your melee hits deal extra damage to big game: ravagers, iron golems, wardens, withers, ender dragons and elder guardians. When you kill one, its loot is rolled once more and some of those extra items drop too. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Hunter's Regen | Passive: when you take damage, you gain Regeneration for a moment. Each time also gives you a short, strong Hunger effect, and with an empty food bar you get Poison instead. It does not restart while you are already regenerating. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Hunter's Resistance | Passive: when you take damage, you gain Resistance for a moment. Each time also gives you a short, strong Hunger effect, and with an empty food bar you get Poison instead. It does not restart while you already have Resistance. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Hunter's Strength | Passive: when you take damage, your attacks deal extra damage for a moment. Each time also gives you a short, strong Hunger effect, and with an empty food bar you get Poison instead. It does not start while you have Strength or the bonus still runs. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Predator Focus | Passive: each melee hit on the same target adds a stack, up to a cap, and every stack after the first adds bonus damage. Switching targets, or going a few seconds without a hit, drops you back to one stack. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |

### Kinetics

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Dead Zone | Passive: while you hold a spear, a mob or player that hits you from close by is pushed away, with a short cooldown between shoves. After a shove, your next spear hit within a moment deals bonus damage. | 3 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5 | 13 | no |
| Heavy Frame | Sneak with a mace or spear in your main hand to plant your feet: you resist knockback from hits and explosions but move slower. It ends when you stop sneaking or switch items. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Impale Pin | Passive: a spear hit landed from a few blocks away, near the end of your reach, gives the target strong Slowness for a moment. Closer hits do nothing, and each target can be pinned once every few seconds. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Lunge Conductor | Passive: when you jab with a spear enchanted with Lunge, its forward push is as strong as a higher Lunge level, and you get an extra dash forward. Boosted lunges have a short cooldown. | 3 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5 | 13 | no |
| Mounted Shock | Passive: your spear hits while riding deal more damage the faster your mount or vehicle is moving, up to a cap. Boosted hits have a short cooldown. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Quake Guard | Passive: each mace smash (a mace hit while falling) that lands braces you for a moment: you resist knockback, gain armor toughness, and can fall a few extra blocks without taking fall damage. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Rebound Anvil | Passive: each mace smash (a mace hit while falling) that lands makes you springy for a moment: you bounce when you land and take less fall damage, ready to go up for another smash. | 3 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5 | 13 | no |
| Rubber Soul | Passive: every landing gives you a little bounce. Landing on a slime block, honey block or bed makes you springier for a moment, so your next landing bounces you higher. Sneak to land without bouncing. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Soft Catch | Passive: falls onto a slime block, honey block, bed, hay bale, powder snow or sponge deal you less damage. For a moment after you bounce off a slime block, honey block or bed, any landing gets the same cut. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Terminal Toggle | Press sneak in midair to switch between a dive, where you fall faster, and a hang, where you fall slowly and drift. Landing ends either one. | 3 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5 | 13 | no |
| Breachwright | Passive: each mace smash (a mace hit while falling) that lands strips some armor and armor toughness from its target for a few seconds, so your next hits deal more damage. Each target can be stripped only once every few seconds. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Charge Lance | Passive: your spear hits deal more damage the faster you are running when they land, up to a cap. It does not work while riding, and boosted hits have a short cooldown. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Meteor Cadence | Sneak while falling with a mace in your main hand to dive, falling much faster until you let go of sneak or land. The dive adds no damage of its own: a mace smash still counts only the height you fell. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Moon Jump | Passive: every jump goes higher, more at each level. Jump while sneaking for an extra-high hop with lower gravity, so you float for a moment at the top. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Phalanx Reach | Passive: while a spear is in your main hand, you can hit mobs and players, and interact with them, from farther away, such as opening a villager's trades. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Surface Skate | Sprint to skate: the ground loses part of its grip on you, so you keep sliding after you let go of the keys until you slow to a stop. Press sneak on the ground to brake to a halt. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Windburst | Passive: a mace smash (a mace hit while falling) from a few blocks up releases a shockwave that throws the mobs and players around you away, without damaging them. Higher levels need less height, and bursts have a cooldown. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Mass Shift | Sneak and press swap hands while looking up for Titan form (bigger, with more attack damage and health but Slowness), down for Pocket form (smaller and faster, with less damage and health), or straight ahead to return to normal. A form lasts until you change it, die or log out. | 3 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14 | 36 | no |

### Nether

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Crimson Feast | Right-click with a crimson or warped fungus, crimson or warped roots, nether sprouts, or weeping or twisting vines to eat it for food and saturation. With a full food bar, sneak to eat anyway. In the Nether, everything you eat or drink also gives you Fire Resistance for a few seconds. | 4 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2, 3 | 9 | no |
| Strider Bond | Passive: striders you ride move faster and keep their full pace off lava. From level 2, when you get off a strider above lava, you land on the nearest safe solid ground instead. | 4 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2, 3 | 9 | no |
| Ashwalker | Passive: magma blocks never hurt you. From level 2, lit campfires do not hurt you either, and at the top level soul fire deals much less damage and stops burning you sooner. | 3 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5 | 13 | no |
| Blaze Leech | Passive: when fire, lava or a magma block hurts you, or you hit a burning mob or player in melee, you have a chance to gain some food and a short burst of Regeneration. It has a short cooldown. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Magma Skin | Passive: while you are on fire, mobs and players that hit you in melee catch fire, and your own melee hits deal bonus damage and set the target burning. | 4 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6 | 19 | no |
| Netherrack Mason | Passive: in the Nether, you mine netherrack, basalt and blackstone, polished forms included, faster for a few seconds after you start on one. Each one you break can drop a bonus: usually another of that block, sometimes gold nuggets, quartz, iron nuggets or a nether brick. | 4 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6 | 19 | no |
| Soul Strider | Passive: soul sand and soul soil no longer slow you, and you walk faster on them as you level. At the top level, stepping onto soul ground gives you a short burst of speed, with a cooldown. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Wither Harvest | Passive: wither skeletons you kill drop extra bones and coal, and have a chance to drop their skull when they did not already drop one. | 4 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6 | 19 | no |
| Wither Resistance | Passive: while you wear netherite armor, each Wither damage tick on you has a chance to be cancelled, higher for each netherite piece. Without netherite it does nothing. | 3 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5 | 13 | no |
| Fire Resistance | Passive: each time fire or burning would hurt you, there is a chance the damage is cancelled. It does not cover lava. | 3 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8 | 20 | no |
| Ghast Ward | Passive: in the Nether, ghast fireballs deal less damage to you and leave you burning for a shorter time. Other explosions there hurt you less too, and so do arrows shot by wither skeletons. | 6 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12, 13 | 55 | no |
| Piglin Broker | Passive: when a piglin near you finishes a barter, it can hand over one of its items again, in a larger amount at higher levels, and sometimes adds a rare bonus such as an ender pearl, obsidian or spectral arrows. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Lava Walker | Passive: in the Nether, while you stand on lava or wade in it, you are pushed across it the way you face, with Fire Resistance and any fire on you put out. Each push costs hunger, and pushes stop when your food runs out or while you fly, glide or ride. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |
| Wither Skull Throw | Right-click with a wither skeleton skull in your main hand to throw it as a wither skull that explodes where it hits and withers what it strikes. Each throw uses one skull and has a cooldown. | 3 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14 | 36 | no |

### Pickaxe

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Pickaxe Drop to Inventory | Passive: blocks you break with this skill's tool send their drops straight into your inventory. Anything that does not fit falls at your feet. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | no |
| Trophy Polish | Passive: breaking a natural mob head, skull or dragon egg with a pickaxe, such as the skulls in ancient cities or the dragon head on an End ship, drops experience orbs. Heads a player placed give nothing. | 5 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2, 3, 3 | 12 | no |
| Deep Core | Passive: hitting deepslate, its cobbled, polished, brick and tile forms, or deepslate ores with a pickaxe raises your mining speed for a few seconds, so deepslate digs about as fast as stone. It is a speed boost, not the Haste effect. | 3 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5 | 13 | no |
| Obsidian Rush | Passive: hitting obsidian or crying obsidian with a diamond or netherite pickaxe raises your mining speed a lot for a few seconds. It is a speed boost, not the Haste effect, and other pickaxes get nothing. | 3 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5 | 13 | no |
| Stone Skin | Passive: each stone, deepslate or similar rock block you mine with a pickaxe adds a stack, and every few stacks raise your Resistance by a level, up to a cap. Resistance lasts a few seconds after each block, and the stacks reset when you stop mining for a few seconds. | 4 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6 | 19 | no |
| Ore Chisel | Right-click an ore with a pickaxe that has neither Silk Touch nor Mending to chisel it, or right-click the air while aiming at an ore close by. Each chisel costs durability and may knock a piece of ore loose while the block stays, and now and then the ore breaks as if mined. | 7 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12, 13, 15 | 70 | no |
| Repair Rhythm | Passive: each block you break with a damaged pickaxe has a chance to repair it a little, and that block then costs no durability. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Autosmelt | Passive: iron, gold and copper ore you mine with a pickaxe drop ingots instead of raw metal, as many as the raw drops would have been, with a small chance of one extra ingot. Silk Touch turns it off. | 4 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17 | 53 | no |
| Quarry Sense | Sneak and right-click with an iron, diamond or netherite pickaxe to scan the rock around you. The nearest ores get an outline in their ore's color that only you can see, through blocks, for a few seconds. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |
| Tunnel Bore | Sneak and mine stone, deepslate or similar rock with a pickaxe to break the face of rock around that block too. The face stands upright in front of you, or lies flat when you look steeply up or down, and only rock in it breaks. | 3 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14 | 36 | no |
| Unbreakable Pact | Passive: your pickaxe never breaks. Wear that would break it leaves it at its last point of durability instead, and each bit of wear has a chance to be ignored. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |
| Pickaxe Silk-Spawner | Passive: a spawner you break with a Silk Touch pickaxe drops as an item that keeps its mob. From level 2, sneaking while you break it works without Silk Touch. | 2 | Keystone | 7 | 6 | 0.7 | 17 | 17, 16 | 33 | no |
| Veinminer | Sneak and mine an ore, obsidian or ancient debris with a pickaxe to break the connected blocks of the same kind with it, up to a cap, with stone and deepslate ores counting as one vein. Each block breaks and drops as if you mined it. | 5 | Keystone | 7 | 6 | 0.7 | 17 | 17, 16, 21, 26, 31 | 111 | no |

### Ranged

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Fetch Shot | Passive: when a projectile you shot lands, dropped items near the impact fly into your inventory. Items that do not fit stay on the ground. | 3 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2 | 6 | no |
| Trajectory Sight | Draw a bow, or sneak while holding a bow, crossbow, trident or throwable item such as a snowball, ender pearl or splash potion, to see a dotted line of where the shot will fly and a ring where it lands. A mob or player in its path glows for you, and with a Heartseeker lock the line shows the arrow's curve. | 5 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2, 3, 3 | 12 | no |
| Arrow Recovery | Passive: when a plain arrow you shot from a bow or crossbow without Infinity hits a mob or player, you may get an arrow back in your inventory. If you do, the arrow that hit cannot also be picked up. | 8 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7, 8, 9, 10 | 53 | no |
| Force Shot | Passive: projectiles you shoot or throw leave faster, so they fly farther and flatter, and faster arrows also hit harder. | 7 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7, 8, 9 | 43 | no |
| Lunge Shot | Shoot an arrow or throw a trident while you are in the air, and the recoil pushes you backward, away from where you look. | 3 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5 | 13 | no |
| Arrow Piercing | Passive: arrows and tridents you shoot pass through extra targets, one more per level, and each target in their path takes the hit. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Floaters | Passive: when a projectile you shot hits a mob or player, it may give the target Levitation, lifting it into the air for a few seconds. Your own pets are never lifted. | 6 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12, 13 | 55 | no |
| Heavy Draw | Passive: arrows, tridents, snowballs and eggs you shoot or throw fly slower but hit much harder. Arrows lose no damage from the slower flight. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Pinning Shot | Passive: when a projectile you shot hits a mob or player, it may pin the target: its movement speed is cut hard for a few seconds and its sideways momentum stops. Your own pets are never pinned. | 6 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12, 13 | 55 | no |
| Ricochet Bolt | Passive: arrows and tridents you shoot bounce off solid blocks instead of stopping, up to a few times. Each bounce makes the projectile faster and adds damage to its next hit. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Web Snare | Craft the Web Snare and throw it: where it hits a block or a target, cobwebs fill the spots around it for a few seconds, trapping anything inside. The webs cannot be broken, blown up or pushed, and vanish on their own. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Heartseeker | Start drawing a bow while looking at a mob or player to lock onto it. It glows red for you, and your arrow curves to it wherever you aim, steering around obstacles. With Arrow Piercing or Ricochet Bolt, the arrow passes through and turns toward another target nearby. | 5 | Keystone | 7 | 6 | 0.7 | 17 | 17, 16, 21, 26, 31 | 111 | no |

### Rift

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Anti-Levitation | Sneak while you have Levitation to end it at once. Until the ability is ready again, you take no fall damage, so the drop is safe. | 1 | Minor | 1 | 1 | 1 | 3 | 3 | 3 | yes |
| Easy Enderchest | Left-click, or right-click the air, while holding an ender chest to open your ender chest without placing it. It has a short cooldown. | 1 | Utility | 2 | 2 | 1 | 6 | 6 | 6 | no |
| Pearl Rebound | Passive: a plain ender pearl you throw bounces once off the first block it hits, curving partly toward where you aim, then teleports you where it lands next. Ender pearl landings also hurt you less. | 4 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6 | 19 | no |
| Rift Resistance | Passive: right-clicking the air with an ender pearl or an eye of ender gives you Resistance for a few seconds, at most once every few seconds. Rift Blink landings, Rift Gate trips and Easy Enderchest opens also give a short, stronger Resistance. | 1 | Utility | 2 | 2 | 1 | 6 | 6 | 6 | no |
| Rift Visage | Passive: while you carry an ender pearl, endermen never turn on you, even if you look at them or hit them. | 1 | Utility | 2 | 2 | 1 | 6 | 6 | 6 | yes |
| Void Magnet | Sneak to pull nearby item drops into your ender chest, a batch every pulse. Drops that do not fit in your ender chest stay on the ground. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Ender Taglock | Sneak and hit a mob with an ender pearl in your main hand to tag it: the pearl becomes a tagged pearl bound to that mob. Right-click to throw it, and the mob, not you, teleports where it lands. Each teleport deals you ender pearl damage. | 3 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14 | 36 | no |
| Inflated Pocket Dimension | Right-click a block with an empty hand to pull a stack of it from your ender chest. Each block you place is topped up again from your ender chest. Sneak and drop an item to put it into your ender chest instead. | 1 | Strong | 5 | 6 | 1 | 16 | 16 | 16 | yes |
| Remote Access | Craft a Reliquary Portkey. Sneak and left-click a chest, barrel or other container with it to bind it, then right-click the Portkey anywhere to open that container. Sneak and left-click the air away from containers to unbind it. | 1 | Strong | 5 | 6 | 1 | 16 | 16 | 16 | no |
| Rift Conduit | Sneak and right-click a container with a plain ender pearl to mark it, then right-click a second container with that marked pearl to link the two. Each time you close one linked container, items in it flow to the other, up to a limit. At the top level the two can be in different worlds. | 4 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17 | 53 | no |
| Rift Blink | In survival, double jump (press jump again in midair) to blink: you teleport where you look, up to a set range. Each blink costs a little health instead of an ender pearl and has a short cooldown. From level 2, reactive mode can blink you away the moment a hit lands, dodging it. | 5 | Keystone | 7 | 6 | 0.7 | 17 | 17, 16, 21, 26, 31 | 111 | no |
| Rift Gate | Craft a recall gate. Sneak and left-click with it to bind it to the block you hit or where you stand, then right-click it to channel for a few seconds, blind and floating, and teleport back there. A finished trip uses up the gate, and you can be hurt while channelling. | 1 | Keystone | 8 | 8 | 1 | 24 | 24 | 24 | no |
| Void Skin | Passive: when any damage would kill you and you carry a plain ender pearl, the pearl is used instead and you teleport to a safe spot nearby, or to world spawn if there is none, with Resistance for a few seconds. It has a long cooldown that shortens with level. | 4 | Keystone | 7 | 6 | 0.7 | 17 | 17, 16, 21, 26 | 80 | no |

### Seaborne

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Coral Gardener | Passive: coral you place does not dry out and die for a while when it is out of water. Use bone meal on live coral for a chance to grow a random coral block in the water beside it, using up the bone meal. Placing coral, prismarine, sea lanterns or sponges gives skill XP. | 5 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2, 3, 3 | 12 | no |
| Ink Veil | Passive: when you take damage in water, you burst out an ink cloud that gives Blindness to the hostile mobs around you. Drowned and guardians also lose you as a target and cannot target you again for a moment. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Organic Oxygen Tank | Passive: underwater your air runs out more slowly, more so with each level. From level 2 you also have Night Vision while you are in water. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Brine Skin | Passive: while you are wet (in water, or with rain falling on you), you have Regeneration and take less damage from every hit. Both keep going for a few seconds after you dry off. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Deep Salvager | Passive: while you are in water, chests and barrels near you get a glowing outline that only you can see. The first time you open one underwater while it touches water, a few extra treasures appear inside, such as prismarine, gold, emeralds or, rarely, a heart of the sea. | 4 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10 | 30 | no |
| Dolphin's Grace | Passive: you move faster in water, more with each level. While you swim (sprint in water) you also get Dolphin's Grace, which lasts a little longer each level. It does nothing while you wear Depth Strider boots. | 7 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12, 13, 15 | 70 | no |
| Fish Whisperer | Passive: you have extra Luck (better fishing catches and chest loot) at all times. While you are in water, fish around you swim toward you, and when you hit a mob in melee, dolphins and axolotls near it attack it too. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Fisher's Fantasy | Passive: each catch you reel in has a chance to bring a bonus catch, an extra fishing item, mostly fish, dropped at your feet with experience orbs and some skill XP. Bonus catches come at most once every few seconds. | 7 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12, 13, 15 | 70 | no |
| Hydro Jet | Sneak while swimming (sprinting in water) to burst forward on a jet of water where you look. Each jet uses a charge and costs some hunger. Charges refill over time, and you cannot jet with an empty food bar. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Rain-Fed | Passive: while you are wet (in water, or with rain falling on you), moving, mining and fighting cost no hunger, and your food bar and then saturation slowly refill. From level 3 this keeps going for a short time after you dry off. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Tidal Ward | Passive: while you are wet (in water, or with rain falling on you), you slowly build absorption hearts up to a cap. Any damage stops the build-up for a few seconds, and the hearts drain away soon after you dry off. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Tidecaller | Sneak while in water or with rain falling on you, or swing your arm while in water, to surge forward where you look on a burst of water. A wall right in front of you stops the surge. While you swim, Hydro Jet takes the sneak instead. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Trident Mastery | Passive: your tridents deal bonus damage, thrown or in melee. A trident you throw flies freely for a moment, then turns and flies back to you, pulling itself out of a block it stuck in. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Turtle Miner | Passive: in water you mine faster, on top of Aqua Affinity, and floating no longer slows your mining. While you mine in water, most of the Mining Fatigue a guardian puts on you is cancelled. | 1 | Core | 3 | 4 | 1 | 10 | 10 | 10 | no |
| Storm Strike | Passive: while you are wet (in water, or with rain falling on you), your melee and thrown trident hits call lightning on hostile mobs: the first hit on each target, then every few hits. The bolt adds damage to the hit and starts no fire. In a thunderstorm it hits harder and comes more often. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |

### Stealth

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Silent Step | Passive: while you sneak, mobs cannot start targeting you, mobs near you stop hunting you, and you take no fall damage. Your melee hits on a target that cannot see you (you sneak outside its view, or you are invisible, your decoy stands or smoke hides you) deal bonus damage. Wardens, phantoms, withers and the ender dragon can still target you. | 3 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2 | 6 | no |
| Trap Sense | Passive: while you sneak, trapped chests, tripwires, pressure plates, sculk sensors and sculk shriekers near you get an outline only you can see. While you sneak, sculk also has a chance to ignore your movement, and at the top level it never hears your movement at all. | 4 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2, 3 | 9 | no |
| Cutpurse | Sneak and hit a pillager, vindicator or piglin in melee while it is not looking at you, or while you are invisible, for a chance to steal items from its loot into your inventory without killing it. Each mob can be robbed once, and it needs Silent Step. | 4 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6 | 19 | no |
| Enderveil | Passive: while you sneak, endermen cannot target or attack you, even when you look at them. At level 2 they leave you alone whether you sneak or not. | 2 | Utility | 2 | 1 | 0.5 | 4 | 4, 4 | 8 | no |
| Item Snatch | Passive: while you sneak, dropped items near you fly straight into your inventory. | 3 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5 | 13 | no |
| Smoke Pellet | Press sneak with gunpowder in either hand to throw a smoke cloud where you look, using one gunpowder. Everything inside is blinded, mobs inside forget their targets, and players inside turn invisible and cannot be targeted by mobs until the cloud fades. Throws have a short cooldown. | 3 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5 | 13 | no |
| Stealth Vision | Passive: while you sneak, you have Night Vision, Blindness cannot affect you, and invisible players near you get an outline only you can see. | 1 | Utility | 2 | 2 | 1 | 6 | 6 | 6 | no |
| Umbral Recovery | Passive: each kill you make while sneaking gives you back some hunger points and saturation, and adds a few seconds to any Invisibility you have, up to a cap. | 4 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6 | 19 | no |
| Decoy Swap | Press sneak twice quickly while your Shadow Decoy stands to trade places with it, if it is within range. Needs Shadow Decoy. | 3 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8 | 20 | no |
| Ghost's Armor | Passive: you slowly build a layer of bonus armor on top of what you wear, up to a cap. The next hit you take that armor can reduce breaks the whole layer, and it starts building again. | 7 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12, 13, 15 | 70 | no |
| Shadow Decoy | Stand up from a sneak to leave a decoy where you stood: a copy of you, skin and gear included, that nearby mobs turn on and attack instead of you for a few seconds. You stay invisible while it stands, and it cannot be hurt. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Sneak Speed | Passive: you sneak faster with each level, and at the top level you sneak at full walking speed. While you sneak you also step up and down single blocks without stopping. | 3 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8 | 20 | no |
| Shadowmeld | Sneak and stay unseen, with no mob or player near you able to see you, for a moment to turn invisible, and mobs cannot target you while it lasts. Being seen, attacking, clicking, taking damage or standing up ends it. Needs Silent Step. | 4 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17 | 53 | no |
| Assassinate | Sneak and hit a mob in melee while it is not looking at you, or while you are invisible: if its max health is under a cap, the hit deals your weapon's own damage times a multiplier, up to a damage cap. It never works on players, bosses or the warden, and needs Silent Step. | 4 | Keystone | 7 | 6 | 0.7 | 17 | 17, 16, 21, 26 | 80 | no |

### Swords

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Machete | Left-click with any sword to cut the grass, leaves, flowers, vines and other plants in front of you in one swing, crops such as carrots and potatoes included. Each plant cut costs sword durability. | 3 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2 | 6 | no |
| Crescent Guard | Passive: when you kill a mob or player while holding a sword, you get Absorption hearts for a few seconds. A stronger or longer Absorption you already have is kept. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Hamstring | Passive: a sword hit on a sprinting player or a fast-moving mob slows it for a few seconds and stops a player's sprint. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Lunge Strike | Passive: a sword hit while you sprint pushes you forward into the target with a small hop, and your reach grows for a moment so you can follow up. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Riposte Window | Passive: when a hit lands on your raised shield, your next sword hit within a moment deals bonus damage. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Whetstone Ritual | Sneak and right-click a grindstone with any sword to sharpen it: you deal extra melee damage for a while. Each sharpening costs sword durability and a few experience levels, and it has a cooldown. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Blade Flow | Passive: each sword hit adds a stack of attack speed, up to a cap. The stacks last a few seconds after your last hit, and taking any damage ends them. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Bloody Blade | Passive: a sword hit makes the target bleed, taking magic damage several times a second for a few seconds. After each bleed starts there is a cooldown, and your own pets never bleed. | 7 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12, 13, 15 | 70 | no |
| Duelist's Focus | Passive: while exactly one hostile mob or player is near you, your sword hits deal more damage, and you take less damage while holding a sword. A mob or player that hits you in such a duel glows for a moment. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Executioner's Edge | Passive: your sword hits deal extra damage to a mob or player whose health is below a set share of its maximum. | 6 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12, 13 | 55 | no |
| Poisoned Blade | Passive: a sword hit gives the target Poison III for a few seconds. Undead mobs and spiders, which Poison does not affect, bleed instead. | 7 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12, 13, 15 | 70 | no |
| Crimson Cyclone | Passive: a critical sword hit (one landed while falling) deals extra damage to the target and to every mob and player around it, and all of them bleed. Each slash costs hunger and sword durability, and your pets are never hit. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |
| Dual Wield Stance | Passive: while you hold a sword in each hand, your sword hits deal more damage. Two swords of the same kind give the larger bonus. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |
| Heirloom Edge | Rename a sword at an anvil to make it an heirloom. Every few kills with it in your hand bank a little permanent damage onto that sword, up to a cap. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |

### Taming

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Fetch | Passive: your idle wolves run to items dropped near you, pick them up and drop them at your feet for you alone to take. A drop is not always fetched on the first try. | 5 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2, 3, 3 | 12 | no |
| Wild Empathy | Passive: feeding a wolf, cat or parrot its taming food has an extra chance to tame it at once. Wolves, bees, polar bears, llamas, pandas and goats that turn on you may lose interest instead. | 5 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2, 3, 3 | 12 | no |
| Battle Bond | Passive: when one of your pets kills a mob, you and your pets near you gain Strength, Speed and Regeneration for a few seconds, and the pets glow briefly. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Beast Recall | Sneak and right-click while holding a lead to teleport your nearest pet in range to a safe spot beside you. Pets already close to you are skipped. Each recall costs hunger and puts the lead on a cooldown. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Mounted Tactics | Passive: while you ride a horse-type mount (horses, donkeys, mules, llamas, camels), a strider or a pig, your hits deal more damage and you take less damage. Horse-type mounts also run faster and jump higher, a strider moves faster and gives you Fire Resistance, and a pig gives you Resistance. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Pack Leader Aura | Passive: your pets inside your aura (an area around you) move faster and get Regeneration while they stay in it. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Stable Hand | Passive: animals you tame or breed get a permanent bonus to speed, jump height and health, and can fall farther without taking damage. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Tame Health | Passive: every pet you own has more maximum health while you are online. The bonus works on pets anywhere in loaded areas, not only near you. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Tame Regeneration | Passive: when a mob or player hurts one of your pets, the pet heals a set amount at once. Each pet can heal this way once every few seconds. | 3 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5 | 13 | no |
| Alpha's Command | Sneak and left-click a mob or player while holding a bone, or aim at one in range, to send your nearby wolves, cats and llamas at it. They attack it for a few seconds with extra damage and speed, and the target glows for you. Each command uses one bone and has a short cooldown. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Guardian Instinct | Passive: when a projectile hits you, your nearest pet may leap in front of it: you take no damage and the pet takes only part of it. Intercepts have a short cooldown. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Shared Pain | Passive: part of each hit you take is spread across your pets near you, and you take the rest. A pet stops taking shared damage once its health drops to a set floor. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Tame Damage | Passive: every pet you own deals more damage while you are online. The bonus works on pets anywhere in loaded areas, not only near you. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Last Breath | Passive: when a hit would kill one of your pets, it is left at half a heart, cannot be hurt for a few seconds and is teleported to a safe spot beside you. Each pet can be saved once per cooldown. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |

### TragOul

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Death Sense | Passive: wounded mobs and players near you glow through walls, visible only to you, once their health drops to a share of their maximum or lower. The outline shifts from yellow toward dark red as their health falls. | 5 | Minor | 1 | 1 | 0.5 | 2 | 2, 2, 2, 3, 3 | 12 | no |
| Blood Pact | Passive: a hit that still deals heavy damage after armor, Resistance and absorption has a chance to give you a few random buffs from Speed, Regeneration, Resistance, Fire Resistance, Absorption, Jump Boost and Night Vision. An even heavier hit adds one more buff. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Bone Harvest | Passive: each mob you kill has a chance to drop a globe only you can pick up: a blood globe gives Regeneration, and a bone globe gives one or more random buffs such as Speed, Resistance or Absorption. Walk over a globe to collect it before it vanishes. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Curse of Frailty | Passive: a mob or player that hits you, in melee or with a projectile, gets Weakness for a few seconds, and at higher levels Slowness too. The same attacker can be cursed again only after a short wait, and your pets and servants are never cursed. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Corpse Explosion | Passive: every mob you or your skeletal servants kill bursts in a blood nova that damages the hostile mobs around its body, for a flat amount plus a share of the dead mob's maximum health. A mob hit by a nova cannot burst again for a few seconds. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Corpse Lances | Passive: each kill fires a lance (a seeking bolt) from the body at the nearest other target for the killing blow's damage, much more if you wear no armor. From level 2 a lance that kills fires another at half damage. Each lance that hits costs you some health, and lances have a short cooldown. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Globe of Pain | Passive: when you hit a target in melee while other mobs or players you can hurt are near you, the hit is split evenly between your target and them, and each share gets a flat bonus. It has a short cooldown. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Marrow Armor | Passive: when a hit lands on you, one bone from your inventory is used up and soaks up a share of the damage. Light hits are ignored, and with no bones nothing is absorbed. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Plague Bearer | Passive: when a mob you poisoned or withered dies with the effect still on it, a stronger dose of that effect jumps to the mobs around it. It can jump on from those mobs a few more times. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Thorns | Passive: when a mob or player hits you, in melee or with a projectile, it takes a fixed amount of damage back, more at higher levels. Reflections have a short cooldown. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Skeletal Servant | Sneak and right-click with bones to raise a skeletal servant that fights hostile mobs near you and whatever you hit or that hits you. You get one servant per level, each in its slot's role: a sword-and-shield Guard, a Bowman or an axe Berserker. Sneak and right-click one with a bone to switch its role. Below level 3 servants expire after a while, and each living one lowers your maximum health. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |
| Soul Siphon | Passive: damage you deal by any means, such as melee hits, arrows or TNT you lit, heals you for a share of it, up to a limit each second. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |
| Will of Pain | Passive: every mob or player that damages you, in melee or with a projectile, loses a small fixed amount of health, and you gain what it actually lost, up to your full health. Your own skeletal servants are never drained. | 5 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20 | 73 | no |
| Last Rites | Passive: when a hit would kill you, you are left at half a heart instead, turn invisible with strong Resistance for a few seconds, and hostile mobs nearby that were targeting you lose track of you. | 5 | Keystone | 7 | 6 | 0.7 | 17 | 17, 16, 21, 26, 31 | 111 | no |

### Unarmed

| Adaptation | Description | Max level | Tier | Base cost | Initial cost | Cost factor | Level 1 cost | Cost per level | Total cost | Permanent |
|---|---|---|---|---|---|---|---|---|---|---|
| Iron Fists | Passive: hits with no tool in either hand deal bonus damage. Punching soft blocks, such as dirt, sand, gravel or leaves, with an empty main hand breaks them faster. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Meditation | Sneak and stand still with both hands empty to meditate: every second you build absorption (extra hearts), up to a cap. Moving, standing up or holding anything stops it, and hitting or being hit blocks it for a few seconds. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Pressure Point | Passive: each hit with no tool in either hand raises the target's Slowness by one level for a few seconds, up to a cap. At higher levels each hit also raises its Weakness the same way. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Second Wind | Passive: when you kill a mob with no tool in either hand, you regain some hunger and saturation and get Regeneration for a moment. It has a short cooldown. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Sucker Punch | Sprint and punch a mob or player with an empty main hand to deal bonus damage on top of the punch, a share of its normal damage. | 5 | Utility | 2 | 1 | 0.5 | 4 | 4, 4, 5, 6, 7 | 26 | no |
| Battering Charge | Sprint at full speed into a mob or player and hit it with both hands empty, or with a shield in either hand, to deal extra impact damage and knock it back the way you face. With a shield, the charge puts the shield itself on cooldown. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Combo Chain | Passive: each hit you land with no tool or weapon in your main hand adds a combo stack, and each stack adds damage to that hit. The combo resets if you go too long between hits, swing and miss, or hit with a weapon. | 6 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12, 13 | 55 | no |
| Disarm | Passive: hits with no tool in either hand have a chance to knock the item out of the target's main hand, or the shield out of its off hand, onto the ground. A mob can also have a piece of its worn armor knocked loose. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Grapple | Sneak and punch a mob or player, with no tool in either hand, to grab it. Within a few seconds, punch again or stop sneaking to hurl it where you look. Each throw costs hunger and has a cooldown, and bosses cannot be grabbed. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Shockwave Clap | Sneak and punch the air or a block, with no tool in either hand, to clap a shockwave that knocks back mobs and players in a cone in front of you. It does no damage, spares your pets, costs hunger and has a cooldown. | 5 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12 | 42 | no |
| Unarmed Power | Passive: while you hold no tool in either hand, your attack damage rises by a share, so every punch hits harder. | 7 | Core | 3 | 2 | 0.6 | 6 | 6, 6, 8, 10, 12, 13, 15 | 70 | no |
| Glass Cannon | Passive: hits with no tool in either hand deal more damage the less armor you wear. With no armor at all your punch damage is multiplied, and with armor on you get a smaller flat bonus that your armor cuts into. | 7 | Strong | 5 | 3 | 0.6 | 11 | 11, 11, 14, 17, 20, 23, 26 | 122 | no |

<!-- generated from the live registry: end -->
