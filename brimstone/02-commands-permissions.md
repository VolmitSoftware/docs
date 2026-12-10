---
title: "Brimstone: Commands and permissions"
description: "Command syntax and access controls"
published: true
date: 2026-11-18T00:00:00.000Z
tags: "brimstone, commands, permissions"
editor: markdown
dateCreated: 2026-10-08T00:00:00.000Z
---

`/brim` is an alias for `/brimstone`. Run either one for help, which lists only the commands you may use and pages through longer lists.

## Commands

| Command | Alias | What it does | Run from |
|---|---|---|---|
| `/brimstone` | | Show help | Player or console |
| `/brimstone list [page]` | `ls` | List launchers by ID as cards with name, ID, and effect, a chat page at a time; hover a card for details or click it for `info` | Player or console |
| `/brimstone info <id>` | `i` | Show one launcher's effect, radius, fuse, fire, velocity, lift, fuel, recipe, and explosion flags | Player or console |
| `/brimstone check [id] [player]` | | Test whether a launch would work right now and name the first reason it would not; without an ID it checks the held launcher | Player or console |
| `/brimstone status` | `st` | Show settings, launcher count, active TNT and secondary effects, placed launchers, blocks waiting to regenerate, compatibility, integrations, and a personal line with your cooldown, active TNT against your limit, and launches this session | Player or console |
| `/brimstone give <id\|detonator> <player> [amount]` | | Give 1 to 2304 launchers or detonators to an online player; items that do not fit drop at their feet | Player or console |
| `/brimstone clear` | | Remove every owned TNT and secondary effect; run it twice within 10 seconds to confirm | Player or console |
| `/brimstone clear player <name>` | | Remove one online player's owned TNT and secondary effects, without confirmation | Player or console |
| `/brimstone clear world <name>` | | Remove owned TNT and secondary effects in one loaded world, without confirmation | Player or console |
| `/brimstone menu` | `m`, `gui` | Open the launcher browser | Player |
| `/brimstone toggle <launching\|notices\|sounds> [on\|off]` | `t` | Turn your own launching, denial notices, or command sounds on or off; without a state it switches | Player |
| `/brimstone preset <survival\|low-particles\|celebration>` | | Apply a [preset](/brimstone/03-configuration#presets); run it twice within 10 seconds to confirm | Player or console |
| `/brimstone config` | `cfg` | Open the settings editor | Player |
| `/brimstone language` | `lang` | Open language selection | Player |
| `/brimstone language self [locale\|reset]` | | Show or choose your own language, or follow the server default again | Player |
| `/brimstone language server [locale]` | | Show or change the server default language | Player or console |
| `/brimstone language server edit [locale]` | | Open the translation editor | Player |
| `/brimstone language update` | | Check the language repository and merge changes into installed locales | Player or console |
| `/brimstone debug` | | Show diagnostic help | Player or console |
| `/brimstone debug dump [upload=false]` | | Save a report and optionally request an upload | Player or console |
| `/brimstone debug version` | | Show the plugin version | Player or console |
{.dense}

Optional values can be typed in order or as `name=value`, so `/brimstone clear player Steve` and `/brimstone clear scope=player target=Steve` do the same thing. `give` also accepts `amount=<number>`, and language lists accept `page=<number>`. `/brimstone version` is a hidden alias for `debug version`. Uploads need both `debug.uploadEnabled = true` and `upload=true`.

`check` from the console needs a player name. Without an ID, it checks the launcher that player is holding. Checking another player needs `brimstone.check.others`. A check reports the same reason a real launch would, without spending anything.

Personal toggles are saved with the player and survive restarts. With `launching` off, your own launches are refused, a placed launcher of yours drops its item when it is set off, and a dispenser you placed keeps the launcher instead of firing it. `notices` hides launch denials for you only. `sounds` silences command, menu, and denial sounds for you only.

Command results and denials play a short confirmation or failure sound unless `presentation.commandSounds` is off or you turned `sounds` off.

Subcommands may be abbreviated, typed in any case, or slightly misspelled, so `/brimstone clea` runs `clear`. Permissions are checked against the command that actually runs, and tab completion applies the same check.

There is no reload command. Brimstone applies saved changes to `brimstone.toml` and language files on its own; see [file watching](/brimstone/03-configuration#file-watching).

## Launcher browser

`/brimstone menu` lists every launcher as its item, with its effect, fuel, and recipe in the lore. Players with `brimstone.give` take one with a click or 16 with a Shift-click. Everyone else clicks a launcher for its `info` card in chat. Players with `brimstone.toggle` also get the three personal toggles in the bottom row. Presets open from the settings editor.

## Shared Volmit commands

VolmLib registers `/volmit plugins [languages|debug|updates]` for tools shared by installed Volmit plugins. See [Languages](/languages) for the language commands they share.

## Permissions

`Everyone` means the node defaults to true, `Operators` means it defaults to op, and `Nobody` means it defaults to false, including for operators.

| Permission | Default | Allows |
|---|---|---|
| `brimstone.admin` | Nobody | Every node below, including all bypasses |
| `brimstone.command` | Everyone | Help, list, info, check, status, and version |
| `brimstone.launch` | Everyone | Launching any launcher the per-type node allows |
| `brimstone.launch.<id>` | Everyone | Launching that launcher |
| `brimstone.launch.*` | Everyone | Every `brimstone.launch.<id>` node |
| `brimstone.craft` | Everyone | Crafting any launcher the per-type node allows |
| `brimstone.craft.<id>` | Everyone | Crafting that launcher |
| `brimstone.craft.*` | Everyone | Every `brimstone.craft.<id>` node |
| `brimstone.place` | Everyone | Placing launchers as blocks |
| `brimstone.detonate` | Everyone | Using and crafting the detonator |
| `brimstone.menu` | Everyone | `/brimstone menu` |
| `brimstone.toggle` | Everyone | `/brimstone toggle` |
| `brimstone.check.others` | Operators | `/brimstone check` for another player |
| `brimstone.give` | Operators | `/brimstone give`, and taking launchers from the browser |
| `brimstone.clear` | Operators | `/brimstone clear` |
| `brimstone.config` | Operators | Settings editor, presets, server language, translation editor, `language update`, and file-change notices |
| `brimstone.language.self` | Everyone | Personal language selection, and the `/brimstone language` command itself |
| `brimstone.debug` | Operators | Diagnostic reports |
| `brimstone.update` | Operators | Update notices and this plugin's entry in the shared update report |
| `brimstone.bypass.*` | Nobody | Every bypass below |
| `brimstone.bypass.cooldown` | Nobody | Launching without waiting for the cooldown |
| `brimstone.bypass.fuel` | Nobody | Launching without spending fuel |
| `brimstone.bypass.access` | Nobody | Skipping configured world rules and per-type nodes |
| `brimstone.bypass.limits` | Nobody | Launching past the per-player, per-world, and server TNT limits |
| `volmit.language.self` | Everyone | Shared node also required for personal language selection |
| `volmit.language.admin` | Operators | Server language, translation editing, and `language update` across Volmit plugins |
| `volmit.update` | Operators | Update report for all participating Volmit plugins |
{.dense}

Per-type nodes are registered for each configured launcher. Deny one to restrict that launcher while allowing the others. `brimstone.admin` defaults to false so operators do not receive the bypasses without asking; grant it through a permissions plugin.

Every `/brimstone language` subcommand checks `brimstone.language.self` first, so denying it also blocks the server-language commands under that path. `/brimstone debug` opens with either `brimstone.command` or `brimstone.debug`.

`brimstone.bypass.access` does not skip `brimstone.launch`, `brimstone.craft`, or WorldGuard. Skipping fuel still consumes the launcher item. `brimstone.bypass.limits` does not skip the secondary-effect limits. No bypass lets a spectator launch while `gameplay.spectatorLaunching` is off.

## Related pages

- [Configuration *Settings the commands change*](/brimstone/03-configuration)
- [Launchers and effects *Placed launchers, dispensers, and the detonator*](/brimstone/05-launchers-effects)
- [Integrations *WorldGuard rules and its bypass*](/brimstone/06-integrations)
- [Languages *Shared language commands*](/languages)
{.links-list}
