---
title: "Commands & Permissions"
description: "Iris documentation: Commands & Permissions"
published: true
date: 2026-12-31T06:45:11.928Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Iris uses `/iris` (aliases `/ir`, `/irs`) on every platform. Bukkit optional arguments use `key=value`. Most commands on Fabric, Forge, and NeoForge use positional arguments and literal flags. Platform gaps are marked **Bukkit-only** or **modded-only**.

See [30 - Platform Differences](/iris/30-platform-differences) for the platform matrix. See [03 - Configuration](/iris/03-configuration) for what `/iris reload` re-reads.

## Language selection

`/iris language` picks a language. See [Languages](/languages). Iris's server default is `general.language` in
`iris.json`; see [08 - Localization](/iris/08-localization) for its language files and platform notes.

`/iris language update` checks the Iris repository and merges changed translations into installed files, at most once per five minutes. It requires `iris.all` or `volmit.language.admin` on Bukkit and gamemaster level 2 on Fabric, Forge, and NeoForge.

## Everyday commands

Four workflows cover most operator use. The Bukkit and modded forms are separate command trees, not translations of each other, so do not port `key=value` tokens to a mod loader.

### Create a world and enter it

```
/iris create name=tutorial type=overworld seed=1337        # Bukkit
/iris create tutorial overworld 1337                  # modded
```

`type` (aliases `dimension`, `pack`) takes a pack key or `pack:dimensionKey`. Omit it to resolve `generator.defaultWorldType`. Bukkit refuses the names `iris` and `benchmark`. It also refuses any name whose dimension folder already exists.

On Bukkit-family servers, creation progress appears on screen and in the console. Wait for the success message before using `/iris tp tutorial`. On mod loaders, use `/iris world list` to find the new dimension and `/iris tp irisworldgen:tutorial` to enter it.

A player-issued Bukkit create automatically teleports you into the new world. If automatic teleport fails, the world remains available; retry with `/iris tp tutorial`.

If the pack is missing, Iris identifies the exact supported download form (`pack=overworld`, `pack=underworld`, `pack=end`, or `link=<zip-url>`) and does not create the world. After a successful runtime pack install, `/iris create` remains locked until the requested server restart loads that pack's registry entries; it reports the restart requirement without restarting or creating a world.

### Pregenerate an area

Radius is in **blocks** and measured from the center, so `352` covers a 704x704 block square.

```
/iris pregen start radius=352 world=tutorial center=0,0             # Bukkit
/iris pregen start 352 irisworldgen:tutorial at 0 0                 # modded
```

On Bukkit, `world` resolves from the sender's current world when omitted and is hidden from the in-game usage line, but `world=` still works. Use it from console. `center=me` uses your own position. On modded, `at` must come after the dimension, never before it. The flags `sync` and `nocache` are literals in any order. The resumable checkpoint cache is on unless you pass `nocache`.

The player who starts the job sees its progress in a boss bar. With the Studio connection enabled, both a successful start and `/iris pregen status` during the job offer **Watch in Iris Studio**. [Follow the job](/iris/studio/72-server-monitor#open-a-job-from-minecraft) with a pairing that includes `monitor`. From the console or as another player, use `/iris pregen status`. A running job prints the target world, generated and total chunks, percent, chunks/s, ETA, elapsed time, the generation method, and a failure count. No output line for failures means nothing has failed. `/iris pregen pause` toggles. `/iris pregen stop` finishes in-flight work before cancelling. Only one job runs server-wide. Detail: [07 - Pregeneration](/iris/07-pregeneration).

### Open a Studio world for a pack

```
/iris studio open overworld seed=1337        # Bukkit
/iris studio open overworld 1337             # modded
```

A temporary Studio world opens and you enter it in spectator mode. Saving pack files updates the world. `/iris studio close` (alias `x`) discards it.

Edit the pack itself in [Iris Studio](/iris/studio). `/iris editor pair` makes a link that pairs Iris Studio with the server, on every platform. See [Pair a server](/iris/studio/70-connect-server).

### Check a pack before you rely on it

```
/iris pack validate                    # validates every pack; add pack=<key> for one
/iris pack validate                    # modded — empty means every pack
```

A clean pack reports no blocking errors. The all-packs form finishes with a broken-pack count out of the total scanned. `/iris pack status` reprints the last recorded result without revalidating. Warnings do not block world creation. Blocking errors do. Detail: [25 - Pack Management](/iris/25-pack-management).

`/iris pack validate` and `/iris pack status` treat an omitted pack (or `*`) as "all packs" on both platforms. One Bukkit note: because optional Director parameters never bind positionally, a single pack must be named with `pack=<key>`. A bare positional name is rejected.

`/iris pack compat` follows the same argument rules and prints the content in that pack that does not exist on the running Minecraft version, grouped by registry key, with the units that were excluded, the entries that were dropped, and the fallbacks that were substituted:

```
/iris pack compat pack=overworld       # Bukkit
/iris pack compat overworld            # modded
```

An empty result means the whole pack generates on this version. Detail: [25 - Pack Management](/iris/25-pack-management).

### Other common goals

| Goal | Bukkit-family | Fabric / Forge / NeoForge | Detailed guide |
|---|---|---|---|
| Replace the exact vanilla Overworld, Nether and End with the bundled packs | **Paper-family, not Spigot:** download `overworld`, `underworld` and `end`, one after the other. Restart once so their registry data loads, stage the replacements, and restart once more | Same sequence on a dedicated server | [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle) |
| Generate an existing mod dimension with an Iris pack | Not available | `/iris replace examplemod:skylands type=skylands`, then restart | [48 - Mod Worldgen](/iris/48-mod-worldgen#replace-a-mod-dimension) |
| See the size and piece count of a structure in your pack | `/iris structure info overworld <structure>` | `/iris structure info <structure>` while in its Iris dimension | [21c - Generated Structures](/iris/21c-generated-structures) |
| Open a pack of the server in Iris Studio | `/iris editor pair pack=overworld` | `/iris editor pair pack=overworld` | [Pair a server](/iris/studio/70-connect-server) |
| Remove a disposable Iris world | Evacuate players, `/iris unloadWorld <world>`, then `/iris remove <world>` | `/iris world delete <dimension>` | [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle) |

## Syntax

### Bukkit

- Root: `/iris`, `/ir`, or `/irs`. See the reference tables for exact subcommand names.
- Tab completion and help render every configurable value as its canonical `key=value`, including required values and contextual overrides. Required values also accept their bare positional form. Optional and contextual values do not. `/iris pregen start 500 true` is a parse error. Write `/iris pregen start radius=500 serial=true`.
- A blank default means the parameter is required.
- Names and aliases match case-insensitively. For invalid arguments, the usage line shows parameter names and fixed choices.
- **Contextual** parameters (world, dimension, pack, location and generator on many nodes) default to the sender's current world or look target. Help and tab completion show which values you can override with `key=value`.

### Modded

- Same root and aliases.
- Arguments are ordered literals and typed arguments. `download`, `replace` and `editor` also take `key=value` options.
- `/iris` and `/iris help [section]` open command help.
- Flags are literals where used, such as `sync` and `nocache` of `pregen start`.

## Permissions

### Bukkit

| Permission | Default | Gate |
|------------|---------|------|
| `iris.all` | `op` | Use Iris administration commands, change the server language, and run `/iris language update`. Includes `iris.editor.pair` and `iris.editor.notify` |
| `iris.editor` | `op` | The three permissions below |
| `iris.editor.pair` | `op` | Use `/iris editor`. Paired browsers can read and change the packs of the server |
| `iris.editor.commands` | `op` | Make links with `apply:commands`. They let a browser write pack files that run console commands |
| `iris.editor.notify` | `op` | See in chat when a browser is paired, applies changes or loses its pairing |
| `volmit.language.admin` | `op` | Change language defaults across enabled Volmit plugins and run `/iris language update` |
| `iris.debugdump` | `op` | Save and optionally upload diagnostic reports |
| `iris.update` | `op` | Receive Iris update notices and see Iris in `/volmit plugins updates`. See [Update notifications](/volmlib/api/github-releases) |
| `iris.language.self` | `true` | Choose or reset your Iris language; also requires `volmit.language.self` |
| `volmit.language.self` | `true` | Shared requirement for personal language selection |
| `iris.treefeller` | `op` | Use survival tree felling; also requires `treeFeller.enabled` |

`iris.all` grants the administration command tree except `debug dump`, which checks `iris.debugdump` independently, and links with `apply:commands`. Personal language selection checks both language permissions independently. Custom-biome restart warnings notify operators and players with this permission.

> Whoever holds `iris.all` can pair Iris Studio and change every pack on the server with it, without the console. To give somebody the other commands only, deny `iris.editor.pair` for them in your permissions plugin. `enabled: false` in the group [`editor`](/iris/03-configuration#editor) turns pairing off for everybody.
{.is-warning}

### Modded

| Gate | Level | Applies to |
|------|-----------------|------------|
| Gamemaster | `Commands.LEVEL_GAMEMASTERS` (2) | Everything that mutates: create/world, studio, object tools, pregen, download, debug, reload, `language update`, evacuate, teleport, seed, find/goto, structure, datapack, pack, accesslist. Also `what`, `catalog` and `editor`, with its notices in chat |
| Owner | `Commands.LEVEL_OWNERS` (4) or the console | Links with `apply:commands` of `/iris editor pair` |
| Read-only | `Commands.LEVEL_ALL` (0) | `help`, `version`, `info` (seed field omitted unless gamemaster), `worlds`, `height` and `metrics` |

Anyone can open `/iris` help. Commands that change state require gamemaster level 2.

Tree feller defaults to gamemaster level. Fabric 26.1.2, 26.2, 26.3 and 26.4.1 use `irisworldgen:treefeller`; Fabric 1.20.1 and 1.21.1 use the bundled Fabric Permissions API with `irisworldgen.treefeller`. Forge and NeoForge also use `irisworldgen.treefeller`.

---

## Root: `/iris`

Use the Bukkit command names shown below.

| Command | Aliases | Platforms | Params (Bukkit-style) | Description |
|---------|---------|-----------|------------------------|-------------|
| (empty) / help | | Both | `[section]` (modded) | Open help. Modded supports a section path and page number |
| `debug info` | | **Bukkit-only** | — | Show the running jar, the Iris revision, the VolmLib version, changed diagnostic settings, pack results, JVM resources and planned pregeneration workers |
| `debug dump` | | **Bukkit-only** | `[upload=true]` | Save a support report. Use `/iris debug dump upload=false` to keep it local. Requires `iris.debugdump` |
| `metrics` | `measure` | Both | — | Show generation timings for the current Iris world. Bukkit also shows the world name and its most recent loaded chunk count |
| `debug version` | | **Bukkit-only** | — | Print `Iris v<version>`; `/iris version` is hidden from help |
| `debug toggle` | `debug` (modded) | Both | — | Turn `general.debug` on or off and save it |
| `version` | | **Modded-only** | — | Print Iris/platform/Minecraft version and engine count |
| `info` | | **Modded** | `[dimension]` (substring filter) | List Iris dimensions, one row each: dimension key, pack, seed, height range, and total generated chunks. Seed only for gamemasters |
| `create` | `c` | Both | **Bukkit:** `<name=…> [type=<installed-pack-or-dimension>] [seed=1337]` (`name` alias `world-name`. `type` aliases `dimension`,`pack`. Omitting `type` uses `generator.defaultWorldType`). **Modded:** `<name> [pack=overworld] [seed=1337]` | Create an absent Iris world/dimension. Bukkit creation is confined to `iris:*` and remains supported on Spigot |
| `replace` | `override`, `overwrite` | **Paper-family** and dedicated modded servers. Spigot rejects it | `<target> [type=default] [seed=preserve]` (`target` alias `world-name`. `type` aliases `dimension`,`pack`. `seed` alias `s`). Modded accepts the same arguments positionally or as `key=value` | Replace an existing Iris world or exact `minecraft:overworld`, `minecraft:the_nether`, or `minecraft:the_end` slot on the next restart. Omit `seed` to preserve it or provide a signed 64-bit replacement seed. **Modded-only:** any loaded mod dimension created from a level stem, as `namespace:path`, and `type=off` (or `<target> off`) to cancel a staged replacement or return a replaced dimension to its own generator |
| `teleport` | `tp` | Both | **Bukkit:** `<world> [player]` (defaults to the sender). **Modded:** `<dimension> [player]` | Teleport self or a named player into an Iris world/dimension |
| `evacuate` | | Both | **Bukkit:** `<world>`, player origin. **Modded:** `[dimension]` | Move players out of an Iris world to fallback/primary |
| `height` | | Both | — | Print world height. Player origin on Bukkit |
| `worlds` | `accesslist` (Bukkit) | Both | — | **Bukkit:** access list of worlds. **Modded:** two separate nodes — `worlds` is read-only and takes no argument, `accesslist` needs gamemaster. Both print the `info` listing |
| `remove` | `rm` | **Bukkit** | `<world> [delete=true]` | Remove a managed Iris world. Disk deletion defaults to true. `world` is a name, so worlds that exist only on disk are accepted |
| `loadWorld` | `import` | **Bukkit** | `<world>`, player origin | Load a managed Iris world |
| `unloadWorld` | | **Bukkit** | `<world>`, player origin | Unload an Iris world |
| `download` | `dl` | Both | Exactly one of `pack=overworld`, `pack=underworld`, `pack=end`, or `link=<http(s)-zip-url>`, plus optional `overwrite=false` | Install the latest stable built-in release or a direct ZIP. `overwrite=true` replaces the installed authoring pack and retains its backup. Close Studio first and restart after installation |
| `reload` | | Both | — | Reload `iris.json` and locale. Modded also schedules forced datapack regeneration |
| `catalog` | | **Modded** | `[namespace\|refresh]` | List the worldgen content of loaded mods, show one namespace, or capture the catalog again. See [48 - Mod Worldgen](/iris/48-mod-worldgen) |
| `seed` | | **Modded** | — | Print world and engine seeds |
| `wand` | | **Modded** root (+ `object`) | — | Give object wand |
| `dust` | `d` | **Modded** root (+ `object`) | — | Give reveal dust |
| `find` | `goto` | Both | see Find | Locate biome/region/object/structure/POI or a river, pond or lake |
| `what` | | Both | see What | Inspect context |
| `pregen` | `pregenerate` | Both | see Pregen | Pregeneration control |
| `developer regen` | `dev regen`, `developer rg` | **Bukkit** | `[radius=5]`, chunk radius `0..64` | Same operation as `studio regen` |
| `regen` | `rg` | **Modded** | `[radius=0]`, chunk radius `0..64` | Same operation as `studio regen`. Defaults to the current chunk |
| `object` | `o` | Both | see Object | Object tools |
| `studio` | `std`, `s` | Both | see Studio | Studio worlds |
| `editor` | | Both | see Editor | Pair Iris Studio with the server |
| `pack` | `pk` | Both | see Pack | Validate a pack and read its reports |
| `structure` | `struct`, `str` | Both | see Structure | List, inspect, place and verify structures |
| `datapack` | `datapacks`, `dp` | **Modded** | see Datapack | Check or install the dimension types of Iris dimensions |
| `world` | `w` | **Modded** | see World | Runtime dimension enable/disable |

Only one pack download can run at a time. Wait for it to finish before starting another. Progress appears in chat or the console.

To replace the vanilla dimensions with the bundled packs, run `/iris download pack=overworld`, wait for success, then do the same with `pack=underworld` and `pack=end`. Restart once so Minecraft loads their dimension types and custom biomes. Then run `/iris replace minecraft:overworld type=overworld seed=<overworld-seed>`, `/iris replace minecraft:the_nether type=underworld seed=<nether-seed>` and `/iris replace minecraft:the_end type=end seed=<end-seed>`. Restart once more to apply the replacements. Leave out the commands of a dimension you want to keep. Omit a seed argument when that slot should retain its existing saved seed.

---

On Paper-family servers, `/iris replace` is deliberately restart-only. Spigot does not support replacement. Spigot still supports ordinary `/iris create` for new managed `iris:*` worlds. The exact replacement target dimension folder must already exist.

Replacement staging reports its start, current phase, and elapsed time in chat or the console. It repeats the current phase every ten seconds during longer work. Pack copying and validation can take time on hosted storage. Wait for the staged-success message before restarting. Additional lifecycle commands report busy while staging is active.

Accepted canonical targets are a safe `iris:*` key or exactly `minecraft:overworld`, `minecraft:the_nether`, or `minecraft:the_end`. Friendly and configured Bukkit world-name aliases resolve to those keys. Other bare names resolve to `iris:*`. Other `minecraft:*` and foreign namespaces are rejected.

Replacement takes effect after a restart and keeps the previous dimension folder as a rollback backup. Omit `seed` to keep the world's saved seed, or provide a signed 64-bit integer for the replacement.

On dedicated Fabric, Forge, and NeoForge servers, `/iris replace` takes the same arguments and target names. An Iris world is `irisworldgen:<name>`, `iris:<name>`, or a bare name. Any other loaded dimension is accepted by its full `namespace:path` when the server creates it from a level stem; dimensions a mod creates in code at startup are refused. The restart moves the target's terrain to `config/irisworldgen/replacement-recovery-<id>/` and regenerates it under the same key. Seed `-9223372036854775808` is reserved there. `/iris replace <target> off` is modded-only. See [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle#replace-on-fabric-forge-and-neoforge).

Multiple distinct slots may be staged with independent seeds before one restart. Replacing the exact Overworld, Nether and End slots preserves vanilla portal routing between those canonical identities. Replacing an arbitrary `iris:*` world does not add it to that route. Replacing `minecraft:overworld` makes Iris the current main-world generator without changing `level-name`.

---

## Developer commands on Bukkit

`/iris developer` also accepts `/iris dev`. Use `/iris developer engine-status` to inspect loaded engines and tectonic plates.

| Command | Other spellings | Purpose |
|---|---|---|
| `engine-status` | `enginestatus` | Show engine and cache statistics, the total loaded chunks across Iris worlds and each world’s count from the same sample |
| `update-world` | | Same operation as [`/iris pack update-world`](#pack-iris-pack-pk) |
| `pack-benchmark` | `packbenchmark` | Measure generation speed for an installed pack. Defaults to `dimension=overworld` (alias `pack`) and `radius=2048` in blocks. For a smaller area, use `/iris developer pack-benchmark dimension=overworld radius=512` |
| `regen` | `rg` | Same operation as `/iris studio regen` |
| `delete-chunk` | `dc` | Player only. Delete the blocks of nearby chunks in an Iris world. `radius=0` is the current chunk |
| `upgrade` | | Install the dimension datapack for another Minecraft version before you update the server. `version=latest` |
| `mantle` | | Read a mantle dump from `plugins/Iris/dump`. Takes `name` |
| `network` | `ip` | Print the network addresses of the server to the console |
| `gen-hash` | `genhash` | Hash generated chunks in a fixed area |
| `golden-hash` | `goldenhash`, `gold` | Capture or verify a reference hash. Use a disposable world because this can delete the mantle |
| `mca` | | Pass the folder containing `region` to count saved chunks. For example, use `/iris developer mca world=world/dimensions/minecraft/overworld` on Paper 26.4.1. Iris reports an error if a region index is invalid |

> Each `pack-benchmark` run deletes and recreates the Iris world named `benchmark` with seed `1337`. Reserve that name for the command. Iris prints the results to the console and saves a report in `plugins/Iris/packbenchmarks/`.
{.is-warning}

Both hash commands use `center-x` and `center-z` in chunk coordinates. `gen-hash` also accepts `centerX` and `centerZ`.

## Find: `/iris find` (`goto`)

**Origin:** player (Bukkit). **Modded:** gamemaster gate.

| Command | Params | Description |
|---------|--------|-------------|
| `biome` | **Bukkit:** `<biome> [teleport=true]`. **Modded:** `<key>` | Find a surface biome. Bukkit also accepts exact underground keys for existing commands |
| `cave` | **Bukkit** `<name> [teleport=true] [type=auto] [radius=32768]` | Find an underground biome, feature, family or named design |
| `region` | **Bukkit:** `<region> [teleport=true]`. **Modded:** `<key>` | Find an Iris region |
| `object` | **Bukkit:** `<object> [teleport=true]`. **Modded:** `<key>` | Find a place where the pack puts an object |
| `river` | **Bukkit:** `type=<type> [teleport=true]`. **Modded:** `<type>` | Find water. `type` is `stream`, `river`, `major_river`, `cascade`, `waterfall`, `mouth`, `pond`, `lake`, `dam`, `sea_inlet`, `grotto` or `cave_pool`; `cave_pool` searches generated chunks only. Modded always teleports. See [36c - Water Inspection](/iris/36c-river-inspection) |
| `structure` | **Bukkit:** `<structure>`. **Modded:** `<key>` | Find a vanilla/datapack/Iris structure and teleport to it |
| `poi` | **Bukkit:** `<type> [teleport=true]`. **Modded:** `<type>` | Find a supported point of interest |
| `unregistered` | — | Print structures excluded from goto completion, and the rejection reasons, to console |

`find structure` takes you to the nearest match. For structures placed by the pack it looks within 1,024 chunks of you and answers after two minutes at the latest, with the nearest one found by then or with a message that it found none. For the others it uses Minecraft's own search. The structures of the built-in Overworld are listed in [46 - Built-In Pack Structures](/iris/46-overworld-structures).

`find river` searches 7,168 blocks around the player, merging the water recorded in generated chunks with the water planned for ungenerated terrain for every type but `cave_pool`, which is found in generated chunks only. Each player has one search at a time, and a new one replaces the running one. A search stops after 30 seconds and reports the nearest water found by then without teleporting. A type the dimension cannot form is answered at once with the setting that turns it off ([36c - Water Inspection](/iris/36c-river-inspection)). An unknown type is rejected with the accepted keys, and a planning failure is reported as an error rather than "not found". On Bukkit, a water teleport stays tied to the world where the search started; changing worlds cancels it. Destination chunks load asynchronously, and the success message appears only after the teleport succeeds. A rejected or failed teleport reports failure.

---

On Bukkit, use `/iris goto biome ice-spikes` for the surface and `/iris goto cave ice` underground. Press Tab after `cave` for the active pack’s names. A short name can match a biome and a feature. Iris searches those sources together and uses the first usable result. A named shape or noise profile with the same name is available by its full path or with `type=design`.

| Command | Search |
|---|---|
| `/iris goto cave sulfur` | Sulfur caves and authored chambers using that biome |
| `/iris goto cave frozen-lake type=biome` | The cave environment identified by the biome key |
| `/iris goto cave stillwater-shelf type=feature` | A particular feature ID. A family such as `gallery` also works |
| `/iris goto cave ice-forest type=design` | The named design. Use a full path such as `shapes/ice/galleries` if the short name is ambiguous |
| `/iris goto cave forest-of-ice radius=8192 teleport=false` | Print coordinates within the requested search range |

Radius accepts 0 to 32768 blocks. Feature searches measure distance to the room anchor in three dimensions. Biome and design searches use horizontal distance. Design searches sample the active pack and can skip closer caves. Feature searches honor retained room definitions. A teleport checks for two air blocks above a safe floor and can load the destination chunk. Starting another cave search replaces your previous search. See [Authored Subterrain Features](/iris/15b-subterrain-features).

## What: `/iris what`

**Bukkit origin:** player only, and there is no bare or `here` form. **Modded:** gamemaster gate.

| Command | Platforms | Params | Description |
|---------|-----------|--------|-------------|
| (empty) / `here` | **Modded** | — | Full inspect at the player position |
| `biome` | Both | — | Saved Iris biome at the player position. Bukkit Studio also shows any recorded preview mapping for that biome |
| `region` | Both | — | Saved Iris region at the player position |
| `block` | Both | — | Target block |
| `hand` | Both | — | Held item |
| `markers` | Both | `<marker>` | Reveal nearby markers (for example `cave_floor`, `cave_ceiling`, `object`) |

Biome and region inspection reports the definitions used when that location was generated. Updating a pack does not change older locations' reported biomes. If Iris cannot identify an older location, inspection reports it as unavailable. See [Worlds & Lifecycle](/iris/06-worlds-lifecycle#update-a-worlds-pack).

---

## Pregen: `/iris pregen` (`pregenerate`)

| Command | Aliases | Params | Description |
|---------|---------|--------|-------------|
| `start` | | **Bukkit:** `<radius=…> [world=…] [center=0,0] [serial=false]` (`radius` alias `size`, `center` alias `middle`, `me` for the player position. `world` is a contextual keyed override). **Modded:** `<radius> [dimension] [at <x> <z>] [sync] [nocache]`, radius `1..100000` | Start pregen. Radius is in **blocks**, and every `center ± radius` edge must remain within ±29,999,984. The resumable checkpoint cache is on by default on modded unless `nocache` |
| `stop` | `x` | — | Stop the active pregen after in-flight work closes |
| `pause` | `resume` | — | Toggle pause/resume |
| `status` | | — | Progress, chunks/s, ETA, elapsed, method, failures |

**Bukkit:** `serial=true` requires a Paper-compatible server (strict serial chunk generation) and is rejected elsewhere. **Modded:** `sync` is the serial-like flag.

See [07 - Pregeneration](/iris/07-pregeneration).

---

## Object: `/iris object` (`o`)

**Bukkit:** group origin is player. Root `wand`/`dust` also exist on modded.

| Command | Aliases | Platforms | Params | Description |
|---------|---------|-----------|--------|-------------|
| `wand` | | Both | — | Give the Iris object wand |
| `dust` | `d` | Both | — | Give reveal dust |
| `save` | | Both | **Bukkit:** `<name> [overwrite=false]` (`overwrite` alias `force`. A contextual `dimension` is resolved from your world, or passed as `dimension=`). **Modded:** `[overwrite] <name>` | Save the wand selection as `.iob`. Bukkit shows scan/write progress as a large title plus labeled bottom action-bar meter, never a boss bar |
| `paste` | | Both | **Bukkit:** `<object> [edit=false] [rotate=0] [scale=dimension]`. **Modded:** `[at x y z] [rotate degrees] <key>` | Paste an object |
| `expand` | | **Modded** | `[amount=1]`, range `1..256` | Expand the selection along your look direction |
| `contract` | `-` | Both | `[amount=1]` | Contract the selection along your look direction |
| `shift` | | Both | `[amount=1]` | Shift the selection along your look direction |
| `position1` | `p1` | Both | **Bukkit:** `[here=true]` uses the block under your feet. `here=false` uses your look target. **Modded:** feet by default, `look` switches to the look target | Set one selection corner. Requires the Iris wand in hand |
| `position2` | `p2` | Both | same | Set the other selection corner |
| `x+y` | `xpy` (modded) | Both | — | Autoselect up and out |
| `x&y` | `xay` (modded) | Both | — | Autoselect up, down, and out |
| `analyze` | | Both | `<object>` | Composition stats |
| `shrink` | | Both | `<object>` | Shrink the object to its minimum bounds |
| `undo` | `u` | Both | `[amount=1]` | Undo pastes |
| `we` | | **Bukkit** | — | Wand plus import of the WorldEdit selection |

**Fix leaves** in Iris Studio repairs [objects](/iris/studio/54-objects) whose leaves would decay, one at a time or many at once.

---

## Studio: `/iris studio` (`std`, `s`)

| Command | Aliases | Platforms | Params | Description |
|---------|---------|-----------|--------|-------------|
| `open` | `o` | Both | **Bukkit:** `<dimension> [seed=1337] [force=false]` (`dimension` alias `dim`, `seed` alias `s`, `force` alias `f`). **Modded:** `<pack> [seed]` | Open a temporary studio dimension. Bukkit refuses while a downloaded pack still requires a registry restart. `force=true` deliberately attempts the currently loaded registry state without installing datapacks or restarting, but never bypasses broken-pack validation |
| `close` | `x` | Both | — | Close the studio and discard the world |
| `hotload` | `refresh` | Both | — | Read the open Studio pack again and report completion, failure or pending biome registrations. Accepted changes apply to new terrain |
| `regen` | `rg` | Both | **Bukkit** `[radius=5]`. **Modded** `[radius]` defaults to 5. Range 0–64 chunks | Player only. Rebuild existing chunks in a square in the current Iris world. **Replaces builds and removes non-player entities**, including outside Studio. Villages, other Minecraft structures and features the pack imports, such as geodes, are built again |
| `regen-stop` | | Both | — | Player only. Stop the current world's job after any write in progress. Completed changes remain |
| `tpstudio` | `stp` | Both | — | Teleport into the open Studio |
| `status` | | **Modded** | — | Show open Studio dimensions, packs and pending biome registrations |
| `create` | `+` | Both | **Bukkit:** `[name=studio]`. **Modded:** `[name]`, `studio` by default | Create a small starter pack |
| `version` | | Both | **Bukkit:** `[dimension=default]`. **Modded:** `[pack]` | Pack version |
| `scoreboard` | `board`, `sidebar`, `sb` | **Bukkit** | — | Toggle the studio debug scoreboard; supported clients hide the numeric score column |
| `spawn` | `summon` | **Bukkit** | `<entity> <location>` (`location` is contextual) | Spawn an Iris entity |

Iris Studio shows the [region shares and objects of an area](/iris/studio/50-maps), a [sample chest for each loot table](/iris/studio/61-entities-loot) and the [cost of a noise](/iris/studio/68-noise-atlas).

---

## Editor: `/iris editor`

| Command | Params | Description |
|---------|--------|-------------|
| `pair` | `[pack=] [packs=] [scopes=] [expires=] [label=]` | Make a link that pairs Iris Studio |
| `status` | | Show the direct connection, the relay, the number of pairings and the fingerprint of the server |
| `tokens` | `[page=1]` | List the pairings, eight to a page: name, rights, packs, end, last use and browser |
| `revoke` | `<token\|all>` | End one pairing or all. Also cancels links that nobody has opened yet |

The options take `key=value` in any order on every platform. Only the console and players can use the group. Command blocks, functions and remote consoles get `Use the local console or a player.`

### Pair Iris Studio

```none
/iris editor pair pack=overworld
```

A player gets `Link ready. Open it within 10 minutes` with **[Open editor]**, **[Copy]** and **[Revoke]**. The console prints the address. A link works once and for ten minutes. [Pair a server](/iris/studio/70-connect-server) continues in Iris Studio.

| Option | Effect |
|---|---|
| `pack=pine-coast` | Opens this pack after pairing |
| `packs=pine-coast,overworld` | Limits the pairing to these packs. Without it, the pairing reaches all |
| `scopes=read,monitor` | Gives these rights: `read`, `monitor`, `pregen`, `apply` and `apply:commands`. Without it, the pairing has the first four. [What a pairing may do](/iris/studio/70-connect-server#what-a-pairing-may-do) explains them |
| `expires=12h` | Ends the pairing after this time without use, from one minute to 365 days, with `m`, `h` or `d`. Without it, [`editor.tokenDays`](/iris/03-configuration#editor) counts |
| `label=[my laptop]` | Names the pairing in `/iris editor tokens`, with up to 64 characters. Brackets hold a name with spaces |

`apply:commands` lets a browser write pack files that run [console commands](/iris/studio/71-server-changes#files-that-run-commands). In game it needs `iris.editor.commands` on Bukkit and operator level 4 on the mod loaders. The console can always give it.

Iris checks every minute whether the player who made a pairing still has the permission, also when the player is offline. Without `iris.editor.pair` the pairing ends. Without `iris.editor.commands` it loses only `apply:commands`. If a permissions plugin cannot say what an offline player has, the pairing goes on for up to seven days. Pairings from the console last until they expire or somebody revokes them.

The log and players with `iris.editor.notify` learn when a browser is paired, when a pairing is revoked and when changes are applied:

```none
Console's editor paired as tok_Ab3dEf6hIj9kLm2n (my laptop) from Chrome on macOS
Console's editor applied 1 file to pine-coast (backup pine-coast-40c57a2b-8d1e-4c3f-9a57-2f6e0c1b7d94)
```

`/iris editor status` answers with two lines. `token` counts the paired browsers, and `pairing` the links that nobody has opened yet:

```none
Editor ready | listener 127.0.0.1:9798 (http) 1/64 connections | relay off | 1 token, 1 pairing | 1 streams
Fingerprint sha256:...
```

---

## Pack: `/iris pack` (`pk`)

| Command | Aliases | Params | Description |
|---------|---------|--------|-------------|
| `validate` | `v` | `[pack]` on both platforms. Empty (or `*` on Bukkit) validates every pack | Validate pack(s) and publish results |
| `update-world` | | **Bukkit:** `world=<loaded-world> pack=<dimension> confirm=true` (`pack` alias `dimension`, `confirm` alias `c`) | Stage an installed pack for a production Iris world and restart the server. Retains generation history and existing chunks |
| `status` | `s` | `[pack]` on both platforms. Empty (or `*` on Bukkit) reports every pack | Startup-published validation status, including persisted unchanged results |
| `compat` | `cp` | `[pack]` on both platforms. Empty (or `*` on Bukkit) reports every pack | List pack content that does not exist on the running Minecraft version, and what the gate did about it. Reads the published validation report and does not reload the pack |

Every `/iris pack` subcommand shares one permission gate: `iris.all` on Bukkit, gamemaster level 2 on the mod loaders.

To pack a dimension into one file, export it from Iris Studio. See [Check and export](/iris/studio/45-check-export) and [25 - Pack Management](/iris/25-pack-management).

---

## Structure: `/iris structure` (`struct`, `str`)

Bukkit `dimension` parameters all carry the alias `dim`.

| Command | Aliases | Platforms | Params | Description |
|---------|---------|-----------|--------|-------------|
| `list` | `ls` | Both | **Bukkit:** `<dimension>`. **Modded:** current engine pack | Write `structure-index.json` |
| `info` | | Both | **Bukkit:** `<dimension> <structure>`. **Modded:** `<key>` | Show how many pieces a structure has and how large it is |
| `place` | `p` | Both | **Bukkit:** `<dimension> <structure>`, player origin. **Modded:** `<key>` | Assemble and place at the player. Bukkit reports the exact changed-block count and rejects air-only or already-identical no-op results |
| `verify` | `locateall` | Both | **Bukkit:** `<dimension> [radius=48]`, clamped to `1..1000`. **Modded:** `[key]` | Native/Iris structure reachability report |

See [18 - Structures Overview](/iris/18-structures-overview), [21c - Generated Structures](/iris/21c-generated-structures) and [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks).

---

## Datapack (modded-only group): `/iris datapack` (`datapacks`, `dp`)

| Command | Params | Description |
|---------|--------|-------------|
| `status` | — | Check the dimension types of Iris dimensions against the heights of their packs |
| `install` | — | Install the datapack with the dimension types of the loaded Iris dimensions |

Datapacks from other authors go into the `datapacks` folder of the main world and load after a restart. See [48a - Add Datapacks](/iris/48a-add-datapacks).

---

## World (modded-only group): `/iris world` (`w`)

Bukkit uses root `create` / `loadWorld` / `unloadWorld` / `remove` / `evacuate` instead. `[seed]` accepts a number or the literal `random`. Blank means `1337`.

| Command | Aliases | Params | Description |
|---------|---------|--------|-------------|
| `enable` | `create` | `<dimension> <pack\|pack:dimensionKey> [seed\|random]` | Create/inject a persistent Iris dimension. Refuses if the pack is missing |
| `update` | | `<dimension> <pack\|pack:dimensionKey>` | Stage a pack update for an existing dimension. Restart to apply it |
| `replace-overworld` | | `<pack\|pack:dimensionKey> [seed\|random]` | Inject primary world routing |
| `mainworld` | | `<pack\|pack:dimensionKey\|off> [seed\|random]` | Configure the main-world preset in `modded.json` |
| `disable` | | `<dimension>` | Evacuate and unload. Keep disk data |
| `delete` | `remove`, `rm` | `<dimension>` | Disable and wipe chunk/mantle data |
| `list` | `ls` | — | List loaded Iris dimensions |
| `status` | | — | Loaded dimensions plus primary world config |

---

## Platform gap summary

| Feature | Bukkit | Modded |
|---------|--------|--------|
| Root permission node | `iris.all` (code-gated, whole tree) | `LEVEL_GAMEMASTERS` / `LEVEL_ALL` per node |
| World lifecycle | `create`, `loadWorld`, `unloadWorld`, `remove` | `world enable/disable/delete`, `create`, `mainworld` |
| Replace a mod dimension | — | `replace <namespace:path>` |
| Turn a replacement off | — | `replace <target> off` |
| Worldgen catalog | — | `catalog` |
| Seed print | — | `/iris seed` |
| Object expand | — | `/iris object expand` |
| `object we` | yes | no |
| `studio spawn` and `studio scoreboard` | yes | — |
| Datapack status/install (dimension types) | — | yes |
| Pregen flags | `serial`, center string | `sync`, `nocache`, `at x z` |
| `pack validate` / `status` with no pack | validates/reports all packs | validates/reports all packs |
| Tree feller permission | `iris.treefeller` | `irisworldgen:treefeller` on Fabric 26.x; `irisworldgen.treefeller` on Fabric 1.20.1 and 1.21.1, Forge, and NeoForge |

---

## Related

- [03 - Configuration](/iris/03-configuration)
- [02 - Getting Started](/iris/02-getting-started)
- [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle)
- [07 - Pregeneration](/iris/07-pregeneration)
- [Iris Studio](/iris/studio)
- [21c - Generated Structures](/iris/21c-generated-structures)
- [25 - Pack Management](/iris/25-pack-management)
- [28 - Integrations](/iris/28-integrations)
- [30 - Platform Differences](/iris/30-platform-differences)
- [48 - Mod Worldgen](/iris/48-mod-worldgen)

## Shared update checks

On Bukkit-family servers, `/volmit plugins updates` checks registered Volmit plugins and displays one Director-formatted report with versions, status, and release links. Operators and holders of `volmit.update` see all registered plugins; `iris.update` (default `op`) grants access to this plugin. The same permissions control the combined join notice.

Update checks default to enabled. Set `general.updateNotifications` in `iris.json` to `false` to stop this plugin's checks and clear pending notices. Accepted configuration reloads apply the change. Checks read stable GitHub release metadata; they do not download or install plugin JARs. The shared report uses English. See [Shared GitHub release checks](/volmlib/api/github-releases).
