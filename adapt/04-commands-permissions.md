---
title: "Commands & Permissions"
description: "Adapt command syntax, effects, and permission nodes"
published: true
date: 2026-12-15T22:07:46.240Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---

`/adapt` covers menus, progression, configuration, and player data. Each command needs only its own permission from the tables below; a player who holds it runs the command on every platform. `/adapt` alone lists the commands you may run, and tab completion and help pages offer only those.

`/adapt language` opens the picker. `/adapt language update` checks the Adapt repository and merges changed translations into installed language files; it needs `adapt.configurator` or `volmit.language.admin`. Permissions and locales: [Localization](/adapt/07-localization) and [Languages](/languages).

`/adapt debug dump` writes `debug/` and uploads to mclo.gs. `upload=false` keeps the file local. Permission `adapt.debugdump` (default op). An upload failure keeps the local file. Report contents: [Shared diagnostic reports](/volmlib/api/diagnostics).

## Skill and adaptation ids

Commands name skills and adaptations by id: `swords`, `rift`, `herbalism/luck`, or a full id such as `alchemist:alchemy/transmute`. A bare id is in the `adapt` namespace, so `swords` and `adapt:swords` are the same skill. An addon's content always needs its namespace. A name that is not a registered id stops the command with `Unknown skill: <id>.` or `Unknown adaptation: <id>.` Tab completion lists the registered ids.

## Commands

| Command | Permission | Purpose |
|---|---|---|
| `/adapt gui [target=main] [player] [force=false]` | `adapt.gui` | Open an Adapt menu |
| `/adapt debug version` | `adapt.main` | Show the installed plugin version |
| `/adapt debug dump [upload=true]` | `adapt.debugdump` | Save a diagnostic report, uploading by default |
| `/adapt effects [enabled=toggle]` | `adapt.effects` | Turns the aesthetic particles and sounds of your own abilities on or off. `true`, `on`, `false` or `off` set it; omitted, it toggles. Refused while the server sets the preference |
| `/adapt theme [tone=toggle]` | `adapt.theme` | Shows the Adapt book on light or dark paper. `light` or `dark` sets it; omitted, it switches. Refused while the server sets the preference |
| `/adapt hud <line> [enabled=toggle]` | `adapt.hud` | Shows or hides one of your own HUD lines: `xp` (skill XP gains), `level` (level-up notices) or `widgets` (the resource pack's HUD widgets). `true`, `on`, `false` or `off` set it; omitted, it toggles. The server's `actionbarNotifyXp`, `actionbarNotifyLevel` and `pack.hud` set where each starts. The same three switches are in the settings menu |
| `/adapt configure` | `adapt.configurator` | Open the configuration menu |
| `/adapt reload` | `adapt.configurator` | Apply config and language files edited on disk. Needed when `hotload` is `false` |
| `/adapt boost [seconds=10] [multiplier=10] [player]` | `adapt.boost` | Add a temporary player XP multiplier |
| `/adapt global-boost [seconds=10] [multiplier=10]` | `adapt.boost.global` | Add a temporary server XP multiplier |
| `/adapt experience <skill> [amount=10] [player]` | `adapt.cheatitem` | Give an XP orb item |
| `/adapt knowledge <skill> [amount=10] [player]` | `adapt.cheatitem` | Give a knowledge orb item |
| `/adapt give <item> [amount=1] [player]` | `adapt.give` | Give Adapt items. See [Giving items](#giving-items) |
| `/adapt claim-skill <skill> <level> [player]` | `adapt.determine` | Set a skill to level 0–100 |
| `/adapt claim-adaptation <adaptation> <level> [force=false] [player]` | `adapt.determine` | Set an adaptation level |
| `/adapt mutate [lead=<skill>] [partner=<skill>]` | `adapt.mutate` | Open the skill picker or supply both skills to merge them immediately. See [Mutations](/adapt/35-mutations#mutate-two-skills) |
| `/adapt unmutate <skill> [player]` | `adapt.mutate.reset` | Remove one of a player's mutations; both parent skills come back. `skill` is the mutated skill, its lead or its partner, or `all` for every mutation. `player` defaults to you. See [Mutations](/adapt/35-mutations#undoing-a-mutation) |
| `/adapt masterwork [skill] [player]` | `adapt.masterwork` | Masterwork one of your skills; players cannot undo it. Without `skill`, lists your skills and where each stands. Naming another player needs `adapt.masterwork.reset`. See [Masterwork](/adapt/02-concepts#masterwork) |
| `/adapt masterwork preview <skill> [player]` | `adapt.masterwork.reset` | Play a skill's masterwork ceremony, title and toast without masterworking it or announcing it |
| `/adapt unmasterwork <skill> [player]` | `adapt.masterwork` | Remove a masterwork, or every masterwork with `all`. A player must be in debug mode; naming another player also needs `adapt.masterwork.reset`. `player` defaults to you |
| `/adapt pack offer` | `adapt.pack` | Send yourself the Adapt resource pack again. Not on Fabric, Forge, or NeoForge for 1.20.1 or 1.21.1. See [Book menus](/adapt/54-book-menus) |

Boosts stack. The final XP multiplier is limited to `0.01`–`1000`.

`force=true` on `claim-adaptation` skips power, knowledge, and permanence checks but never prerequisites: a level whose `requires` entries the player has not met is always refused. Levels given with `force=true`, or learned in debug mode, cost nothing and refund nothing when the player unlearns them later; that survives restarts. Lowering an adaptation that another learned adaptation requires is refused unless `force=true`; a forced change also removes the adaptations whose requirement it breaks, then any that required those.

## Clearing data

| Command | Effect |
|---|---|
| `/adapt clear xp [player]` | Clear skill XP and learned adaptations |
| `/adapt clear knowledge [player]` | Clear knowledge |
| `/adapt clear adaptations [player]` | Clear learned adaptations |
| `/adapt clear stats [player]` | Clear recorded stats |
| `/adapt clear discoveries [player]` | Clear discovery data |
| `/adapt clear all [player]` | Clear the complete Adapt profile |
| `/adapt reset confirm [player]` | Permanently reset an online or offline profile after a second confirmation within 30 seconds |

These commands require `adapt.clear`. `clear` targets online players; `reset confirm` also accepts offline players.

Clearing learned adaptations dismisses Skeletal Servants and bound bone golems and restores their reserved maximum health. Bound bone golems return their cores, runes, and supplied equipment as described under [Bone Frame](/adapt/34-skill-golemancy#bone-frame-golem-bone-frame).

## Orphaned progress

Progress a player saved in an addon's content stays in their save when the addon is removed, and counts again when it returns. Until then it is orphaned and counts toward nothing.

| Command | Effect |
|---|---|
| `/adapt orphans list <namespace\|*> [player]` | List a namespace's orphaned progress, or every namespace's with `*` |
| `/adapt orphans refund <namespace\|*> [player]` | Delete the namespace's orphaned adaptations that sit inside skills still installed, and return their knowledge to those skills |
| `/adapt orphans purge <namespace\|*> [player]` | Delete all of the namespace's orphaned progress without refund |

These commands require `adapt.orphans` (default `op`) and run from a player or the console. Without `player` they act on every online player.

`refund` returns exactly the knowledge the player paid for each adaptation; levels a region grant or a forced grant gave return nothing. It leaves whole orphaned skill lines for `purge`. `purge` splits a mutation with a missing parent before deleting it.
{.is-warning}

## Configuration

| Command | Permission | Purpose |
|---|---|---|
| `/adapt default skill <skill>` | `adapt.configurator` | Restore one skill config |
| `/adapt default adaptation <adaptation>` | `adapt.configurator` | Restore one adaptation config |
| `/adapt default all` | `adapt.configurator` | Archive and restore all Adapt configs |

## Golems

| Command | Permission | Purpose |
|---|---|---|
| `/adapt golem roster` | None | Open your golem roster while Golemancy is enabled |
| `/adapt golem returns` | Operator and `adapt.golemancy.admin` | List node-item returns awaiting delivery confirmation |
| `/adapt golem returns id=<return-id> outcome=delivered\|missing` | Operator and `adapt.golemancy.admin` | Confirm a listed node return was delivered, or retry it after confirming it was not delivered |
| `/adapt golem list [player]` | `adapt.golemancy.admin` | List a player's golems with their ids, states, and last known positions |
| `/adapt golem release <id> [player]` | `adapt.golemancy.admin` | Release one of a player's golems |
| `/adapt golem wake [player]` | `adapt.golemancy.admin` | Recheck a player's loaded golems and wake the ones that can wake |

The player-targeted admin commands default to you. `list` also reads an offline player's roster without changing it; `release` and `wake` need the player online. `id` is a golem id from `/adapt golem list`, or enough of its first characters to match exactly one of that player's golems. Releasing a loaded golem works like its owner's Release: it becomes an ordinary golem, drops its cores, runes, Masterwork Heart, and carried items, and returns its stored essence as experience. A missing, packed, or shattered golem leaves the roster at once: a released missing golem's body turns ordinary without drops if it shows up later, and a Dormant Golem or Shattered Core crumbles the next time it is used. An active golem that is not loaded is refused; release it once its chunk is loaded or it shows as missing. Waking never lifts `serverMaxActiveGolems`; golems beyond it stay asleep until room frees. See [Skill - Golemancy](/adapt/34-skill-golemancy).

`returns` lists unresolved node-item deliveries discovered when their chunks load; known returns stay listed after the chunk unloads. Copy the complete return id from the list. Use `outcome=delivered` to acknowledge an item already received. Use `outcome=missing` only after checking the owner's inventory and the ground at both the owner and the node; it schedules another delivery. The node's world must be loaded to confirm either outcome. Another delivery waits until its chunk is available, gives the item to its owner when possible, and otherwise drops it beside the node.
{.is-warning}

## Giving items

`/adapt give <item> [amount=1] [player]` gives Adapt items. `item` is one of:

- an item id, such as `golemancy/core/guardian`, `swords/tool/whetstone/keen`, or `brewing/haste_2`
- a category, the first part of an id, such as `golemancy`, `brewing`, or `engine`, for one of every item in it
- `all`, for one of every item

Tab completion lists every id, every category, and `all`. Only items of enabled skills and adaptations are listed.

| Ids | Items |
|---|---|
| `engine/experience_orb/<skill>`, `engine/knowledge_orb/<skill>` | An orb holding 10 XP or 10 knowledge of that skill, as `/adapt experience` and `/adapt knowledge` give by default |
| `<skill>/<item>` | An item of that skill, such as `crafting/backpack`, `architect/chalk/wand`, `golemancy/rune/might/2`, or `rift/tool/anchor` |
| `brewing/<potion>` | A potion an adaptation brews, named after its brewing recipe |
| `mutated/<lead>/<partner namespace>/<partner>/<item>` | An item of a mutated skill's ability, such as `mutated/crafting/adapt/unarmed/hand_wraps` |

An addon's item keeps its namespace, such as `example:magic/wand`. Crafted items come in the form the recipe makes: bound items are unbound, tools are empty, and a Whetstone is given once per grind.

`amount` is how many of each item, defaults to 1, and is capped at a full inventory: 36 stacks of the item's own size, so 2304 of an item that stacks to 64 and 36 of one that does not stack. Items arrive in stacks of their own size, and what does not fit drops at the player's feet. `player` defaults to you; the console must name an online player.

A given item is the same item crafting or play makes, so items that need an adaptation still need it: a player who has not learned the adaptation cannot use them.

Items that only exist for something in a world are not given: Dormant Golems and Shattered Cores, Prefab Crates, taglocks and marked pearls, golem portkeys, Sea Charts, Seeking Compasses, and gear or potions changed by crafting or brewing from other items.

## Permissions

Most command permissions default to operators. `adapt.effects`, `adapt.theme`, `adapt.hud`, `adapt.mutate`, `adapt.masterwork`, `adapt.pack`, `adapt.language.self`, and `volmit.language.self` are available to players by default.

| Permission | Purpose |
|---|---|
| `adapt.main` | Show the plugin version with `/adapt debug version` |
| `adapt.language.self` | Choose or reset your Adapt language; also requires `volmit.language.self` |
| `volmit.language.self` | Shared requirement for personal language selection |
| `adapt.gui` | Open menus by command |
| `adapt.configurator` | Edit, reload, or restore configs, change the server language, edit language messages, and run `/adapt language update` |
| `adapt.boost` / `adapt.boost.global` | Apply XP boosts |
| `adapt.cheatitem` | Give XP and knowledge orbs |
| `adapt.give` | Give any Adapt item with `/adapt give` |
| `adapt.determine` | Set skills and adaptations |
| `adapt.mutate` | Merge your own skills |
| `adapt.pack` | Ask for the Adapt resource pack |
| `adapt.pack.optional` | Get the Adapt resource pack as optional while `pack.required` is on; default `false` |
| `adapt.mutate.reset` | Remove a player's mutations with `unmutate`; default `op` |
| `adapt.masterwork` | Masterwork your own skills |
| `adapt.masterwork.reset` | Masterwork skills for another player, preview the ceremony, and in debug mode remove another player's masterworks; default `op` |
| `adapt.clear` | Clear or reset profiles |
| `adapt.orphans` | List, refund, and delete progress of missing addons; default `op` |
| `adapt.golemancy.admin` | List, release, and wake other players' golems, and manage node returns; node returns also require operator status |
| `adapt.effects` | Use `/adapt effects` |
| `adapt.theme` | Use `/adapt theme` |
| `adapt.hud` | Use `/adapt hud` |
| `adapt.debug` | Use debug mode |
| `adapt.debugdump` | Save and optionally upload diagnostic reports; default `op` |
| `adapt.update` | Receive Adapt update notices and see Adapt in `/volmit plugins updates`; default `op`. See [Update notifications](/volmlib/api/github-releases) |

Gameplay access uses `adapt.use.<namespace>.<path>`, with the id's `/` written as `.`: `adapt.use.adapt.swords` for the skill `adapt:swords`, `adapt.use.adapt.sword.poison_blade` for the adaptation `adapt:sword/poison_blade`, and `adapt.use.alchemist.alchemy.transmute` for an addon's `alchemist:alchemy/transmute`. `adapt.use.*` covers every node. These are allowed unless explicitly denied. Operators bypass them. Nodes are registered for every installed skill and adaptation, and removed when an addon is uninstalled. Commands an addon adds below `/adapt` use permission nodes that start with the addon's namespace, such as `example.geology.admin` for the `example` addon, and are removed with the addon.

## Update notifications

`/volmit plugins updates` checks registered Volmit plugins and shows installed/latest versions, release links, disabled checks, and failures in the shared Director menu. Operators, players with `volmit.update`, or players with `adapt.update` can see Adapt updates; the plugin permission defaults to `op`.

When `autoUpdateCheck` is enabled (the default), joining eligible players receive one combined notice for registered plugins with newer stable GitHub releases. Checks run asynchronously with shared caching and retry limits. Nothing is downloaded or installed. The shared report uses English; the existing language picker and message editor continue to control plugin-specific messages. See [Shared GitHub update checks](/volmlib/api/github-releases).
