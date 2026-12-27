---
title: "Worlds & Lifecycle"
description: "Iris documentation: Worlds & Lifecycle"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Use Iris commands to create, load, unload, update, and remove worlds. Back up the complete world before updating, replacing, or deleting it. If a command answers that Iris is still busy, for example `Iris is still creating the world 'skylands'. Try again when that is done.`, wait and enter it again.

## Create a world

### Bukkit-family

Install and validate the pack, then choose a world name and seed:

```none
/iris pack validate pack=overworld
/iris create name=myworld type=overworld seed=1337
/iris worlds
/iris tp myworld
```

| Parameter | Default | Use |
|---|---|---|
| `name` | Required | New world name; use letters, numbers, `_`, or `-` |
| `type` | `generator.defaultWorldType` | Installed pack name or `pack:dimensionKey` |
| `seed` | `1337` | World generation seed |

Names are lowercased and spaces become underscores. `iris` and `benchmark` are reserved. Creation requires an unused world name.

Iris saves the new world's seed and settings before it generates the spawn area, so the world keeps its seed if the server stops unexpectedly after creation.

A player who creates a world is teleported into it. Use `/iris tp <world>` to enter a loaded world. A cancelled or timed-out entry does not trigger a delayed teleport. Complete any restart Iris requests before using the world.

You can preview a pack before creating a permanent world:

```none
/iris studio open overworld seed=1337
/iris studio close
```

Studio worlds are temporary. On Paper 26.4, opening a Studio world uses a temporary generator entry in memory. Leave `config/paper-global.yml` unchanged for Studio and keep your edits in the pack folder. See [Pack Management](/iris/25-pack-management).

### Fabric, Forge, and NeoForge

Install the pack and restart before creating its dimension. Add datapacks from other authors before that restart. See [Native Structures & Datapacks](/iris/22-native-structures-datapacks#add-a-structure-datapack).

```none
/iris pack validate overworld
/iris world enable irisworldgen:myworld overworld 1337
/iris world status
/iris tp irisworldgen:myworld
```

Teleports require dry, non-hazardous footing and enough unobstructed space for the player’s full standing body, including across chunk boundaries. Reconnecting does not inherit an earlier session’s pending teleport.

`enable` also accepts the alias `create`. The seed is optional and defaults to `1337`; the command group also accepts `/iris w`. Creation runs in the background: the command replies at once that the world is being created, then reports when it is live or why it failed. Until then, another create, delete, disable, or update of that world is refused. A world still being created when the server stops is not kept. Run `/iris world status` or teleport once it reports the world is live.

## Load, unload, and remove

### Bukkit-family

| Command | Action |
|---|---|
| `/iris worlds` | List loaded worlds |
| `/iris tp <world> [player=<name>]` | Teleport yourself or another player to the world's spawn |
| `/iris loadWorld <name>` | Load an existing Iris world from disk; alias `/iris import` |
| `/iris evacuate <world>` | Move its players to another loaded world, or disconnect them if none is available |
| `/iris unloadWorld <world>` | Unload the world and evacuate its players; keep its files |
| `/iris remove <name> delete=false` | Unload and unregister the world; keep its files |
| `/iris remove <name>` | Unregister the world and delete its files |

Loading requires the world's saved pack and registration data. Restore complete world backups, including these files. Wait for an unload to finish before starting another operation on that world. If creation cannot close its partial generator, Iris retains the files for startup cleanup instead of deleting storage still in use.

> `/iris remove` deletes world data by default. Back up first, and wait for unload or removal to finish before moving or deleting any world directory. If Iris requests a restart, complete it before retrying.
{.is-warning}

Removal reports `UNREGISTERED` when files are kept and `DELETED` when they are deleted. `DELETE_QUEUED` means deletion will finish at startup; restart and confirm the directory is gone before reusing the name. For any failure, check the reported result before retrying.

### Fabric, Forge, and NeoForge

```none
/iris world disable irisworldgen:myworld
/iris world delete irisworldgen:myworld
```

Iris restores saved, enabled dimensions during startup, before the server accepts players.

`disable` unloads the dimension and keeps its files. `delete` removes its terrain and Iris world data. Back up before deleting.

To remove Iris itself together with its worlds, datapacks, and files, see [Uninstalling Iris](/iris/06b-uninstalling).

## Update a world's pack

Validate and preview the edited pack, then back up the complete world. On Bukkit:

```none
/iris pack update-world world=myworld pack=overworld confirm=true
```

On Fabric, Forge, or NeoForge:

```none
/iris world update irisworldgen:myworld overworld
```

On Bukkit, Iris stages the update and then restarts the server by itself, also while players are online. It runs the `restart` command of the server, which needs a start script under `settings.restart-script` in `spigot.yml`. Without that script the server stops and stays off until you start it. If the world already uses the pack with the same settings, nothing restarts.

On Fabric, Forge, or NeoForge, restart the server yourself to apply the update.

Editing the installed pack alone does not update a production world. See [Pack Management](/iris/25-pack-management).

Pack updates affect newly generated chunks. Existing terrain remains unchanged, including when you select an older pack again. Iris adjusts new terrain heights and water levels toward the saved boundary. `generator.generationTransitionWidthBlocks` controls the band width. An update that only changes files in `loot`, `entities`, `spawners` or `markers` continues the land without a transition. Cave openings and physical biome matching extend only four blocks into new terrain. Large terrain changes can still leave visible seams. [Existing worlds](/iris/25-pack-management#existing-worlds) lists what to check first. Trees, floating and static objects, and Iris structure assemblies that extend beyond the saved frontier retain their pending pieces across updates. New object placements leave those pieces clear and must fit entirely outside saved chunks.

After an Iris update, new chunks continue the terrain beside them without a transition. Only a release that changes how Iris generates terrain starts one, and Iris blends those chunks in the same way as after a pack update. Iris retains each saved chunk's pack and biome history.

The world seed, height bounds, logical height, environment, dimension type, and coordinate scale cannot change through a pack update. Create a new world for those changes. New custom biomes or other registry content may require a restart.

## World folders and backups

Back up the complete dimension directory, including `iris/generation`. Do not edit or delete the saved pack files inside it.

Iris ignores saved pack fields that the running build does not read. It logs one warning per field and saved pack, naming the first file that uses it, and states it again after Iris restarts. Stage an updated pack to stop loading that saved copy.

| Data | Location |
|---|---|
| Paper-family Iris world | `<levelRoot>/dimensions/iris/<name>/` |
| Spigot Iris world | `<world-container>/<level-name>_iris_<name>/dimensions/iris/<name>/` |
| Saved world packs | `<dimensionRoot>/iris/generation/epochs/<epoch>/pack/` |
| Bukkit world registration | `<level-root>/iris/worlds.json`, plus the `world-generators` section of `config/paper-global.yml` on Paper 26.4.1 or the `worlds` section of `bukkit.yml` on Spigot and Paper 26.3 or older |
| Modded world registration | `<world-root>/iris/iris-dimensions.json` |
| Modded staged and applied replacements | `<world-root>/data/irisworldgen/dimension-replacements.json` |

`level-name` in `server.properties` selects the save root. Include the registration files when backing up your server. Use the server's normal stop command and wait for the Java process to exit before copying, restoring, or removing world files or the Iris jar. Pending chunk generation and Iris world data finish saving during shutdown; Iris completes cleanup after the server finishes saving its worlds.

## When an Iris world cannot load

Iris never hands an Iris world to another generator. If a world's saved history, pack snapshot, or storage cannot be used, Iris refuses to generate it and prints a framed error that names the world, the cause, and the fix. No chunks are written to that world.

| Situation | Result |
|---|---|
| A startup world on Paper-family servers (`world`, `world_nether`, `world_the_end`, or an Iris world registered as a world generator) | Server startup stops before the world loads |
| A world created or loaded while the server runs (`/iris create`, `/mv load`, another plugin) | The world does not load, the error is logged, and the server keeps running |
| Iris fails to enable while Iris worlds exist | Iris stays enabled but locked. Iris worlds are refused and logins are denied until the cause is fixed |
| An Iris dimension on Fabric, Forge, or NeoForge | The dimension is not loaded. If it is the primary world, logins are refused. Operators see the refusal when they join |

A world generator entry naming `Iris` for a world that has no Iris storage also stops startup. On Paper 26.4.1 that entry is `world-generators.<world name>.generator` in `config/paper-global.yml`; on Spigot and Paper 26.3 or older it is `worlds.<world name>.generator` in `bukkit.yml`. To turn an existing vanilla world into an Iris world, remove that entry, start the server, and use `/iris replace`. If the refused start left an empty `level.dat` behind, the error says to delete it first.

Saved biome definitions are re-rendered for the running Minecraft version on every start, so a Minecraft update does not invalidate existing worlds.

## Exact world-slot replacement

`/iris replace` replaces an existing Iris world or a vanilla dimension with fresh terrain from a pack after one restart. The syntax, aliases, and seed rules are the same on Paper-family servers and on dedicated Fabric, Forge, and NeoForge servers. Mod loaders also accept mod dimensions and a modded-only `off` form.

### Replace on Paper-family servers

On Paper, Purpur, Leaf, or Folia:

```none
/iris replace minecraft:overworld type=overworld seed=123456789
```

Replacement requires a full restart. The target must already exist. Plain Spigot supports creating new Iris worlds but does not support this replacement command. If the server stops while a replacement is staging, shutdown waits for staging to finish, and a replacement started during shutdown is refused.

| Parameter | Use |
|---|---|
| Target | `iris:<name>`, `minecraft:overworld`, `minecraft:the_nether`, or `minecraft:the_end` |
| `type` | Installed pack or dimension; defaults to `generator.defaultWorldType` |
| `seed` | Omit it to preserve the target's seed, or supply a new signed 64-bit integer |

The pack's environment must match the target. Keep `allow-nether` or `allow-end` enabled when replacing those dimensions. `/iris override` and `/iris overwrite` are aliases of `/iris replace`.

> Replacement starts fresh terrain in the selected dimension. Existing terrain is moved to a sibling backup and is not merged into the replacement. Take your own complete backup before staging, and keep it until you have checked the replacement world.
{.is-warning}

### Bundled Overworld and Nether pair

Start with both vanilla world folders already created and `allow-nether=true`. Download each pack and wait for it to finish before starting the next:

```none
/iris download pack=overworld
/iris download pack=underworld
```

Restart after both downloads finish. Then stage each replacement, waiting for its success message before issuing the next:

```none
/iris replace minecraft:overworld type=overworld seed=123456789
/iris replace minecraft:the_nether type=underworld seed=-987654321
```

Restart again after both replacements are staged. The first restart loads the packs; the second applies the replacements. Vanilla portals continue to connect this Overworld and Nether pair. A separately created `iris:*` world is outside that pair. A dedicated Fabric, Forge, or NeoForge server uses the same sequence; `allow-nether` is not checked there.

### Replace the End

Start with the vanilla End folder already created and `settings.allow-end: true` in `bukkit.yml`. Download the End pack and restart after the download finishes:

```none
/iris download pack=end
```

Stage the replacement and restart again:

```none
/iris replace minecraft:the_end type=end seed=555
```

End portals in strongholds lead to the new End, and the dragon fight starts anew. The seed chooses which main island the world gets, so another `seed` can give you another island. A dedicated Fabric, Forge, or NeoForge server uses the same sequence; `allow-end` is not checked there.

To keep the End of Minecraft and add this one beside it, create a world of its own instead. End portals do not lead to it. Use `/iris tp my_end` on Bukkit-family servers and `/iris tp irisworldgen:my_end` on mod loaders:

| Platform | Command |
|---|---|
| Bukkit-family | `/iris create name=my_end type=end seed=555` |
| Fabric, Forge, NeoForge | `/iris create my_end end 555` |

### Players after a replacement

After an Overworld replacement, players whose old positions are unsafe or unavailable are moved to the new safe spawn. If Iris cannot establish a safe spawn, it blocks entry and reports the problem.

### Replace on Fabric, Forge, and NeoForge

On a dedicated Fabric, Forge, or NeoForge server, install the pack and restart to load it, then stage the replacement and restart again:

```none
/iris replace minecraft:overworld type=overworld seed=123456789
```

| Parameter | Use |
|---|---|
| Target | `minecraft:overworld`, `minecraft:the_nether`, `minecraft:the_end`, or an Iris world. **Modded-only:** any other loaded dimension that the server creates from a level stem, by its full `namespace:path`, such as `examplemod:skylands` |
| `type` | Installed pack or `pack:dimensionKey`; defaults to `generator.defaultWorldType`. **Modded-only:** `off` |
| `seed` | Omit it, or pass `preserve`, to keep the target's seed. Supply any other signed 64-bit integer except `-9223372036854775808`, which mod loaders reserve |

The arguments, aliases, and target names match the Paper-family command: `main`/`overworld`, `nether`/`the_nether`, `end`/`the_end`, and the save's `<level-name>`, `<level-name>_nether`, and `<level-name>_the_end` resolve to the three vanilla dimensions. An Iris world is named `irisworldgen:<name>`, `iris:<name>`, or just `<name>`. The target must already exist, the pack's environment must match a vanilla target, and a target with a staged replacement refuses another until you restart or run `off`. A dimension that a mod creates in code while the server starts, instead of defining it as a level stem, is refused; see [48 - Mod Worldgen](/iris/48-mod-worldgen#replace-a-mod-dimension). The command requires gamemaster level.

On the restart, the target's `region`, `entities`, and `poi` folders, its Iris Mantle data, its Iris generation history, and its saved dragon fight move to `config/irisworldgen/replacement-recovery-<id>/`, and the dimension regenerates in place under the same key and save. `level.dat`, player data, the world seed, datapacks, and the other dimensions stay as they are, so Nether portals keep connecting the Overworld and the Nether. Keep the recovery folder and your complete backup until you have checked the result. Running `/iris replace` again on a replaced dimension regenerates it again.

On mod loaders all dimensions share the save's world seed. A kept seed is the target's current one: the world seed, the seed of an earlier replacement, or an Iris world's own seed. An explicit seed sets the Iris terrain of the replaced dimension only; `/seed` and the other dimensions keep the world seed, and so does Minecraft's own structure placement in that dimension.

After an Overworld replacement, the world spawn moves to the terrain surface at 0, 0. Returning players whose saved Overworld position is inside the new terrain are moved to the spawn surface on their next join.

`/iris replace <target> off` is modded-only. Before the restart, it cancels a staged replacement. For a replaced vanilla or mod dimension, it returns the dimension to its own generator on the next restart and moves the Iris terrain to a recovery folder; the earlier terrain is not restored. An Iris world has no other generator, so `off` only cancels its staged replacement.

Replacements of vanilla and mod dimensions are stored in `modded.json` `dimensionReplacements`; see [03 - Configuration](/iris/03-configuration). Replacements of Iris worlds update the world's registration on the restart. The startup rules for missing packs and unreadable entries are in [48 - Mod Worldgen](/iris/48-mod-worldgen#replace-a-mod-dimension).

## Main world on mod loaders

> This replaces the vanilla Overworld, Nether, and End with fresh terrain. Back up the complete save before using it.
{.is-warning}

Install the pack and restart to load it, then run:

```none
/iris world mainworld overworld 1337
```

Restart again to apply it. This replaces the vanilla Overworld, Nether, and End with fresh terrain from the selected preset. The previous terrain is retained under `config/irisworldgen/mainworld-recovery-<id>/`. Keep that directory and your complete backup until you have checked the new worlds. Player data, advancements, statistics, datapacks, and non-vanilla dimensions remain in the save.

`/iris world mainworld off` stops forcing the preset on later boots; it does not restore previous terrain. `/iris world replace-overworld overworld 1337` instead creates a separate `irisworldgen:primary` dimension and sends players there. To regenerate a single vanilla dimension in place and keep `level.dat`, use [`/iris replace`](#replace-on-fabric-forge-and-neoforge) instead.

See [Commands & Permissions](/iris/04-commands-permissions) for access requirements and [Pregeneration](/iris/07-pregeneration) to generate terrain before players explore it.
