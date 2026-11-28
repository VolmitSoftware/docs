---
title: "Mutations"
description: "Merge two skills into a mutated skill and learn its upgraded adaptations"
published: true
date: 2026-11-28T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-24T00:00:00.000Z
---
A mutation merges two of your skills into one mutated skill. Open the skill menu: once both skills reach the mutate level (15 by default, or whatever the server sets), you can mutate one with the other. The mutated skill replaces both, earns XP from both, and trades their adaptations for upgraded ones. You cannot undo a mutation yourself.

## Requirements

- Both skills are at the mutate level or higher.
- Neither skill is already in a mutation. A skill can be in one mutation only.
- The server may cap how many mutations you hold. By default there is no cap, and 24 skills allow at most 12.
- Both skills are enabled and have adaptations on this server. Kinetics cannot be mutated on Minecraft versions where it has no adaptations.

## Mutate two skills

1. Open the skill menu and open the skill that should lead.
2. Press Mutate and pick the partner. A skill that cannot join says why.
3. Check what you gain and what you lose. Swap lead trades the two roles.
4. Confirm.

`/adapt mutate <lead> <partner>` does the same in one step. Leave out a skill and it opens the menu to pick it.

## Lead and partner

The skill you start from leads. The mutated skill takes the partner's adjective, the lead's noun, and the lead's icon and colour: Swords leading Stealth becomes Silent Duelist. The lead's upgrades are listed first, and the lead and partner decide which pieces each mutated adaptation uses.

## What you lose

- Every adaptation you learned in either skill is unlearned, permanent ones included. Its knowledge goes back to its skill and its power slot is freed. Money paid through an economy plugin is not refunded.
- The mutated skill starts with the XP, level and knowledge of the skill that had less XP. The other skill's XP and knowledge are gone.
- The new level pays no level-up rewards. Your master level does not change.

## What you get

- One skill in place of two. Everything either parent earns XP for goes to it. When one action pays both parents, it gets the larger award plus a quarter of the smaller one. Its XP allowance is 1.5 times a normal skill's.
- Six upgrades: the lead's three, then the partner's three. Each has 3 levels for 13, 13 and 16 knowledge and uses one power slot. Upgrades that give you a craftable tool or deployable cost 15, 14 and 18: Master Builder, Skyhook, Wrecking Hand, Pocket Realm, Earthshaker, Landshaper, Field Workshop, Harvest Moon, Leviathan, One Mind, Skyrunner, Omniscience, Forgemaster, Stormshot, Apex Predator, Tempest Flow and Master Distiller.
- Each upgrade fuses some of its skill's original adaptations. A fused original works only through its upgrade, at the level the upgrade gives, and cannot be raised. Its recipes and custom potions stay available while you hold the upgrade.
- Every other original adaptation is kept without learning (see below).
- Five mutated adaptations built from both skills (see below).

Upgrades pay skill XP only for natural blocks, natural mobs and real attackers, at most 600 a minute each. Mutated adaptations pay no skill XP.

## Kept adaptations

An original adaptation that no upgrade fuses keeps working at level 1 without being learned. It costs no knowledge and no power slot. Items and blocks you made with it keep working. If one of its recipes needs a higher level, it is kept at that level. Stealth's base concealment is kept at its top level.

The mutated skill lists these under Kept without learning. You can raise one above its kept level with the mutated skill's knowledge:

- Each level above the kept level costs that adaptation's normal price. The kept level stays free.
- A raised adaptation uses one power slot. With no free slot the purchase is refused.
- Its requirements, permissions and platform support still apply.
- Lowering it refunds the levels you paid for, down to the kept level, and frees its slot at the kept level.

Raised levels count as spent knowledge on the mutated skill. A power budget trim can drop a raised adaptation back to its kept level.

## Mutated adaptations

Every skill brings six pieces: a Trigger (something you do), a Fight Strike and a Work Strike (what happens to an enemy or to the world), a Boon (a short benefit), a Fuel (a cost you pay) and a State (a condition you are in). Each skill's pieces are on its mutation blocks page, linked in the table at the end. The mutated skill combines them into five adaptations:

| Adaptation | How it works | Levels and knowledge |
|---|---|---|
| Graft | When you do the lead's Trigger, the partner's Strike hits. | 5 levels: 9, 8, 11, 13, 16 |
| Echo | When you do the partner's Trigger, the lead's Strike hits. | 5 levels: 9, 8, 11, 13, 16 |
| Barter | A gesture spends the partner's Fuel to give you the lead's Boon. 6 s cooldown. | 3 levels: 6, 6, 7 |
| Attunement | While you are in the lead's State, you gain the partner's Boon every 20 s. | 3 levels: 13, 13, 16 |
| Convergence | When you do the lead's Trigger while in the partner's State, both Strikes hit. 45 s cooldown. | 3 levels: 22, 21, 27 |

- Each uses one power slot. Graft and Echo cool down for 8 s at level 1, down to 4 s at the top level.
- A fight Trigger sets off a Fight Strike and a work Trigger a Work Strike. A Trigger that counts as either uses the Fight Strike when a hostile mob is within 6 blocks.
- Strikes that give items, XP, healing, repairs or growth do nothing on farmed targets: spawner, trial spawner, bred and egg mobs, placed blocks, and crops grown by bone meal or by Adapt.
- Triggers never grant a Boon. Boons come only from Barter and Attunement.
- Extra blocks that a strike or an upgrade breaks never set off a Trigger.
- Some pairs word a piece their own way. The description in game always shows the version that applies.

Some pairs replace one of the five with a signature, an effect made for that pair. [Mutation signatures](/adapt/56-mutation-signatures) lists them.

### Barter gestures

Barter uses the first of these gestures that neither skill already uses, and its description names it:

1. Sneak and swap hands
2. Double-tap sneak
3. Sneak and left-click the air
4. Sneak and scroll the hotbar

| Skill | Gestures it keeps for itself |
|---|---|
| Chronos | Sneak and swap hands; sneak and left-click the air |
| Crafting | Sneak and swap hands |
| Kinetics, Stealth | Sneak and swap hands; double-tap sneak |
| Seaborne | Double-tap sneak; sneak and left-click the air |
| Agility, Architect, Discovery, Rift, Taming, Unarmed | Sneak and left-click the air |
| Brewing | Sneak and scroll the hotbar |

Barter does not fire while you hold a golem crook. The Agility, Kinetics, Seaborne and Stealth Fuels also cost 2 hunger points, and Barter does not fire with less food than that. A Barter whose Fuel you cannot pay does nothing and starts no cooldown.

### Overcharge

Some upgrades can spend the other skill's Fuel for a stronger effect, half again by default. If you cannot pay, the effect runs at normal strength. Each has an Overcharge switch in its settings.

| Upgrade | What grows |
|---|---|
| Witherblade | Wither and no-healing duration |
| Master Builder | Blocks one chalk fill lays |
| Skyhook | Stamps one template repeat lays along a guide |
| Wrecking Hand | Blocks one replace swaps |

### Tools

Tool upgrades give craftable items. A tool works only while you hold its upgrade at the level it needs; for anyone else it does nothing. It can never be placed, eaten, enchanted, smelted, traded or crafted into anything but its own recipes. Its recipe joins your recipe book when you learn the upgrade, and the mutated skill lists each tool with its recipe.

Tools that place or break many blocks work a few blocks per tick. Each placed block costs one real item from your hand, then your inventory, passes protection, is logged by block-logging plugins and counts as player-placed. Each broken block is a normal break with your held tool. Undo, where a tool offers it, gives back exactly what each block cost, only for blocks still of the placed type, and survives restarts.

## Upgrades and pieces by skill

| Skill | Upgrades | Mutation blocks |
|---|---|---|
| Agility | [Agility upgrades](/adapt/upgrades/agility) | [Agility blocks](/adapt/mutation-blocks/agility) |
| Architect | [Architect upgrades](/adapt/upgrades/architect) | [Architect blocks](/adapt/mutation-blocks/architect) |
| Axes | [Axes upgrades](/adapt/upgrades/axes) | [Axes blocks](/adapt/mutation-blocks/axes) |
| Blocking | [Blocking upgrades](/adapt/upgrades/blocking) | [Blocking blocks](/adapt/mutation-blocks/blocking) |
| Brewing | [Brewing upgrades](/adapt/upgrades/brewing) | [Brewing blocks](/adapt/mutation-blocks/brewing) |
| Chronos | [Chronos upgrades](/adapt/upgrades/chronos) | [Chronos blocks](/adapt/mutation-blocks/chronos) |
| Crafting | [Crafting upgrades](/adapt/upgrades/crafting) | [Crafting blocks](/adapt/mutation-blocks/crafting) |
| Discovery | [Discovery upgrades](/adapt/upgrades/discovery) | [Discovery blocks](/adapt/mutation-blocks/discovery) |
| Enchanting | [Enchanting upgrades](/adapt/upgrades/enchanting) | [Enchanting blocks](/adapt/mutation-blocks/enchanting) |
| Excavation | [Excavation upgrades](/adapt/upgrades/excavation) | [Excavation blocks](/adapt/mutation-blocks/excavation) |
| Golemancy | [Golemancy upgrades](/adapt/upgrades/golemancy) | [Golemancy blocks](/adapt/mutation-blocks/golemancy) |
| Herbalism | [Herbalism upgrades](/adapt/upgrades/herbalism) | [Herbalism blocks](/adapt/mutation-blocks/herbalism) |
| Hunter | [Hunter upgrades](/adapt/upgrades/hunter) | [Hunter blocks](/adapt/mutation-blocks/hunter) |
| Kinetics | [Kinetics upgrades](/adapt/upgrades/kinetics) | [Kinetics blocks](/adapt/mutation-blocks/kinetics) |
| Nether | [Nether upgrades](/adapt/upgrades/nether) | [Nether blocks](/adapt/mutation-blocks/nether) |
| Pickaxes | [Pickaxes upgrades](/adapt/upgrades/pickaxe) | [Pickaxes blocks](/adapt/mutation-blocks/pickaxe) |
| Ranged | [Ranged upgrades](/adapt/upgrades/ranged) | [Ranged blocks](/adapt/mutation-blocks/ranged) |
| Rift | [Rift upgrades](/adapt/upgrades/rift) | [Rift blocks](/adapt/mutation-blocks/rift) |
| Seaborne | [Seaborne upgrades](/adapt/upgrades/seaborne) | [Seaborne blocks](/adapt/mutation-blocks/seaborne) |
| Stealth | [Stealth upgrades](/adapt/upgrades/stealth) | [Stealth blocks](/adapt/mutation-blocks/stealth) |
| Swords | [Swords upgrades](/adapt/upgrades/swords) | [Swords blocks](/adapt/mutation-blocks/swords) |
| Taming | [Taming upgrades](/adapt/upgrades/taming) | [Taming blocks](/adapt/mutation-blocks/taming) |
| TragOul | [TragOul upgrades](/adapt/upgrades/tragoul) | [TragOul blocks](/adapt/mutation-blocks/tragoul) |
| Unarmed | [Unarmed upgrades](/adapt/upgrades/unarmed) | [Unarmed blocks](/adapt/mutation-blocks/unarmed) |
{.dense}

## Undoing a mutation

Players cannot undo their own mutations. An admin can with `/adapt unmutate` or `/adapt mutation-reset`. A player in debug mode (`/adapt debug mode`) also gets an Unmutate button on the mutated skill.

Undoing a mutation:

- Unlearns every adaptation on the mutated skill, including signatures and raised kept adaptations, and returns their knowledge.
- Brings both skills back at the mutated skill's XP and level, or at the XP each had when it merged if that was more.
- Splits the mutated skill's knowledge evenly between the two skills; an odd point goes to the lead.
- Pays no level-up rewards, master XP or level-up notices.
- Keeps your settings for kept adaptations and other adaptations.

Tools you crafted stay in your inventory but do nothing. Placed scarecrows, shrines, anchors and waystones stay in the world and go idle; breaking one gives its tool back, and they work again if you learn the upgrade again. The two skills can be mutated again afterwards, with either one leading.

## Commands and permissions

| Command | Permission | Purpose |
|---|---|---|
| `/adapt mutate [lead] [partner]` | `adapt.mutate`, default everyone | Mutate two of your skills. A missing skill opens the menu to pick it |
| `/adapt unmutate <player> <skill>` | `adapt.mutate.reset`, default `op` | Undo one of a player's mutations. `skill` is the mutated skill, its lead or its partner |
| `/adapt mutation-reset [player]` | `adapt.mutate.reset`, default `op` | Undo every mutation a player holds |

## Configuration

The `[mutations]` table in the main config:

| Key | Default | What it does |
|---|---:|---|
| `requiredSkillLevel` | `15` | The mutate level both skills need |
| `maxMutations` | `0` | Most mutations one player may hold; `0` means no limit |
| `sameActionSmallerShare` | `0.25` | Share of the smaller award kept when one action pays both parents |
| `rateAllowanceMultiplier` | `1.5` | A mutated skill's XP allowance compared with a normal skill's |
| `upgradeXpPerMinute` | `600.0` | Most skill XP one upgrade pays a player each minute |
| `overchargeStrength` | `1.5` | Multiplier on an upgrade's effect when it spends the other skill's Fuel |
| `buildBlocksPerTick` | `64` | Most blocks all tools together place, break or undo in one tick |

Cooldowns, the Attunement interval, the hostile radius and the double-tap window are in [Progression math](/adapt/05-configuration-math). Each upgrade's own settings live in `adaptations/<upgrade-id>.toml` and are listed on its skill's upgrade page.

## See also

Rules: [Concepts](/adapt/02-concepts). Catalog: [Skills](/adapt/10-skills-catalog).
