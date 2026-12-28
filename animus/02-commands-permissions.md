---
title: "Animus: Commands and Permissions"
description: "Every /animus command and permission node"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "animus, commands, permissions"
editor: markdown
dateCreated: 2026-11-05T00:00:00.000Z
---

All commands start with `/animus`. The command names, arguments and replies are the same on Paper, Spigot, Folia and mod servers, apart from the platform limits noted below. Commands also run from the console, except the few marked as player-only.

## Writing arguments

Animus uses the same command system as the other Volmit plugins:

- **Required values are bare words, in order.** `/animus spawn guard`, `/animus clone guard deputy`.
- **Optional values are written `key=value`,** in any position: `/animus list page=2`, `/animus navigation go guard 10 64 -3 mode=fly speed=4`.
- **Show-or-set commands also take their optional values as bare words,** in the order the usage line lists them: `/animus select guard`, `/animus list 2`, `/animus npc attribute guard scale 1.5`, `/animus npc health guard killable on`. These are `select`, `undo`, `delete`, `tools mode`, `seat toggle`, `mount set`, `combat status`, `npc skin`, `npc attribute`, `npc health`, `npc model`, `npc disguise`, `npc anchor`, `shop stock`, `shop manage`, `gui create`, `hologram create`, `import denizen release` and `quest progress`, every `page` of a paged list (and `kind` of `gui list`), `debug mode`, `debug network` and `record ghost`. Any other leftover word is refused with the key to write it with, such as `Unexpected "3.5"; write speed=3.5`.
- **Positions read as in vanilla `/tp`.** A command that takes `x`, `y` and `z` also takes them as three bare words after its required values: `/animus create guard 12 64 -30`. `~` and `~2` count from where you stand, and `^left ^up ^forward` from where you face: `/animus create guard ~ ~ ~3`, `/animus navigation go guard ^ ^ ^5`. Left out, each coordinate and the world are your own. The console has no position, so it gives numbers: `x=0 y=64 z=0`. Block values written `x,y,z`, such as `at=` of `build start`, take `~` too: `at=~,~-1,~`.
- **A value with spaces goes in double quotes,** also after a key: `/animus create guard name="Town Guard"`.
- **A JSON object is one value** and may contain spaces: `/animus edit guard {"name": "Captain Guard"}`. If the JSON itself contains `=`, name the parameter: `/animus edit guard patch={"text":"a=b"}`.
- **An NPC is named by its id**, the file name without `.json`. NPC files may sit in nested folders under `npcs/`, so a command also takes the id with its folders or the file path: `guard`, `world/town/guard` and `npcs/world/town/guard.json` name the same NPC. A folder path that does not match where the NPC lives is refused.
- **`@selected`** stands for the NPC you selected wherever a command takes an NPC id. The wand, the [Animus menu](/animus/21-in-game-toolkit) and `/animus select` share one selection, so `/animus selection`, the menu and `@selected` always mean the same NPCs. With several NPCs selected, `@selected` is refused; name one, or `/animus select <npc>` to keep only it. The console must name the id.
- **Leave the NPC out to use your selection.** `/animus select harbor-guide` then `/animus inspect` inspects harbor-guide, and the reply starts with `Using your selection, harbor-guide`. This works for every command that takes an NPC, also with its other values: `/animus clone guard2` copies the selected NPC as guard2. A word in the NPC's place that names an NPC is the NPC, so `/animus edit guard` still asks for the patch. With nothing selected, the reply asks you to name the NPC or select one.

Group names answer to the singular and the plural: `shop` or `shops`, `gui` or `guis`, `behaviors` or `behavior`, `groups` or `group`, and so on for `npc`, `build`, `record`, `pack`, `modules`, `rigs`, `tools` and `import`. Help and tab completion show only the first form; the other runs the same command.

A wrong or extra value or an unknown key is refused with the reason and the usage line, and nothing changes. A value that cannot be read says what the parameter takes and repeats what you typed: `page takes a number`, `range takes 1-32 blocks, not 99` or `maximum must be from 1 to 2048, not 5000`. A wrong word gets the closest few that fit, such as `horsee cannot be shown; did you mean minecraft:horse?`, never a list of every value. Replies name files from the Animus folder, such as `imports/inbox/saves.yml`, and settings by the word the command takes. A command that fails on the server answers `Could not finish /animus <command>; the server log has the cause`, and the log has the details. An unknown command answers in one red line, with the closest command name when one is close and **[Help]**, such as `Unknown command "creat". Did you mean create? [Help]`, or `Unknown command "skn" in /animus npc. Did you mean skin? [Help]` inside a command group. Click the suggested name to put the command in your chat box. On Paper the chat box marks an unknown command red while you type it. A required value may also be given as `key=value`.

## Help and completion

<div class="animus-demo">
<p><strong>Commands follow their plugin</strong> Minecraft client.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/in-game/35-integration-commands-ingame.webm" aria-label="NPC command completion without and with MythicMobs, Model Engine and LibsDisguises" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

<div class="animus-demo">
<p><strong>Help menu</strong> Minecraft client.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/in-game/02-help-menu-ingame.webm" aria-label="The help page, one command's help, every command by topic and a mistyped command" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

`/animus` on its own shows help, the same as `/animus help`, in the form your [menu mode](/animus/21-in-game-toolkit#simple-and-advanced) picks. `/animus gui` (or its alias `guis`) on its own opens the [Animus menu](/animus/21-in-game-toolkit).

In Simple mode, the default, `/animus` and `/animus help` print one short page that leaves your chat as it was: `Common commands; click one to use it`, then `gui`, `create`, `select`, `spawn`, `despawn`, `delete`, `list`, `undo`, `editor pair`, `shop item` and, for a player who owns a shop, `shop manage`, each with what it does, starting with `gui - Open the Animus menu`, then **[All commands]**. It lists only the commands you may run. A player who may run none of them, or only the shop ones, gets up to ten commands they may run instead, such as `status`, `seat toggle`, `build donate` and `quest journal`, followed by the shop ones. Click a command to put it in your chat box, and hover it for its usage. **[All commands]** runs `/animus help all`.

In Advanced mode, on the console, and with `/animus help all` or a page number such as `/animus help 2`, help shows every command grouped by topic, starting with `setup`, `gui` and `tools`, in the same menu as Iris, Adapt and the other Volmit plugins. The topics are Tools, NPCs, Movement, Recordings, Combat, Content, Services, Web editor, Quests, Behaviors, Trait groups and Diagnostics. A group name on its own, such as `/animus shop`, or `/animus shop help`, shows that group with a **〈 Back** link to the one above. Each entry shows its name, its parameters and what it does. Required parameters are in `<angles>` and optional ones in `[brackets]`, as in every usage line on this page; you write an optional one as `key=value`. Hover the name for its usage line, and a parameter for what it takes and its default. Click a command to put it in your chat box, or to run it when it takes no values. Each topic header on the first page has a **[Docs]** link to its section on this page; Recordings links to [recording](/animus/19-performance-recordings#recording-a-performance) and Web editor to [pairing](/animus/14-web-editor#pairing). Pages turn with **〈 Page 1** and **Page 3 ❭** at the bottom, or `help=2`. Each page prints below what your chat already shows. Paged lists, such as `/animus list`, use the same page bar. A page past the last shows the last one and says so: `There is no page 999; this is the last page, 2`.

`/animus help <command>` prints one command's description and its usage with **[Docs]**, such as `/animus help create` or `/animus help npc skin`. A command group's name opens its page. A name that is no command answers `No help for "<name>"` with **[Help]**.

Help and tab completion list only what you have permission to run, and leave out the commands for a plugin that is not running: `mythic` (MythicMobs), `npc model` (Model Engine), `npc disguise` (LibsDisguises) and `import quests`, `import beautyquests` and `import betonquest` (each quest plugin). Typed anyway, such a command answers that it needs its plugin. A player who may open the Animus menu is offered `gui` even without `animus.gui`. Completion offers only what an argument takes: the NPCs you may act on, as `/animus list` shows them; a namespace such as `town:` for a new GUI or hologram id; conditions for `modules condition` and actions for `modules action`; folders for `import shops preview` and folders or `.json` bundles for `import gloss file`; nearby mobs for `combat mob`, and your own and nearby players' UUIDs for `behaviors state delete`. `choice` and `quest choice`, which a conversation's answer buttons and a quest offer's buttons run, are offered only while a question or offer waits for you, and then complete its token and its answers; on Paper they reach your client only then. Completion offers bare values for the next required argument, such as NPC ids, shop ids or behavior ids, then for the next bare optional value, such as a health setting and then the values that setting takes, then `~ ~ ~` and the block you look at where a command takes a position, and `key=` for the optional ones. Completion matches what you typed before it cuts the list, so on a server with thousands of NPCs `citizens-45` still completes to `citizens-450`.

Players hear the same command sounds as in the other Volmit plugins: a soft chime while typing and tab completing, a ding when a command answers or a help page opens, and a low tone when a command is unknown, refused for permission or origin, missing a value or given one it cannot read, or answers in red, such as `Unknown NPC`. A command that answers later from a file or region thread plays its sound when that answer arrives. A command that only opens a window, such as `/animus gui`, plays nothing. In the Animus menu a handled click ticks quietly, and a refusal plays the low tone. On Fabric, Forge and NeoForge the same vanilla sounds play.

File work from commands, imports, the web editor and Java modules shares one queue that holds 32 jobs. When it is full, a command answers `File queue full; try again in a moment` and changes nothing. A script that sends many commands at once, such as creating hundreds of NPCs, should pace them or retry the refused ones.

## Replies

Replies are one or two lines. In game, values you may need again are clickable, and the console gets them written out instead:

- A link shows as **[Open]** (or **[Open editor]**) and **[Click to copy]**.
- A pointer to these pages shows as **[Docs]**.
- A reply that reports a change ends with **[Undo]**. One click reverts that change: it runs `/animus undo` with the change's id. In Advanced mode and on the console the reply also shows the change id after `tx`, its first eight characters; click them to copy the full id. In Simple mode the id is left out and **[Undo]** stays.
- An `/animus` command in a reply is clickable up to its last value, and the words after it stay text: in `No NPC named ghost; /animus list shows ids` only `/animus list` is. Click it to put the command in your chat box; it stops before a placeholder such as `<name>`, which you fill in. A reply that leaves a step to do ends with one after `Next:`, such as `Despawned guard; tx 1a2b3c4d [Undo]; Next: /animus spawn guard`.
- NPC ids and positions in `inspect` and `select` copy themselves when clicked, and an id in `/animus list` opens `inspect`.
- **[Details]** holds the long form of a status line: hover to read it, click to copy it for a bug report.

## Permissions

| Node | Default | Grants |
|---|---|---|
| `animus.status` | Everyone | `/animus status` and the help page. Without `animus.admin`, status shows its one line only |
| `animus.admin` | Operators | Every node in the next table, plus `reload`, `rollback`, the [packet preview tools](#packet-preview-tools), and every NPC whoever [owns](#npcs-players-own) it |
| `animus.debug` | Operators | `/animus debug` readings |
| `animus.debug.mode` | Operators | `/animus debug mode` |
| `animus.ride` | Operators | Getting on NPCs that players can ride (`animus:riding`) when the module names no permission of its own |
| `animus.seat` | Everyone | [Sitting on NPCs](/animus/05-movement-mounts-riding#sitting-on-an-npc) whose `animus:seat` module names no permission of its own, and `/animus seat toggle` |
| `animus.build.donate` | Everyone | `/animus build donate <build>` |
| `animus.quests.use` | Everyone | Taking [quests](/animus/38-quests) from NPCs, their `!` markers, the offer buttons, and the journal with `/quests`, `/questlog` or `/animus quest journal` |
| `animus.hotload.notify` | Operators | The note block chime and the one-line notice when a data file is added, changed, removed or refused (see [live apply](/animus/03-configuration#live-apply)) |
| `animus.editor.commands` | Operators, of level 4 on mod servers | Pairing the [web editor](/animus/14-web-editor#console-commands) with `apply:commands`, which can run console commands, `/animus import citizens apply` of an import whose commands need a namespace the allow-list does not name yet, `/animus edit` on an NPC whose [schedule](/animus/30-npc-schedules) has arrival commands, `/animus import denizen release` of a behavior that runs commands, and saving such a behavior in game. The console may always do all of these |
| `animus.editor.notify` | Operators | The sound and chat line when the [web editor](/animus/14-web-editor#in-game-notices) changes the server or is refused. The player who paired the token gets its notices without it |

`animus.admin` is the parent of the management nodes below, so a server that grants `animus.admin` keeps every command. Grant the child nodes to give staff part of it. The [Animus menu](/animus/21-in-game-toolkit#permissions) checks the same nodes on every click: a screen or button needs the node of what it changes.

| Node | Commands | Animus menu |
|---|---|---|
| `animus.npc.view` | `list`, `inspect`, `select`, `selection`, `validate` | Inspect |
| `animus.npc.create` | `create`, `mythic`, `clone`, up to the player's [limit](#npcs-players-own) | New NPC, Copy |
| `animus.npc.edit` | `edit`, `spawn`, `despawn`, `schedule`, `npc rename`, `npc attribute`, `npc health`, `npc model`, `npc disguise`, `npc look`, `npc anchor`, `npc revive`, `groups` | Name, Body, Equipment, Hologram, Spawned, Revive, All fields, Attributes, Modules, Movement settings, Folder, Trait groups, Mounts with its Seat and Players can ride it settings |
| `animus.npc.delete` | `delete` | Delete |
| `animus.npc.skin` | `npc skin` | Skin |
| `animus.npc.move` | `npc move`, `npc tp`, `navigation`, `ride`, `mount`, `seat status` | Routes, route points, Bring here, Stand still, Walk once, Start, Stop now |
| `animus.npc.others` | The player's other nodes reach NPCs they do not [own](#npcs-players-own) | The same in the menu: the NPCs list, the wand and every screen |
| `animus.npc.speak` | `speak` | |
| `animus.tools` | `tools`, `setup`, `undo`, and `gui` on its own | The menu and the wand; each screen also needs its own node |
| `animus.behaviors` | `behaviors`, `modules` | Talk, Behaviors, the conversation editor |
| `animus.behaviors.state` | `behaviors state` | |
| `animus.combat` | `combat` | Combat, its settings sections, target rules |
| `animus.import` | `import`, including `import shops`, `import gloss` and the quest plugin links | |
| `animus.editor.pair` | `editor` | Web editor, Open in editor |
| `animus.shops` | `shop`, including `shop stock`, but not the three below | Shop |
| `animus.shops.create` | `shop create`, `shop item`, `shop manage`: making and running [player shops](/animus/10-shops#player-shops), up to the player's shop limit | New shop on a chest, and each shop's own menu |
| `animus.gui` | The `gui` commands, such as `gui open` and `gui create`, and `hologram` | GUIs, saved holograms |
| `animus.build` | `build`, except `donate` | |
| `animus.record` | `record` | Recordings |
| `animus.rigs` | `rigs`, `pack` | |
| `animus.quests` | `quest`, except `journal` and the offer buttons | |

A builder who places, dresses and moves NPCs but cannot fight players, wipe behavior data, import or pair the editor needs `animus.tools`, `animus.npc.view`, `animus.npc.create`, `animus.npc.edit`, `animus.npc.skin` and `animus.npc.move`. Without `animus.admin`, those nodes reach only the NPCs the builder owns; add `animus.npc.others` for a builder who works on server NPCs too, see [NPCs players own](#npcs-players-own). Pairing the web editor is close to full access, since a paired browser can change NPCs, behaviors and GUIs; a token stays valid only while the player who paired it holds `animus.editor.pair`.

### NPCs players own

An NPC can belong to a player: its `owner` is their UUID (see [Owner](/animus/04-npc-definitions#owner)). A player owns what they make with `create`, `mythic` and `clone`, and with New NPC and Copy in the menu. The console and players with `animus.admin` or `animus.npc.others` act on every NPC; any other player acts only on NPCs they own, whatever nodes they hold. Listing, selecting, inspecting, editing, moving, reskinning, renaming, spawning and deleting all follow this rule, in commands and in the menu; `list` shows such a player only their own NPCs. Trying it on someone else's NPC answers in one line: `mayor is not yours; you can change only NPCs you own`.

`animus.npc.others` is for staff who look after server NPCs and players' NPCs without `animus.admin`. It lifts only the ownership rule: what a player may do to any NPC is still decided by their other nodes, so `animus.npc.others` with `animus.npc.move` moves every NPC and edits none. It does not let them change an owner, use `import` or `editor`, or pass their limit, and an owned NPC they edit is still held to what its owner may do. It defaults to operators and comes with `animus.admin`.

To let players make their own NPCs, grant `animus.tools`, `animus.npc.view`, `animus.npc.create`, `animus.npc.edit`, `animus.npc.skin`, `animus.npc.move` and `animus.npc.delete`. A player may own as many NPCs as their highest `animus.npc.limit.<n>` node allows (up to 1000), or `defaultLimit` in [`[owners]`](/animus/03-configuration#owners) without one; `animus.npc.limit.0` stops them making any. Only NPCs they own count, including temporary NPCs a plugin made for them. Over the limit, `create`, `clone`, New NPC and Copy answer `You own 2 NPCs, your limit; remove one to make another`. Admins have no limit.

To let players run their own shops, as in Shopkeepers, grant `animus.shops.create`. Each [player shop](/animus/10-shops#player-shops) has an NPC the player owns, so it counts against their NPC limit, and the shop itself against their shop limit: the highest `animus.shops.limit.<n>` node (up to 1000), or `playerLimit` in [`[shops]`](/animus/03-configuration#shops) without one. Over it, a new shop answers `You own 3 shops, your limit; remove one to make another`. A player changes only the chest shops they own; a shop without chests, another player's shop and who owns a shop are an admin's. Players with `animus.npc.others` run every player's shop.

Only an admin changes who owns an NPC: an `owner` in `/animus edit` or the Owner field of All fields is refused for anyone else, and the menu hides the field. `animus.import` and `animus.editor.pair` change NPCs whoever owns them, so a player needs `animus.admin` as well to use `import` or `editor`; the console always can. Without `animus.admin` or `animus.npc.others`, `behaviors state delete` works only on the player's own NPCs, `behaviors cancel` only on their runs, and `build pause`, `resume`, `cancel`, `rollback`, `survey` and `team` take a build by the id of the player's own NPC.

An NPC a player owns can never do more than its owner may. Its NPC file, with its trait groups, and the behaviors, shops and menus it uses are checked when it is saved, by anyone: in game, in the web editor, by an import, by hand, or by a plugin through the [NPC service](/animus/99-java-modules-api#npc-service), whose temporary NPCs are checked the same way. Each of these needs a node its owner holds:

| Node | What an owned NPC may then do |
|---|---|
| `animus.owned.commands` | Run commands: `animus:command`, another plugin's privileged action, schedule arrival commands, MythicMobs skills, and shops or menus that run commands |
| `animus.owned.operator` | Run a command with `asOperator`, as the clicking player made an operator for that one command |
| `animus.owned.server` | Use a server behavior, pass its clicks to or ride an NPC its owner does not own, act on another NPC through an action's `npc` argument or a routine run for it, build, set off explosions, teleport players, and carry another plugin's module. A plugin putting its own [definition module](/animus/99-java-modules-api#definition-modules) on the NPC needs no node, but a player adding or changing that module's data does; what an import kept in `citizens:review` or `shopkeepers:review` needs no node |
| `animus.owned.players` | Reach players other than the one who clicked: a `player` argument, a routine run for another player, sounds and particles placed at another player with `atPlayer`, messages to every player, the world or the console, combat that targets players, and another player's shop stock |
| `animus.owned.items` | Create items or money: gifts, books, quest rewards, free shop goods, menu gifts and payouts, and death drops |

A command that lends permissions also needs each lent node held by the owner. A save that adds any of these without the node is refused with the reason, such as `stall is owned by a player, so it cannot run commands (behavior town:reward) unless its owner holds animus.owned.commands`. What the NPC already did stays when its owner loses a node, so an unrelated edit still saves; while it runs, each action checks the owner's nodes again and does nothing the owner no longer holds. For an owner who is offline, Animus asks LuckPerms or Vault where they run, else the operator list, and remembers the answer; until it has one, a running action of that owner's NPC that needs a node is refused. All five nodes default to operators and come with `animus.admin`.

Feature modules can name their own nodes, such as a `permission` on `animus:riding`, `animus:hire`, a shop, a shop entry or a GUI. Animus does not declare those nodes, so operators hold them (on mod servers, permission level 2 and above) and everyone else needs them granted by your permission plugin.

On mod servers, "Operators" means permission level 2 or higher, except for `animus.editor.commands`, which takes level 4 because it amounts to console access. `animus.status`, `animus.build.donate`, `animus.quests.use` and `animus.seat` are open to everyone. A permission mod can grant any node through the vanilla permission formed by replacing the node's first dot with a colon: `animus.admin` is `animus:admin` and `animus.ride.town` is `animus:ride.town`. `animus:admin` grants every management node, as on Paper.

## Status and NPC management

| Command | Effect |
|---|---|
| `/animus status` | One line: version, platform, NPC and trait group counts, such as `12 NPCs, 2 trait groups`, NPC files that need repair, and the runtime state. For players with `animus.admin`, **[Details]** holds the runtime counters and the main budgets in effect; the console prints them as two more lines |
| `/animus list [page=1]` | Saved NPCs with id, name and revision, as a paged list. Click an id to inspect it. `/animus list 2` shows page 2; a page past the last shows the last and says so |
| `/animus create <id> [type=minecraft:player] [name=] [folder=] [world=] [x=] [y=] [z=] [spawned=true]` | Save a new NPC at your position facing your way, or at `x y z`, which may be relative such as `~ ~ ~3`, and spawn it. `spawned=false` saves it despawned. The reply is `Made <id> [Edit] [Undo]`, and the NPC becomes your selection; **[Edit]** opens its screen in the [Animus menu](/animus/21-in-game-toolkit). With `spawned=false` it adds `Next: /animus spawn <id>`. `name` defaults to the id; quote a name with spaces. `folder` is the folder under `npcs/`, up to eight levels such as `world/town`; left out, the file goes directly in `npcs/`. `type` is a body the server shows, with or without `minecraft:`: every living entity type and every body with [settings of its own](/animus/04-npc-definitions#body-settings), such as `painting` or `text_display`. Any other type is refused with the list. The console must give `world`, `x`, `y` and `z`, and its NPCs face south. An id another NPC has, in any folder, is refused with `An NPC named <id> already exists` |
| `/animus mythic <id> <mythic-mob> [name=] [folder=] [world=] [x=] [y=] [z=] [spawned=true]` | Save and spawn a new NPC that takes the body, name, equipment and skills of a [MythicMobs](/animus/36-mythicmobs) mob type, such as `/animus mythic king SkeletonKing`. The other values work as in `create`; `name` defaults to the mob's display name. Needs MythicMobs |
| `/animus select [npc=]` | Select only this NPC, for example `/animus select guard`; the id may carry its folders, such as `world/town/guard`. Without an id, selects the NPC you look at, or else the nearest within 16 blocks. `/animus select none` clears the selection (`Selection cleared`), unless an NPC has the id `none`. The selected NPC glows for you for two seconds. It replaces the wand's selection, so `@selected`, `/animus selection` and the Animus menu all use it. Players only |
| `/animus selection` | Show every NPC you selected, the same list `@selected` and the Animus menu use. Players only |
| `/animus inspect <npc>` | Two lines: id, name, type, revision, spawned or despawned, trait groups and position, with **[JSON]** to copy the NPC file (and **[Merged]** for the NPC with its trait groups applied); then whether it is active, with pose, equipment, text lines, owner and mount problems under **[Details]**; a combat or health NPC adds a **Fights** line with its [fight counts](/animus/08-combat#settings) |
| `/animus edit <npc> <patch>` | Merge a JSON object into the NPC file as a JSON merge patch and save it as a new revision. A `type` Animus cannot show is refused, as in `create`. An object merges into the field of the same name, so `{"modules": {"animus:look-close": {"range": 8}}}` changes that one value and keeps every other module. A field set to `null` is removed, so `{"type": "minecraft:horse", "skin": null, "pose": null}` turns a skinned, seated player into a horse. Any other value, an array included, replaces the field. The reply names what changed, such as `Saved guard: set modules.animus:look-close.range; removed skin`. A refused edit answers `Cannot save` with the first problem; when it changes `type`, the reply shows the `null` that removes the field the new body cannot show |
| `/animus npc skin <npc> [player] [url=] [file=] [slim=] [follow=] [from-name=]` | Give the NPC a skin. A Minecraft account's by its name, such as `/animus npc skin guard Notch`; Animus looks the name up on Mojang, saves the signed skin as `skins/<sha256>.json` labelled with the name, and points the NPC at it. `reset` takes the skin off. `url=` (a 64x64 PNG on the web) or `file=` (a PNG in `plugins/Animus/skins/`, such as `file=guard.png`) is signed through [MineSkin](/animus/04-npc-definitions#skins) first, with `slim=true` for slim arms; `url=` with a MineSkin link, such as `url=https://minesk.in/e51d0e34`, wears that skin as MineSkin signed it. `follow=true` makes a skin from a player name follow that player's changes; `from-name=true` gives an NPC with no skin the skin of the account named like it. Works from the console. Player bodies only; the server needs internet access |
| `/animus npc move <npc>` | Move the NPC to where you stand, facing your way, and save its new position. Also `/animus npc tphere`. Players only |
| `/animus npc tp <npc>` | Teleport beside the NPC, facing it. The NPC must be active. Players only |
| `/animus npc disguise <npc> [disguise=]` | Show the NPC's [LibsDisguises disguise](/animus/34-libsdisguises), the body it gives and the options that body leaves out, or set one, such as `/animus npc disguise guard "zombie setBaby true"` or a custom disguise name, or remove it with `reset`. Text LibsDisguises cannot read is refused. Saves a new revision |
| `/animus npc rename <npc> <name>` | Change the display name; `&` colour codes work and a name with spaces goes in quotes |
| `/animus npc attribute <npc> <attribute> [value=]` | Show one [attribute](/animus/04-npc-definitions#attributes) with its source, vanilla default and range, or set it with a number, such as `/animus npc attribute guard scale 1.5`, or remove it from the file with `reset`. Saves a new revision |
| `/animus npc health <npc> [setting=] [value=]` | Show the NPC's [health](/animus/08-combat#health-and-death) settings, or set `killable`, `maximum`, `regenerate` or `show-health` (`on`, `off` or a number), `after-death` (`respawn`, `permadeath` or `delete`) or `delay` (ticks), or remove one with `reset`: `/animus npc health guard killable on`. Completion offers the values the setting takes. Saves a new revision |
| `/animus npc model <npc> [part=] [to=]` | Show the NPC's [Model Engine model](/animus/32-model-engine) settings, or set one: `model` (a Model Engine model id), `scale`, `show-body` or `hitbox` (`on` or `off`), `nametag-bone`, or the animation of a state (`idle`, `walk`, `attack`, `hurt`, `death` or `interact`): `/animus npc model guard model drake`. `reset` removes one setting; `model reset` removes the model. On Folia, which draws no models, the reply says so. Saves a new revision |
| `/animus npc look <npc> <enabled>` | Turn the NPC's [look-close](/animus/05-movement-mounts-riding#looking-at-nearby-players) on or off; `enabled` is `on`, `off` or `toggle`. Sets `enabled` in its own `animus:look-close` and keeps the range and other settings; `on` adds the module when it has none. Saves a new revision |
| `/animus npc anchor <npc> [action=list] [name=] [x=] [y=] [z=] [world=]` | List the NPC's [anchors](/animus/04-npc-definitions#anchors) (`list`), save one where you stand or at the given position (`add`), or remove one (`remove`): `/animus npc anchor guard add gate`, or `/animus npc anchor guard action=add name=gate x=10 y=64 z=-3`. An anchor in the NPC's own world is saved without a world. Saves a new revision |
| `/animus npc revive <npc>` | Bring a dead NPC back at full health. A permadeath is cleared in the NPC file and the NPC spawns at its own position; an NPC waiting to respawn comes back at once |
| `/animus clone <npc> <id>` | Copy an NPC under a new id and UUID, despawned: `Cloned guard as guard2, despawned; tx … [Undo]; Next: /animus spawn guard2`. An id another NPC has is refused |
| `/animus delete <npc> [confirm]` | Delete the NPC's file. **[Undo]** on the reply brings it back. With the NPC left out, the reply names your selected NPC and asks first, `Delete guard, your selected NPC? [Delete]`; **[Delete]** runs it again with `confirm`. An NPC that alone runs a [player shop](/animus/10-shops#player-shops) is refused for its owner, who removes the shop in `/animus shop manage`; staff add `confirm` to delete the NPC and its shop in one change |
| `/animus spawn <npc>` | Check the NPC against the running server and mark it spawned |
| `/animus despawn <npc>` | Mark the NPC despawned and remove its body; the file stays. The reply ends with `Next: /animus spawn <npc>` |
| `/animus speak <npc> <text> [target=] [range=] [bubble=]` | Make the NPC say a line through [`animus:say`](/animus/07-behaviors#actions), like Citizens' `/npc speak`: `/animus speak guard "The gate opens at dawn"`. `target` is the one player who hears it, by name, `@me` or UUID; `range` reaches everyone within that many blocks (1-64); with neither, the players within 16 blocks of the NPC hear it. `bubble` also shows the line over the NPC for that many ticks (1-1,200). `target` and `range` cannot be given together. The reply says how many players heard it. Works from the console. Needs `animus.npc.speak` |
| `/animus undo [change=]` | Revert your own most recent change, from a command or the Animus menu. The reply is `Undid:` and what the change was, or `Nothing to undo`. Besides `animus.tools`, it needs the node the change needed: a command's change needs that command's node, and a menu change the node of what it wrote, such as `animus.npc.move` for a route, `animus.npc.create` for a new NPC or `animus.npc.delete` for a deleted one. Without it the reply is `No permission: <node>; ask an operator to grant it`. Animus keeps the last 20 changes of each of the 200 players who changed something most recently, each for 24 hours. Leaving and rejoining keeps them; a restart forgets them. With an id, which is what **[Undo]** sends, it reverts that change when it is one of your recent changes; any other change needs `animus.admin`. Undoing a delete selects the NPCs it brings back. From the console, `undo <id>` works as `rollback` does. Completion offers your recent change ids |
| `/animus validate` | Check every NPC file without changing anything. Each problem names the NPC or group with the reason; the server log has the exact lines |
| `/animus reload` | Load changed NPC files and rigs. Each file applies on its own; a broken file keeps its last valid version, and the reply names it with the reason |
| `/animus rollback <transaction>` | Undo any change by its id, the one after `tx` in a reply. A change already undone answers `Change 1a2b3c4d is already undone; nothing changed`, and one whose files a later change wrote answers `Cannot undo 1a2b3c4d: npcs/guard.json changed after it; undo the later change first`. The id may be cut to its first characters, at least four, when no other receipt starts with them. See [storage and recovery](/animus/12-storage-recovery#rollback) |

A player with `animus.tools` also selects an NPC by clicking it while holding the [wand](/animus/21-in-game-toolkit#the-wand); a right-click with the wand also opens its screen. A plain click without the wand selects nothing. A command given an id no NPC has answers `No NPC named <id>`. Saved file changes apply without `/animus reload`; see [live apply](/animus/03-configuration#live-apply).

```none
/animus create guard name="Town Guard" folder=town
/animus create guard type=llama world=world x=0 y=64 z=0
/animus create guard ~ ~ ~3
/animus select
/animus edit guard {"name": "Captain Guard"}
/animus npc skin guard Notch
/animus npc move guard
/animus npc rename guard "Captain Guard"
/animus npc attribute guard scale 1.5
/animus npc health guard killable on
/animus npc look guard off
/animus npc revive guard
/animus spawn guard
```

## Trait groups

| Command | Effect |
|---|---|
| `/animus groups list [page=1]` | Every [trait group](/animus/18-trait-groups) with its revision, member count and description, then any refused trait group file |
| `/animus groups inspect <group>` | One trait group's values and problems |
| `/animus groups members <group> [page=1]` | The NPCs that list the trait group; click one to inspect it |
| `/animus groups assign <group> [folder=] [tag=] [ids=]` | Add the trait group to every matching NPC as one change |
| `/animus groups unassign <group> [folder=] [tag=] [ids=]` | Remove the trait group from every matching NPC as one change |

Assign and unassign take exactly one of `folder=<npc-folder>`, `tag=<tag>` or `ids=a,b`, where `@selected` in `ids=` is your selected NPC. A change that would leave any NPC invalid is refused whole.

```none
/animus groups assign town-guards folder=world/town
```

## Movement and mounts

| Command | Effect |
|---|---|
| `/animus navigation go <npc> [x] [y] [z] [mode=walk] [speed=2.0]` | Send an active NPC on a trip to a point in its world, or to you when the point is left out. A trip is one walk and is not saved; the reply names it, such as `heading to 10.5 64 -2.5 (walk); trip 1a2b3c4d`. `~` and `^` count from you. Whole-number `x` and `z` mean the center of that block, so `10 64 -3` walks to `10.5 64 -2.5`; give a fraction for an exact point. `mode` is `walk`, `swim` or `fly`; speed is 1 to 10 blocks per second |
| `/animus navigation look <npc> [x] [y] [z]` | Turn the NPC toward a point, or toward you |
| `/animus navigation status <npc>` | Show where the NPC is walking: its trip, route or recording, and how far it got |
| `/animus navigation stop <npc>` | Stop the NPC's trip or route walk: `Stopped guard's walk`, or `guard is not walking anywhere` |
| `/animus ride status` | List current riders |
| `/animus ride stop <player>` | Dismount a player from the NPC they ride or sit on |
| `/animus mount set <npc> <ride> [range=]` | Put the NPC on what `ride` names: another NPC by id, a real entity by UUID, or the nearest real entity of a type such as `minecraft:horse` within `range` blocks (1-32, default 8). Writes `modules["animus:mount"]`; see [mounted NPCs](/animus/05-movement-mounts-riding#mounted-npcs). On mod servers an NPC rides only other NPCs, and a UUID or type answers `NPCs ride mobs only on Paper, Spigot or Folia` |
| `/animus mount off <npc>` | Take the NPC off what it rides |
| `/animus seat toggle [turn=]` | For players: turn sitting on NPCs on or off for yourself with `on` or `off`, or flip it when left out, as `/gsit playertoggle` does. `turn` may be a bare word: `/animus seat toggle off`. Needs `animus.seat` |
| `/animus seat status` | List who sits on which NPC |

A trip or a `navigation stop` overrides the NPC's route until its NPC file is applied again. See [movement and mounts](/animus/05-movement-mounts-riding).

| Command | Effect |
|---|---|
| `/animus schedule add <npc> <time> [x] [y] [z] [name=] [chance=100] [stay=] [wander=0] [pose=]` | Add a schedule location where you stand, or at `x y z`, from a world time 0-23999 or `day`, `noon`, `sunset`, `night`, `midnight` or `sunrise` |
| `/animus schedule list <npc>` | List the NPC's schedule locations by time |
| `/animus schedule remove <npc> <location>` | Remove a location by name or number |
| `/animus schedule on <npc>`, `/animus schedule off <npc>` | Turn the schedule on or off; its locations stay |

These need `animus.npc.edit`. See [NPC schedules](/animus/30-npc-schedules).

## Combat

| Command | Effect |
|---|---|
| `/animus combat status [npc=]` | Combat availability, protection adapter and slot usage, or one NPC's combat state and target |
| `/animus combat engage <npc>` | Let rules choose targets again after a disengage |
| `/animus combat disengage <npc>` | Drop the target and stop rule targeting |
| `/animus combat release <npc>` | Drop the current target; rules keep running |
| `/animus combat target <npc> <target>` | Attack a player, mob or combat NPC |
| `/animus combat guard <npc> <charge>` | Guard a player or NPC until despawn, such as `/animus combat guard bodyguard Steve`; `stop` as the charge stops guarding |
| `/animus combat attack <npc> <target> [damage=1]` | Deal one manual hit to a loaded living entity |
| `/animus combat mob <npc> <mob>` | Lend an ordinary zombie, by UUID, to pursue the NPC; `stop` releases every mob lent to that NPC. Completion offers the mobs near you. Not on mod servers |

A target or charge is an online player's name, an NPC id, `@me`, `@selected`, or an entity's UUID; a player name wins over an NPC id spelled the same. Completion offers player names and NPC ids first, then nearby mobs by UUID. Replies name the target as you wrote it. These need an active NPC whose `animus:combat` module is enabled and, for imported definitions, accepted. See [combat](/animus/08-combat).

## Behaviors

| Command | Effect |
|---|---|
| `/animus behaviors status` | Catalog, engine and trigger state in one line, with **[Details]** |
| `/animus behaviors list [page=1]` | Loaded behaviors with availability, revisions and hashes |
| `/animus behaviors validate [behavior=]` | Check all behaviors, or one, without publishing them |
| `/animus behaviors reload` | Load changed behavior and pack files, and `server-behaviors.json` |
| `/animus behaviors schema` | Write the generated JSON schemas to `schemas/` |
| `/animus behaviors packs [page=1]` | Loaded behavior packs and any missing required modules |
| `/animus behaviors run <npc> <behavior>` | Start a behavior manually on an NPC. Returns an execution UUID |
| `/animus behaviors inspect <execution>` | Show one execution, by UUID, with its waits and recent steps |
| `/animus behaviors trace <npc> [page=1]` | Show an NPC's running and recent executions; takes an id or UUID |
| `/animus behaviors cancel <execution>` | Cancel an execution by UUID |
| `/animus behaviors triggers [page=1]` | Each NPC's triggers and how often they fired, one row per trigger, such as `guard \| town:wave #ask`, with its event, how often it fired and its other counters on the hover, and the latest refusals |
| `/animus behaviors state status` | Stored variable counts, pending writes and invalid state files |
| `/animus behaviors state delete behavior <state>` | Delete one behavior's stored variables, or `animus:flags/<namespace>` or `animus:quests/<namespace>` |
| `/animus behaviors state delete npc <npc>` | Delete variables stored for one NPC, by id or UUID |
| `/animus behaviors state delete player <uuid>` | Delete variables stored for one player, by UUID |
| `/animus behaviors state delete relationship <npc> <uuid>` | Delete variables stored for one NPC and player pair |
| `/animus behaviors state delete all confirm` | Delete every stored behavior variable |

Deleted variables cannot be brought back with `/animus rollback`. The answer buttons a conversation shows in chat run `/animus choice <token> <option>`; any player may send it, and only a live single-use token of a question asked to that player does anything. While a question waits for you, help lists `choice` under Behaviors and completion offers its token and then its answers, so you can type the answer instead of clicking it. With nothing waiting it stays out of both, and typed it answers `No question is waiting for you`. See [behaviors](/animus/07-behaviors#commands) for what each reply contains.

## Java modules

| Command | Effect |
|---|---|
| `/animus modules status` | One line, such as `Modules ready: 2 installed, 3 module capabilities, 52 built in, 0 calls running`; **[Details]** holds the call and file-work counters. The console prints every line |
| `/animus modules list [page=1]` | Module jars found at startup and their state |
| `/animus modules capabilities [page=1]` | Registered actions, conditions and triggers |
| `/animus modules action <capability> <npc> <input>` | Run a module action, `namespace:name`, against an NPC with a JSON object |
| `/animus modules condition <capability> <npc> <input>` | Evaluate a module condition against an NPC |
| `/animus modules resume <module>` | Resume a suspended module now instead of waiting for its cool-off |

`animus:command` cannot be run from here. See [Java modules and API](/animus/99-java-modules-api).

## Rigs and resource pack

| Command | Effect |
|---|---|
| `/animus rigs status` | Loaded rigs, animations and problems |
| `/animus rigs reload` | Reload rigs and animations |
| `/animus rigs problems [page=1]` | Refused rig and animation files with their reasons |
| `/animus rigs play <npc> <animation> [layer=0] [speed=1] [loop=default]` | Play a clip on an NPC. `loop` is `once`, `loop`, `pingpong` or `hold`; `default` keeps the clip's own |
| `/animus rigs stop <npc> [layer=-1] [fade=0]` | Stop a clip on one layer, or every layer with `-1`, with an optional fade in ticks |
| `/animus pack build` | Build `pack/out/animus-rigs.zip` from `pack/assets/` and `models/` |

See [rigs and animations](/animus/06-rigs-animations).

## Recordings

| Command | Effect |
|---|---|
| `/animus record start <recording>` | Start recording yourself as `recordings/<recording>.json`. Players only |
| `/animus record stop` | Stop recording and save it. Players only |
| `/animus record cancel` | Stop recording and throw it away. Players only |
| `/animus record status [page=1]` | Who is recording, for how long, and running previews |
| `/animus record ghost [enabled=toggle]` | Show or hide your ghost while you record. `enabled` is `on`, `off` or `toggle`. Players only |
| `/animus record preview <recording>` | Play a saved recording once as a ghost only you see. Players only |
| `/animus record clear` | End your preview early. Players only |

See [performance recordings](/animus/19-performance-recordings).

## Building

| Command | Effect |
|---|---|
| `/animus build status [build=]` | Build system state and protection adapter, or one build by its id or NPC |
| `/animus build list [page=1]` | Running and paused builds with their progress |
| `/animus build schematics [page=1]` | Schematic files in `schematics/` |
| `/animus build inspect <schematic>` | Size, block count and unknown blocks of a schematic |
| `/animus build start <npc> [schematic=] [at=x,y,z] [option=value ...]` | Start a build led by an NPC. Without a schematic, starts the build saved in the NPC file. `at` and `container` take `~`, such as `at=~,~,~5` |
| `/animus build pause <build>`, `resume <build>`, `cancel <build>` | Pause, resume or cancel one build, by its id or NPC. Cancel keeps the blocks already placed |
| `/animus build rollback <build>` | Remove the blocks a build placed |
| `/animus build survey <build>` | List what a build still needs |
| `/animus build team assign <build> <npc>`, `team unassign <build> <npc>` | Add or remove a helper NPC |
| `/animus build donate <build>` | Give the items in your main hand to a build that takes donations. Needs `animus.build.donate`; players only |

The start options are `anchor`, `rotation`, `mirror`, `offset`, `yoffset`, `pattern`, `layers`, `groupall`, `ignoreair`, `ignoreliquids`, `excavate`, `speed`, `interval`, `reach`, `timeout`, `hold`, `silent`, `materials`, `container` and `scaffolding`. See [building](/animus/09-building) for what each option does.

## Shops and GUIs

| Command | Effect |
|---|---|
| `/animus shop status` | Shop catalog and economy state |
| `/animus shop list [page=1]` | Loaded shops |
| `/animus shop open <shop> [player=] [style=] [npc=]` | Open a shop for yourself or another player; `style=native` or `style=chest` replaces the shop's window style, and `npc=<id>` opens it as that NPC's click does, with its window style and villager look |
| `/animus shop stock <shop> [price=] [mode=buy] [page=1]` | Add the item in your main hand to the shop as one offer, in the first free slot of the page; the reply counts slots from 1. `mode=buy` sells it to players for `price`, `mode=sell` buys it from them for `price`, and `mode=trade` gives it for the item in your off hand, with no price. A shop id with no file makes the shop. See [stocking in game](/animus/10-shops#stocking-a-shop-in-game). Players only |
| `/animus shop create` | New shop for the chest, barrel or other container you look at, as sneaking with the shop item does; needs `animus.shops.create`. See [player shops](/animus/10-shops#player-shops). Players only. On mod servers this, `shop item` and `shop manage` leave help and answer `Player shops need Paper, Spigot or Folia` |
| `/animus shop item` | The shop item: sneak and right-click your chest with it to make a shop there; needs `animus.shops.create`. Players only |
| `/animus shop manage [shop]` | The menu of one of your shops, or with no shop the list of them. `shop` is the bare name tab completion offers, such as `alex-s-shop`, the shop's title, or its id; no `shop=` is needed. Staff with `animus.npc.others` see every player's shop; needs `animus.shops.create`. Players only |
| `/animus shop reload` | Reload shops and chest GUIs |
| `/animus shop reset <shop> [player=]` | Clear purchase limits and stock counters, for everyone or one player by name or UUID |
| `/animus shop problems [page=1]` | Refused shop files with their reasons, and notes about offers the chosen window style cannot show exactly |
| `/animus gui` | Open the Animus menu; see [Tools](#tools). The commands below need `animus.gui` |
| `/animus gui status` | GUI, menu and hologram state |
| `/animus gui list [kind=all] [page=1]` | Loaded files of one kind, `inventory`, `menu`, `hologram` or `animation`, or of every kind with `all` |
| `/animus gui open <gui> [player=]` | Open a chest GUI |
| `/animus gui menu <menu> [player=]` | Open a holographic menu |
| `/animus gui close [player=]` | Close an open menu |
| `/animus gui create <id> [rows=3] [title=]` | Make an empty chest GUI file to fill in the web editor; the Animus menu's **GUIs** puts it on NPCs. `id` is `namespace:path`, such as `town:board`; `title` defaults to the id |
| `/animus hologram create <id> [text=]` | Make a hologram with one text line at head height where you stand, facing your way. `text` defaults to the id; `&` colour codes work. Players only |
| `/animus gui reload` | Reload GUIs, menus, holograms and shops |
| `/animus gui problems [page=1]` | Refused GUI and shop files |
| `/animus gui export gloss <kind> [document=all] [replace=false]` | Copy files into Gloss |
| `/animus gui export file <name> [format=]` | Export files as a Gloss folder or bundle under `exports/gui/`; the format follows the name unless given |

See [shops](/animus/10-shops) and [GUIs, holograms and menus](/animus/11-guis-holograms-menus).

## Quests

| Command | Effect |
|---|---|
| `/quests`, `/questlog`, `/animus quest journal` | Open your quest journal. Needs `animus.quests.use`; players only. When Quests by PikaMug is installed it owns `/quests`; `/questlog` and `/animus:quests` still open the Animus journal |
| `/animus quest choice <token> <option>` | What the **[ Accept ]** and **[ Decline ]** buttons of a quest offer run; type it to answer without clicking. Needs `animus.quests.use`; help and completion list it only while an offer waits for you |
| `/animus quest status` | Quest catalog state |
| `/animus quest list [page=1]` | Loaded quests with their stages and givers |
| `/animus quest problems [page=1]` | Refused quest files with their reasons |
| `/animus quest reload` | Reload quests |
| `/animus quest progress [player] [page=1]` | A player's active quests with their objective counts, and the quests they finished. `player` is an online name or any player's UUID; both values can be bare words, as in `/animus quest progress Alex 2` |
| `/animus quest start <quest> [player=] [force=false]` | Start a quest for yourself or an online player; `force=true` skips its requirements and repeat rule |
| `/animus quest stage <quest> [stage=0] [player=]` | Move an active quest to `stage`, counted from 1, or to its next stage when `stage` is left out or 0; past the last stage it completes |
| `/animus quest complete <quest> [player=] [rewards=true]` | Complete an active quest, with or without its rewards |
| `/animus quest objective <quest> <objective> [player=] [amount=1]` | Add to a `custom` objective of the active stage; `amount` counts at most 100000 |
| `/animus quest reset <player> [quest=all]` | Forget one quest, or every quest the player has, for a player by name or UUID, online or not, and set those stages back to 0 |

`/animus quests` is the same command group as `/animus quest`. See [quests](/animus/38-quests).

## Imports

| Command | Effect |
|---|---|
| `/animus import citizens preview [mode=reject] [copy=] [worlds=] [factor-groups=false]` | Convert the Citizens, Shopkeepers, dtlTraders and Denizen data found and stage a reviewed plan. Installs nothing. `factor-groups=true` moves settings two or more imported NPCs share into [trait groups](/animus/18-trait-groups#citizens-import) |
| `/animus import citizens apply` | Install the staged import with everything that converted turned on: NPCs spawn as Citizens had them, with their routes, schedules, combat, shops, builds and behaviors, what they ride and whether players can ride them. Adds the namespaces of imported commands (`citizens`, `denizen`) to `commandNamespaces` under `[behaviors.actions]` in `config.toml`; when that adds one, it needs `animus.editor.commands` in game |
| `/animus import citizens review` | Before apply, list what the staged preview found; after apply, report what the import installed and converted, what it kept without converting, and the command namespaces it added |
| `/animus import citizens discard` | Drop the staged preview without installing it. An installed import is undone with `rollback` instead |
| `/animus import citizens rollback` | Undo the import, including the command namespaces it added |
| `/animus import preview <file> [converter=] [worlds=]` | Convert a file in `imports/inbox/` into a staged bundle and print its id |
| `/animus import stage <preview> [mode=reject] [copy=]` | Plan how a bundle applies over existing NPCs |
| `/animus import apply <preview>` | Install a previewed bundle |
| `/animus import plan <preview> <application>` | Install a staged plan |
| `/animus import shops preview <source> [saves=]` | Convert a dtlTraders folder under `imports/inbox/` into a staged import. `saves=` names a Citizens `.yml` save beside it. A Shopkeepers save imports with `import citizens preview` instead, and a folder holding one says so |
| `/animus import shops apply <preview>` | Install a staged shop import, by the id `preview` printed |
| `/animus import gloss live <kind> [document=all] [namespace=gloss] [replace=false]` | Copy files from Gloss running on this server. `kind` may be `all` |
| `/animus import gloss file <source> [namespace=gloss] [replace=false]` | Import a Gloss folder or bundle from `imports/inbox/` |
| `/animus import quests preview\|apply\|rollback` | List, make or undo the changes that point Quests files at NPCs imported from Citizens. `preview` changes nothing; `apply` keeps each file's original; `rollback` puts back every file not edited since |
| `/animus import beautyquests preview\|apply\|rollback` | The same for BeautyQuests files |
| `/animus import betonquest preview\|apply\|rollback` | The same for BetonQuest packages |
| `/animus import denizen held` | List the Denizen behaviors an import [held back](/animus/13-migrating-from-citizens#guards-that-do-not-convert) because a guard did not convert, with the lines that did not convert |
| `/animus import denizen release <behavior> [confirm=]` | Bind a held Denizen behavior, such as `denizen:interact/bank`, to its NPCs and server list. The first run shows what it does; run it again with `confirm` once you have read it |

`<preview>` is the id that `import preview` prints, and `<application>` the id that `import stage` prints. `mode` is `reject`, `replace` or `duplicate`; `duplicate` needs `copy=<label>`. `worlds=old:new,other:renamed` renames worlds and applies only to Citizens saves. `converter=namespace:name` picks an import converter from a Java module. See [migrating from Citizens](/animus/13-migrating-from-citizens) and [quest plugins](/animus/26-quest-plugins#after-a-citizens-import).

```none
/animus import citizens preview worlds=world:survival
/animus import citizens apply
/animus import citizens review
```

## Web editor

| Command | Effect |
|---|---|
| `/animus editor status` | Listener, relay and open connections |
| `/animus editor pair [label=] [scopes=] [folders=] [expires=]` | Print a single-use pairing link. It grants every scope except `apply:commands` unless `scopes` lists fewer. `scopes` and `folders` are comma-separated; `folders` limits the token to NPCs in those folders; `expires` is how long it lasts without use, like `7d`, `12h` or `30m`, at most `365d` |
| `/animus editor tokens [page=1]` | Paired browsers, as a paged list. Click a row to put `/animus editor revoke <token>` in your chat box |
| `/animus editor revoke <token>` | Revoke a token, or `all`, and close their connections. Also cancels a link not opened yet |

Only players who type them and the server's own console may run these. Command blocks, functions, RCON and `/execute as` get `Use the local console or a player`. See [web editor](/animus/14-web-editor#pairing).

## Tools

| Command | Effect |
|---|---|
| `/animus setup [dismiss=false]` | Show the first steps: make an NPC, change it, pair the web editor. Done steps are marked, and each open step has a button; **[New NPC]** and **[Menu]** run `/animus gui`. The console gets the commands written out, such as `1. Make an NPC: /animus gui, in game`. Also turns off the join hint; `dismiss=true` only turns it off |
| `/animus gui` | Open the [Animus menu](/animus/21-in-game-toolkit) at Home. Needs `animus.tools`. Without it, the console and players with `animus.gui` get the help page of the `gui` commands instead, and anyone else is told `No permission: animus.tools; ask an operator to grant it`. With more words, `gui` runs the [chest GUI commands](#shops-and-guis) |
| `/animus tools` | Open the [Animus menu](/animus/21-in-game-toolkit) on the NPCs you selected: one NPC's screen, or one screen for several, titled such as "2 NPCs". With nothing selected it opens Home. Players only |
| `/animus tools wand` | Take the wand: right-click an NPC to edit it, sneak-click to add it to the selection or take it out. Players only |
| `/animus tools mode [menu-mode=]` | Show your menu mode, or set it to `simple` or `advanced`. See [Simple and Advanced](/animus/21-in-game-toolkit#simple-and-advanced). Players only |

Two seconds after joining, operators see a one-line hint while the server has no NPCs: `Ready. /animus gui opens the menu [Menu] [Dismiss]`. **[Menu]** runs `/animus gui`. When Citizens data waits to be imported, the hint names it instead, with **[Setup]**. **[Dismiss]** turns the hint off for every operator. See the [tutorial introduction](/animus/20-tutorial-introduction) and the [Animus menu](/animus/21-in-game-toolkit).

## Diagnostics

| Command | Effect |
|---|---|
| `/animus debug summary` | Summary of what Animus measured; see [reading the summary](/animus/17-debug-react-metrics#reading-the-summary) |
| `/animus debug network [viewer=]` | Packets and estimated bytes by kind, for all viewers or one |
| `/animus debug performance` | Server time per subsystem over 1, 10 and 60 seconds |
| `/animus debug npc <npc>` | One NPC's share of that time |
| `/animus debug watch` | Toggle a live action-bar line. Players only |
| `/animus debug mode [enabled=toggle]` | Log every per-NPC diagnostic. `enabled` is `on`, `off` or `toggle`. Needs `animus.debug.mode` |

The readings need `animus.debug`. See [debug, React and metrics](/animus/17-debug-react-metrics).

### Debug mode

With debug mode off, the default, the server log stays quiet about routine trouble of single NPCs and viewers: route legs that terrain blocks or that no path could be found for (the NPC teleports or stops), NPCs that cannot become active here, cancelled dismount teleports, failed display packets and dropped delayed screen actions. Animus counts them instead and logs at most one line every five minutes, such as:

```none
9 NPCs hit route legs blocked by terrain, 3 NPCs hit route legs the planner could not path, 2 NPCs could not activate in the last 5m; /animus debug mode for details
```

`/animus debug mode` turns on the full lines, one per NPC, until the server restarts; it is not saved to `config.toml`. Startup and settings problems, invalid files, import failures, budget summaries and refusals are always logged.

## Packet preview tools

These are viewer-private test bodies for administrators. They never touch saved NPCs and need `packetProofEnabled = true` in [`config.toml`](/animus/03-configuration#top-level-keys). Spawning and moving need a player; the console can read the status. Help and completion list only the previews the server runs. On Folia the packet previews answer `Not on Folia; use /animus proof folia`, on Paper and Spigot `proof folia` answers that it runs only on Folia, and on mod servers every preview answers `Packet previews need Paper, Spigot or Folia`.

| Command | Platform | Effect |
|---|---|---|
| `/animus proof status` | Paper, Spigot | Preview state |
| `/animus proof spawn <body> [skin=]` | Paper, Spigot | Show a preview body to yourself. `skin` is a stored skin's SHA-256 |
| `/animus proof move <entity> <dx> <dy> <dz>` | Paper, Spigot | Move a preview body |
| `/animus proof path <entity> <dx> <dy> <dz>` | Paper, Spigot | Plan a path from a preview body without moving it |
| `/animus proof control start <entity>` | Paper, Spigot | Steer a player-shaped preview body by remote control |
| `/animus proof control stop`, `proof control status` | Paper, Spigot | Let go of it, or show what you control |
| `/animus proof mount <vehicle> [riders=]` | Paper, Spigot | Seat preview bodies on another; `riders` is comma-separated entity ids |
| `/animus proof clear` | Paper, Spigot | Remove your preview bodies |
| `/animus proof folia status` | Folia | Preview state |
| `/animus proof folia spawn [skin=]` | Folia | Show a stationary player-shaped body about three blocks ahead |
| `/animus proof folia clear` | Folia | Remove it |

Preview types are `minecraft:player`, `minecraft:armor_stand`, `minecraft:horse`, `minecraft:turtle`, `minecraft:frog`, `minecraft:llama`, `minecraft:armadillo` and `minecraft:ender_dragon`. Previews expire after two minutes, and hitting one changes only its virtual health.
