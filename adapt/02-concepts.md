---
title: "Concepts"
description: "Skill XP, knowledge, master level, and ability power"
published: true
date: 2026-12-16T01:16:09.579Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---

Playing awards skill XP. A skill level awards knowledge for that skill and master XP. Master level sets ability power. Adaptation levels cost knowledge. Learned adaptations use power and can share a slot through a mastery.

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

Holding an adaptation normally uses one power at any level. Members of a mastery you own share a single slot. Raising a learned adaptation costs knowledge only. Region-granted adaptations use none. A purchase that fails charges nothing.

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
usedPower = learned adaptations outside owned masteries + owned masteries with a learned member
```

Region grants do not count toward used power. Learning a new adaptation that would exceed `maxPower` fails. Raising one you already hold never needs power. If max power drops below used power, Adapt unlearns whole learned adaptations until used power fits and refunds them as a normal unlearn does: the knowledge and Vault refund of their paid levels come back, and nothing comes back under `hardcoreNoRefunds`. It removes adaptations no other learned adaptation requires first, then the lowest-level ones, breaking ties by skill id and then adaptation id; removing a prerequisite also removes and refunds the adaptations whose requirement it breaks. Region grants are not removed.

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

Keep managing your adaptations on the skill page. You get the skill’s perk and the extra effects on adaptations you learn. Chronos appears as **Master of Time**. The [Masterworks guide](/adapt/masterworks) has a walkthrough and a list of bonuses for every skill.

By default each learned adaptation acts one level higher. This costs no power or knowledge. An unlearned adaptation stays at zero. The [skill guides](/adapt/masterworks#choose-a-skill) show which effects can exceed their highest purchasable level.

### Masteries and capstones

A mastery costs 20 knowledge from its skill. Buying it activates a group effect and lets its learned adaptations share a single power slot. Each adaptation keeps its own level, cost and prerequisites. Once you own all available masteries, spend 30 knowledge on the capstone to improve the skill’s perk. See [power and levels](/adapt/masterworks#how-power-and-levels-work) for a worked example.

### Golemancy masterwork groups

[Golemancy](/adapt/masterworks/golemancy) offers Binding, Golems, Gathering, Logistics, Command and Bodyguards. Buy each mastery separately. For example, **Bodyguards** lets Guardian Core and Bone Frame share a power slot. A [Masterwork Heart](/adapt/34-skill-golemancy) upgrades one golem.

Masterworking plays a sound, the skill's ceremony, a title and a toast for the player, and sends them a chat line. `masterwork.announce` decides who else is told in chat. See [`[masterwork]`](/adapt/01-installation-configuration#masterwork).

## Wisdom

On the one-second tick, XP past `experienceMaxLevel` grants 1 wisdom and sets that skill's XP back to one level under the cap. Clear commands clear wisdom.

## Storage

Adapt stores player data in the local SQLite file `adapt.db` unless `sql.mode` selects `JSON` (one file per player under `players/`) or `MYSQL`. Both databases keep the profile in `ADAPT_DATA` and the ownership fence in `ADAPT_DATA_FENCE`. The files are in `plugins/Adapt/data/` on a plugin server and in `<world>/adapt/` on a mod server. If a profile cannot be loaded, the player still joins and Adapt stays inactive for that player until the profile loads.

On plugin servers with advancements enabled, advancement progress lives in `data/advancements.db` with `SQLITE` and `JSON` storage. MySQL storage keeps it in `ADAPT_ADVANCEMENT_TEAMS`, `ADAPT_ADVANCEMENT_PLAYERS`, `ADAPT_ADVANCEMENT_PROGRESS`, and `ADAPT_ADVANCEMENT_UNREDEEMED` in the configured schema. `ADAPT_ADVANCEMENT_MIGRATIONS` prevents completed startup imports from repeating; include it when backing up or restoring advancement data. See [SQL and Redis](/adapt/01-installation-configuration#sql-and-redis) for import behavior.

Curves, multipliers, and the key tables are in [Configuration math](/adapt/05-configuration-math).
