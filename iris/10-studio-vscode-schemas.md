---
title: "Studio & VSCode Schemas"
description: "Iris documentation: Studio & VSCode Schemas"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Studio opens a pack in a temporary world and applies every saved edit to the chunks you visit next. Existing chunks keep their terrain. You edit the files in VSCode, which gets suggestions and checks from the schemas that Iris writes.

This page covers Studio on a server: the temporary world, the [Desktop Studio](#desktop-studio) window and the [VSCode workspace](#vscode-workspace).

[Iris Studio](/iris/studio) is an editor of its own, for the browser and for macOS, Windows and Linux. It shows a dimension on a map and in 3D while you design it, and it needs no server. When you want to see a pack in the game, [connect it to your server](/iris/studio/70-connect-server). Every setting of every file is in its [settings list](/iris/studio/80-settings).

## The edit loop

Prerequisites: a writable packs directory, operator access on Bukkit or gamemaster access on a mod loader, and VSCode/Cursor (or IntelliJ) on the machine that holds the pack folder. Keep the server console visible for validation errors.

### Bukkit-family

1. **Create a project.** `/iris studio create name=tutorial`
   Writes `packs/tutorial/` with a dimension, region, biome, generator, and a `tutorial.code-workspace`. Follow any restart prompt before opening the pack.
2. **Open it as a world.** `/iris studio open tutorial seed=1337`
   You enter the transient world in spectator mode at its fixed generator anchor, centered on `0,0` near Y 96. A fixed seed matters because you will be comparing the same coordinates across reloads. Pack edits saved during opening are picked up after entry completes. A quiet amethyst chime plays every three seconds while Studio opens. A bright bell confirms entry and a low bass cue indicates failure. Only the player who ran the command hears these sounds. Set `general.commandSounds` to `false` to mute command sounds.
3. **Open the editor workspace.** `/iris studio vscode dimension=tutorial`
   Refreshes `<pack>/<pack>.code-workspace`, rewrites `.iris/schema/*`, and opens that workspace. Generation still completes when `studio.openVSCode` is false or the server is headless; only the desktop launch is skipped. Copy the pack folder to your machine and open the workspace file yourself.
   Type `"` inside an object in `biomes/starter.json` for field suggestions. Hover a field for its description, type, and default.
4. **Make one change.** Edit `packs/tutorial/biomes/starter.json` and change only its display `name`. Save once.
5. **Wait for the hotload result** before another save. A successful reload plays a quiet note block chime for players in the affected world when `general.commandSounds` is enabled. Spigot and Paper show `Engine Hotloaded` on the action bar. CraftBukkit shows it in chat and can take several seconds to save the world during reload. Rejected edits leave the previous generation active.
6. **Verify in fresh terrain.** Enter ungenerated chunks beyond the transition band and run `/iris what biome`.
7. **Validate.** `/iris pack validate pack=tutorial`: no blocking errors.
8. **Close.** `/iris studio close`
   Closing stops new pack updates and waits for any active update before unloading and removing the temporary world.

### Fabric / Forge / NeoForge

Same loop, positional arguments, and the modded studio create always copies a template (`example` by default):

1. `/iris studio create tutorial example`
2. `/iris studio open tutorial 1337`
3. `/iris studio vscode tutorial`
4. Trace the active dimension to one referenced biome, change one display or palette value, save once.
5. Wait for the hotload result, then enter newly generated terrain and check it with `/iris what biome`.
6. `/iris pack validate tutorial`, then `/iris studio close`.

Validate your changes and inspect new chunks before using the pack in a production world. On modded servers, wait for shutdown to finish before restarting: Studio stops accepting file-watch work and waits for active hotloads to finish. Studio remains unavailable if an active hotload cannot finish stopping.

### Opening requirements

On Bukkit, a pack waiting for a custom block provider shares a 120-second startup deadline with Studio. Iris revalidates the pack when the provider registers its blocks. The pending open continues if validation succeeds. After a timeout, check the provider's startup log, run `/iris pack validate pack=tutorial`, then retry `/iris studio open tutorial`. Substitute your pack and dimension names.

Complete any requested server restart and resolve blocking pack-validation errors before opening Studio. On Fabric, Forge, and NeoForge, `/iris pack validate <pack>` checks the same pack folder used for world creation; revalidate after changing pack contents. Bukkit ordinary Studio accepts `force=true` when only a registry restart is pending; it does not bypass pack validation or native-integration failures.

Changes to height or dimension type require closing and reopening Studio, and may require a restart. See [Hotload rules](/iris/10-studio-vscode-schemas#hotload-rules). Studio worlds are temporary: reopening after a restart creates a new world from the saved pack.

## What Studio is

| Concept | Behavior |
|---------|----------|
| Pack workspace | Packs live under the platform data directory in the folder named `packs` |
| Studio world | Temporary world opened from the selected pack and seed |
| Hotload | Available as soon as Studio finishes opening. Accepted JSON, IOB and PNG edits apply to new terrain when the update finishes; existing chunks retain their terrain |
| Non-studio worlds | Pack edits require the production world-update workflow in [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle) |

Studio settings live in `iris.json` under `studio`:

| Key | Default | Meaning |
|-----|---------|---------|
| `openVSCode` | `true` | Allows `open`/`vscode` to launch the editor on the server machine. Set false on remote or headless hosts |
| `blendChanges` | `true` | Blends accepted pack edits beside existing Bukkit Studio chunks. Set false to see sharp terrain cutoffs; it applies to the next accepted pack edit after settings reload or hotload. Existing transitions retain their recorded behavior, and production worlds are unaffected. Modded Studio generates direct cutoffs |
| `previewUnregisteredBiomes` | `false` | Allows new custom biomes to use their registered vanilla derivative during Studio hotload. Applies on the next pack edit. See [Preview custom biomes](/iris/10-studio-vscode-schemas#preview-custom-biomes) |
| `entitySpawning` | `true` | Enables Iris ambient spawning in Studio. Does not change production-world spawning settings |
| `disableTimeAndWeather` | `true` | Freezes weather and the day cycle in studio worlds and sets noon where the runtime clock allows. Set false to let them run while authoring. Night and storm Iris spawners do not fire here until this is false or you test in a production world |
| `autoStartDefaultStudio` | `false` | Opens a Studio world for the default pack automatically at startup |

## Hotload rules

- Automatic pack hotload is available in ordinary Studio. Close and reopen Jigsaw Studio to apply external pack edits.
- Run `/iris studio hotload` or `/iris studio refresh` to request a reload of the open Studio pack without another file edit. Wait for `Studio hotloaded.` before inspecting new terrain. The command reports failure if Studio is unavailable or the pack cannot reload. Bukkit targets the active Studio project from either a player or the console; modded servers target the caller's open Studio.
- Edit the active server's authoring folder under `plugins/Iris/packs/<pack>` on Bukkit. A separate checkout or another server's pack copy is not watched. Normal editor saves, file replacements, and FTP uploads are detected; temporary files and `.iris` output are ignored.
- Studio groups related saves and skips unchanged contents. The manual command reads the files again even if their dates and sizes match.
- Studio checks a copy of the edit and tries to start a generator before switching. If the check fails, the current generator keeps running. Correct the error in the authoring pack and save again. Duplicate generator warnings can appear after the switch.
- If terrain capture rejects an update before activation, the current pack stays active. In a versioned Studio, saving a newer valid edit replaces the waiting edit. Restoring the active files clears the waiting change.
- Height, environment, dimension key, generated dimension type, and coordinate scale cannot hotload. Close and reopen Studio after changing them. New or changed required registry definitions can require a server restart. See [11 - Dimensions](/iris/11-dimensions).
- Existing chunks keep their terrain. On Bukkit, changes blend across `generator.generationTransitionWidthBlocks` when `studio.blendChanges` is true; inspect new chunks beyond that transition to see the edited pack. To inspect sharp cutoffs, set `studio.blendChanges` to false in `iris.json`, reload the settings or wait for settings hotload, then save a pack edit and enter adjacent new chunks. Fabric, Forge and NeoForge Studio generate direct cutoffs.
- Dimension `allObjectScaleFactor` edits do hotload. New object placements use the accepted factor; existing objects keep their blocks, explicit placement scales still override it, and jigsaw pieces are excluded.

Previously generated chunks keep their original biome names, spawns and effects until you regenerate them. Close and reopen Studio to start a fresh temporary world from the latest pack.

## Preview custom biomes

When you change the registered definition of an existing custom biome, Studio keeps using the definition Minecraft loaded. For example, a new tree placement can take effect while the old grass color remains visible. The restart notice names the affected biomes. Restoring the original definition removes its notice on the next accepted edit.

To preview a new custom biome during a Studio session, follow these steps.

1. In the existing `studio` section of `iris.json`, set `"previewUnregisteredBiomes": true`. Run `/iris reload` or wait for the settings change to take effect.
2. Give the biome a registered `vanillaDerivative`, such as `"minecraft:badlands"`, and save the pack. Without this setting a new unregistered biome blocks the edit. A missing or invalid fallback also blocks the edit.
3. Check the substitution in the console or run `/iris studio hotload`. For example, `overworld:ash → minecraft:badlands` means Minecraft uses the badlands definition for the preview. Inspect the layout and terrain now. Check final colors, sounds and registered spawns after restarting. On modded servers, `/iris studio status` lists pending definitions.
4. Save the pack in the server’s authoring folder and restart the server. Iris prepares the definitions through the startup datapack and checks what Minecraft loaded. An entry stays pending if its contents are missing or different. Reopen Studio to generate fresh terrain.

This setting only affects Studio. On Bukkit, `/iris what biome` can show a mapping recorded for the biome in the current chunk. Existing terrain retains its recorded biome until you deliberately regenerate it. Temporary Studio worlds are discarded when closed.

## Regenerate nearby chunks

**Regeneration replaces builds, changes biomes and removes non-player entities.** The command works in both temporary Studio worlds and regular Iris worlds. Back up any world you want to keep. Stand in the target chunk and wait for the pack edit to finish loading.

Run `/iris studio regen radius=0` on Bukkit or `/iris studio regen 0` on Fabric, Forge or NeoForge to rebuild just that chunk. Use `/iris std rg radius=1` on Bukkit or `/iris std rg 1` on modded servers to include its eight neighbors. Radius is measured in chunks along each axis, from 0 to 64. Omitting the Studio radius selects 5, an 11 by 11 square centered on your starting chunk.

Iris rebuilds existing chunks with the active pack and reports skipped chunks separately. Unexplored ground stays unexplored. In a world with generation history, each rebuilt chunk now uses the replacement pack for inspection, spawns and effects. Chunks outside the selection keep their recorded version.

Only one job can run in a world at a time. To stop it, run `/iris std regen-stop` in that world. A write already underway can finish. Completed chunks stay changed and waiting chunks keep their contents. If Studio accepts a new pack during a run, Iris restarts the full original selection with the latest accepted version. Stopping also cancels this retry.

The older commands still work. Bukkit `/iris developer regen` defaults to radius 5. Modded `/iris regen` defaults to radius 0.

## Commands (Bukkit)

Root: `/iris studio`, aliases `std` and `s`. Keyed arguments. The first column shows the primary subcommand name.

| Subcommand | Aliases | What it does |
|------------|---------|--------------|
| `open <dimension> [seed=1337]` | `o` | Closes any open studio and opens the pack as a studio world. Blocked unless startup datapack validation is ready and the selected pack has a loadable validation result |
| `close` | `x` | Closes the active studio project and world |
| `hotload` | `refresh` | Manually reloads the active Studio pack and reports the result |
| `regen [radius=5]` | `rg` | Rebuilds existing chunks around the player with the active pack |
| `regen-stop` | | Stops regeneration in the player's current world |
| `create [name=studio] [template=<dimension>]` | `+` | Creates a pack under `packs/<name>` after startup validation is ready. A named template must already be installed and validate as loadable. Without one, Iris writes the starter skeleton below |
| `vscode [dimension=default]` | `vsc` | Opens the pack's VSCode workspace, generating it if missing |
| `update [dimension=default]` | | Refreshes the workspace and JSON schemas |
| `version [dimension=default]` | | Prints the dimension's `version` field |
| `pkg [dimension=default] [obfuscate=false] [minify=true]` | `package` | Compiles the pack into a distributable archive |
| `importvanilla <dimension> [variants=3] [structures=true]` | `importv`, `iv` | Captures vanilla features and structures into the pack |
| `scoreboard` | `board`, `sidebar`, `sb` | Toggles the studio debug scoreboard. Player must be in the studio world |
| `ui [world=<world>]` | `map`, `render` | Open or focus Studio for the selected Iris world. Press `N` for Noise, `I` for Image maps or `F9` for Pregeneration |
| `regions [radius=500]` | | Samples the active region generator at chunk centers around the player. Weighted lists show the weight, the share of the noise range and the sampled share. Requires an Iris world |
| `loot [fast=false] [add=true]` | | Opens a virtual chest showing loot tables for the block under the player |
| `spawn` | `summon` | Spawns a pack entity definition at the player |
| `tpstudio` | `stp` | Teleports you to the fixed Studio entry anchor |
| `objects` | `find-objects` | Captures a nearby-chunk object placement report |

Permissions and the full `/iris` tree: see [04 - Commands & Permissions](/iris/04-commands-permissions).

The Studio scoreboard shows the region and biome under you, including cave and flooded-biome overrides. On servers with blank score formatting, the sidebar hides the red row numbers.

## Commands (Modded)

`/iris studio` on Fabric, Forge and NeoForge uses positional arguments. Supported: `create`/`+`, `package`/`pkg`, `version`, `regions`, `open`/`o`, `close`/`x`, `hotload`/`refresh`, `regen`/`rg`, `regen-stop`, `tpstudio`/`stp`, `status`, `vscode`/`vsc`, `update`, `noise`/`nmap`, `ui`/`map`/`render`, `imagemap`/`imap`.

`create` with no arguments creates a project named `studio` from the `example` template. `create <name>` uses the same template. `create <name> <template>` picks another. `open <pack> [seed]` defaults the seed to `1337`.

These subcommands are registered on modded but only report why they are unavailable: `importvanilla`/`importv`/`iv`, `loot`, `profile`, `spawn`/`summon`, and `objects`/`find-objects`. They all need Bukkit.

## Desktop Studio

Run `/iris studio ui` or `/iris std ui` from an Iris world on a graphical server with `gui.useServerLaunchedGuis` enabled. Studio opens on the server desktop. Running the command again brings the window forward and keeps the active view. Each Iris world has its own window.

Starting pregeneration with `gui=true` selects **Generation → Pregeneration** in the same window. Switch views freely while the job runs. On the progress page, `P` pauses or resumes the job.

Use the view list or these shortcuts to select a tool.

| Group | Views | Selection keys |
|-------|-------|----------------|
| World | Biomes, Regions, Height, Rivers, 3D world | `1` through `5` |
| Biome layers | Land biomes, Sea biomes, Cave land | `6` through `8` |
| Blocks | Palettes, Objects, Procedural | `P`, `O`, `T` |
| Generators | Noise, Image maps | `N`, `I` |
| Inspect | Cave explorer, Compare objects, Object designer, Jigsaw replay, Jigsaw connections, Pack references | `F1`, `F2`, `D`, `J`, `F4`, `F5` |
| Generation | [Pregeneration](/iris/07-pregeneration#check-progress) | `F9` |
| Diagnostics | Object Load, Decorator Load, Layer Load | `F6`, `F7`, `F8` |

Land and Sea biomes show their respective selection fields across the map, including positions where the other terrain type occurs. **Cave land** shows the cave biome beneath each position. The Regions and Biomes inspectors can show the selected regions or biomes, their selection **Noise**, or **Both** together.

### Keep a block selected

Run `/iris studio ui` and right-click a point on **Biomes**. Choose **Pin this block**. A gold marker stays at those world coordinates while you pan, zoom or switch layers. The bottom row shows the active pack’s predicted ground Y, surface biome, region and cave biome. It follows the actual pack even when the Regions preview temporarily shows a different region. Player and entity markers come from the running world.

Open **3D world** to center the terrain on the pin. In **Inspect → Cave explorer**, use **Use map point** to sample underneath it. **Locate** returns to the pin on Biomes and turns off player following. **Clear** removes it. You can also [pin a block from a PNG](/iris/37-image-maps#match-an-image-to-the-map).

### Follow pack references

Choose **Inspect → Pack references**. Filter on a folder or key such as `caves/shapes/moss/pillar-forest`. **Used by** lists files that name it. **Uses** lists the resources it names. Each row includes the JSON field and list position. Double-click a row to follow it, then choose **Back** to return.

Select **Missing or unreadable** to find files needing attention. A loop shows the path back to the selected resource. Jigsaw pools can intentionally lead back to earlier pieces. Choose **Rescan** to read the current files again.

### Inspect underground shapes

Choose **Inspect → Cave explorer**. Set X, Y and Z in world coordinates and select **Sample**. Each sample covers a 64-block cube. **Combined carving** runs the pack’s carving stage on temporary terrain. Later decoration, blocks placed by players and the final hydrology pass are outside this preview.

Select a named design such as `caves/shapes/moss/pillar-forest` to isolate its shape on the local terrain. The shape seed offset changes only that isolated shape. Zero uses its normal seed. Gold highlights rock retained by pillars. Purple indicates a request for the dimension palette. Pink indicates a pocket that failed the support check. Pockets reaching outside the available sample can fail this check.

Use the slider to move through horizontal or vertical slices. Hover to read coordinates and biome keys. **3D cutaway** shows openings up to the selected height. **Turn** changes the viewing direction. **Density** shows the raw field of a selected noise profile, including enabled modules. Inline profiles are listed by the dimension, biome or region that owns them.

**Compare loaded** compares openings with the recorded cavern data already in memory. Gray areas have no loaded carving record. Gold marks openings only in the sample and pink marks openings only in the loaded data. Other cave designs, hydrology or earlier versions of the pack can account for differences. This comparison never requests that an unexplored chunk be generated.

### Maps and water

Drag to pan and scroll to zoom. **Grid** shows chunk and region borders; **Shading** adds terrain relief; **Borders** outlines regions. **Entities** controls living-entity markers while player markers stay visible. **Follow** centers a player marker and names the followed player in its status message; manual pan or zoom turns it off. Hover over a location to see the available map shortcuts. Hold Shift for more detail. Double-click opens the palettes at that position. Alt-click opens the associated biome or region file in the editor.

**Biomes** includes a **Water** overlay, enabled by default; press `W` to toggle it. It draws surface hydrology and recorded cave pools over the base biome colors. The inspector's **Noise** and **Both** displays show their selection values without this overlay.

In the region and surface biome noise charts, **Weight** shows the list weight or inverse rarity. **Band** gives the share of the noise range assigned to that entry. **In view** measures the share of samples in the current preview. Repeated keys share one row. Pan or zoom to compare the observed shares in different areas.

**Rivers** provides the water legend and draws streams, rivers, falls, ponds, lakes, dams, sea inlets, grottos, sinking rivers and recorded cave pools at 16 blocks per pixel or closer. Previews refresh as water plans become available. Accepted pack hotloads refresh the map and its 3D terrain preview. See [36c - Water Inspection](/iris/36c-river-inspection).

Resizing, panning, and zooming retain cached map coverage while additional detail loads. The map pauses rendering when you select another Studio view or minimize or hide the window. Returning to the map resumes from cached coverage.

### 3D and authoring views

In **3D world**, choose **Biomes**, **Regions** or **Blocks**. In **Blocks**, zoom in to see block textures on the planned surface and cliff faces. The preview samples up to four biome layers with rock underneath. Distant terrain uses average colors and tinted blocks use a representative plains tint. This view shows the terrain surface without caves or placed objects. Water sits one eighth of a block below the rim so level shore blocks remain visible. Drag left or right to turn the preview in the direction of the drag. Drag vertically to tilt, right-drag or middle-drag to pan, scroll to zoom and press `R` to reset. The same camera controls apply to 3D noise and object previews. A host without usable native graphics bindings uses software rendering.

**Palettes**, **Objects**, **Procedural**, **3D world** and the pregeneration map show vanilla Minecraft textures by default. The mods include the textures for their Minecraft version. The plugin downloads only the block images it needs from Mojang the first time a preview needs them and keeps them in `cache/minecraft` under the Iris data directory. It uses the images for the server's Minecraft version and takes images for blocks that older versions draw as entities, such as signs and beds, from the latest release. The window runs on the server host. Iris disables desktop windows in the singleplayer client.

Use **Textures → Choose resource pack or Minecraft client…** to select a local Java Edition resource pack ZIP or the client JAR for the version you want to preview. Close and reopen Studio to refresh existing previews. Choose **Textures → Use Minecraft textures** to reset the selection. Iris never downloads the full Minecraft client, searches game installations or requests player files.

For a server without a file picker, put the path to the ZIP or JAR on one line in `studio-textures.txt` under the Iris data directory before loading previews. Relative paths start in that directory. Leave the file empty to use the Minecraft textures. Keep the selected archive in place. Iris reads matching block PNGs and uses the Minecraft textures for missing images.

On an offline server, copy the `cache/minecraft` folder from a server that has opened a preview for the same Minecraft version.

The preview uses simplified shapes and a single animation frame. Blocks outside the atlas, including blocks added by mods, share a marker texture. Invisible blocks and the temporary moving piston have no visible model.

**Palettes** shows biome layers and their blocks. Small decorations use recognizable previews from the front and above; switching palettes keeps the previous preview visible while the selected layer loads, then crossfades into it. **Objects** browses pack objects in 3D; **Procedural** browses generated trees, formations and other procedural placements. Select a block type to see through it, or use Page Up and Page Down to reveal interior layers. Procedural entries support seed changes, variant selection and **All variants** comparison. See [19 - Objects](/iris/19-objects).

**Noise** browses pack generators and built-in noise styles. Choose a source, enter a seed and click **Apply**, then select a palette and **2D** or **3D**. The status bar reports coordinates, sampled values and render progress. **Image maps** imports PNGs, configures their interpretation, previews their effect and exports them into the active pack. See [14 - Generators, Noise & Expressions](/iris/14-generators-noise) and [37 - Image Maps](/iris/37-image-maps).

### Inspect a procedural object

Open the Studio map’s Procedural view and select a [named recipe](/iris/17-procedural-objects). Choose a variant to inspect its shape. A preview seed changes the preview without editing the saved recipe. Click a visible block to see the nested part path, material role and matching rule or base material. Attached blocks show the index in `decorations`. Indices start at zero.

Files in `procedural/` have a [schema](#schema-generation) of their own. A placement can select the entire recipe or a numbered variant such as `procedural/trees/estranged/giant-baobab#0`.

### Compare objects and structure pieces

Use **Inspect → Compare objects** to browse fixed and generated objects side by side. Select **Details** below a view to see dimensions and materials. On procedural objects, change the seed or variant to see which features vary. Each side has its own camera. Use the dimensions to compare sizes.

**Prepare** measures the time to build the selected object's preview from its blocks. **Bake time** measures generating the set of procedural variants. In orbit views, **Draw** measures the latest frame’s drawing time and **fps** estimates the frame rate. [Object previews](/iris/19-objects#inspect-objects-on-the-desktop) explains the controls.

Use **Inspect → Jigsaw connections** to check a structure's pieces, connector directions, target pools and possible rotations. See [Inspect a connection](/iris/21b-jigsaw-resources#inspect-a-connection).

### Design a procedural object

Open `/iris studio ui` and choose **Inspect → Object designer** (`D`). Choose a [named recipe](/iris/17-procedural-objects) from the active pack. Enter a preview seed and press Enter. The variant number starts at zero. Keeping both values fixed makes it easier to see what a single edit changes.

1. Click a block in the 3D view or select a part in the tree. **Only this subtree** hides blocks outside that part and its children. **Fit** resets the camera.
2. Select a branch group to set the count or chance, pitch and distribution. For example, set **along from** to `0.6` and **along to** to `1` to grow branches on the upper 40 percent of a stem. Select its **Copy** to change the stem that each branch grows.
3. Choose a material **role**, adjust offsets in blocks or drag a point on a taper or profile curve. For an ordinary child, **at** measures the attachment from base (`0`) to tip (`1`).
4. **Add** creates a root or child. **Move** attaches a subtree to another part. **Remove** deletes the selected subtree from the draft. A branch or cluster needs its copy, so select the group to move or remove the copies together.
5. Choose **Copy JSON** to paste the recipe into your editor or **Export JSON** to write a new file. For example, export to `procedural/trees/crown.json` in the authoring pack and reference `procedural/trees/crown` from an object placement. Existing files are protected. The preview seed and variant do not change the saved seed or variant count.

Edits stay in the window through a pack hotload. **Reload** discards the draft after confirmation and reads the pack again. Export or copy the draft before closing the window.

### Replay a jigsaw assembly

Choose **Inspect → Jigsaw replay** (`J`), select an [Iris structure](/iris/21-jigsaw-structures), enter an assembly seed such as `1337` and choose **Assemble**. The view opens at the final step. The seed controls assembly at a relative origin. The preview does not place blocks or reproduce terrain adjustments at a world location.

Drag the slider or select a timeline row. **Previous** and **Next** move one decision at a time. **Next piece** visits placements and **Next rejection** visits failed candidates. Click a placed footprint to return to the step that added it. **Final layout** jumps to the end, including partial layouts when assembly fails.

The plan faces north. Teal marks earlier pieces, blue marks the current placement and gold marks the connector. A rejected position appears in red when the piece reached a fit test. A name or orientation mismatch can rule out a piece before it has a position. Read the details below the map for the pool, target, coordinates and reason. A fallback pool can still complete the branch after a rejection.

### Configuration estimates

The Diagnostics views compare configured content across biomes. Their color intensity is relative to the world's maximum for that measure; they do not measure generation time or server performance.

| View | Estimate |
|------|----------|
| Object Load | Sum of each object placement's `density × chance` |
| Decorator Load | Sum of each decorator's `chance × min(1, stackMax) × 256` |
| Layer Load | Number of configured biome layers |

The theme control selects **Match system**, **Light** or **Dark** and saves `gui.theme` in `iris.json`. Closing the window stops its previews. Server shutdown closes Iris desktop windows; on macOS, Command-Q or Dock Quit closes those windows while leaving the server running.

> On Paper-family servers, `/tp` into new Studio terrain waits for the destination chunks to load.
{.is-info}

## Creating a pack (starter skeleton)

`/iris studio create name=mypack` with no template writes:

```
packs/mypack/
  dimensions/mypack.json
  regions/starter.json
  biomes/starter.json
  generators/flat.json
  mypack.code-workspace
```

Starter dimension JSON:

```json
{
  "name": "mypack",
  "version": 1,
  "regions": ["starter"],
  "logicalHeight": 384,
  "dimensionHeight": {"min": -64, "max": 320}
}
```

The starter region lists the same `starter` biome for land, sea and shore. The starter biome uses generator `flat` at `min` 96 / `max` 96, one grass-block layer, and `minecraft:plains` as both `derivative` and `vanillaDerivative`. The full four-file listing is in [26 - Example - Minimal Dimension](/iris/26-example-minimal-dimension).

Project names are lowercased and must match `a-z`, `0-9`, `_`, `-`, up to 64 characters. The name `studio` is reserved and auto-renamed to the next free suffix. If the target folder already exists, nothing is changed.

With a template (`/iris studio create name=mypack template=overworld`), Iris requires the template pack to already be installed and loadable, then copies its tree into the new pack key. Missing templates are never downloaded implicitly.

## Studio open workflow

Install the pack, validate it, then run `/iris studio open <pack> seed=1337` on Bukkit or `/iris studio open <pack> 1337` on mod loaders. Opening a pack closes the current Studio.

If the pack adds or changes dimension types, custom biomes or biome tags, follow the restart prompt and repeat `open` afterward. Object, structure, jigsaw and pool edits do not require that registry restart.

Object and Jigsaw Studio use flat authoring floors and the plains biome. Ordinary Studio previews the pack's terrain and hydrology.

## VSCode workspace

Open `<pack>/<packName>.code-workspace` in VSCode or Cursor. It enables JSON suggestions, hover descriptions and validation, and saves files when you switch focus. Iris also configures IntelliJ schemas in `<pack>/.idea/jsonSchemas.xml`.

Run `/iris studio update dimension=<pack>` on Bukkit or `/iris studio update <pack>` on mod loaders to refresh the workspace. If the workspace file is invalid, Iris recreates it; custom workspace settings are lost, but pack content is preserved.

## Edit a cave in Studio

Open `biomes/carving/moss/pillar-forest.json` in the Overworld workspace. Follow its `shapes/moss/pillar-forest` key to `caves/shapes/moss/pillar-forest.json`. Increase `cavern.pillars.spacing` to 32 and save. Generate fresh terrain in that biome to see the larger gaps. Editing a shared design affects every host that lists it. For an independent variant, copy the file to a new key and change just one list.

The schema suggests keys in `caves` and accepts a number or a styled range for pillar thickness. See [15 - Caves and Carving](/iris/15-caves-carving).

## Schema generation

Generated schemas provide field names, descriptions, defaults, allowed values and resource-key suggestions. Hover a field for its description. Use `/iris pack validate` to check the pack before opening a world; editor hints do not replace pack validation.

### Snippets

Where a field supports snippets, supply either an inline object or a reference such as `"snippet/decorator/wildflowers"`. Create the referenced file at `<pack>/snippet/decorator/wildflowers.json`. References also work inside arrays.

### File matching

The workspace applies schemas to JSON files up to seven folder levels deep:

| Pack folder pattern | Schema URL (relative to pack) |
|---------------------|--------------------------------|
| `/<folder>/*.json` through `/<folder>/*/*/*/*/*/*/*.json` (7 depth levels) | `./.iris/schema/<folder>-schema.json` |
| `/snippet/<type>/*.json` through 7 levels | `./.iris/schema/snippet/<type>-schema.json` |

Folders with schemas: `dimensions`, `regions`, `biomes`, `generators`, `image-maps`, `loot`, `entities`, `spawners`, `markers`, `blocks`, `expressions`, `mods`, `structures`, `jigsaw-pools`, `jigsaw-pieces`, `caves`, `procedural`. Binary files under `objects/`, `images/` and `matter/` have no JSON schema.

Files under `.iris/schema/` are generated editor artifacts. They are safe to delete and are rewritten on the next workspace update. Pack content is the JSON under the type folders.

### What refreshes schemas

| Trigger | Effect |
|---------|--------|
| `/iris studio update dimension=<dim>` | Refreshes the workspace and schemas |
| `/iris studio open` | Refreshes the workspace and schemas before opening the editor |
| `/iris studio create` | Creates the workspace and schemas |
| Successful hotload | May refresh the workspace; use `update` to refresh explicitly |

Block, item and other content suggestions reflect what is installed on the server. Items appear as the full key and the bare name. Refresh schemas after changing mods or datapacks.

## Studio dimension modes

Set the dimension field `studioMode` to preview biomes or objects on Bukkit. Fabric, Forge and NeoForge ignore this field.

| Value | Effect |
|-------|--------|
| `NORMAL` | Default generation |
| `BIOME_BUFFET_1x1`, `_3x3`, `_5x5`, `_9x9`, `_18x18`, `_36x36` | Lays every biome out in a grid of that cell size so palettes and decorators can be compared side by side |
| `OBJECT_BUFFET` | Object studio generator. Also forced automatically while an object studio session is active |
| `REGION_BUFFET` | Behaves as `NORMAL` |

Biome Buffet sorts supported pack biomes by load key and places them from chunk `(0, 0)` along positive X, then positive Z. Cells display land biomes; areas outside the layout have a barrier floor.

These are testing fields, not production world modes; the production engine mode is `mode.type` (see [11 - Dimensions](/iris/11-dimensions)). Remove `studioMode` before packaging.

Use `/iris jigsaw open` or `/iris jigsaw create` for Jigsaw Studio.

## Jigsaw Studio

Use `/iris jigsaw` to edit a structure graph with a control GUI and autosave. Close and reopen it to apply external pack edits. Only the session owner can edit the active Jigsaw Studio world.

The workflow, commands, and marker rules are in [21 - Jigsaw Structures](/iris/21-jigsaw-structures). The JSON is in [21b - Jigsaw Resources](/iris/21b-jigsaw-resources).

## Platform notes

| Platform | Studio |
|----------|--------|
| Paper / Purpur / Folia (Bukkit plugin) | Full studio command set plus file-watch hotload on studio worlds. `studioMode` honored. Jigsaw Studio available |
| Fabric / Forge / NeoForge | Studio open/create/workspace/package and a subset of tooling. No Bukkit-only importers or inventory GUIs. `studioMode` ignored. No Jigsaw Studio authoring commands |

Pack JSON is shared across platforms. Install any content the pack requires on the destination server.

Edit `hydrology` on the dimension and `hydrologyPolicy` on the dimension, regions and biomes through their schemas. Refresh schemas, validate the pack, then inspect the water in Studio's **Rivers** view. See [36 - Hydrology](/iris/36-rivers).

Related: [04 - Commands & Permissions](/iris/04-commands-permissions), [05 - Concepts & Pack Layout](/iris/05-concepts-pack-layout), [02 - Getting Started](/iris/02-getting-started), [11 - Dimensions](/iris/11-dimensions), [21 - Jigsaw Structures](/iris/21-jigsaw-structures), [25 - Pack Management](/iris/25-pack-management), [30 - Platform Differences](/iris/30-platform-differences), [36 - Hydrology](/iris/36-rivers).
