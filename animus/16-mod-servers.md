---
title: "Animus: Mod Servers"
description: "Running Animus on Fabric, NeoForge and Forge servers, and what differs from Bukkit"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "animus, fabric, neoforge, forge, mods, compatibility"
editor: markdown
dateCreated: 2026-11-05T00:00:00.000Z
---

Animus runs on Fabric, NeoForge and Forge servers for Minecraft 26.1.2, 26.2, 26.3 and 26.4.1 with Java 25.

> Mod server support is experimental. Expect rough edges, and test on a copy of your world before you rely on it. Paper, Purpur, Leaf, Folia, Canvas and Spigot are the supported platforms.
{.is-warning}

It is a server-side mod: players join with an unmodified client. The NPC runtime, NPC files, imports, commands, behaviors, triggers, modules, navigation, mounted NPCs, NPCs players can ride and combat are the same as on Bukkit and Paper, apart from the differences [listed below](#what-differs-from-bukkit), so an NPC file behaves the same on every platform. An integrated singleplayer or LAN server loads it too.

## Install

Put the jar for your loader and Minecraft version in the server's `mods` folder.

| Loader | Jar |
|---|---|
| Fabric | `Animus v<version> [Fabric] <minecraft>+<fabric-loader>.jar` |
| NeoForge | `Animus v<version> [NeoForge] <minecraft>+<neoforge>.jar` |
| Forge | `Animus v<version> [Forge] <minecraft>+<forge>.jar` |

Each jar runs only on its own Minecraft version. The Fabric jar includes the Fabric API modules it uses, so the full Fabric API is not required.

## Files

The mod data folder is `config/animus/` in the server folder, the folder that holds `server.properties` and `mods/`. Animus creates it on the first start. It plays the part `plugins/Animus/` plays on Bukkit, so wherever these pages say `plugins/Animus/`, read `config/animus/`. `config.toml` holds the server-wide settings, and `npcs/`, `skins/`, `behaviors/`, `routes/`, `modules/`, `imports/` and the other folders hold the JSON data. The layout matches `plugins/Animus/` on Bukkit, so the folder can be copied between platforms. See [configuration](/animus/03-configuration), [NPC definitions](/animus/04-npc-definitions) and [storage and recovery](/animus/12-storage-recovery).

## Worlds

A world is named by its dimension: `minecraft:overworld`, `minecraft:the_nether`, `minecraft:the_end`, or a modded dimension such as `example:mining`. NPC files written on Bukkit keep working: the level name from `server.properties` (usually `world`) means the overworld, and `world_nether` and `world_the_end` mean the other two vanilla dimensions. A bare vanilla name such as `the_nether` also works. A Bukkit world UUID cannot be resolved; change the NPC file to use one of these names. The web editor knows every one of these names, so its preview shows the terrain whichever name an NPC file uses.

The `world` facts of behavior expressions and the `viewer.world` placeholder give the dimension key. Bukkit gives the world name instead, so a behavior meant for both platforms compares worlds with `same_world`, and a GUI that shows or tests a world on both reads `viewer.world_key`.

After installing, run `/animus status` from the console or as an operator to check that Animus started, then follow the [tutorial introduction](/animus/20-tutorial-introduction).

## Commands and permissions

`/animus` has the same subcommands, arguments, replies and tab completion as on Bukkit; see [commands and permissions](/animus/02-commands-permissions). Help and tab completion leave out the packet previews and the player shop commands, which mod servers cannot run; typed anyway, each says what it needs. `/animus gui` opens the [Animus menu](/animus/21-in-game-toolkit), and the menu, the wand and the anvil questions work as on Paper.

| Node | Who has it |
|---|---|
| `animus.status` | Everyone |
| `animus.build.donate` | Everyone |
| `animus.admin` and the nodes under it, `animus.debug`, `animus.debug.mode`, `animus.hotload.notify`, `animus.editor.notify` | Operators (permission level 2 and above) |
| `animus.editor.commands` | Operators of permission level 4 |
| `animus.ride` and the custom nodes `animus:riding` names in `permission` | Operators |
| `animus.seat` | Everyone |

A permission mod can grant any node through the vanilla permission named by the node with its first dot as the namespace separator: `animus.admin` is `animus:admin`, which grants every node under it as on Paper, and `animus.ride.town` is `animus:ride.town`.

## What differs from Bukkit

<div class="animus-demo">
<p><strong>Fabric server</strong> Minecraft client.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/in-game/43-fabric-ingame.webm" aria-label="A fox body, an item display, a schedule walk, an anchor and the quest journal on Fabric" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

| Feature | Mod servers |
|---|---|
| Killable NPCs | `animus:health` works as on Paper, player and mob projectiles, fire, lava and falls included; with no controlled mobs, `mobs` as a damage source has nothing to count |
| Combat protection | No protection adapter is installed, because mod servers have no standard protection API. Every combat hit is allowed; `/animus combat status` shows `protection=none`. A [Java module](/animus/99-java-modules-api#integration-hooks) can provide protection |
| Combat pursuit regions (`pursuit.region`) | Not available, because no protection plugin provides regions. The NPC fights within its normal ranges, the log says so once per NPC, and `/animus combat status` counts it as `region-unavailable` |
| Combat `permissions` and `groups` rules | Read through the permission mapping above. A permission group is the permission `group.<name>`, so it needs a permission mod that grants it |
| Build protection | No protection adapter: every block a [build](/animus/09-building) changes is allowed; `/animus build` shows `protection=none` |
| Money prices in shops, GUIs and hiring | No economy unless a Java module provides one. Use item prices. With no economy, shop prices are written by `[shops] priceFormat` |
| Chest shops and [player shops](/animus/10-shops#player-shops) | Not available, because mod servers do not open containers for Animus. A chest shop refuses each trade with `Chest shops need Paper, Spigot or Folia`. `/animus shop create`, `shop item` and `shop manage` leave help and answer `Player shops need Paper, Spigot or Folia` |
| `animus:charge` and `animus:can-afford` | Items and levels work as on Paper. Money uses the same economy as shops, so without a Java module that provides one a cost with money is never affordable |
| Mob control (`/animus combat mob <npc> <mob>`) | Not available; the command says so. Use `/animus combat target <npc> <target>` or `combat guard` instead |
| NPCs on real entities (`animus:mount` with `entity`) | Not available. **Ride a mob** in the Animus menu and `/animus mount set <npc> <mob type or UUID>` answer `NPCs ride mobs only on Paper, Spigot or Folia` and save nothing. An NPC file copied from Paper keeps the module: the NPC stands at its own position and `/animus inspect` shows `mount-problem=` with the same reason |
| Seats (`animus:seat`) | One player per NPC; `stack` above 1 has no effect |
| Sensed triggers (`entity_proximity`, `entity_collide`, `hit_by_projectile`, `item_dropped`, `vehicle_bump`, `leash_tie`, `leash_pass`, `npc_proximity`, `npc_speech`) | Accepted and validated, but they never fire: each stays unbound, `/animus behaviors triggers` lists it as a trigger problem, and the console says once per behavior which of its triggers need Paper, Spigot or Folia. The behavior's other triggers run |
| Manual hit (`/animus combat attack <npc> <target> [damage=1]`) | Available, with the same reach, line of sight and protection checks |
| Plugin events (`VirtualNpcInteractionEvent`, `VirtualNpcDamageEvent` and the others) | Not fired. Behavior triggers receive the same facts on every platform; Java modules receive interaction notices and the click, spawn and tick hooks of their definition modules |
| [NPC service](/animus/99-java-modules-api#npc-service) | Java modules get it through `context.npcs()`, as on Paper. There is no `AnimusNpcs` lookup, speech it starts does not reach `hear` triggers, and teleports work in any loaded dimension |
| PlaceholderAPI placeholders (`%player_name%`) | Not filled: PlaceholderAPI is a Bukkit plugin, and mod-side placeholder mods are not read. Text shows the `%` placeholders as written; Animus's own `{player_name}` and `{{ }}` holes still work |
| React metrics | Not published; [`/animus debug`](/animus/17-debug-react-metrics) works the same |
| Packet previews (`/animus proof`, `/animus proof folia`) | Not available. Help leaves them out, and each answers `Packet previews need Paper, Spigot or Folia` |
| `packetProofEnabled` in `config.toml` | Ignored |
| Chest GUIs with a `5x1` or `3x3` shape | Do not open; the player is told `5x1 and 3x3 chest GUIs need Paper, Spigot or Folia`. Use a 9-wide chest shape |
| Gloss | Not available, so `import gloss live`, `gui export gloss` and GUI bindings with `"kind": "gloss"` have nothing to talk to. `import gloss file` and `gui export file` work |

## Recording on mod servers

`/animus record` works on Fabric, NeoForge and Forge with the same syntax as on Paper, and needs `animus.record`. Recordings are saved in `config/animus/recordings/<id>.json`. The ghost wears the recorder's own skin when the server runs in online mode, and a plain skin in offline mode. Arm swings are read from the client's swing packet, and door, trapdoor and fence gate use from its use-on-block packet, because the loaders have no shared event for these.
