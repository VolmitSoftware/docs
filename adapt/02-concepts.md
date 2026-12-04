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

A skill at `mutations.requiredSkillLevel` (15 by default) can be masterworked instead of mutated. A masterwork is permanent for the player, costs nothing, and keeps every learned adaptation. A skill in a mutation cannot be masterworked, and a masterworked skill cannot be mutated. Debug mode lifts the level requirement.

A masterworked skill:

- shows under its masterwork name, its own name followed by a gold fleur-de-lis. Chronos becomes Master of Time.
- gives its masterwork perk, listed below.
- turns on the masterwork effects of its adaptations. An adaptation's page lists its effect, dimmed until the skill is masterworked. Config keys that start with `masterwork` on each skill page tune them.
- raises every learned adaptation `masterwork.bonusLevels` levels (1 by default) above its learned level, at no knowledge or power cost. Adaptations that give items, XP or durability stop at their max level; the others act past it. Golemancy gets masterwork groups instead of bonus levels.

| Skill | Masterwork perk |
|---|---|
| Agility | Press jump again in mid-air for one double jump (not while Rift Blink's trigger is Double-jump), and every Wall Jump kick gives it back |
| Architect | Right-click the air to place the block in your hand on a face up to 10 blocks away; it still uses the block |
| Axes | Killing a creature with an axe, thrown or swung, clears Throwing Axe's cooldown |
| Blocking | A raised shield no longer slows you, and you step up single blocks behind it |
| Brewing | Splash and lingering potions you brewed fly half again as far when thrown |
| Chronos | Chronos costs no hunger: Aberrant Touch and Rewind take no food, and Aberrant Touch works on an empty stomach |
| Crafting | An open crafting table lends the first slots of your ender chest into free inventory slots; what is left goes back when it closes |
| Discovery | Hostile mobs that have you as their target glow red for you through walls until they lose interest |
| Enchanting | Committing an enchant clears the table cooldown, so Offer Reroll is ready again |
| Excavation | Sprinting through soft blocks in front of you with a shovel keeps your sprint and its speed |
| Golemancy | Landing on one of your own golems bounces you back up with no fall damage |
| Herbalism | Hunger drains at half speed while you stand on grass, moss, dirt, mycelium or farmland |
| Hunter | Struck boons cost no hunger and never poison you |
| Kinetics | A mace or spear hit no longer costs your run, so charges and lunges chain |
| Nether | With your eyes in lava you see clearly instead of through the orange fog |
| Pickaxe | Holding any pickaxe lets you mine blocks 1.5 blocks farther away |
| Ranged | Your arrow hits ignore the target's hurt cooldown, so piercing shots, ricochets and volleys all land |
| Rift | Thrown ender pearls have no throw cooldown |
| Seaborne | For 8 seconds after you leave water or rain you still count as wet |
| Stealth | A crouched kill takes the Shadow Decoy and Decoy Swap cooldowns off |
| Swords | A sword kill winds your next swing up at once, so the follow-up lands fully charged |
| Taming | Your own melee hits, sweeps and arrows never hurt your own pets |
| TragOul | Surviving a hit at 4 hearts or less gives you a few seconds of Regeneration I, at most once every 30 seconds |
| Unarmed | Bare-handed with 3 or more Combo Chain stacks, hits no longer knock you back. Needs Combo Chain |

### Golemancy masterwork groups

Masterworking Golemancy merges related adaptations into groups that are learned and leveled as one:

| Group | Adaptations |
|---|---|
| Binding | Animus Binding, Node Weaving |
| Golems | Frost Frame, Copper Frame, Iron Frame |
| Gathering | Harvester Core, Lumber Core, Breaker Core, Angler Core, Rancher Core |
| Logistics | Gatherer Core, Sorter Core |
| Command | Overseer, Golem Mending, Stasis |

A group's level is the highest level among its members, and each member acts at that level or its own max level, whichever is lower. One group level costs what its dearest member charges for that level, and the group uses one power. On masterworking, each group starts at its highest member's level and raises the other members to it for free; those free levels refund nothing. Unlearning refunds only the levels that were paid for. Bone Frame, Guardian Core, Runic Augments and Masterwork stay on their own.

Masterworking plays a sound, the skill's ceremony, a title and a toast for the player, and sends them a chat line. `masterwork.announce` decides who else is told in chat. See [`[masterwork]`](/adapt/01-installation-configuration#masterwork).

## Wisdom

On the one-second tick, XP past `experienceMaxLevel` grants 1 wisdom and sets that skill's XP back to one level under the cap. Clear commands clear wisdom.

## Storage

Adapt stores one JSON file per player under `data/players/` unless `sql.enabled` is true. SQL stores the profile in `ADAPT_DATA` and the ownership fence in `ADAPT_DATA_FENCE`, either in a MySQL schema or in the local SQLite file `data/adapt.db` (`sql.type`). If a profile cannot be loaded, the player still joins and Adapt stays inactive for that player until the profile loads.

With advancements enabled, local advancement progress lives in `data/advancements.db`, also with SQLite storage. MySQL storage keeps it in `ADAPT_ADVANCEMENT_TEAMS`, `ADAPT_ADVANCEMENT_PLAYERS`, `ADAPT_ADVANCEMENT_PROGRESS`, and `ADAPT_ADVANCEMENT_UNREDEEMED` in the configured schema. `ADAPT_ADVANCEMENT_MIGRATIONS` prevents completed startup imports from repeating; include it when backing up or restoring advancement data. See [SQL and Redis](/adapt/01-installation-configuration#sql-and-redis) for import behavior.

Curves, multipliers, and the key tables are in [Configuration math](/adapt/05-configuration-math).
