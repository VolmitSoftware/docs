---
title: "Animus"
description: "JSON-defined NPCs with behaviors, navigation, combat, shops, GUIs, and a web editor"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "animus, npc, bukkit, paper, spigot, folia, fabric, neoforge, forge"
editor: markdown
dateCreated: 2026-11-05T00:00:00.000Z
---

![Animus](/home-assets/animus.png =96x){.align-center}

Animus manages NPCs. Each NPC is a JSON definition file that you can edit by hand, from commands, or in the web editor. NPCs are packet-only and shown separately to each viewer. An NPC is either spawned, and shown to players, or despawned: saved but not in the world. Behaviors, routes, combat, shops, chest GUIs, and builds are all set in JSON.

| | |
|---|---|
| Minecraft | 26.1.2, 26.2, 26.3, and 26.4.1 |
| Server software | Paper, Purpur, Leaf, Folia, Canvas, and Spigot; Fabric, NeoForge, and Forge as an experimental server-side mod |
| Java | 25 or newer |
| Main command | `/animus`; `/animus gui` opens the in-game menu |
| Config file | `plugins/Animus/config.toml` |
| Editor | [animus.volmitsoftware.com](https://animus.volmitsoftware.com) |

## Start here

- [Overview *How Animus NPCs work, and a glossary*](/animus/00-overview)
- [Installation and compatibility *Requirements, files, and platform differences*](/animus/01-installation-compatibility)
- [Commands and permissions *Every command and node*](/animus/02-commands-permissions)
- [Configuration *Every config.toml setting*](/animus/03-configuration)
- [Migrating from Citizens *Import NPCs and add-on data*](/animus/13-migrating-from-citizens)
{.links-list}

## Tutorial

- [Introduction *Install, set up, and make your first NPC in ten minutes*](/animus/20-tutorial-introduction)
- [First NPC *Install, then make, edit, skin and dress NPCs in game*](/animus/22-tutorial-first-npc)
- [Movement *Routes, recordings, mounts and riding*](/animus/23-tutorial-movement)
- [Conversations, shops and combat *Behaviors, shops, GUIs, health and pairing*](/animus/24-tutorial-interaction)
- [Web editor *Pair, edit, apply and undo in the browser*](/animus/25-tutorial-web-editor)
{.links-list}

## NPCs

- [NPC definitions *Files, spawning, appearance, and limits*](/animus/04-npc-definitions)
- [Trait groups *Values shared by many NPCs*](/animus/18-trait-groups)
- [Movement, mounts, and riding *Routes, mounts, riders, and hiring*](/animus/05-movement-mounts-riding)
- [NPC schedules *Places an NPC goes at set times of day*](/animus/30-npc-schedules)
- [Performance recordings *Record a player, replay it on an NPC*](/animus/19-performance-recordings)
- [Rigs and animations *Bone rigs, clips, and resource packs*](/animus/06-rigs-animations)
- [Behaviors *Triggers, capabilities, and packs*](/animus/07-behaviors)
- [Combat *Targets, weapons, guards, and protection*](/animus/08-combat)
- [Building *Schematics built block by block*](/animus/09-building)
{.links-list}

## Interfaces

- [In-game menu *Change NPCs in game with /animus gui*](/animus/21-in-game-toolkit)
- [Web editor *Pairing and editing in the browser*](/animus/14-web-editor)
- [Connect an assistant (MCP) *A program on your computer edits the open workspace*](/animus/40-mcp)
- [Shops *Buy, sell, and trade pages*](/animus/10-shops)
- [Quests *Givers, stages, rewards, and the journal*](/animus/38-quests)
- [GUIs, holograms, and menus *Gloss-format windows and text*](/animus/11-guis-holograms-menus)
{.links-list}

## Integrations

- [Quest plugins *Quests, BeautyQuests and BetonQuest*](/animus/26-quest-plugins)
- [Model Engine *Model Engine models on NPCs*](/animus/32-model-engine)
- [LibsDisguises *NPCs that wear a disguise*](/animus/34-libsdisguises)
- [MythicMobs *NPCs made from Mythic mobs, and their skills*](/animus/36-mythicmobs)
{.links-list}

## Operations

- [Storage and recovery *Checkpoints, journals, and rollback*](/animus/12-storage-recovery)
- [Folia *Region-owned NPCs and the stationary preview*](/animus/15-folia)
- [Mod servers *Fabric, NeoForge, and Forge, experimental*](/animus/16-mod-servers)
- [Debug and React metrics *Network and server-time measurements*](/animus/17-debug-react-metrics)
{.links-list}

## Developers

- [Java modules and API *Modules, hooks, and converters*](/animus/99-java-modules-api)
{.links-list}

## Support

- [Discord *Support and development chat*](https://volmitsoftware.com/discord)
- [Source *github.com/VolmitSoftware/Animus*](https://github.com/VolmitSoftware/Animus)
{.links-list}
