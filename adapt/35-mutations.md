---
title: "Mutations"
description: "Merge two skills into a mutated skill with upgrades and pair abilities"
published: true
date: 2026-12-23T18:49:13.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-24T00:00:00.000Z
---
A mutation combines two skills into one. The new skill earns XP from both and trades their adaptations for upgrades and three abilities unique to that pairing. Both skills must reach level 15 unless your server sets a different minimum. You cannot undo a mutation yourself.

[Browse all 552 mutations and watch their abilities](/adapt/mutation-abilities). Pick a lead skill and a partner. Use the arrows above the first video to move between pairs, or **Swap lead** to see what changes when you reverse the order.

[Compare Masterworks](/adapt/masterworks) before you commit. Masterworking keeps your learned adaptations and gives the skill a perk. Each choice permanently closes the other path for the skills involved.

## Requirements

- Both skills are at the mutate level or higher.
- Neither skill is already in a mutation. A skill can be in one mutation only.
- Neither skill is masterworked. A masterworked skill can never be mutated, and after a mutation neither parent skill can ever be masterworked. See [Masterwork](/adapt/02-concepts#masterwork).
- The server may cap how many mutations you hold. By default there is no cap, and 24 skills allow at most 12.
- Both skills are enabled and have adaptations on this server. Kinetics cannot be mutated on Minecraft versions where it has no adaptations.

## Mutate two skills

**Choosing a mutation**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Choosing a mutation" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/mutate.e3643be17c8e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Choosing a mutation, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/mutate-pack.3583838e05e6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Choosing a mutation, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/mutate-plain.a2e189789af5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1. Open the skill menu and open the skill that should lead.
2. Press Mutate and pick the partner. A skill that cannot join says why.
3. Check what you gain and what you lose. Swap lead trades the two roles.
4. Confirm.

Run `/adapt mutate` to choose both skills in the menu. If you already know the lead, `/adapt mutate lead=stealth` opens the partner list for Stealth.

Supplying both skills **merges them immediately**. For example, `/adapt mutate lead=stealth partner=architect` creates [Stonewrought Shade](/adapt/mutation-abilities/stealth#architect). Check the [cost](#what-you-lose) before running it.

## Lead and partner

The skill you start from leads. The mutated skill takes the partner's adjective, the lead's noun, and the lead's icon and colour: Swords leading Stealth becomes Silent Duelist. The lead's upgrades are listed first, and the order decides which abilities you get: Stealth leading Swords is another mutation with its own.

## What you lose

The Mutate screen shows this before you confirm, with a `Cost` line for the levels and knowledge the higher skill gives up.

- Both skills lose the masterwork path for good.

- Every adaptation you learned in either skill is unlearned, permanent ones included. Its knowledge goes back to its skill and its power slot is freed. Money paid through an economy plugin is not refunded.
- The mutated skill starts with the XP, level and knowledge of the skill that had less XP. The other skill's XP and knowledge are gone.
- The new level pays no level-up rewards. Your master level does not change.

## What you get

**Mutated skill details**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mutated skill details" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/mutated-skill-page.65548bd1af23-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mutated skill details, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/mutated-skill-page-pack.e51b85586ebc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mutated skill details, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/mutated-skill-page-plain.fd9d890b349d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

- One skill in place of two. Everything either parent earns XP for goes to it. When one action pays both parents, it gets the larger award plus a quarter of the smaller one. Its XP allowance is 1.5 times a normal skill's.
- Six upgrades: the lead's three, then the partner's three. Each has 3 levels for 13, 13 and 16 knowledge and uses one power slot. Upgrades that give you a craftable tool or deployable cost 15, 14 and 18: Master Builder, Skyhook, Wrecking Hand, Pocket Realm, Earthshaker, Landshaper, Field Workshop, Harvest Moon, Leviathan, One Mind, Skyrunner, Omniscience, Forgemaster, Stormshot, Apex Predator, Tempest Flow and Master Distiller.
- Each upgrade replaces some of its skill's original adaptations, listed with the upgrade. While you hold the upgrade, a replaced original is off, and its recipes and custom potions stay available.
- 14 of the 72 upgrades fuse some or all of their originals instead: a fused original keeps working, only through its upgrade, at the level the upgrade gives, and cannot be raised. The upgrade pages list what each upgrade fuses.
- Every other original adaptation is kept without learning (see below).
- Three abilities made for this pair (see below).

Upgrades pay skill XP only for natural blocks, natural mobs and real attackers, at most 600 a minute each. Abilities pay no skill XP.

## Kept adaptations

An original adaptation that no upgrade replaces or fuses keeps working at level 1 without being learned. It costs no knowledge and no power slot. Items and blocks you made with it keep working. If one of its recipes needs a higher level, it is kept at that level. Stealth's base concealment is kept at its top level.

The mutated skill lists these under Kept without learning. You can raise one above its kept level with the mutated skill's knowledge:

- Each level above the kept level costs that adaptation's normal price. The kept level stays free.
- A raised adaptation uses one power slot. With no free slot the purchase is refused.
- Its requirements, permissions and platform support still apply.
- Lowering it refunds the levels you paid for, down to the kept level, and frees its slot at the kept level.

Raised levels count as spent knowledge on the mutated skill. A power budget trim can drop a raised adaptation back to its kept level.

## Abilities

Each mutation lists three abilities after its six upgrades. [Browse the mutation abilities](/adapt/mutation-abilities) to watch the videos, compare levels, or see what changes when you swap the lead and partner.

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/1-echo-strike.d755165545c6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Echo Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/1-echo-strike.e83ad866800f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Echo Strike, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/1-echo-strike-pack.3526a1a71b5f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Echo Strike, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/1-echo-strike-pack.2cb6af2d60b4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Echo Strike, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/1-echo-strike-plain.a5260780949b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Echo Strike, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/1-echo-strike-plain.0fbe6e12dd0b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

[Echo Strike](/adapt/mutation-abilities/chronos#echo-strike), from Chronos leading Swords.

- Each ability has 3 levels for 13, 13 and 16 knowledge and uses one power slot.
- Many abilities need an upgrade or adaptation of a parent, listed after Requires in their entry. When an upgrade you hold replaces that adaptation, the upgrade counts.
- Each ability has its own cooldown, from none up to 15 minutes, listed with the ability.
- An ability that gives items, XP, healing, repairs or growth does nothing on farmed targets: spawner, trial spawner, bred and egg mobs, placed blocks, and crops grown by bone meal or by Adapt.
- All 552 mutations have three abilities, 1,656 in all. An ability that needs something this Minecraft version lacks is not offered.

31 mutations have a signature in the first slot: [Mutation signatures](/adapt/56-mutation-signatures) lists them.

### Overcharge

Some upgrades can spend the other skill's Fuel for a stronger effect, half again by default. If you cannot pay, the effect runs at normal strength. Each has an Overcharge switch in its settings.

| Upgrade | What grows |
|---|---|
| Witherblade | Wither and no-healing duration |
| Master Builder | Blocks one chalk fill lays |
| Skyhook | Stamps one template repeat lays along a guide |
| Wrecking Hand | Blocks one replace swaps |

Each skill's Fuel:

| Skill | Fuel |
|---|---|
| Agility | Your momentum and 2 points of hunger (you stop) |
| Architect | 4 blocks from your hand |
| Axes | 5 durability from your axe |
| Blocking | 10 shield durability |
| Brewing | A quarter of the potion in your Bandolier or off hand |
| Chronos | A 20 s cooldown on your clock |
| Crafting | 1 iron nugget |
| Discovery | 1 paper or map |
| Enchanting | 1 vanilla XP level |
| Excavation | 8 dirt, sand or gravel |
| Golemancy | 1 copper or iron nugget |
| Herbalism | 3 seeds or crops |
| Hunter | 2 points of hunger |
| Kinetics | Your fall height and 2 points of hunger (the landing is cancelled) |
| Nether | 1 blaze powder |
| Pickaxes | 5 durability from your pickaxe |
| Ranged | 1 arrow |
| Rift | 1 ender pearl |
| Seaborne | 3 air bubbles and 2 points of hunger |
| Stealth | Your cover and 2 points of hunger (you are revealed) |
| Swords | 5 durability from your sword |
| Taming | 1 bone or piece of meat |
| TragOul | 1 heart of your own health |
| Unarmed | 1 point of hunger |
{.dense}

Fuel settings are on each skill's abilities page.

### Tools

Tool upgrades give craftable items. A tool works only while you hold its upgrade at the level it needs; for anyone else it does nothing. It can never be placed, eaten, enchanted, smelted, traded or crafted into anything but its own recipes. Its recipe joins your recipe book when you learn the upgrade, and the mutated skill lists each tool with its recipe.

Tools that place or break many blocks work a few blocks per tick. Each placed block costs one real item from your hand, then your inventory, passes protection, is logged by block-logging plugins and counts as player-placed. Each broken block is a normal break with your held tool. Undo, where a tool offers it, gives back exactly what each block cost, only for blocks still of the placed type, and survives restarts.

## Upgrades and abilities by skill

[Choose a lead and partner](/adapt/mutation-abilities) to jump straight to a pair, or open a skill below for its upgrades and abilities.

| Skill | Upgrades | Abilities |
|---|---|---|
| Agility | [Agility upgrades](/adapt/upgrades/agility) | [Agility abilities](/adapt/mutation-abilities/agility) |
| Architect | [Architect upgrades](/adapt/upgrades/architect) | [Architect abilities](/adapt/mutation-abilities/architect) |
| Axes | [Axes upgrades](/adapt/upgrades/axes) | [Axes abilities](/adapt/mutation-abilities/axes) |
| Blocking | [Blocking upgrades](/adapt/upgrades/blocking) | [Blocking abilities](/adapt/mutation-abilities/blocking) |
| Brewing | [Brewing upgrades](/adapt/upgrades/brewing) | [Brewing abilities](/adapt/mutation-abilities/brewing) |
| Chronos | [Chronos upgrades](/adapt/upgrades/chronos) | [Chronos abilities](/adapt/mutation-abilities/chronos) |
| Crafting | [Crafting upgrades](/adapt/upgrades/crafting) | [Crafting abilities](/adapt/mutation-abilities/crafting) |
| Discovery | [Discovery upgrades](/adapt/upgrades/discovery) | [Discovery abilities](/adapt/mutation-abilities/discovery) |
| Enchanting | [Enchanting upgrades](/adapt/upgrades/enchanting) | [Enchanting abilities](/adapt/mutation-abilities/enchanting) |
| Excavation | [Excavation upgrades](/adapt/upgrades/excavation) | [Excavation abilities](/adapt/mutation-abilities/excavation) |
| Golemancy | [Golemancy upgrades](/adapt/upgrades/golemancy) | [Golemancy abilities](/adapt/mutation-abilities/golemancy) |
| Herbalism | [Herbalism upgrades](/adapt/upgrades/herbalism) | [Herbalism abilities](/adapt/mutation-abilities/herbalism) |
| Hunter | [Hunter upgrades](/adapt/upgrades/hunter) | [Hunter abilities](/adapt/mutation-abilities/hunter) |
| Kinetics | [Kinetics upgrades](/adapt/upgrades/kinetics) | [Kinetics abilities](/adapt/mutation-abilities/kinetics) |
| Nether | [Nether upgrades](/adapt/upgrades/nether) | [Nether abilities](/adapt/mutation-abilities/nether) |
| Pickaxes | [Pickaxes upgrades](/adapt/upgrades/pickaxe) | [Pickaxes abilities](/adapt/mutation-abilities/pickaxe) |
| Ranged | [Ranged upgrades](/adapt/upgrades/ranged) | [Ranged abilities](/adapt/mutation-abilities/ranged) |
| Rift | [Rift upgrades](/adapt/upgrades/rift) | [Rift abilities](/adapt/mutation-abilities/rift) |
| Seaborne | [Seaborne upgrades](/adapt/upgrades/seaborne) | [Seaborne abilities](/adapt/mutation-abilities/seaborne) |
| Stealth | [Stealth upgrades](/adapt/upgrades/stealth) | [Stealth abilities](/adapt/mutation-abilities/stealth) |
| Swords | [Swords upgrades](/adapt/upgrades/swords) | [Swords abilities](/adapt/mutation-abilities/swords) |
| Taming | [Taming upgrades](/adapt/upgrades/taming) | [Taming abilities](/adapt/mutation-abilities/taming) |
| TragOul | [TragOul upgrades](/adapt/upgrades/tragoul) | [TragOul abilities](/adapt/mutation-abilities/tragoul) |
| Unarmed | [Unarmed upgrades](/adapt/upgrades/unarmed) | [Unarmed abilities](/adapt/mutation-abilities/unarmed) |
{.dense}

## Undoing a mutation

**Undoing a mutation**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Undoing a mutation" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/unmutate.2a34e1ca26a5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Undoing a mutation, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/unmutate-pack.8396409fac69-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Undoing a mutation, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/unmutate-plain.23aece59ff5f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Players cannot undo their own mutations. An admin can with `/adapt unmutate`. A player in debug mode (`/adapt debug mode`) also gets an Unmutate button on the mutated skill.

Undoing a mutation:

- Unlearns every adaptation on the mutated skill, including abilities and raised kept adaptations, and returns their knowledge.
- Brings both skills back at the mutated skill's XP and level, or at the XP each had when it merged if that was more.
- Splits the mutated skill's knowledge evenly between the two skills; an odd point goes to the lead.
- Pays no level-up rewards, master XP or level-up notices.
- Keeps your settings for kept adaptations and other adaptations.

Tools you crafted stay in your inventory but do nothing. Placed scarecrows, shrines, anchors and waystones stay in the world and go idle; breaking one gives its tool back, and they work again if you learn the upgrade again. The two skills can be mutated again afterwards, with either one leading.

## Commands and permissions

| Command | Permission | Purpose |
|---|---|---|
| `/adapt mutate [lead=<skill>] [partner=<skill>]` | `adapt.mutate`, default everyone | Open the skill picker or supply both skills to merge them immediately |
| `/adapt unmutate <skill> [player]` | `adapt.mutate.reset`, default `op` | Undo one of a player's mutations. `skill` is the mutated skill, its lead or its partner, or `all` for every mutation the player holds. `player` defaults to you |

## Configuration

The `[mutations]` table in the main config:

| Key | Default | What it does |
|---|---:|---|
| `requiredSkillLevel` | `15` | The mutate level both skills need, and the level a skill needs to be masterworked |
| `maxMutations` | `0` | Most mutations one player may hold; `0` means no limit |
| `sameActionSmallerShare` | `0.25` | Share of the smaller award kept when one action pays both parents |
| `rateAllowanceMultiplier` | `1.5` | A mutated skill's XP allowance compared with a normal skill's |
| `upgradeXpPerMinute` | `600.0` | Most skill XP one upgrade pays a player each minute |
| `overchargeStrength` | `1.5` | Multiplier on an upgrade's effect when it spends the other skill's Fuel |
| `buildBlocksPerTick` | `64` | Most blocks all tools together place, break or undo in one tick |

Each upgrade's own settings live in `adaptations/<upgrade-id>.toml` and are listed on its skill's upgrade page. Each ability's settings, its cooldown included, are listed on its lead's abilities page.

## See also

Rules: [Concepts](/adapt/02-concepts). Catalog: [Skills](/adapt/10-skills-catalog).
