---
title: "ByteCompanions: Commands and permissions"
description: "The /bytecompanions command tree, every permission node, and the shared /volmit plugins line"
published: true
date: 2026-11-26T00:00:00.000Z
tags: "bytecompanions, commands, permissions"
editor: markdown
dateCreated: 2026-10-08T00:00:00.000Z
---

The command root is `/bytecompanions`. `/companions` and `/bc` are aliases. Running it without arguments shows the help page for the commands the sender may use. There is no reload command: saving a file applies it, see [Configuration](/bytecompanions/03-configuration#hot-reload).

## Commands

| Command | What it does | Run from |
|---|---|---|
| `/bytecompanions [help] [page]` | Shows help, one page at a time | Console or player |
| `/bytecompanions status` | Shows the configuration line, runtime counts, features and storage, integrations, and compatibility | Console or player |
| `/bytecompanions config` | Opens the in-game configuration editor | Player |
| `/bytecompanions language` | Opens the shared language picker | Console or player |
| `/bytecompanions language self <locale\|reset>` | Chooses or clears your personal language | Player |
| `/bytecompanions language server <locale>` | Changes the server default language | Console or player |
| `/bytecompanions language server edit [locale]` | Opens the in-game message editor | Player |
| `/bytecompanions language update` | Checks the ByteCompanions repository and merges changed translations into installed files, at most once every five minutes | Console or player |
| `/bytecompanions debug version` | Shows the installed version | Console or player |
| `/bytecompanions debug dump [upload=true]` | Writes a diagnostic report and uploads it when allowed | Console or player |
| `/bytecompanions menu [companion] [player]` | Opens the named dashboard; without an ID, the only equipped companion's dashboard, otherwise the collection. With a player name, opens it for that player | Player |
| `/bytecompanions collection` | Opens the collection with access, category, search, and sort controls | Player |
| `/bytecompanions loadouts` | Opens saved loadouts | Player |
| `/bytecompanions interact <pet\|wave\|sit\|stay\|call> [companion]` | Acts on an equipped companion; the ID is required when more than one is equipped | Player |
| `/bytecompanions edit [companion]` | Opens Companion Studio for a definition, or resumes your draft | Player |
| `/bytecompanions setup` | Opens the starter setup menu | Player |
| `/bytecompanions spawn <companion> [player]` | Equips a companion, for yourself or the named player | Console or player |
| `/bytecompanions despawn [companion] [player]` | Removes the named companion, or every equipped companion | Console or player |
| `/bytecompanions unlock give <player> <target> [time]` | Stores a permanent or timed unlock, for example `bee`, `particle:angel_ring_effect`, or `variant:bee.gold` with `7d` | Console or player |
| `/bytecompanions unlock take <player> <target>` | Removes a stored unlock | Console or player |
| `/bytecompanions unlock list <player>` | Lists a player's stored unlocks and their time left | Console or player |
| `/bytecompanions unlock item <player> <target> [time]` | Gives the player an item that stores the unlock when right-clicked | Console or player |
| `/bytecompanions settings [visibility\|particles] [value]` | Opens viewer settings, or sets one directly: `visibility all\|own\|none`, `particles full\|reduced\|off` | Player |
| `/bytecompanions particles menu <companion>` | Opens the particle menu for an equipped companion | Player |
| `/bytecompanions particles equip <companion> <effect> [player]` | Selects a particle effect for an equipped companion, yours or the named player's | Console or player |
| `/bytecompanions particles unequip [companion\|all] [player]` | Removes one companion's effect, or every selected effect, yours or the named player's | Console or player |
| `/bytecompanions outfit <companion> <outfit\|default> [player]` | Sets or clears an equipped companion's outfit, yours or the named player's | Console or player |
| `/bytecompanions nametag [on\|off]` | Shows or hides the level after your companions' nametags; without a value it toggles | Player |
| `/bytecompanions box give <player> <box> [amount]` | Gives mystery box items from `features/boxes.toml` | Console or player |
| `/bytecompanions treat give <player> <treat> [amount]` | Gives treat items from `features/progression.toml` | Console or player |
| `/bytecompanions definition export <companion>` | Writes the companion and its feature sections to `exports/<companion>.toml` | Console or player |
| `/bytecompanions definition import <file> [id]` | Adds a companion from a file in `exports/`, under its own ID or the given one | Console or player |
| `/bytecompanions storage migrate <json\|sqlite\|h2\|mysql>` | Copies all player data to another storage backend. Console only, with no players online | Console |
| `/bytecompanions upgrades <companion>` | Opens the upgrade tracks of a companion | Player |
| `/bytecompanions boosts` | Opens personal and server boosters | Player |
| `/bytecompanions progression give <player> <companion> <xp>` | Grants whole companion XP to an online, loaded player | Console or player |
| `/bytecompanions booster give <player> <booster> <count>` | Grants booster credits to an online, loaded player | Console or player |
| `/bytecompanions booster start <booster>` | Starts or queues a `SERVER` booster without a purchase | Console or player |
| `/bytecompanions booster cancel <activation>` | Cancels a personal or server activation by its ID | Console or player |
| `/bytecompanions transactions list` | Lists purchases waiting for review | Console or player |
| `/bytecompanions transactions resolve <transaction> <grant\|cancel>` | Settles a reviewed purchase without charging or refunding | Console or player |
{.dense}

`/bytecompanions version` is the same as `debug version` and hidden from help. Arguments also work in `name=value` form, for example `/bytecompanions spawn companion=bee`.

The `particles` commands exist only while `features.particles` is on. `treat` needs `features.progression`. `upgrades` and `progression` exist only while `features.progression` is on, `boosts` and `booster` only while `features.boosters` is on, and `transactions` while either is on. A disabled route disappears from help and tab completion; running it anyway reports that the feature is disabled.

Help is a Director page sized to fit 20 chat lines, sorted by name and filtered to the sender's permissions. `/bytecompanions help 2` opens the second page; players get clickable entries and console gets plain lines.

## Permissions

`Everyone` means the node defaults to `true`, `Operators` means `op`. `Unset` nodes are not declared in `plugin.yml` and must be granted explicitly.

| Permission | Default | Allows |
|---|---|---|
| `bytecompanions.command` | Everyone | Help, status, and version |
| `bytecompanions.config` | Operators | The configuration editor, the server language, the message editor, and `language update` |
| `bytecompanions.language.self` | Everyone | Choosing a personal language, together with `volmit.language.self` |
| `bytecompanions.debug` | Operators | Writing and uploading diagnostic reports |
| `bytecompanions.update` | Operators | Update notices on join and this plugin's entry in the shared update report |
| `bytecompanions.command.menu` | Everyone | The collection and dashboards |
| `bytecompanions.command.spawn` | Everyone | Equipping companions the player has access to |
| `bytecompanions.command.despawn` | Everyone | Removing equipped companions |
| `bytecompanions.command.settings` | Everyone | Viewer settings; does not need the menu node |
| `bytecompanions.command.loadouts` | Everyone | Saving and using loadouts; also needs the menu node |
| `bytecompanions.command.personalize` | Everyone | Personal names, outfits (variants), and formations; also needs the menu node and access to the companion |
| `bytecompanions.command.interact` | Everyone | Pet, wave, sit, stay, and call; also needs the menu node |
| `bytecompanions.command.trial` | Everyone | Private trials of companions, including locked ones; also needs the menu node |
| `bytecompanions.command.particles.menu` | Everyone | The particle selection menu |
| `bytecompanions.command.particles.equip` | Everyone | Selecting particle effects the player has access to |
| `bytecompanions.command.particles.unequip` | Everyone | Removing selected particle effects |
| `bytecompanions.command.nametag` | Everyone | Showing or hiding the level on your companions' nametags |
| `bytecompanions.formation.hat` | Everyone | The hat formation, which sits companions on the player's head |
| `bytecompanions.command.buy` | Everyone | Buying companions that have a `[shop]` price with Vault money; also needs the menu node |
| `bytecompanions.command.upgrades` | Everyone | Browsing and buying upgrades; also needs the menu node |
| `bytecompanions.command.boosts` | Everyone | Browsing boosters; also needs the menu node |
| `bytecompanions.command.edit` | Operators | Companion Studio and private previews |
| `bytecompanions.command.setup` | Operators | Installing missing starters and applying a profile |
| `bytecompanions.command.spawn.other` | Operators | Equipping a companion for another player |
| `bytecompanions.command.despawn.other` | Operators | Removing another player's companions |
| `bytecompanions.command.menu.other` | Operators | Opening a menu for another player |
| `bytecompanions.command.particles.equip.other` | Operators | Selecting a particle effect for another player's companion |
| `bytecompanions.command.particles.unequip.other` | Operators | Removing another player's particle effects |
| `bytecompanions.command.outfit.other` | Operators | Setting another player's outfit. The player still needs the outfit and `personalize` |
| `bytecompanions.command.box.give` | Operators | Giving mystery box items |
| `bytecompanions.command.treat.give` | Operators | Giving treat items |
| `bytecompanions.command.storage` | Operators | Migrating player data between storage backends |
| `bytecompanions.command.unlock.give` | Operators | Storing permanent or timed unlocks |
| `bytecompanions.command.unlock.take` | Operators | Removing stored unlocks |
| `bytecompanions.command.unlock.list` | Operators | Listing a player's stored unlocks |
| `bytecompanions.command.unlock.item` | Operators | Giving redeemable unlock items |
| `bytecompanions.command.progression.give` | Operators | Granting companion XP |
| `bytecompanions.command.booster.give` | Operators | Granting booster credits |
| `bytecompanions.command.booster.start` | Operators | Starting or queueing a server booster without a purchase |
| `bytecompanions.command.booster.cancel` | Operators | Cancelling any player's or the server's booster activation |
| `bytecompanions.command.transactions.list` | Operators | Listing unresolved purchases |
| `bytecompanions.command.transactions.resolve` | Operators | Settling unresolved purchases |
| `bytecompanions.companion.<id>` | Unset | Equipping, upgrading, and counting one companion as owned |
| `bytecompanions.particle.<id>` | Unset | Selecting one particle effect |
| `bytecompanions.variant.<companion>.<variant>` | Unset | Choosing one configured variant, shown to players as an outfit |
| `bytecompanions.booster.<id>` | Unset | Buying and activating one booster |
| `bytecompanions.limit.<n>` | Unset | Raises the total companion limit to `n`; `bytecompanions.limit.unlimited` removes it |
| `bytecompanions.limit.head.<n>` | Unset | Raises the head model limit to `n`, or `unlimited` |
| `bytecompanions.limit.fullbody.<n>` | Unset | Raises the full body model limit to `n`, or `unlimited` |
| `bytecompanions.player` | Unset | Every player command and menu, as one node for permission plugins |
| `bytecompanions.admin` | Operators | Every command, editor, and unlock, including `bytecompanions.player` |
| `volmit.language.self` | Everyone | Shared node also required for a personal language |
| `volmit.language.admin` | Operators | Server language, message editing, and `language update` across Volmit plugins |
| `volmit.update` | Operators | The shared update report for every participating plugin |

The highest granted limit node wins. With none granted, the limits in `general.companionLimits` apply.

A stored unlock counts the same as the matching `companion`, `particle`, or `variant` node. Timed unlocks end on their own and show their time left in the collection.

A player who should use the `bee` companion through the dashboard needs `bytecompanions.command.menu`, `bytecompanions.command.spawn`, `bytecompanions.command.despawn`, and `bytecompanions.companion.bee`. To also pick the Angel Ring effect, add the three `particles` nodes and `bytecompanions.particle.angel_ring_effect`.

See [Languages](/languages) for the language subcommands and their permissions.

## Shared Volmit commands

`/volmit plugins` lists the enabled Volmit plugins. `/volmit plugins languages [locale]` changes the server default for all of them, `/volmit plugins debug` writes a combined report, and `/volmit plugins updates` shows the release report. ByteCompanions takes part when it is enabled.

## Related pages

- [Configuration *The settings behind `config`*](/bytecompanions/03-configuration)
- [Companions and collections *What the player menus do*](/bytecompanions/05-companions-and-collections)
- [Progression and boosters *The administrative progression commands*](/bytecompanions/07-progression-and-boosters)
- [Shared language controls *Picker, permissions, and editor*](/languages)
{.links-list}
