---
title: "Pack Management"
description: "Iris documentation: Pack Management"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Test, validate, download and update an Iris pack. You edit packs in [Iris Studio](/iris/studio) or in any text editor, and look at them in the game in a [studio world](#studio-worlds).

## Pack copies

Keep these three copies separate:

- **The authoring copy**, at `packs/<key>/`. This is the copy you edit and the one `/iris create` copies from.
- **Generation snapshots**, at `<world>/iris/generation/epochs/<epoch>/pack/`. Never edit them. A production world only changes its pack when you run a world update.
- **The export**, a `<key>.iris` file that you build in [Iris Studio](/iris/studio/45-check-export#compile-an-iris-file). It is a ZIP with every folder of the pack, for distribution.

For generation snapshots, `<world>` is the dimension directory. For example, a CraftBukkit world named `world_iris_moon` with the key `iris:moon` stores its snapshots under `world_iris_moon/dimensions/iris/moon/iris/generation/`. Back up the whole world folder to keep the dimension, its history and the level data together.

Validate the authoring pack before creating or updating a world. Editing that pack does not update an existing production world automatically.

## Remove an authoring pack

No command deletes a whole pack. Close the studio world, wait for downloads to finish, then delete `packs/<key>/` from the platform's data folder. Existing production worlds keep their saved generation snapshots. Without the authoring copy you cannot create worlds or open studio worlds from that pack. To delete a world and its terrain, use the separate [world removal commands](/iris/06-worlds-lifecycle#load-unload-and-remove).

## Take a pack from workspace to release

Do this after the pack works in a studio world and before you create or update a production world.

**1. Place the authoring tree.** `packs/<key>/` must contain at least one `dimensions/*.json`. On Bukkit that is the plugin data folder `packs/`. On Fabric, Forge and NeoForge it is `config/irisworldgen/packs/`.

**2. Validate and read the result.**

```none
# Bukkit
/iris pack validate pack=<key>
/iris pack status pack=<key>

# Modded
/iris pack validate <key>
/iris pack status <key>
```

`validate` runs every check again. `status` prints the last result, which can be stale after an edit. Continue only when the pack is loadable with zero blocking errors. Read the warnings too: unresolved content keys become blocking when strict content mode is on. If the console names content that this Minecraft version does not have, run `/iris pack compat` and decide whether to accept the loss or declare a fallback before you release.

For unknown JSON fields, check the file, line and suggested spelling. Iris groups repeated reads of the same field across pack copies. A compatibility report groups affected resources by registry and key. Use `/iris pack compat pack=overworld` on Bukkit or `/iris pack compat overworld` on modded servers for the full list. In chat, select a suggested command to review it before sending.

**3. Build the file you share.** Open the pack in [Iris Studio](/iris/studio/45-check-export). **Save ZIP** gives people a pack they can edit further. **Compile .iris** in the desktop app checks the pack and puts it into one `.iris` file. Both take every file of the pack, and **Remove unused files** leaves out the ones that no dimension uses. Keep a ZIP of the full project beside the `.iris` file.

**4. Update an existing world.** Back up the complete world, including generation history, then [stage a production world update](#stage-a-production-world-update).

## Studio worlds

A studio world is a temporary world for looking at a pack while you edit it. Iris applies every saved edit to the chunks you visit next. Existing chunks keep their terrain, and Iris deletes the world when you close it.

Edit the files in Iris Studio and [connect it to the server](/iris/studio/70-connect-server), or save them in `packs/<key>/` with any text editor. A project export from [Iris Studio](/iris/studio) can include the project files for VSCode and Zed, which give you field names, descriptions and checks while you type.

You need operator access on Bukkit or gamemaster access on a mod loader. Keep the server console visible, because validation errors appear there.

### Create a pack

`/iris studio create name=mypack` on Bukkit and `/iris studio create mypack` on mod loaders write a small pack:

```none
packs/mypack/
  dimensions/mypack.json
  regions/starter.json
  biomes/starter.json
  generators/flat.json
```

The starter region uses the one `starter` biome for land, sea and shore. The biome is flat ground at Y 96 with one layer of grass blocks. [26 - Example - Minimal Dimension](/iris/26-example-minimal-dimension) shows all four files.

To start from a copy of an installed pack, such as the Overworld, open it in Iris Studio and [rename its dimension](/iris/studio/40-workspace#rename-copy-and-delete). [27 - Example - Configuring Overworld](/iris/27-example-configuring-overworld) shows the steps.

Project names are lowercase and may contain `a-z`, `0-9`, `_` and `-`, up to 64 characters. If the folder already exists, Iris changes nothing. Without a name, the pack is called `studio`. On Bukkit, Iris uses `studio2`, `studio3` and so on when that name is taken.

### Edit and test

1. **Open the pack.** `/iris studio open mypack seed=1337` on Bukkit, `/iris studio open mypack 1337` on mod loaders.
   You arrive in spectator mode near `0,0`. Keep the same seed so that you can compare the same place after each edit. You hear a quiet chime while Iris opens the world, a bell when you enter and a low bass note if opening fails. `general.commandSounds: false` turns command sounds off.
2. **Make one change**, for example the display `name` in `packs/mypack/biomes/starter.json`. Save once.
3. **Wait for the hotload result** before you save again. Spigot and Paper show `Engine Hotloaded` on the action bar and play a note. CraftBukkit shows it in chat and can take several seconds. If Iris rejects the edit, the previous version stays active.
4. **Look at fresh terrain.** Fly to chunks beyond the transition band and run `/iris what biome`.
5. **Validate.** `/iris pack validate pack=mypack` on Bukkit, `/iris pack validate mypack` on mod loaders. There must be no blocking errors.
6. **Close.** `/iris studio close` unloads and deletes the temporary world.

On a modded server, wait for the shutdown to finish before you start the server again. If a hotload cannot stop, you cannot open a studio world until the next start.

### Opening requirements

- Complete any requested restart and fix blocking validation errors first. If a pack adds or changes dimension types, custom biomes or biome tags, follow the restart prompt and run `open` again. Edits to objects and structures need no restart.
- A pack that uses blocks from a custom block plugin waits for that plugin for up to 120 seconds after the server starts. Iris then validates the pack again and continues opening. After a timeout, check the startup log of that plugin, run `/iris pack validate`, then open the studio world again.
- On Bukkit, `force=true` opens a pack whose only problem is a pending registry restart. It does not skip validation errors.
- After a server restart, `open` creates a fresh studio world from the saved pack.

### Studio settings

These settings are in `iris.json` under `studio`:

| Key | Default | Meaning |
|-----|---------|---------|
| `blendChanges` | `true` | Blends accepted pack edits beside existing chunks in Bukkit studio worlds. Set `false` to see sharp borders from the next accepted edit on. Production worlds ignore this setting, and modded studio worlds always have sharp borders |
| `previewUnregisteredBiomes` | `false` | Lets a new custom biome use its vanilla derivative during a hotload. Applies on the next pack edit. See [Preview custom biomes](#preview-custom-biomes) |
| `entitySpawning` | `true` | Turns Iris ambient spawning on in studio worlds. Production worlds ignore this setting |
| `disableTimeAndWeather` | `true` | Stops weather and the day cycle in studio worlds and sets noon where the server allows it. Night and storm spawners stay quiet until you set `false` or test in a production world |
| `autoStartDefaultStudio` | `false` | Opens a studio world for the default pack at startup |

`studio.editor` holds the address settings for [the connection to Iris Studio](/iris/studio/70-connect-server).

## Hotload rules

- Edit the server's authoring folder, `plugins/Iris/packs/<pack>` on Bukkit. Iris does not watch another checkout or the pack copy of another server. Normal editor saves, file replacements and FTP uploads count as edits. Iris ignores temporary files and `.iris` files.
- Iris applies JSON, IOB and PNG edits as soon as the studio world has finished opening. It groups related saves and skips files whose contents did not change.
- `/iris studio hotload` (or `refresh`) reloads the open pack without a file edit and reads every file again. Wait for `Studio hotloaded.` before you inspect new terrain. On Bukkit the command works from the console too. On modded servers it reloads the studio world of the player who runs it.
- Iris checks a copy of the edit and starts a generator with it before switching. If that fails, the current generator keeps running. Correct the file and save again. A newer valid save replaces an edit that is still waiting.
- Height, environment, dimension key, generated dimension type and coordinate scale cannot hotload. Close and reopen the studio world after changing them. Changed registry definitions can also need a server restart. See [11 - Dimensions](/iris/11-dimensions).
- Existing chunks keep their terrain, biome names, spawns and effects. On Bukkit, changes blend across `generator.generationTransitionWidthBlocks`, so inspect new chunks beyond that band. Fabric, Forge and NeoForge show a sharp border. Edits in `loot`, `entities`, `spawners` and `markers` leave the land as it is, so new chunks continue it without a band.
- Edits to `allObjectScaleFactor` on the dimension hotload. New object placements use the new factor. Objects that already stand keep their size, and an explicit scale on a placement overrides the factor. Structures ignore it.

> On Paper-family servers, `/tp` into new studio terrain waits for the destination chunks to load.
{.is-info}

## Preview custom biomes

When you change a custom biome that Minecraft has already loaded, the studio world keeps using the loaded definition. For example, a new tree placement can take effect while the old grass color remains visible. The restart notice names the affected biomes. Restoring the original definition clears its notice on the next accepted edit.

To preview a biome that Minecraft has not loaded yet:

1. In the `studio` section of `iris.json`, set `"previewUnregisteredBiomes": true`. Run `/iris reload` or wait for the settings change to take effect.
2. Give the biome a registered `vanillaDerivative`, such as `"minecraft:badlands"`, and save the pack. Without the setting, or with a missing or invalid derivative, the biome blocks the edit.
3. Check the substitution in the console or run `/iris studio hotload`. For example, `overworld:ash → minecraft:badlands` means that Minecraft uses the badlands definition for the preview. Look at layout and terrain now, and at final colors, sounds and registered spawns after a restart. On modded servers, `/iris studio status` lists pending definitions.
4. Restart the server. Iris writes the definitions into its startup datapack and checks what Minecraft loaded. An entry stays pending if its contents are missing or different. Open the studio world again for fresh terrain.

This setting only affects studio worlds. On Bukkit, `/iris what biome` can show the biome that Iris recorded for the current chunk.

## Regenerate nearby chunks

> Regeneration replaces builds, changes biomes and removes non-player entities. The command works in studio worlds and in regular Iris worlds. Back up any world you want to keep.
{.is-warning}

Stand in the target chunk and wait for the pack edit to finish loading. Run `/iris studio regen radius=0` on Bukkit or `/iris studio regen 0` on Fabric, Forge and NeoForge to rebuild just that chunk. A radius of 1 includes its eight neighbors. Radius is measured in chunks along each axis, from 0 to 64. Without a radius, the command rebuilds an 11 by 11 square, which is radius 5.

Iris rebuilds existing chunks with the active pack, also those that are not loaded. It skips chunks that were never generated and reports how many.

Villages, trial chambers and other Minecraft, datapack or mod structures stay where they are. Iris builds them again on the new terrain with their chests, spawners and mobs, so looted chests are full again. A structure that the pack now turns off is left out. Geodes and other features the pack imports come back in the same places.

In a world with generation history, each rebuilt chunk uses the current pack for inspection, spawns and effects. Chunks outside the selection keep their recorded version.

One job can run in a world at a time. To stop it, run `/iris studio regen-stop` in that world. A write already underway can finish. Completed chunks stay changed and waiting chunks keep their contents. If the studio world accepts a new pack during a run, Iris starts the full selection again with that pack. Stopping cancels this too.

Bukkit `/iris developer regen` and modded `/iris regen` do the same job. Their default radius is 5 on Bukkit and 0 on modded servers.

## Studio commands

The root is `/iris studio`, with the aliases `std` and `s`. Permissions and the full command tree are in [04 - Commands & Permissions](/iris/04-commands-permissions).

### Bukkit

| Subcommand | Aliases | What it does |
|------------|---------|--------------|
| `open <dimension> [seed=1337] [force=false]` | `o` | Closes any open studio world and opens the pack |
| `close` | `x` | Closes the active studio world |
| `hotload` | `refresh` | Reloads the active pack and reports the result |
| `regen [radius=5]` | `rg` | Rebuilds existing chunks around you with the active pack |
| `regen-stop` | | Stops regeneration in your current world |
| `create [name=studio]` | `+` | Writes a starter pack to `packs/<name>` |
| `editor [pack=overworld]` | | Makes a code that [connects Iris Studio](/iris/studio/70-connect-server) to the pack |
| `version [dimension=default]` | | Prints the dimension's `version` field |
| `scoreboard` | `board`, `sidebar`, `sb` | Toggles a sidebar with the region and biome under you, including cave and flooded biomes. Works in a studio world |
| `spawn <entity> [location]` | `summon` | Spawns an entity of the pack |
| `tpstudio` | `stp` | Teleports you to the entry point of the studio world |

### Fabric, Forge and NeoForge

Arguments are positional.

| Subcommand | Aliases | What it does |
|------------|---------|--------------|
| `open <pack> [seed]` | `o` | Opens the pack as a studio world. The default seed is `1337` |
| `close` | `x` | Closes the active studio world |
| `hotload` | `refresh` | Reloads the pack of your studio world |
| `regen [radius]` | `rg` | Rebuilds existing chunks around you. The default radius is 5 |
| `regen-stop` | | Stops regeneration in your current world |
| `create [name]` | `+` | Writes a starter pack to `packs/<name>`. The default name is `studio` |
| `editor [options]` | | Makes a code that [connects Iris Studio](/iris/studio/70-connect-server) to a pack |
| `version [pack]` | | Prints the dimension's `version` field |
| `status` | | Shows the open studio world and pending definitions |
| `tpstudio` | `stp` | Teleports you to the entry point of the studio world |

`spawn` needs Bukkit. On a mod loader it only says so.

### In Iris Studio

| What you want to know | Where it is |
|---|---|
| The share of each region, and the objects of an area | [World map](/iris/studio/50-maps) |
| What a chest may hold | The page of a [loot table](/iris/studio/61-entities-loot) |
| How much a noise costs | [Noise view](/iris/studio/68-noise-atlas) |
| Whether the leaves of a tree decay | [Object view and object grid](/iris/studio/54-objects) |

## Pack workspace

| Item | Rule |
|------|------|
| Packs root | Bukkit: plugin data folder `packs/`. Modded: `config/irisworldgen/packs/` |
| Visible packs | Non-hidden directories directly under the packs root |
| "Present" | Resolves inside the packs root, passes a safe-tree check (no symlinks escaping), has a real `dimensions/` directory with at least one `.json` in it. Content is never parsed, so a pack with broken JSON is still "present" and will not be re-downloaded |
| Safe key | Download destination folder names must match `[a-z0-9_-]+` |

## Download

| Command | Syntax |
|---------|--------|
| Bukkit and modded | `/iris download pack=overworld`, `/iris download pack=underworld`, `/iris download pack=end`, or `/iris download link=<http(s)-zip-url>` (alias `/iris dl`) |

| Param | Default | What it does |
|-------|---------|--------------|
| `pack` | mutually exclusive with `link` | Accepts exactly `overworld`, `underworld` or `end`. Case-insensitive |
| `link` | mutually exclusive with `pack` | Direct HTTP(S) URL whose path ends in `.zip` |
| `overwrite` | `false` | Replace an installed authoring pack and retain its previous directory in `packs/.backups/<key>-<id>/` |

`overworld`, `underworld` and `end` follow each repository's latest stable GitHub release asset, so a download gets the current release without a new Iris jar. Existing directories are left alone unless you pass `overwrite=true`.

| Pack | Source |
|------|--------|
| `overworld` | `https://github.com/IrisDimensions/overworld/releases/latest/download/overworld.zip` |
| `underworld` | `https://github.com/IrisDimensions/underworld/releases/latest/download/underworld.zip` |
| `end` | `https://github.com/IrisDimensions/end/releases/latest/download/end.zip` |

World and studio commands never download a pack for you. A GitHub branch archive works through `link=https://github.com/<owner>/<repository>/archive/refs/heads/<branch>.zip`. For a direct ZIP with multiple dimensions, Iris uses the shortest dimension key, then alphabetical order, as the destination folder.

### Update an installed pack

Close the studio world before replacing its authoring pack.

```none
/iris download pack=overworld overwrite=true
/iris download pack=underworld overwrite=true
/iris download pack=end overwrite=true
/iris download link=https://packs.example.test/custom.zip overwrite=true
```

Run one command at a time and wait until it has finished. Iris does not queue a second download. It needs a complete ZIP archive, validates the new pack before replacing the old one, and prints the path of the backup. If the replacement fails, Iris puts the old folder back. The download replaces the whole pack, so **your own edits survive only in the backup.**

After the download completes, validate with `/iris pack validate pack=<key>` on Bukkit or `/iris pack validate <key>` on modded. Existing production worlds keep their current pack until you stage a world update and restart as described below. Read [Existing worlds](#existing-worlds) before you do that.

### Startup update notices

Startup checks installed `overworld`, `underworld` and `end` packs against their latest stable GitHub releases:

```none
[Iris]: Custom Dimensions: 2
[Iris]:   overworld v4010 -> v4011 available
[Iris]:   underworld v1012
[Iris]: Update overworld: /iris download pack=overworld overwrite=true
```

These version numbers are examples. The list shows authoring pack versions, which can differ from the packs active in existing worlds. The check never downloads anything, and shows `(update check unavailable)` beside the installed version when it cannot reach GitHub. Custom packs have no release check.

Fabric, Forge, and NeoForge also send outdated-release notices to operators and the singleplayer owner, including when cheats are disabled. The notice gives the installed and latest versions, the actual `config/irisworldgen/packs/<key>/` path, and `/iris download pack=<key> overwrite=true`. Review custom edits before replacing a pack. Successful downloads refresh the notice; existing worlds retain their saved production pack. To update one, back up the complete world, run `/iris world update <dimension> <pack>` on modded, and restart the server after staging succeeds.

Modded checks run when a local or dedicated server starts, not when a client merely launches or joins a remote server. Missing or unrecognized version metadata is shown as unknown rather than claimed to be outdated. Packs and settings are never copied between remote clients and servers.

### Replacing the vanilla dimensions

This works on the Paper family and on dedicated Fabric, Forge, and NeoForge servers. Plain Spigot supports `/iris create`, but not `/iris replace`.

```none
/iris download pack=overworld
/iris download pack=underworld
/iris download pack=end
```

Restart after downloading the packs, then:

```none
/iris replace minecraft:overworld type=overworld seed=123456789
/iris replace minecraft:the_nether type=underworld seed=-987654321
/iris replace minecraft:the_end type=end seed=555
```

Restart once more after each replacement reports staged. Leave out the commands of a dimension you want to keep. Omit `seed=` to keep that slot's existing saved seed.

The built-in packs need no datapacks. If a custom pack places structures from a datapack, install that datapack first and restart. See [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks#add-a-structure-datapack).

## Validate

| Command | Syntax |
|---------|--------|
| Bukkit | `/iris pack validate [pack=<key>]` (alias `v`) |
| Modded | `/iris pack validate [<pack>]` (alias `v`) |
| Bukkit | `/iris pack status [pack=<key>]` (alias `s`) |
| Modded | `/iris pack status [<pack>]` (alias `s`) |

Omitting the pack validates every visible pack and reports how many are broken. `status` prints the last result and runs no check. A pack is loadable when it has zero blocking errors; `status` prints the blocking count and up to ten warnings plus a "more" count.

### What blocks a pack

| Check | Blocking or warning |
|-------|---------------------|
| Pack folder missing, `dimensions/` missing, or no dimension JSON in it | Blocking, stops the rest of validation |
| Dimension JSON integrity | As emitted |
| Enabled `subterrainFeatures` in an active dimension, including duplicate IDs, spacing, size, world Y bounds, `solid` and gallery `accent` materials | Blocking during live content validation. [Tectonic faults](/iris/15b-subterrain-features) require a length of at least 200 blocks. Structural blocks must be dry, full, opaque and unaffected by gravity. |
| Biome `terrain3D` profiles and `snippet/terrain-3d/` files: unknown fields, wrong types, out-of-range numbers, unknown noise styles, nesting past 32 levels, snippet references that escape the pack | Blocking. See [47 - Volumetric Terrain](/iris/47-volumetric-terrain) |
| Loot graph: every referenced loot table resolves | Blocking |
| Hydrology (`hydrology` and `hydrologyPolicy`): keys the settings do not define, at any depth, named by full JSON path | Advisory. See [36 - Hydrology](/iris/36-rivers#validation) |
| Hydrology (`hydrology` and `hydrologyPolicy`): the full settings compile, as a starting world runs it (tiers and their catchments, ranges, areas, bank bands, material palettes, fluid profiles, sea inlet and cave pool bounds, and the `fluid` of every tier, of `ponds` and of `cavePools`), plus whole-number ranges and every `hydrologyPolicy.fluid` | Blocking. See [36 - Hydrology](/iris/36-rivers#validation) |
| Object surface support | Blocking |
| `rotation` / `translate` / `scale` on surfaces that do not support them | Blocking |
| Structures. Every structure file needs a `layout` with exactly one of `town`, `compound`, `site`, `dungeon` and `assembly`. A placement on a dimension, region or biome needs either `structures` or `nativeStructures`, and an `anchor` of `SURFACE` or `HEIGHT_BAND`. A structure in `nativeStructures` must be registered on the server | Blocking. See [18 - Structures Overview](/iris/18-structures-overview#natural-placement) |
| Object doors. A file in `doors/` needs an object with the same key. Every door lies inside the box of the object, has whole numbers for its position, and doesn't overlap another door | Blocking. See [21c - Generated Structures](/iris/21c-generated-structures#object-doors) |
| Assemblies, and the `passages` and `caps` of dungeons. Every piece needs a saved object with doors, and a passage needs two. The start and every `min` must fit within `maxSizeChunks`, `count`, their `zone` and the doors that lead to them, and `max` must leave enough pieces for the `count` | Blocking. See [21c - Generated Structures](/iris/21c-generated-structures#assemblies) |
| `nativeSuppression: REPLACE_SOURCE` outside a dimension, or for an Iris structure without a valid key in `standsInFor` | Blocking |
| Spawner entries pointing at entities that exist, across `spawns` and `initialSpawns` | Blocking |
| Custom biome spawn category resolution | Blocking |
| Entries of `customDerivitives` with the same `id` and different settings or a different derivative | Advisory. See [13 - Biomes](/iris/13-biomes#custom-biomes-customderivitives) |
| Content keys and block properties | Blocking when `general.strictContentKeys` is on or `-Diris.strictContent` is set, otherwise warnings. Palette-sourced findings stay advisory either way |
| Version content compatibility | Advisory, unless the cascade reaches the dimension, which is blocking |

## Version content compatibility

Iris ships one Bukkit jar for several Minecraft versions, and pack authors build against whatever version they run. A pack that references a block, item, entity, biome, structure, enchantment or potion effect the running server does not have is gated: the content that composes the missing key is left out, everything else keeps generating, and the decisions are printed once at startup.

A missing block of Minecraft takes the whole file with it, because half a biome from a newer version is rarely what you want. A missing block of a mod or plugin only leaves the place it is in:

| Where the block is | What happens |
|--------|---------|
| A palette with other blocks | The other blocks stay |
| The only block of a layer, decorator, deposit or `edit` rule | That one entry is dropped, also when it is a [snippet](/iris/24-pack-mods-snippets) |
| A material of a [recipe](/iris/17-procedural-objects) | The recipe is excluded, and placements and structures use their other objects |
| A saved object | The placement uses its other objects |
| The only block of a file in `blocks/`, or all blocks of the dimension's `rockPalette` or `fluidPalette` | The file is excluded |

A `backup` or a `blockFallbacks` entry comes first in every case. Set one where the pack needs a block in any case, such as for a wall. An ore of a mod needs none: without the mod there is no deposit.

Compatibility checks include content supplied by installed mods. Use `/iris pack compat` to see which resources are unavailable on your server.

| Action | Meaning |
|--------|---------|
| `excluded` | The unit composes the missing content and is removed from every pool that could pick it. An excluded biome never generates, an excluded object is never placed, an excluded entity never spawns |
| `dropped` | One entry or reference is removed and its container keeps generating. A dropped biome scatter entry falls back to the derivative, a dropped loot entry leaves the rest of the table intact |
| `substituted` | A declared fallback replaced the missing key and the content still generates |

Exclusion cascades. A container that referenced an excluded unit drops the reference, and if that empties a required pool the container is excluded in turn: an object placement with no placeable object left, a structure whose layout has no usable object left, a spawner with no spawns left, a loot table with no entries left, a region whose declared land, sea, or shore pool has no compatible biomes left. Sea and shore pools that were omitted remain optional for land-only regions. **If the cascade reaches the dimension, the pack is unusable on that version.** Validation blocks it, and Iris refuses to create a world or a studio world from it.

Lists that only select blocks which already exist are never gated: `edit[].find` and `markers[].mark` on an object placement, loot `filter` lists, `blockDrops[].blocks`, and decorator whitelists and blacklists. A missing key in one of those matches nothing and is not reported.

### When a mod comes or goes later

Every world records the blocks, biomes, entities and particles that its pack names and the server lacks. When you install the mod later, these stay out of that world, so new chunks continue the land beside them. They join with the next [world update](#stage-a-production-world-update). Items, loot tables, structures, effects and [placed features](/iris/35-vanilla-passthrough#features-of-mods-and-datapacks) of the mod join new chunks at once.

A world that was made with the mod's blocks or biomes does not load without them, and the console names what is missing. Install the mod again to open the world.

### Reading the report

The validation line gives the summary. Each pack with findings then prints one block, grouped by key, with up to three resources per key and `+N more` for the rest.

Report entries identify the affected resource and JSON field. Substitutions name the replacement block. An `(incomplete: …)` result means compatibility could not be fully checked; validate again after startup.

For the full list with no per-key cap:

| Command | Syntax |
|---------|--------|
| Bukkit | `/iris pack compat [pack=<key>]` |
| Modded | `/iris pack compat [<pack>]` |

It reads the published validation report and does not reload the pack, so it is safe on a live server and works from the console. Omitting the pack (or passing `*` on Bukkit) covers every pack with a published result; a pack without one prints a hint to run `/iris pack validate` first. Compatibility exclusions remain advisory unless they leave the dimension unusable, including when `general.strictContentKeys` is enabled.

### Content fallbacks

| Choice | Effect |
|--------|--------|
| Install or update the mod, datapack or plugin that the content comes from | It joins the pack at the next start. See [when a mod comes or goes later](#when-a-mod-comes-or-goes-later) for worlds that exist |
| Update the server to a Minecraft version that has the content | Everything generates and the report goes empty |
| Nothing, for a derivative of a later version | Iris gives the biome the older biome that comes closest. See [13 - Biomes](/iris/13-biomes#when-a-biome-uses-content-this-version-does-not-have) |
| `blockFallbacks` on the dimension | Pack-wide map from a base block key to the full block state to generate instead. Substitutes rather than excludes. See [11 - Dimensions](/iris/11-dimensions) |
| `backup` on a block entry | Per-entry replacement for one block definition, resolved through the same chain, so a backup can itself be covered by a dimension fallback. See [16 - Surfaces, Decorators & Deposits](/iris/16-surfaces-decorators-deposits) |
| A type-replace in an object placement | An `edit` rule with `chance: 1` that matches the missing block rewrites it before placement, keeping the object in the pool. See [20 - Object Placement](/iris/20-object-placement) |
| Accept the loss | The gate is not an error state. A pack that loses a cave biome on an older version still generates everything else |

A fallback that is itself missing on the running server hands on to its own `blockFallbacks` entry. Without one the block counts as missing and is reported.

## Check a resource before changing it

In Iris Studio, open the entry and click its tab [Uses](/iris/studio/64-pack-references). **Used by** lists every setting that names it, and **Uses** lists what it needs. An empty **Used by** list means that no other file of the pack names the entry. A server script or another plugin can still use it.

Unused files do no harm. When you [export the pack](/iris/studio/45-check-export#export), Iris Studio can leave them out.

## Stage a production world update

| Platform | Command |
|---|---|
| Bukkit | `/iris pack update-world world=<world> pack=<dimension> confirm=true` |
| Fabric / Forge / NeoForge | `/iris world update <dimension> <pack-or-pack:dimension>` |

On Bukkit, `/iris developer update-world` and `/iris dev update-world` also run this operation. `pack` accepts alias `dimension`, and `confirm` accepts `c`. Select a loaded production Iris world. A studio world always uses the authoring copy.

| Param | Default | What it does |
|-------|---------|--------------|
| `world` | contextual | The world to update after restart |
| `pack` | contextual | The source dimension, resolved from the live packs root |
| `confirm` | `false` | Required. Without it the command only prints the warning and exits |

> Back up the complete world before this operation, including its `iris/generation` directory.
{.is-warning}

Iris validates and stages the selected pack, and the running world keeps its current pack until the server restarts. On Bukkit, Iris [restarts the server by itself](/iris/06-worlds-lifecycle#update-a-worlds-pack) right after staging. On mod loaders, you restart it. New chunks then use the update. Their heights and water levels approach the saved terrain across the configured transition band. New objects and structures use the adjusted terrain. Their complete footprints must stay outside historical chunks.

Updates must preserve the world seed, physical heights, environment, dimension type, and coordinate scale. Generation mode, fluid baseline, terrain content, and upper-terrain settings can change within that layout. New custom registry definitions can require a server restart.

Selecting an older pack affects future terrain. **It does not undo saved blocks or recreate existing entities.** Keep the complete `iris/generation` directory. Existing chunks use their historical biome definitions for inspection, ambient spawns and effects. To rebuild a selected area with the active pack, see [Regenerate nearby chunks](#regenerate-nearby-chunks). This replaces builds and removes non-player entities in the affected chunks.

### Existing worlds

A production world has its own copy of the pack, separate from the packs folder. Iris checks this copy whenever the world loads. If the copy names an [unknown noise style](/iris/14-generators-noise#unknown-style-names) or has another blocking error, the world does not load and the console lists the files.

After an update, existing chunks keep their blocks and new chunks follow the updated pack, which can have other heights and other biome borders at the same place. Iris bends the ground together across the transition band, but a plain can still end at a mountain, and a biome can stop at the edge. Start a new world if the land must match everywhere.

A [studio world](#studio-worlds) needs no update command. It takes edits from the authoring copy while it is open.

## Related operations

| Task | Where |
|------|-------|
| Edit a pack with maps, 3D views and forms | [Iris Studio](/iris/studio) |
| Look at a pack in the game while you edit it | [Studio worlds](#studio-worlds) |
| Bring your own builds into a pack | [19 - Objects](/iris/19-objects) |
| Use vanilla structures and structure datapacks | [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks) |
| Stop a pack from loading when a content key is unknown | `general.strictContentKeys` in [03 - Configuration](/iris/03-configuration) |
| List content that this Minecraft version does not have | `/iris pack compat`, see [Version content compatibility](#version-content-compatibility) |
| Turn a pack into a datapack for Minecraft without Iris | [49 - Datapack Export](/iris/49-datapack-export) |

See also:

- [03 - Configuration](/iris/03-configuration)
- [04 - Commands & Permissions](/iris/04-commands-permissions)
- [05 - Concepts & Pack Layout](/iris/05-concepts-pack-layout)
- [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle)
- [24 - Snippets](/iris/24-pack-mods-snippets)
- [27 - Example - Configuring Overworld](/iris/27-example-configuring-overworld)
