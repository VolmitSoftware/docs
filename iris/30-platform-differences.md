---
title: "Platform Differences"
description: "Iris documentation: Platform Differences"
published: true
date: 2026-12-31T06:45:11.928Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Iris supports Bukkit-family servers, Fabric, Forge and NeoForge. Pack content is shared, while commands and file locations differ. Use the tables below when choosing a platform or moving a pack.

Fabric and Forge support Minecraft 1.20.1 and 1.21.1 on Java 21. NeoForge starts at 1.21.1. All three loaders support Minecraft 26.1.2, 26.2, 26.3 and 26.4.1 on Java 25. Choose the jar for your loader and Minecraft version. The Bukkit jar supports 26.1.2, 26.2, 26.3, and 26.4.1 on Java 25. Use Folia through 26.3.

## What actually differs

- Bukkit commands use `key=value` options; most mod-loader commands use positional arguments.
- Bukkit has a few more tools for pack authors, such as the WorldEdit import and `/iris studio spawn`. [Iris Studio](/iris/studio) connects to every platform.
- Bukkit requires `iris.all` for `/iris` commands. Mod loaders allow inspection commands for all players and require gamemaster access for changes.
- Packs and settings use different directories on mod loaders.

## Data directories

| Item | Bukkit | Fabric / Forge / NeoForge |
|------|--------|---------------------------|
| Settings | `plugins/Iris/iris.json` | `<configDir>/iris/iris.json` |
| Packs | `plugins/Iris/packs/` | `<configDir>/irisworldgen/packs/` |
| Mod config | — | `<configDir>/irisworldgen/modded.json` |
| Worldgen catalog | — | `<configDir>/irisworldgen/catalog/worldgen-catalog.json` |
| Generated datapack | World `datapacks/` | `<configDir>/irisworldgen/generated/datapack/` |
| Persistent dynamic-world registry | `<level-root>/iris/worlds.json` | `<world-root>/iris/iris-dimensions.json` |
| Managed dimension storage | Paper-family: `<level-root>/dimensions/iris/<key>/`. Plain Spigot: `<world-container>/<level-name>_iris_<key>/dimensions/iris/<key>/` | Minecraft's dimension storage under the world save |

On mod loaders, edit shared settings under `iris/` and install packs under `irisworldgen/packs/`. Both are under the loader config directory.

Both platforms support `iris.json` hotload and Studio pack hotload. Use `/iris reload` to reload settings manually.

## World model

| Concern | Bukkit | Modded |
|---------|--------|--------|
| Create | `/iris create` creates a new managed `iris:*` world | `/iris create` or `/iris world enable` creates or enables an Iris dimension |
| Update generation | `/iris dev update-world world=<world> pack=<pack> confirm=true`, which restarts the server | `/iris world update <dimension> <pack>`, then restart |
| Replace | `/iris replace` (aliases `override`, `overwrite`) replaces a supported Iris or vanilla dimension after restart. Keeps its seed unless you specify another. Not available on Spigot | Same command, arguments, and targets on dedicated servers. Also accepts any loaded mod dimension created from a level stem and `/iris replace <target> off`. The previous terrain moves to `config/irisworldgen/replacement-recovery-<id>/`. An explicit seed sets only the replaced dimension's Iris terrain. See [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle#replace-on-fabric-forge-and-neoforge) |
| Load / unload | `/iris loadWorld` (alias `import`), `/iris unloadWorld` | `/iris world disable` unloads. There is no separate load command |
| Remove / delete | `/iris remove`, optionally deleting the folder | `/iris world delete` wipes chunk and mantle data |
| Primary / main world | `/iris replace minecraft:overworld type=<pack>` replaces the selected save's existing main slot without changing `level-name` | `/iris replace minecraft:overworld type=<pack>` on dedicated servers. Also `modded.json` `primaryWorld` plus `routePlayersToPrimaryWorld`, `/iris world mainworld` (and `mainworld off`), and `/iris world replace-overworld` |
| Replace a mod dimension | Not available | `/iris replace <namespace:path> type=<pack>` on dedicated servers, then restart. See [48 - Mod Worldgen](/iris/48-mod-worldgen#replace-a-mod-dimension) |
| Evacuate | `/iris evacuate <world>` — world argument required, player-only origin | `/iris evacuate [dimension]` — defaults to the sender's current level. Destination is always the vanilla overworld, and evacuating the overworld itself is refused |
| Studio world | Temporary Studio world | Temporary dimension under `irisworldgen:studio_*` |
| Folia | Supported; pregeneration automatically uses Folia mode | Not applicable |

Install packs with `/iris download` before creating worlds; startup does not download them. See [04 - Commands & Permissions](/iris/04-commands-permissions) for each platform's syntax.

Replacement is available on Paper, Purpur, Leaf and Folia and requires a manual restart. You can stage several distinct targets before restarting. World creation and replacement commands are covered in [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle).

## Commands and permissions

| Concern | Bukkit | Modded |
|---------|--------|--------|
| Syntax | `key=value` options in any order | Positional arguments and bare flag literals. `download`, `replace` and `editor` also take `key=value` |
| Root aliases | `iris`, `ir`, `irs` | `iris`, `ir`, `irs` |
| Staff gate | `iris.all` (default `op`) — required for every `/iris` subcommand | Gamemaster access for anything that mutates, downloads, opens Studio, or starts a pregen |
| Open to any player | Nothing | All players: `help`, `version`, `info`, `worlds`, `height`, `metrics` (alias `measure`) |
| Deliberately gated reads | — | `what`, `seed` and `accesslist` need gamemaster access. `worlds` shows the same list as `accesslist`, without the seed, to everybody |
| Pair Iris Studio | `iris.editor.pair` (default `op`, part of `iris.all`). `iris.editor.commands` for links that may write console commands | Gamemaster access. Operator level 4 for links that may write console commands |
| Tree feller | `iris.treefeller` (default `op`) | Fabric 26.1.2, 26.2, 26.3 and 26.4.1 use `irisworldgen:treefeller`; Fabric 1.20.1 and 1.21.1, Forge, and NeoForge use `irisworldgen.treefeller`. All default to gamemaster level |
| Help | Clickable command menu | Clickable help pages |
| Find water | `/iris find river type=<type> [teleport=true]`; `teleport=false` prints the position | `/iris find river <type>`, always teleports |

Full command tables: [04 - Commands & Permissions](/iris/04-commands-permissions).

## Feature matrix

| Feature | Bukkit | Fabric | Forge | NeoForge |
|---------|--------|--------|-------|----------|
| Terrain / hydrology / biomes / objects / structures | yes | yes | yes | yes |
| Version content gating and `/iris pack compat` | yes | yes | yes | yes |
| Typed image maps and their validation | yes | yes | yes | yes |
| Pairing with Iris Studio (`/iris editor`) | yes | yes | yes | yes |
| Dimension `worldBoundary` | native border | native border | native border | native border |
| Pack validate / status | yes | yes | yes | yes |
| Pack download (`/iris download`, root-level on both) | yes | yes | yes | yes |
| Existing-world pack updates and terrain transitions | yes | yes | yes | yes |
| Pregen | yes (Paper-like / Folia modes) | yes (`moddedPregenInFlight`) | yes | yes |
| Boss bar of a pregeneration | yes | yes | yes | yes |
| Studio worlds: open / close / hotload / regen | yes | yes | yes | yes |
| Studio entity spawn (`/iris studio spawn`) | yes | message only | message only | message only |
| Object wand / paste / save / undo | yes | yes | yes | yes |
| Object contract / shift selection | yes | yes | yes | yes |
| Object expand selection | no | yes | yes | yes |
| Object WorldEdit import (`we`) | with WorldEdit installed | message only | message only | message only |
| Structure list / info / place / verify | yes | yes | yes | yes |
| Dimension-type datapack install / status | not applicable | yes | yes | yes |
| Dimension `borrowedDimensionType` | rejected by pack validation | yes | yes | yes |
| Worldgen catalog (`/iris catalog`) | not registered | yes | yes | yes |
| Replace an existing world (`/iris replace`) | Paper family | dedicated server | dedicated server | dedicated server |
| Replace a mod dimension (`/iris replace <namespace:path>`) | no | dedicated server | dedicated server | dedicated server |
| PlaceholderAPI | optional | no | no | no |
| Multiverse-Core | optional | no | no | no |
| Item plugins (ItemsAdder, Mythic, and similar) | supported integrations | loader-specific / limited | limited | limited |
| Integration API | [Plugin API](/iris/90-api-getting-started) | [Modded API](/iris/94-api-modded) | same | same |
| Client HUD and maps | optional client mod | optional client mod | optional | optional |
| Tree feller | settings + `iris.treefeller` | settings + loader permission | same | same |
| Better boats | settings | settings | same | same |
| Auto Spigot/Paper timeout and watchdog config | yes | no | no | no |
| Custom biome restart prompts | yes (`iris.all` / op) | different datapack flow | same | same |

"Message only" means the command directs you to a supported platform.

## Platform-sensitive settings

| Setting | Where it matters |
|---------|------------------|
| `pregen.runtimeSchedulerMode` | Bukkit only. Leave `AUTO` for automatic platform selection |
| `pregen.paperLikeBackendMode` | Bukkit only. Selects the non-Folia pregeneration backend |
| `pregen.moddedPregenInFlight` | Mod loaders only. The most chunks that generate at the same time |
| `autoConfiguration.*` | Bukkit only. Configures Spigot and Paper timeout settings |
| `general.progressBossBar` | Both for pregeneration. The bars of other Iris jobs are Bukkit only |
| `editor.*` | Both. Pairing with Iris Studio |

`modded.json` keys exist only on mod loaders.

## Integrations

| Integration | Bukkit | Modded |
|-------------|--------|--------|
| WorldEdit | Optional; enables object `we` import | Unavailable |
| Multiverse-Core | Supported | Unavailable |
| PlaceholderAPI | `%iris_…%` | no |
| MythicMobs and item plugins | Optional supported integrations | Loader-specific; see integration documentation |
| Tree feller | plugin permission | loader permission node |

See [28 - Integrations](/iris/28-integrations) and [09 - PlaceholderAPI](/iris/09-placeholderapi).

## Pack compatibility

Run `/iris pack compat` to check which pack content your server supports. Missing mods or differences in Minecraft versions can affect available content. See [Pack Management](/iris/25-pack-management).

## Moving a pack between platform families

1. Validate the source pack. Keep the same seed when comparing worlds.
2. Copy the complete pack folder to the destination's packs directory, including referenced images and image-map resources. Do not copy world saves between platform families.
3. Install the required mods or datapacks, then restart and follow any additional datapack restart prompts.
4. Review the destination's [configuration](/iris/03-configuration).
5. Validate the pack and run `/iris pack compat` on the destination. On mod loaders, also check `/iris datapack status`.
6. Create a new world with `/iris create`, using the destination platform's argument syntax.

## Related

- [01 - Installation & Platforms](/iris/01-installation-platforms)
- [03 - Configuration](/iris/03-configuration)
- [04 - Commands & Permissions](/iris/04-commands-permissions)
- [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle)
- [07 - Pregeneration](/iris/07-pregeneration)
- [Iris Studio](/iris/studio)
- [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks)
- [28 - Integrations](/iris/28-integrations)
- [29 - Client HUD & Maps](/iris/29-client-hud-protocol)
- [37 - Image Maps](/iris/37-image-maps)
- [43 - Image Map Configuration & Coordinates](/iris/43-image-map-config-coordinates)
- [48 - Mod Worldgen](/iris/48-mod-worldgen)
- [49 - Datapack Export](/iris/49-datapack-export)
- [94 - API - Modded](/iris/94-api-modded)
