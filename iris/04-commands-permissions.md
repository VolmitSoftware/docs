---
title: "Commands & Permissions"
description: "Iris documentation: Commands & Permissions"
published: true
date: 2026-12-23T06:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Iris uses `/iris` (aliases `/ir`, `/irs`) on every platform. Bukkit optional arguments use `key=value`. Fabric, Forge, and NeoForge use positional arguments and literal flags. Platform gaps are marked **Bukkit-only** or **modded-only**.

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

If the pack is missing, Iris identifies the exact supported download form (`pack=overworld`, `pack=underworld`, or `link=<zip-url>`) and does not create the world. After a successful runtime pack install, `/iris create` remains locked until the requested server restart loads that pack's registry entries; it reports the restart requirement without restarting or creating a world.

### Pregenerate an area

Radius is in **blocks** and measured from the center, so `352` covers a 704x704 block square.

```
/iris pregen start radius=352 world=tutorial center=0,0 gui=false          # Bukkit
/iris pregen start 352 irisworldgen:tutorial at 0 0                 # modded
```

On Bukkit, `world` resolves from the sender's current world when omitted and is hidden from the in-game usage line, but `world=` still works. Use it from console. `center=me` uses your own position. On modded, `at` must come after the dimension, never before it. The flags `gui`, `sync`, `nocache` are literals in any order. The resumable checkpoint cache is on unless you pass `nocache`.

Confirm ordinary chunk pregeneration with `/iris pregen status`. A running job prints the target world, generated and total chunks, percent, chunks/s, ETA, elapsed time, the generation method, and a failure count. No output line for failures means nothing has failed. `/iris pregen pause` toggles. `/iris pregen stop` finishes in-flight work before cancelling. Only one job runs server-wide. Detail: [07 - Pregeneration](/iris/07-pregeneration).

### Open a studio for pack authoring

```
/iris studio open overworld seed=1337        # Bukkit
/iris studio open overworld 1337             # modded
```

A temporary Studio world opens and you enter it in spectator mode. Saving pack files updates Studio. `/iris studio close` (alias `x`) discards the world. `/iris studio vscode` prepares the VSCode workspace and opens it unless `studio.openVSCode` is false. Object Studio and Jigsaw Studio use creative mode. See [10 - Studio & VSCode Schemas](/iris/10-studio-vscode-schemas).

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
| Replace the exact vanilla Overworld and Nether with the bundled pair | **Paper-family, not Spigot:** download `overworld`, then `underworld`. Restart once so their registry data loads, stage both replacements, and restart once more | Same sequence on a dedicated server | [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle) |
| Generate an existing mod dimension with an Iris pack | Not available | `/iris replace examplemod:skylands type=skylands`, then restart | [48 - Mod Worldgen](/iris/48-mod-worldgen#replace-a-mod-dimension) |
| Create an in-game jigsaw project | `/iris jigsaw create overworld village/demo` | Not available. Author on Bukkit and copy the saved pack | [21 - Jigsaw Structures](/iris/21-jigsaw-structures) |
| Inspect an Iris jigsaw graph | `/iris structure info overworld <structure>` | `/iris structure info <structure>` while in its Iris dimension | [21 - Jigsaw Structures](/iris/21-jigsaw-structures) |
| Remove a disposable Iris world | Evacuate players, `/iris unloadWorld <world>`, then `/iris remove <world>` | `/iris world delete <dimension>` | [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle) |

## Syntax

### Bukkit

- Root: `/iris`, `/ir`, or `/irs`. See the reference tables for exact subcommand names.
- Tab completion and help render every configurable value as its canonical `key=value`, including required values and contextual overrides. Required values also accept their bare positional form. Optional and contextual values do not. `/iris pregen start 500 true` is a parse error. Write `/iris pregen start radius=500 gui=true`.
- A blank default means the parameter is required.
- Names and aliases match case-insensitively. For invalid arguments, the usage line shows parameter names and fixed choices. For example, `/iris pack cleanup pack=overworld mode=preview` accepts `preview` or `apply` for `mode`.
- **Contextual** parameters (world, dimension, pack, location, generator, template on many nodes) default to the sender's current world or look target. Help and tab completion show which values you can override with `key=value`.

### Modded

- Same root and aliases.
- Arguments are ordered literals and typed arguments. A few commands, such as `download`, `replace`, and `ingest mods`, also take `key=value` options. `datapack export` takes the same `key=value` options as on Bukkit.
- `/iris` and `/iris help [section]` open command help.
- Flags are literals where used (pregen `gui`, `sync`, `nocache`. Download `force`).

## Permissions

### Bukkit

| Permission | Default | Gate |
|------------|---------|------|
| `iris.all` | `op` | Use Iris administration commands, change the server language, and run `/iris language update` |
| `volmit.language.admin` | `op` | Change language defaults across enabled Volmit plugins and run `/iris language update` |
| `iris.debugdump` | `op` | Save and optionally upload diagnostic reports |
| `iris.update` | `op` | Receive Iris update notices and see Iris in `/volmit plugins updates`. See [Update notifications](/volmlib/api/github-releases) |
| `iris.language.self` | `true` | Choose or reset your Iris language; also requires `volmit.language.self` |
| `volmit.language.self` | `true` | Shared requirement for personal language selection |
| `iris.treefeller` | `op` | Use survival tree felling; also requires `treeFeller.enabled` |

`iris.all` grants the administration command tree except `debug dump`, which checks `iris.debugdump` independently. Personal language selection checks both language permissions independently. Custom-biome restart warnings notify operators and players with this permission.

### Modded

| Gate | Level | Applies to |
|------|-----------------|------------|
| Gamemaster | `Commands.LEVEL_GAMEMASTERS` (2) | Everything that mutates: create/world, studio, object tools, pregen, download, debug, reload, `language update`, evacuate, teleport, seed, edit, find/goto, structure, datapack, pack, accesslist. Also `catalog` and `ingest` |
| Read-only | `Commands.LEVEL_ALL` (0) | `help`, `version`, `info` (seed field omitted unless gamemaster), `worlds`, `height`, `metrics`, and the entire `what` subtree |

Anyone can open `/iris` help. Commands that change state require gamemaster level 2.

Tree feller defaults to gamemaster level. Fabric 26.1.2, 26.2, 26.3 and 26.4.1 use `irisworldgen:treefeller`; Fabric 1.21.1 uses the bundled Fabric Permissions API with `irisworldgen.treefeller`. Forge and NeoForge also use `irisworldgen.treefeller`.

---

## Root: `/iris`

Use the Bukkit command names shown below.

| Command | Aliases | Platforms | Params (Bukkit-style) | Description |
|---------|---------|-----------|------------------------|-------------|
| (empty) / help | | Both | `[section]` (modded) | Open help. Modded supports a section path and page number |
| `debug info` | | **Bukkit-only** | — | Show the running jar, Iris and VolmLib revisions, changed diagnostic settings, pack results, JVM resources and planned pregeneration workers |
| `debug dump` | | **Bukkit-only** | `[upload=true]` | Save a support report. Use `/iris debug dump upload=false` to keep it local. Requires `iris.debugdump` |
| `metrics` | `measure` | Both | — | Show generation timings for the current Iris world. Bukkit also shows the world name and its most recent loaded chunk count |
| `debug version` | | **Bukkit-only** | — | Print `Iris v<version>`; `/iris version` is hidden from help |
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
| `download` | `dl` | Both | Exactly one of `pack=overworld`, `pack=underworld`, or `link=<http(s)-zip-url>`, plus optional `overwrite=false` | Install the latest stable built-in release or a direct ZIP. `overwrite=true` replaces the installed authoring pack and retains its backup. Close Studio first and restart after installation |
| `reload` | | Both | — | Reload `iris.json` and locale. Modded also schedules forced datapack regeneration |
| `catalog` | | **Modded** | `[namespace\|refresh]` | List the worldgen content of loaded mods, show one namespace, or capture the catalog again. See [48 - Mod Worldgen](/iris/48-mod-worldgen) |
| `ingest` | | **Modded** | see Ingest | Build an Iris pack that adopts mod worldgen |
| `seed` | | **Modded** | — | Print world and engine seeds |
| `wand` | | **Modded** root (+ `object`) | — | Give object wand |
| `dust` | `d` | **Modded** root (+ `object`) | — | Give reveal dust |
| `find` | `goto` | Both | see Find | Locate biome/region/object/structure/POI or a river, pond or lake |
| `what` | | Both | see What | Inspect context |
| `edit` | | Both | see Edit | Open pack JSON in the desktop editor |
| `pregen` | `pregenerate` | Both | see Pregen | Pregeneration control |
| `developer regen` | `dev regen`, `developer rg` | **Bukkit** | `[radius=5]`, chunk radius `0..64` | Same operation as `studio regen` |
| `regen` | `rg` | **Modded** | `[radius=0]`, chunk radius `0..64` | Same operation as `studio regen`. Defaults to the current chunk |
| `object` | `o` | Both | see Object | Object tools |
| `studio` | `std`, `s` | Both | see Studio | Studio / pack authoring |
| `jigsaw` | `jig`, `jgs` | **Bukkit** | see Jigsaw | Planar and spatial Jigsaw Studio |
| `pack` | `pk` | Both | see Pack | Validate/package/cleanup/restore/status/compat |
| `structure` | `struct`, `str` | Both | see Structure | Structure index/import/place |
| `datapack` | `datapacks`, `dp` | Both | see Datapack | Datapack helpers |
| `world` | `w` | **Modded** | see World | Runtime dimension enable/disable |

Only one pack download can run at a time. Wait for it to finish before starting another. Progress appears in chat or the console.

The supported exact bundled-pair sequence is `/iris download pack=overworld`, wait for success, then `/iris download pack=underworld` and wait again. The built-in packs declare no external datapack imports. Restart once so Minecraft loads their dimension types and custom biomes. Then run `/iris replace minecraft:overworld type=overworld seed=<overworld-seed>` and `/iris replace minecraft:the_nether type=underworld seed=<nether-seed>`. Restart once more to apply both replacements. Omit either seed argument when that slot should retain its existing saved seed. Custom packs that declare `datapackImports` must complete the installation and registry-loading workflow in [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks) before staging.

---

On Paper-family servers, `/iris replace` is deliberately restart-only. Spigot does not support replacement. Spigot still supports ordinary `/iris create` for new managed `iris:*` worlds. The exact replacement target dimension folder must already exist.

Replacement staging reports its start, current phase, and elapsed time in chat or the console. It repeats the current phase every ten seconds during longer work. Pack copying and validation can take time on hosted storage. Wait for the staged-success message before restarting. Additional lifecycle commands report busy while staging is active.

Accepted canonical targets are a safe `iris:*` key or exactly `minecraft:overworld`, `minecraft:the_nether`, or `minecraft:the_end`. Friendly and configured Bukkit world-name aliases resolve to those keys. Other bare names resolve to `iris:*`. Other `minecraft:*` and foreign namespaces are rejected.

Replacement takes effect after a restart and keeps the previous dimension folder as a rollback backup. Omit `seed` to keep the world's saved seed, or provide a signed 64-bit integer for the replacement.

On dedicated Fabric, Forge, and NeoForge servers, `/iris replace` takes the same arguments and target names. An Iris world is `irisworldgen:<name>`, `iris:<name>`, or a bare name. Any other loaded dimension is accepted by its full `namespace:path` when the server creates it from a level stem; dimensions a mod creates in code at startup are refused. The restart moves the target's terrain to `config/irisworldgen/replacement-recovery-<id>/` and regenerates it under the same key. Seed `-9223372036854775808` is reserved there. `/iris replace <target> off` is modded-only. See [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle#replace-on-fabric-forge-and-neoforge).

Multiple distinct slots may be staged with independent seeds before one restart. Replacing both exact Overworld and Nether slots preserves vanilla portal routing between those canonical identities. Replacing an arbitrary `iris:*` world does not add it to that route. Replacing `minecraft:overworld` makes Iris the current main-world generator without changing `level-name`.

---

## Developer commands on Bukkit

`/iris developer` also accepts `/iris dev`. Use `/iris developer engine-status` to inspect loaded engines and tectonic plates.

| Command | Other spellings | Purpose |
|---|---|---|
| `engine-status` | `enginestatus` | Show engine and cache statistics, the total loaded chunks across Iris worlds and each world’s count from the same sample |
| `pack-benchmark` | `packbenchmark` | Measure pack generation speed |
| `gen-hash` | `genhash` | Hash generated chunks in a fixed area |
| `golden-hash` | `goldenhash`, `gold` | Capture or verify a reference hash. Use a disposable world because this can delete the mantle |
| `mca` | | Pass the folder containing `region` to count saved chunks. For example, use `/iris developer mca world=world/dimensions/minecraft/overworld` on Paper 26.4.1. Iris reports an error if a region index is invalid |

Both hash commands use `center-x` and `center-z` in chunk coordinates. `gen-hash` also accepts `centerX` and `centerZ`.

## Find: `/iris find` (`goto`)

**Origin:** player (Bukkit). **Modded:** gamemaster gate.

| Command | Params | Description |
|---------|--------|-------------|
| `biome` | **Bukkit:** `<biome> [teleport=true]`. **Modded:** `<key>` | Find a surface biome. Bukkit also accepts exact underground keys for existing commands |
| `cave` | **Bukkit** `<name> [teleport=true] [type=auto] [radius=32768]` | Find an underground biome, feature, family or named design |
| `region` | **Bukkit:** `<region> [teleport=true]`. **Modded:** `<key>` | Find an Iris region |
| `object` | **Bukkit:** `<object> [teleport=true]`. **Modded:** `<key>` | Find an object placement (Bukkit may teleport to the object studio first) |
| `river` | **Bukkit:** `type=<type> [teleport=true]`. **Modded:** `<type>` | Find water. `type` is `stream`, `river`, `major_river`, `cascade`, `waterfall`, `mouth`, `pond`, `lake`, `dam`, `sea_inlet`, `grotto`, `sinking_river` or `cave_pool`; `cave_pool` searches generated chunks only. Modded always teleports. See [36c - Water Inspection](/iris/36c-river-inspection) |
| `structure` | **Bukkit:** `<structure>`. **Modded:** `<key>` | Find a vanilla/datapack/Iris structure and teleport to it |
| `poi` | **Bukkit:** `<type> [teleport=true]`. **Modded:** `<type>` | Find a supported point of interest |
| `unregistered` | — | Print structures excluded from goto completion, and the rejection reasons, to console |

`find structure` takes you to the nearest match. For structures placed by the pack it looks within 1,024 chunks of you and answers after two minutes at the latest, with the nearest one found by then or with a message that it found none. For the others it uses Minecraft's own search. The structures of the built-in Overworld are listed in [46 - Overworld Structures](/iris/46-overworld-structures).

`find river` searches 7,168 blocks around the player, merging the water recorded in generated chunks with the water planned for ungenerated terrain for every type but `cave_pool`, which is found in generated chunks only. Each player has one search at a time, and a new one replaces the running one. A search stops after 30 seconds and reports the nearest water found by then without teleporting. A type the dimension cannot form is answered at once with the setting that turns it off ([36c - Water Inspection](/iris/36c-river-inspection)). An unknown type is rejected with the accepted keys, and a planning failure is reported as an error rather than "not found". On Bukkit, a water teleport stays tied to the world where the search started; changing worlds cancels it. Destination chunks load asynchronously, and the success message appears only after the teleport succeeds. A rejected or failed teleport reports failure.

---

On Bukkit, use `/iris goto biome ice-spikes` for the surface and `/iris goto cave ice-caves` underground. Press Tab after `cave` for the active pack’s names. A short name can match a biome and a feature. Iris searches those sources together and uses the first usable result. A named shape or noise profile with the same name is available by its full path or with `type=design`.

| Command | Search |
|---|---|
| `/iris goto cave sulfur` | Sulfur caves and authored chambers using that biome |
| `/iris goto cave ice-caves-hollows type=biome` | The cave environment identified by the biome key |
| `/iris goto cave stone-river type=feature` | A particular feature ID. A family such as `gallery` also works |
| `/iris goto cave ice-caves type=design` | The named design. Use a full path such as `shapes/frozen/ice-caves` if the short name is ambiguous |
| `/iris goto cave forest-of-ice radius=8192 teleport=false` | Print coordinates within the requested search range |

Radius accepts 0 to 32768 blocks. Feature searches measure distance to the room anchor in three dimensions. Biome and design searches use horizontal distance. Design searches sample the active pack and can skip closer caves. Feature searches honor retained room definitions. A teleport checks for two air blocks above a safe floor and can load the destination chunk. Starting another cave search replaces your previous search. See [Authored Subterrain Features](/iris/15b-subterrain-features).

## What: `/iris what`

**Bukkit origin:** player only, and there is no bare or `here` form. On modded the whole subtree is `LEVEL_ALL`, so any player can use it.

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

## Edit: `/iris edit`

**Bukkit origin:** player. Opens pack JSON in the desktop editor. The same tree is also mounted at `/iris studio edit …` on Bukkit.

Stand in the active Studio world and run `/iris edit biome`, `/iris edit region`, or `/iris edit dimension` to select the resource at your position. Iris prints the selected key even when the server has no desktop. Use `/iris edit biome biome=starter` to choose a different biome in the project.

| Command | Aliases | Params | Description |
|---------|---------|--------|-------------|
| `biome` | `b` | **Bukkit:** `[biome=<key>]`. **Modded:** `[key]` | Open biome JSON (modded: omit the key for the current biome) |
| `region` | `r` | **Bukkit:** `[region=<key>]`. **Modded:** `[key]` | Open region JSON |
| `dimension` | `d` | **Bukkit:** `[dimension=<key>]`. **Modded:** — | Open dimension JSON (modded: current pack) |

---

## Pregen: `/iris pregen` (`pregenerate`)

| Command | Aliases | Params | Description |
|---------|---------|--------|-------------|
| `start` | | **Bukkit:** `<radius=…> [world=…] [center=0,0] [gui=true] [serial=false]` (`radius` alias `size`, `center` alias `middle`, `me` for the player position. `world` is a contextual keyed override). **Modded:** `<radius> [dimension] [at <x> <z>] [gui] [sync] [nocache]`, radius `1..100000` | Start pregen. Radius is in **blocks**, and every `center ± radius` edge must remain within ±29,999,984. The resumable checkpoint cache is on by default on modded unless `nocache` |
| `stop` | `x` | — | Stop the active pregen after in-flight work closes |
| `pause` | `resume` | — | Toggle pause/resume |
| `status` | | — | Progress, chunks/s, ETA, elapsed, method, failures |

**Bukkit:** `serial=true` requires a Paper-compatible server (strict serial chunk generation) and is rejected elsewhere. **Modded:** `sync` is the serial-like flag. `gui` requests the platform's available pregeneration status UI.

See [07 - Pregeneration](/iris/07-pregeneration).

---

## Object: `/iris object` (`o`)

**Bukkit:** group origin is player. Root `wand`/`dust` also exist on modded.

| Command | Aliases | Platforms | Params | Description |
|---------|---------|-----------|--------|-------------|
| `wand` | | Both | — | Give the Iris object wand |
| `dust` | `d` | Both | — | Give reveal dust |
| `save` | | Both | **Bukkit:** `<name> [overwrite=false] [legacy=true]` (`overwrite` alias `force`. A contextual `dimension` is resolved from your world, or passed as `dimension=`). **Modded:** `[overwrite] <name>` | Save the wand selection as `.iob`. Bukkit shows scan/write progress as a large title plus labeled bottom action-bar meter, never a boss bar |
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
| `plausibilize` | | Both | **Bukkit:** `<target> [dryrun=false] [reach=12]`. `target` accepts a key or a `prefix/`. **Modded:** greedy `<args>` parsed as `key [dryrun] [reach]`, same defaults | Grow branches so leaves survive vanilla decay |
| `undo` | `u` | Both | `[amount=1]` | Undo pastes |
| `we` | | **Bukkit**. Stub on modded | — | Wand plus import of the WorldEdit selection |
| `studio` | | **Bukkit**. Stub on modded | `[dimension] [seed=1337]` | Object studio grid world |
| `convert` | | **Bukkit**. Stub on modded | — | Convert `convert/` folder `.schem` to `.iob` |

---

## Studio: `/iris studio` (`std`, `s`)

| Command | Aliases | Platforms | Params | Description |
|---------|---------|-----------|--------|-------------|
| `open` | `o` | Both | **Bukkit:** `<dimension> [seed=1337] [force=false]` (`dimension` alias `dim`, `seed` alias `s`, `force` alias `f`). **Modded:** `<pack> [seed]` | Open a temporary studio dimension. Bukkit refuses while a downloaded pack still requires a registry restart. `force=true` deliberately attempts the currently loaded registry state without installing datapacks or restarting, but never bypasses broken-pack validation. The session owner can replace an active Jigsaw Studio after it saves and finishes pending edits |
| `close` | `x` | Both | — | Close the studio and discard the world. Bukkit requires `/iris jigsaw close` for an active Jigsaw Studio |
| `hotload` | `refresh` | Both | — | Read the open Studio pack again and report completion, failure or pending biome registrations. Accepted changes apply to new terrain |
| `regen` | `rg` | Both | **Bukkit** `[radius=5]`. **Modded** `[radius]` defaults to 5. Range 0–64 chunks | Player only. Rebuild existing chunks in a square in the current Iris world. **Replaces builds and removes non-player entities**, including outside Studio |
| `regen-stop` | | Both | — | Player only. Stop the current world's job after any write in progress. Completed changes remain |
| `tpstudio` | `stp` | Both | — | Teleport into the open Studio |
| `status` | | **Modded** | — | Show open Studio dimensions, packs and pending biome registrations |
| `create` | `+` | Both | **Bukkit:** `[name=studio] [template]`. **Modded:** `[name] [template=example]` | Create a pack project |
| `package` | `pkg` | **Modded** | `[pack]` | Zip and package a pack. On Bukkit this node lives under `/iris pack pkg` instead |
| `version` | | Both | **Bukkit:** `[dimension=default]`. **Modded:** `[pack]` | Pack version |
| `regions` | | Both | **Bukkit:** `[radius=500]`, player origin. **Modded:** `[radius]`, default 500 | Sample the active generator at chunk centers in a square twice the radius on each side. This includes unexplored terrain and ignores saved chunk counts. Weighted lists report weight, noise band and sampled percentage |
| `editor` | | **Bukkit** | `[pack=overworld] [stop=false] [apply=false] [pregen=false] [launch=manual]` | Pair one installed authoring pack with the [standalone editor](/iris/10-studio-vscode-schemas#pair-a-local-server). Use the local console or a player with `iris.all`. `pregen=true` allows pausing and cancelling pregeneration. The local console can grant `apply=true` for reviewed changes and request `launch=web` or `launch=desktop` on the host. The default `manual` leaves the editor closed. `stop=true` closes the link |
| `ui` | `map`, `render` | Both | Bukkit uses the current Iris world or `world=<name>`. Modded uses the current dimension. | Open or focus the desktop Studio window for this world |
| `vscode` | `vsc` | Both | **Bukkit:** `[dimension=default]`. **Modded:** `[pack]` | Generate and open the code workspace |
| `update` | | Both | same pack argument as `vscode` | Regenerate the workspace only |
| `importvanilla` | `importv`, `iv` | **Bukkit**. Stub on modded | `<dimension> [variants=3] [structures=true]` | Import vanilla trees/objects/structures into a pack |
| `scoreboard` | `board`, `sidebar`, `sb` | **Bukkit** | — | Toggle the studio debug scoreboard; supported clients hide the numeric score column |
| `loot` | | **Bukkit**. Stub on modded | `[fast=false] [add=true]` | Simulate chest loot in a GUI |
| `spawn` | `summon` | **Bukkit**. Stub on modded | `<entity> <location>` (`location` is contextual) | Spawn an Iris entity |
| `objects` | `find-objects` | **Bukkit**. Stub on modded | — | IGenData chunk report for nearby chunks |

Use `/iris studio ui` or `/iris std ui` on a graphical server host with `gui.useServerLaunchedGuis` enabled. Choose maps, generators, inspectors and pregeneration in the sidebar. The direct shortcuts `noise` (`nmap`) with optional generator and seed, and `imagemap` (`imap`) open their respective views.

See [10 - Studio & VSCode Schemas](/iris/10-studio-vscode-schemas).

---

## Jigsaw: `/iris jigsaw` (`jig`, `jgs`)

**Bukkit-only. Player origin.** This opens a transient Jigsaw Studio through the same single active Studio lifecycle. Saved Iris jigsaw resources run through the shared core on every platform, but Fabric/Forge/NeoForge do not register this authoring command tree.

`open` accepts an Iris structure key such as `minecraft_ancient_city`. `convert` accepts a live namespaced registry key such as `minecraft:ancient_city` and writes a separate add-only Iris graph. Existing unowned or managed Iris graphs go through `adopt inspect` and `adopt apply`. Opening requires a pack with no blocking validation errors.

| Command | Params | Description |
|---|---|---|
| `create` | `<dimension> <key> [mode=planar] [compatibility=iris] [width=15] [height=15] [depth=15] [seed=1337]` | Create and open a new project. `key` aliases `structure` and `name`. `mode` completes `planar`/`spatial`, compatibility completes `iris`/`vanilla`. Planar X/Z `3..128`, spatial X/Z `1..128`, Y `1..192`, volume `<=2,097,152` |
| `convert` | `<dimension> <source> [target=auto] [seed=1337]` | Add-only conversion of one live namespaced vanilla/datapack jigsaw into an owned Iris graph, then open it. The source uses `namespace:path`; the target is an unused Iris path. Aliases `import`, `import-vanilla` |
| `adopt inspect` | `<dimension> <source> [target=auto] [strategy=auto]` | Inspect an existing project and return an `IN_PLACE`, `CLONE_REQUIRED`, or `BLOCKED` adoption plan. Strategy completes `auto`, `in-place`, `clone` |
| `adopt apply` | `<planId>` | Apply your unexpired adoption plan and open the target at seed `1337`. An active or opening Jigsaw Studio is rejected |
| `open` | `<dimension> <key> [seed=1337]` | Open an existing Iris graph in compact workcells. Use the key from `structures/<key>.json`. Aliases `edit`, `reopen`. Existing Iris structure keys tab-complete. The session owner can reopen the project after pending edits are saved |
| `close` | `[discard=false]` | Close Studio. Refuse active autosave/load/graph work or a pending dirty capture unless deliberately discarded |
| `status` | — | Show project/workcell state and the current automatic seed-`1337` evaluation, theme, piece count, and diagnostic |
| `menu` | — | Open the six-row controls also opened by the generated chest or three sneaks within 1.5 seconds |
| `select` | — | Select the workcell containing the player |
| `goto` | `<bay>` | Select and teleport above a stable workcell ID. Alias `teleport` |
| `particles` | `<visible>` | Toggle player-local workcell-bound, connector, and temporary assembly-preview particle trails |
| `save` | `[bay=selected]` | Flush the selected dirty workcell's automatic capture now. Normal block and container updates already autosave |
| `connector channel` | `<channel\|none>` | Look at a visible saved marker in the active owned workcell within 8 blocks and set or clear its Iris-only channel |
| `bounds` | `<width> <height> <depth>` | Set the selected workcell capacity without resizing any variant object. Every existing variant must fit, and the compact Studio layout regenerates in place. Aliases `cell`, `resize` |
| `workcell capacity` | `<width> <height> <depth>` | Explicit nested form of `bounds` (group alias `cell`). Planar capacities are per canonical archetype and spatial capacity is the shared envelope for its one-row variant cells |
| `workcell label` | `<displayName>` | Set the selected planar or spatial workcell's author label. Quote spaces. Solver identity remains canonical |
| `workcell label-reset` | — | Reset the selected workcell to its canonical solver label. Alias `reset-label` |
| `pool create` | `<poolKey> [fallbackPoolKey=none]` | Atomically create an empty owned pool, optionally using an existing owned direct fallback |
| `piece create` | `<poolKey> <pieceKey> [weight=1]` | Create and load an owned variant. Planar derives connectors from the contextual canonical workcell |
| `piece add` | `<poolKey> <pieceKey> [weight=1]` | Re-add and load an existing piece/object already owned by this project |
| `piece remove` | `<poolKey>` | Remove the active variant from a pool without deleting its owned resources |
| `piece rotatable` | `<rotatable>` | Persist cardinal rotation for the active variant. Portable sessions reject `false` |
| `piece expand` | — | Resize the active planar or spatial owned variant exactly to workcell capacity. Planar canonical sockets move to the new faces |
| `variant weight` | `<poolKey> <weight>` | Set the active variant's positive weight in an owned pool |
| `variant resize` | `<width> <height> <depth>` | Resize only the active owned variant within its workcell capacity. Safe shrink rejects cropped content and the active cell reloads in place |
| `variant label` | `<displayName>` | Set the active variant's author label. Quote spaces |
| `variant label-reset` | — | Reset the active variant to its resource-key fallback. Alias `reset-label` |
| `variant duplicate` | — | Copy the active variant's object, metadata, and exact pool memberships into one new variant in this workcell |
| `variant duplicate-family` | `[themeKey=next]` | Atomically clone every enabled workcell's active owned variant into one coherent Iris family and load the whole family. Alias `family` |
| `rules limits` | `<maxDepth> <maxSizeChunks>` | Set depth `1..30` and radius `1..32` (group alias `rule`). `VANILLA_PORTABLE` is restricted to `<=20` and `<=8` |
| `rules fallback` | `<poolKey> <fallbackPoolKey>` | Set or clear one owned pool's direct fallback after compiling the complete graph. Pass `none` to clear. Unlike `pool create`, this argument is required |
| `preview goto` | — | Teleport above the permanent seed-`1337` block preview. Alias `teleport` |
| `preview assemble` | `[seed=1337]` | Compute a deterministic read-only assembly at the player. Report its complete piece count. Show in-range bounds as purple particle boxes for 10 seconds within the shared particle budget. Places no blocks |
| `export` | `[namespace=iris] [output=jigsaw-export] [format=zip] [replace=false]` | Start a background strict Minecraft 26.2 vanilla datapack export as one direct artifact under the Studio packs `exports/` folder |
| `delete` | `[confirm=false]` | With `confirm=true`, close Studio and delete the complete owned project after checking its references. Alias `remove` |

There is no Jigsaw Studio undo command, adoption rollback command, or mod-loader authoring command. **Undo Last Autosave** in Workcell Settings restores the newest of five previous saved graph iterations retained in one `.iris/jigsaw-history/key-<sha256>.json` file. **Reset Connector Blocks** restores the selected workcell's saved connector blocks and clears jigsaw markers that were never saved, without replacing its other edited blocks. The Toolbox **Connector Tool** places, moves, and removes connectors directly, and the floor under each workcell maps its saved connectors.

Planar Studio always has six independently capacitated/enabled canonical workcells. Spatial Studio places every variant in a dedicated one-row cell. A new project seeds seven 15×15×15 variants with 0 through 6 cumulative face-center connectors. All cells retain one clear block of separation and use physical white-concrete edge cages with player-local particle trails inside them. Jigsaw Studio spawns no display entities for workcell bounds. Every variant retains its own exact dimensions and optional display label. Workcell and variant rename tools are renamed in an anvil, right-clicked to apply, and sneak-right-clicked to reset. A catalog may contain at most 512 variants. Natural creature spawning is disabled in the transient Studio world.

The seed-`1337` assembly is evaluated automatically and rendered as a permanent protected block preview. Spatial previews form an elevated connected assembly. `preview assemble` remains the separate temporary arbitrary-seed particle diagnostic. See [21 - Jigsaw Structures](/iris/21-jigsaw-structures) for GUI/toolbox controls, whole-assembly theme chances, independent pool-entry chances, rules/caps, markers, ownership, placement, and export.

Only one player can own the active Jigsaw Studio session. Other players cannot edit its workcells or preview. Block and inventory edits autosave after two seconds without changes; duplication waits for pending saves. Use the toolbox items provided by Studio.

---

## Pack: `/iris pack` (`pk`)

| Command | Aliases | Params | Description |
|---------|---------|--------|-------------|
| `validate` | `v` | `[pack]` on both platforms. Empty (or `*` on Bukkit) validates every pack | Validate pack(s) and publish results |
| `update-world` | | **Bukkit:** `world=<loaded-world> pack=<dimension> confirm=true` (`pack` alias `dimension`, `confirm` alias `c`) | Stage an installed pack for a production Iris world and request a restart. Retains generation history and existing chunks |
| `pkg` | `package` | **Bukkit-only:** `[dimension=default] [obfuscate=false] [minify=true]` (`dimension` alias `dim`, contextual) | Zip and package a validated dimension. The command name is `pkg`; `package` is the alias. On mod loaders the same node lives under `/iris studio package` |
| `cleanup` | `c` | **Bukkit:** `<pack> [mode=preview]`. **Modded:** `<pack> [apply]` | Preview or quarantine unused resources |
| `restore` | `r` | same pattern as `cleanup` | Preview or restore the latest quarantine |
| `status` | `s` | `[pack]` on both platforms. Empty (or `*` on Bukkit) reports every pack | Startup-published validation status, including persisted unchanged results |
| `compat` | `cp` | `[pack]` on both platforms. Empty (or `*` on Bukkit) reports every pack | List pack content that does not exist on the running Minecraft version, and what the gate did about it. Reads the published validation report and does not reload the pack |

Every `/iris pack` subcommand shares one permission gate: `iris.all` on Bukkit, gamemaster level 2 on the mod loaders. `compat` is no exception.

See [25 - Pack Management](/iris/25-pack-management).

---

## Structure: `/iris structure` (`struct`, `str`)

Bukkit `dimension` parameters all carry the alias `dim`.

| Command | Aliases | Platforms | Params | Description |
|---------|---------|-----------|--------|-------------|
| `list` | `ls` | Both | **Bukkit:** `<dimension>`. **Modded:** current engine pack | Write `structure-index.json` |
| `info` | | Both | **Bukkit:** `<dimension> <structure>`. **Modded:** `<key>` | Resolve jigsaw graph bounds |
| `place` | `p` | Both | **Bukkit:** `<dimension> <structure>`, player origin. **Modded:** `<key>` | Assemble and place at the player. Bukkit reports the exact changed-block count and rejects air-only or already-identical no-op results |
| `import` | `import-all`, `reimport`, `imp`, `all` | **Bukkit**. Stub on modded | `<dimension>` | Import all vanilla/datapack structures as editable Iris resources (overwrites) |
| `capture` | `cap` | **Bukkit**. Stub on modded | `<dimension>` | Capture code-only structures via a scratch world |
| `verify` | `locateall` | Both | **Bukkit:** `<dimension> [radius=48]`, clamped to `1..1000`. **Modded:** `[key]` | Native/Iris structure reachability report |

See [18 - Structures Overview](/iris/18-structures-overview), [21 - Jigsaw Structures](/iris/21-jigsaw-structures), [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks).

---

## Datapack: `/iris datapack` (`datapacks`, `dp`)

| Command | Aliases | Platforms | Params | Description |
|---------|---------|-----------|--------|-------------|
| `ingest` | `pull` | **Bukkit**. Stub on modded | `[restart=false]` | Install or update dimension-owned HTTP(S)/`file:` sources and ZIPs discovered under `plugins/Iris/datapacks/imports/`. Modded operators install compatible archives in the save's `datapacks/` directory manually |
| `list` | `ls` | Both | — | **Bukkit:** configured imports plus installed. **Modded:** configured/installed world datapacks |
| `remove` | `rm` | **Bukkit**. Stub on modded | `<id>` | Remove an installed datapack by id |
| `status` | | **Modded** | — | Check Iris dimension-type overrides against pack heights |
| `install` | | **Modded** | — | Install the dimension-type override datapack for loaded Iris dimensions |
| `export` | | Both | `<dimension> [version=] [mode=overworld] [namespace=iris_export] [output=] [format=zip] [objects=true] [replace=false]` | Compile a pack dimension into a vanilla worldgen datapack for Minecraft 26.3 or later. Runs in the background |

`export` uses `key=value` options on both Bukkit and mod loaders. See [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks) and [49 - Datapack Export](/iris/49-datapack-export).

---

## Ingest (modded-only group): `/iris ingest`

| Command | Params | Description |
|---------|--------|-------------|
| `mods` | `<source> <target> [dimension=<key>] [namespaces=<a,b>] [excludeRegions=<a,b>] [replace=true]` | Copy the source pack into a new target pack and adopt the worldgen of loaded mods. Runs in the background. `replace=true` rebuilds only a pack that an earlier ingest wrote |

Options follow the two pack names in any order. Details and output: [48 - Mod Worldgen](/iris/48-mod-worldgen#build-a-pack-with-mod-ingest).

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
| Worldgen catalog and mod ingest | — | `catalog`, `ingest mods` |
| Seed print | — | `/iris seed` |
| Object expand | — | `/iris object expand` |
| Object WE / studio / convert | yes | help stubs only |
| Studio loot/spawn/objects/scoreboard/importvanilla | yes | stubs or messages |
| Jigsaw Studio create/edit/autosave/export commands and GUI | yes | no. Copy a Bukkit-authored Iris pack |
| Structure import/capture | yes | messages (run on Bukkit, copy the pack) |
| Managed datapack HTTP(S), `file:`, and drop-folder ingest/remove | yes | messages |
| Datapack status/install (dimension types) | — | yes |
| Pregen flags | `serial`, `gui`, center string | `sync`, `gui`, `nocache`, `at x z` |
| `pack validate` / `status` with no pack | validates/reports all packs | validates/reports all packs |
| Tree feller permission | `iris.treefeller` | `irisworldgen:treefeller` on Fabric 26.x; `irisworldgen.treefeller` on Fabric 1.21.1, Forge, and NeoForge |

---

## Related

- [03 - Configuration](/iris/03-configuration)
- [02 - Getting Started](/iris/02-getting-started)
- [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle)
- [07 - Pregeneration](/iris/07-pregeneration)
- [10 - Studio & VSCode Schemas](/iris/10-studio-vscode-schemas)
- [21 - Jigsaw Structures](/iris/21-jigsaw-structures)
- [25 - Pack Management](/iris/25-pack-management)
- [28 - Integrations](/iris/28-integrations)
- [30 - Platform Differences](/iris/30-platform-differences)
- [48 - Mod Worldgen](/iris/48-mod-worldgen)
- [49 - Datapack Export](/iris/49-datapack-export)

## Shared update checks

On Bukkit-family servers, `/volmit plugins updates` checks registered Volmit plugins and displays one Director-formatted report with versions, status, and release links. Operators and holders of `volmit.update` see all registered plugins; `iris.update` (default `op`) grants access to this plugin. The same permissions control the combined join notice.

Update checks default to enabled. Set `general.updateNotifications` in `iris.json` to `false` to stop this plugin's checks and clear pending notices. Accepted configuration reloads apply the change. Checks read stable GitHub release metadata; they do not download or install plugin JARs. The shared report uses English. See [Shared GitHub release checks](/volmlib/api/github-releases).
