---
title: "Concepts"
description: "Skill XP, knowledge, master level, and ability power"
published: true
date: 2026-11-29T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---

Playing awards skill XP. A skill level awards knowledge for that skill and master XP. Master level sets ability power. An adaptation level costs knowledge; holding the adaptation uses one power at any level.

An adaptation runs only when all of these hold:

- it is learned, and the skill and adaptation are enabled
- the world is not listed in `blacklistedWorlds`
- the game mode is survival or adventure. Creative runs only when `allowAdaptationsInCreative` is true. Spectator never runs
- protectors allow the action
- the player has the adaptation's `adapt.use` node
- no learned id in `adaptationUsageConflicts` blocks it
- no ability-use policy denies it

Active level is 0 when any check fails, and the effect does not run. Other plugins can deny or reprice a use. They cannot grant an adaptation the player has not learned. See [Ability policy, costs and protection](/adapt/50-api-abilities-protection).

## Skills

A skill id is `<namespace>:<name>`, such as `adapt:agility`. Built-in skills are in the `adapt` namespace; addons bring their own. Commands and config entries accept a bare name such as `agility` for `adapt` content. A skill's file is `plugins/Adapt/skills/<namespace>/<name>.toml`, such as `skills/adapt/agility.toml`. Level comes from skill XP through `xpCurve`. The default, `ADAPT_BALANCED`, needs `100 * L^2 + 1200 * L` XP to reach level `L`. Lookups clamp at `experienceMaxLevel`.

Each enabled skill has one advancement tab.

## Adaptations

An adaptation id is `<namespace>:<skill>/<name>`, such as `adapt:agility/air_dash`, and a bare `agility/air_dash` means the same. Its file is `plugins/Adapt/adaptations/<namespace>/<skill>/<name>.toml`, such as `adaptations/adapt/agility/air_dash.toml`. Level 0 is unlearned. The cap is `maxLevel`.

One level costs `max(1, baseCost + baseCost * level * costFactor)` knowledge. Level 1 also costs `initialCost`. A multi-level purchase sums each step. A refund reverses those steps. `hardcoreNoRefunds` returns nothing. Players cannot unlearn a `permanent` adaptation.

`requires` lists adaptations a player must learn first, each written as `<adaptation id>@<level>`, for example `requires = ["adapt:rift/blink@2"]`; a bare id such as `rift/blink@2` is in the `adapt` namespace. Entries may name adaptations from any skill. Learning or leveling is refused until every entry is met by levels the player bought; region-granted levels do not count. An entry naming an unknown adaptation can never be met and is logged as a warning at load. Malformed entries are ignored with a warning. While a learned adaptation requires another, players cannot unlearn the required one below that level. A forced removal also removes the learned adaptations whose requirement it breaks, then any that required those, and logs each removal. A requirement that was already unmet, or that names an unknown adaptation or one in a disabled skill, never causes a removal.

Holding an adaptation uses 1 power at any level; raising it further costs knowledge only. Region-granted adaptations use none. A purchase that fails charges nothing.

Every adaptation file also has `enabled`, `permanent`, `requires`, `showParticles`, and `showSounds`.

## Knowledge

Reaching a skill level pays knowledge: level 1 pays nothing, levels 2 to 5 pay 3 each, levels 6 to 30 pay 2 each, and every level from 31 on pays 3. A skill at level 5 has earned 12 knowledge, at level 15 32, and at level 25 52. See [Progression and costs](/adapt/38-progression-costs) for the full table.

## Master level and power

Each skill level crossed adds master XP:

```
playerXpPerSkillLevelUpBase + i * playerXpPerSkillLevelUpLevelMultiplier
```

`i` is the level just left. Master level uses the same `xpCurve`.

```
maxPower  = max(0, floor(maxPowerScale * sqrt(masterLevel)) + regionPowerBonus)
usedPower = number of learned adaptations that are not region-granted
```

Learning a new adaptation that would exceed `maxPower` fails; raising one you already hold never needs power. If max power drops below used power, Adapt unlearns whole learned adaptations until used power fits and refunds them as a normal unlearn does: the knowledge and Vault refund of their paid levels come back, and nothing comes back under `hardcoreNoRefunds`. It removes adaptations no other learned adaptation requires first, then the lowest-level ones, breaking ties by skill id and then adaptation id; removing a prerequisite also removes and refunds the adaptations whose requirement it breaks. Region grants are not removed.

`regionPowerBonus` is the current WorldGuard `adapt-power-bonus`. It is not saved. See [Protection and region policy](/adapt/08-protection-region-policy).

## Masterwork

A skill at `mutations.requiredSkillLevel` (15 by default) can be masterworked instead of mutated. Debug mode lifts the level requirement.

Each skill takes one path only, and the choice is permanent for the player:

- A masterworked skill can never be mutated, as lead or as partner.
- A skill in a mutation can never be masterworked. That covers both parent skills and the mutated skill.

Once a skill has taken one path, its menus show the other as closed and say which choice closed it. `/adapt masterwork` and `/adapt mutate` refuse for the same reason.

| | Masterwork | Mutation |
|---|---|---|
| Skill level needed | `requiredSkillLevel` on the skill | `requiredSkillLevel` on both skills |
| Knowledge spent | 0 | 0 to mutate; each upgrade level then costs knowledge |
| Learned adaptations | Kept | All unlearned in both skills, their knowledge refunded |
| Levels and knowledge | Kept | The merged skill starts from the lower skill. The higher skill's extra levels and knowledge are lost |

The masterwork page and the Mutate screen show these costs with your own numbers before you confirm.

A masterworked skill's adaptations stay yours to manage. You can still open each one, change its settings, learn and unlearn it, and raise it with knowledge.

A masterworked skill:

- shows under its masterwork name, its own name followed by a gold fleur-de-lis. Chronos becomes Master of Time.
- gives its masterwork perk, listed below.
- turns on the masterwork effects of its adaptations. An adaptation's page lists its effect, dimmed until the skill is masterworked. Config keys that start with `masterwork` on each skill page tune them.
- raises every learned adaptation `masterwork.bonusLevels` levels (1 by default) above its learned level, at no knowledge or power cost. Adaptations that give items, XP or durability stop at their max level; the others act past it. Golemancy gets masterwork groups instead of bonus levels.

| Skill | Masterwork perk |
|---|---|
| Agility | Flow State: each different Agility move made within 3 seconds of the last adds a Flow stack, up to 5, each worth 6% move speed. At 5 stacks Agility moves have no cooldown. Flow ends 3 seconds after you stop moving. You also keep one double jump in mid-air (not while Rift Blink's trigger is Double-jump), and every Wall Jump kick gives it back |
| Architect | Master Plan: a Chalk Line rectangle up to 16x16 is a canvas. Sneak-right-click with the chalk wand and a block in your off hand to fill it from your inventory, one block per spot, and Smart Shape on any block inside turns every block in it |
| Axes | Heavy Blow: land 3 axe hits on one target, each within 4 seconds of the last, and the third becomes a blow that launches the target and swings twice the Cleave arc |
| Blocking | Guard Chain: a Perfect Guard opens a 3-second Riposte. During it Counter Guard always strikes back, Mirror Block reflects every shot, and Shield Wall covers twice the area. A masterworked Perfect Guard slows its attacker without weakening it, so weak attackers still land the hits the Riposte answers |
| Brewing | Volatile Mix: when a splash or lingering potion you brewed lands on a creature already under a different brew of yours, both go off. Both spread 6 blocks around it and act one level stronger for 5 seconds |
| Chronos | Stop the Clock: right-click Time in a Bottle at the air with no block in reach, or press the Stop the Clock key (B by default on the client mod), to freeze every creature and projectile within 8 blocks for 3 seconds. Costs 20 stored seconds and has a 45-second cooldown, shown on the client and pack HUD. A refused stop says why above the hotbar |
| Crafting | Workshop: clicking a recipe in the recipe book at a crafting table or Portable Table takes what your inventory lacks from your ender chest, the Backpacks you carry and containers within 8 blocks |
| Discovery | Naturalist: a species whose Field Notes bonus is at its cap is Studied. Insight reads it in full at once, you see it through walls within 24 blocks, and its first hit on you in each fight deals nothing. A fight ends after 30 seconds without a hit from that creature |
| Enchanting | Steady Anvil: anvils never refuse your work as too expensive. Prior work on an item adds nothing, and the level cost stops at 30 |
| Excavation | Loaded Ground: each block you dig with a shovel adds 1 Earth, up to 64. Earth Mover and Burrow spend 16 Earth in place of their cooldown |
| Golemancy | Artificer's Presence: your golems within 24 blocks of you work 25% faster, hit 25% harder and share your beneficial potion effects for as long as you have them. Each masterwork group also has its own perk, listed under Golemancy masterwork groups |
| Herbalism | Harvest Moon: breaking a ripe crop with a hoe also harvests up to 128 ripe crops of its kind joined to it. Each is replanted with a seed from its own drops and costs the hoe 1 durability, and every 7 spare seeds grow the least grown crop of the field one stage |
| Hunter | Bloodrush: each hit you take raises your Struck boons one level, up to 2 levels, for 8 seconds; hitting back refreshes the timer. Struck boons also cost no hunger and never poison you |
| Kinetics | Perpetual Motion: moving faster than 8 blocks a second stores Momentum, up to 100. Your next mace or spear hit spends it for up to 60% more damage and extra knockback. Stored Momentum shows on the client and pack HUD, or above the hotbar without them |
| Nether | Lavaborn: you swim in lava as you would in water, it never burns you, and you see clearly in it. Hunger drains twice as fast while your eyes are under lava |
| Pickaxe | Deep Reach: a pickaxe mines blocks 3 blocks farther away. Veinminer and Tunnel Bore start from that far block, and its drops come to you |
| Ranged | Called Shot: hold a full draw for 1.5 seconds to Focus. The Focused shot always pins, pierces 2 more targets, and homes in as Heartseeker does |
| Rift | Riftwalker: Rift Blink holds 3 charges and never hurts you. Creatures on a blink's line take 4 damage and glow for 3 seconds |
| Seaborne | Squall: sneak and raise a trident to call a squall for 60 seconds. Within 12 blocks of you it counts as rain for you and other players. 5-minute cooldown |
| Stealth | Living Shadow: your Shadow Decoy strikes the mobs it has drawn for 40% of your weapon damage, and a Decoy Swap leaves a Smoke Pellet cloud at both ends |
| Swords | Parry: swing your sword up to 250 ms before a melee hit lands to cancel the hit and arm Riposte Window. 2-second cooldown |
| Taming | Pack Mind: Alpha's Command sends every combat pet within 32 blocks leaping at the mark, and the pack keeps Battle Bond for as long as the command lasts |
| TragOul | Lichform: the Last Rites spirit lasts twice as long, and a kill made as a spirit brings you back at 50% health |
| Unarmed | Iron Body: sneaking bare-handed blocks 50% of damage from the front. Starting a sneak up to 300 ms before a projectile lands deflects it and adds 2 Combo Chain stacks |

### Golemancy masterwork groups

Masterworking Golemancy merges related adaptations into groups that are learned and leveled as one. Each group also gives a perk of its own:

| Group | Adaptations | Group perk |
|---|---|---|
| Binding | Animus Binding, Node Weaving | Linked Nodes: when nothing within its work radius needs work, a golem goes on to the nearest of up to 3 more nodes of its kind within 96 blocks of its home |
| Golems | Frost Frame, Copper Frame, Iron Frame | Apex Forms: frost golems give hostile mobs within 4 blocks Slowness I, and a copper golem's own hit starts Static Overdrive, once every 20 seconds |
| Gathering | Harvester Core, Lumber Core, Breaker Core, Angler Core, Rancher Core | Wide Fields: harvest, lumber, breaker, pasture and fishing nodes work an area 50% larger on each axis |
| Logistics | Gatherer Core, Sorter Core | Overflow Lines: cargo with nowhere else to go is moved to the nearest container that already holds it, and Gatherers also empty hoppers and chest minecarts in their area |
| Command | Overseer, Golem Mending, Stasis | Field Repair: a golem within 16 blocks of you that drops below 30% health is healed 40% of its maximum health at once from the repair items you carry, once every 30 seconds per golem |

A group's level is the highest level among its members, and each member acts at that level or its own max level, whichever is lower. One group level costs what its dearest member charges for that level, and the group uses one power. On masterworking, each group starts at its highest member's level and raises the other members to it for free; those free levels refund nothing. Unlearning refunds only the levels that were paid for. Bone Frame, Guardian Core, Runic Augments and Masterwork stay on their own.

Masterworking plays a sound, the skill's ceremony, a title and a toast for the player, and sends them a chat line. `masterwork.announce` decides who else is told in chat. See [`[masterwork]`](/adapt/01-installation-configuration#masterwork).

## Wisdom

On the one-second tick, XP past `experienceMaxLevel` grants 1 wisdom and sets that skill's XP back to one level under the cap. Clear commands clear wisdom.

## Storage

Adapt stores one JSON file per player under `data/players/` unless `sql.enabled` is true. SQL stores the profile in `ADAPT_DATA` and the ownership fence in `ADAPT_DATA_FENCE`, either in a MySQL schema or in the local SQLite file `data/adapt.db` (`sql.type`). If a profile cannot be loaded, the player still joins and Adapt stays inactive for that player until the profile loads.

With advancements enabled, local advancement progress lives in `data/advancements.db`, also with SQLite storage. MySQL storage keeps it in `ADAPT_ADVANCEMENT_TEAMS`, `ADAPT_ADVANCEMENT_PLAYERS`, `ADAPT_ADVANCEMENT_PROGRESS`, and `ADAPT_ADVANCEMENT_UNREDEEMED` in the configured schema. `ADAPT_ADVANCEMENT_MIGRATIONS` prevents completed startup imports from repeating; include it when backing up or restoring advancement data. See [SQL and Redis](/adapt/01-installation-configuration#sql-and-redis) for import behavior.

Curves, multipliers, and the key tables are in [Configuration math](/adapt/05-configuration-math).
