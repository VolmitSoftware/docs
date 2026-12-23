---
title: "Studio & VSCode Schemas"
description: "Iris documentation: Studio & VSCode Schemas"
published: true
date: 2026-12-22T07:07:42.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
The standalone Iris Studio editor creates and edits local packs in a browser or desktop application. In-game Studio opens a pack in a temporary world and applies saved edits to new chunks. Existing chunks keep their terrain.

## Create a pack offline

On macOS, open the disk image, drag **Iris Studio** to **Applications** and eject the image. Open the standalone desktop application or the browser build’s `index.html` with its two JavaScript files and the `packages/` directory beside it. Local authoring needs no Minecraft server or account. The server command `/iris studio ui` opens the separate [Desktop Studio](#desktop-studio) window for a loaded world.

Studio reads Minecraft Java 26.4.1 block images and model definitions from Mojang and keeps them in a private cache for offline use. Desktop can reuse a matching client archive in its texture cache. Studio does not run the client or include its files in pack exports.

Use the block picker to check facing, rotation and waterlogging. Chests, shulker boxes, banners, conduits, decorated pots, heads and copper golem statues use static poses from the cached texture sheets. Choose `standing`, `sitting`, `running` or `star` under `copper_golem_pose`. For a dragon head, switch on `powered` to inspect the open jaw. Use the 3D preview to check clearance around the snout or the statue’s raised arms. For a double chest, use the same facing and complementary left and right halves. Banners show the base dye, pots use plain sides and player heads use the default skin.

To check a submerged shape, set `waterlogged` to **True** and rotate the preview. Water fills the gaps. The tint increases with the depth of the submerged face. Older packs that use `chain` show the iron chain model with the selected axis. End portals show a recessed surface from above and below. End gateways cover all six faces. Both use a static texture.

If desktop cannot load the block images, select **Choose resource pack** and open a resource pack ZIP with Minecraft block images. **Retry** tries Mojang again. The browser uses its own cache. When model definitions are unavailable, Studio uses simplified shapes with the available images.

1. Select **Create dimension**, enter `River Valley` and check the identifier `river-valley`. The identifier determines the pack folder and dimension file name.
2. Choose **Foundation** and select **Rolling hills**. **Blank** uses the [starter dimension](/iris/26-example-minimal-dimension) with a flat generator. The preview shows a region generated with the foundation’s default settings.
3. Under **World settings**, set the build limits and sea level. **Geography** sets the elevation offsets relative to sea level. For instance, a low offset of `3` and a high offset of `32` with sea level `63` set the starter biome’s generator band to Y 66–95.
4. Add a region under **Regions**. Under **Biomes**, enter `frost`, choose **Frozen** and select **Add biome**. The starter region includes the new land biome. **Materials** sets the starter surface and base rock. Choose a block and any displayed state, then select **Use block**.
5. Use **Water**, **Underground** and **Vegetation** to enable rivers and lakes, pillar caverns or procedural trees. Under **Structures**, import an [Iris object](/iris/19-objects) for scattered placement or select **Build a jigsaw structure** for a single-piece structure. The night spawner option adds a spawner, zombie and drop table.
6. Select **Review** to inspect the file list, then **Create project**. The editor saves a local draft. Return through **Projects** to reopen or duplicate it.

You can select any wizard step directly. Skipping optional systems leaves those resources out of the draft. Author and description appear in the exported `README.txt` when supplied.

### Choose a foundation

Select a foundation on the project screen. **Iris samples** shows one complete Minecraft region, 32 × 32 chunks or 512 × 512 blocks, generated with seed 1337. Pick a location thumbnail for a single chunk. Choose **Region 32 × 32** to return to the full view. Zoom in to see block textures and terrain under tree canopies. On a slope the preview extends grass across a single step between grass blocks. Cut edges show the exposed layers. These display settings leave the blocks in the pack unchanged.

Scroll to zoom around the pointer. Left-drag to pan and right-drag a visible block to orbit around it. Turning slows as you zoom in. Pause briefly for finer texture detail. **Fit view** recenters the camera. Cavernous and Underworld start with the ceiling cut away. Use the [three rulers](#slice-and-walk-through-terrain) to inspect the interior.

Choose **Terrain** for a cross-section. Select a region and a land biome to view a 512 × 512 block sample of that biome. Select **Use template** beside the foundation name to begin. The samples remain available offline and stay outside your project. Open **Review** to inspect the terrain with your settings.

**Blank** uses four starter files. **Rolling hills** adds variable terrain. **Standard Overworld**, **Continental**, **Archipelago** and **Tropical** include separate ocean and shore biomes. Change **Land chance** under **Geography** to control the land share.

**Skylands** generates floating meadows above low hills. Set **Minimum island Y** and **Maximum island Y** in world coordinates. Raising **Island threshold** leaves fewer islands. **Cavernous** and **Underworld** use [upper terrain](/iris/11-dimensions#upper-dimension-inverted-ceiling-terrain) for a solid roof. Underworld and Volcanic use lava basins. Desert, Frozen and Fantasy supply their own terrain profiles and materials.

### Mix regions and biomes

1. Select **Standard Overworld** for a mix of orchards, redwoods, wetlands, mountains and rainforest. Choose **Underworld** for Emberbark wastes, Soul glass barrens, Warped canopy and Basalt rift.
2. In **Regions**, search by region, land biome, coast or cave name. For example, search for `travertine` to find Overworld regions that include Travertine Gardens. Select a row to add or remove it. **Clear regions** keeps the starter and your custom regions. **Restore defaults** resets the foundation’s region and land biome selections.
3. Under **Biomes**, select the land biomes for each region. Keep at least one. Each region retains its sea and shore assignments. To add an original biome, enter an identifier under **Custom biomes**, select a foundation and choose **Add biome**.
4. **Underground** lists the selected regions’ cave biomes when caves are enabled. Under **Vegetation**, turn off **Regional vegetation and objects** to omit the regions’ ground cover, fixed models and procedural placements. The separate tree and flower settings apply to the starter and custom biomes.
5. Check **Review files**. Studio includes the selected regions and their linked resources. After creation, use **Geography** to edit region weights, biome roles and terrain.

### Customize regional templates

- In **Materials**, select individual deposits or use **No deposits** to clear the selection. Each row shows the possible world heights for one material. Changing the floor or ceiling scales the bands. Terrain and replacement rules determine where a vein can form.
- In **Underground**, choose landmarks for the selected cave biomes. For example, **Ember arches** uses the Emberbark wastes region in Underworld. Change sea level or lower the world floor to give large rooms more space. Disabling caves removes their landmarks and any unused secondary biomes.
- In **Structures**, choose whether to include the source pack’s fallback container loot and Underworld biome spawners. These options work independently of the night spawner. Removing every template region removes its regional settings.
- After creation, open the dimension settings and search for `deposits` or `subterrainFeatures` to edit individual rules. Use **My templates → Browse Iris templates** for additional loot tables, entities and spawners.

### Review the design

On wide screens, drag the divider to resize the preview. The vertical section in **World settings** shows the build limits, terrain range and water line.

1. In **Geography**, set the low and high offsets. **Height** reports world Y, the average elevation and the distribution of heights. Hover over a point for its coordinates. **Shading** lights the slopes from the northwest. Change **Generator seed** to vary the terrain generator. **World seed** controls the shared preview across steps.
2. Open **Regions** to check the portion of the map each region occupies. In **Biomes**, assign land biomes to each region. Compare **Land** and **Sea** with **Surface** to see which biomes the terrain selects.
3. Middle-drag to pan and scroll to zoom. Left-drag a rectangle to measure just that area. The selection carries across maps. Right-click to clear it. **Fit current region** frames the 512 × 512 blocks around the selection center or map center.
4. Choose **3D** to inspect that region. In **Materials**, compare the **Layers** sample with **3D**. In **Water**, enable **Rivers, ponds and lakes** and compare the **Map** with the generated channels and banks. Desktop uses Iris. The offline browser estimates the landscape.
5. Under **Underground**, select a cave template. **Shape** shows an example. **Region caves** hides the rock and sky to show enclosed air, water and lava. Use **Section** for a one-block slice and select **X**, **Y** or **Z** to change direction. Choose **Terrain** to inspect the same region from outside.
6. **Vegetation** shows trees and ground cover in the selected region. Enable **Procedural trees** and switch between **Tree** for one example and **Region** to inspect the distribution.

In **Water**, turn on **Rivers, ponds and lakes**. Choose separate fluids for **Streams and rivers** and **Ponds and lakes**. Combine **Mountain stream** with **River delta** for cascades and branching mouths, or **Lake country** with **Oases** for large basins and scattered ponds. **Underground river** needs caves and **Tidal caves** needs a coast. **Climate zones** controls whether the draft uses wet and dry zones.

Under **Biome water policies**, choose **Wetlands** for a wetter biome or **No local sources** to prevent local streams and ponds. Water can still arrive from upstream. **Inherit region** clears the wizard override for that biome.

For a coast in **Blank**, set **Land chance** below 1 in **Geography**. In **Water**, turn on **Dedicated ocean and shore biomes**. Enter both depths as positive distances below sea level. At sea level 63, a deep depth of 31 gives a minimum seabed Y of 32 before terrain blending. Choose the seabed and shore layers, then adjust **Minimum shore width**. Compare **Surface** with **3D**. These choices affect the starter region and custom regions. Imported template regions keep their own coasts.

Under **Regions**, **Default** uses **Rainfall** for both rainfall and pond density. Choose a climate on a region row to override those two values. Enable **Rivers, ponds and lakes** in **Water** to see their effect. **Map** counts inland features separately from open ocean. The offline preview shades the water surface and uses the same ground heights as **3D**. **Height** shows the bed beneath the water. For a block-by-block comparison, fit one region and zoom in. With hydrology enabled, the offline **Rivers**, **Height** and **Biome map** previews keep the same block coordinates as **3D** as you pan across region boundaries. At close zoom several pixels can describe the same block.

Under **Structures → Browse landmarks**, choose a set from Overworld or Underworld. Select a numbered model, right-drag a block to orbit around it and scroll to zoom. Left-drag pans the view. **Add set** includes all its models. You can mix sets from both packs. Choose **Use selection** to keep the changes. Iris picks one set per placement attempt and selects a model from its pool. With no cached textures, a completely empty model preview uses colored blocks to show the shape.

To reuse a set in an existing project, choose **My templates → Browse Iris templates → Structures**. Select the set and choose a placement in a dimension, region or biome. The copy includes the structure, start pool, pieces and fixed models. Edit the pool weights in Jigsaw connections.

Under **Structures**, choose a [structure kit](#assemble-a-structure) and enter **Spacing in chunks**. **Model** shows one possible assembly. Open **Distribution** and set **World seed** to see candidate chunks for the selected structures. The wizard shares this seed with **Water** and **Review**. Click a marker and choose **Review region** to open that entire region. The browser estimates candidates in the wizard. Desktop uses Iris placement rules. A candidate can still fail terrain, water or assembly checks.

**Review** checks resource links and lists counts. Select **Review files** to see the full paths. On desktop, Iris fills in a 512 × 512 block region from your draft. Enclosed worlds start with a cutaway below the roof. You can create the project while the preview loads.

**Create project** carries the selected region and world seed into **3D world**.

## Slice and walk through terrain

The preview shows a static Iris cube until the first terrain is ready. In **Views → 3D world**, desktop fills in the region as Iris finishes each group of chunks. You can start exploring while it fills in.

| Control | Action |
|---|---|
| Left ruler **Z**, right ruler **Y**, bottom ruler **X** | Drag either numbered end to set the first or last visible block. Both endpoints are included. Set them to the same coordinate for a one-block slice. |
| Middle-drag the blue interval | Slide both ends together. Drag horizontally for X and vertically for Y or Z. The interval keeps its width at the edges. Narrow a full range first to give it room to move. |
| Arrow keys | Move the focused end one block. Hold **Shift** for eight. **Space** switches ends. **Home** and **End** move to the allowed limits. |
| **Frame selection** | Center and fit the selected volume. |
| **Surface** or **All** in caves | Clear all three cuts. |

To inspect terrain at eye level, choose **Walk around** (footprints) to start near the center or **Pick starting block** (pointer) and click a surface. Studio looks for a nearby landing with headroom. Use **WASD** to move, drag to look around, hold **Shift** to run and press **Space** to jump. The up and down arrows move forward and back. The left and right arrows turn. Set **Field of view** between 40° and 115°. **Escape** returns to the orbit camera with the same cuts.

Walking is read-only. Slabs and stairs support your feet at the height of each step. You can walk through grass and flowers. Water surfaces support you, including at the edge of a lake. **Save walk PNG** captures the first-person view.

Zoom in to inspect individual blocks. Change a rail’s **shape** to an ascending direction or a lever’s **powered** state to check its angle. An ascending rail extends into the space above its block. Raise the upper **Y** limit by one block to see the high end if a slice cuts it off. Change a log’s **axis** to see the cut ends rotate. Turn the camera underneath a slice to check the bottom faces. Water fills gaps in a waterlogged stair or lantern and tints the parts below the surface. In first person, move close to a flower or seagrass to see through the gaps between leaves.

## Generate browser previews on this computer

1. Choose **Export dimension → Save ZIP** in the browser. Open that same ZIP on desktop. The projects must have identical files, including author notes.
2. On desktop, choose **Share preview** in a tool such as **Noise** or **Cave explorer**, in **Position** on a map or in **Views → 3D world**. Copy the one-use code. It expires in ten minutes.
3. In the browser, choose **Pair desktop preview** in the tool header, **Position** or **3D world**. On narrow screens, use the link icon. Paste the code and select **Connect preview**. Allow local network access if the browser prompts you.
4. On a map, wait for **Iris · Desktop**. Open **Regions → Preview region** to inspect one region. Select **Both** to compare the noise with the chosen biomes. Select a legend entry to highlight it. **Position → Save map** saves the square map as a PNG.
5. In **Hydrology**, choose **Sample water** to inspect rivers at the current map center. If coverage is still loading, sample again.
6. In **3D world**, enter a seed and region coordinates. Studio loads the whole region. Region `-1, 0` spans chunk X `-32` to `-1` and chunk Z `0` to `31`.
7. Use the [slice controls](#slice-and-walk-through-terrain) to isolate an area. The download icon saves a PNG.

The same link works across tools. In **Noise**, evaluate a generator or expression with **Sample with Iris**. In **Cave explorer → Cave design**, compare **Sample design** with **Combined carving**. Use **Generate variants** in **Object designer**, **Render model** in **Objects** or **Assemble** in **Jigsaw replay**. **Compare objects** uses the active link automatically for procedural recipes. Changing a preview seed leaves the saved recipe intact.

The link uses loopback on this computer. Desktop checks the project fingerprint and generates from its own isolated snapshot. The browser sends resource keys, seeds, coordinates and preview options, including any selected region or highlight. The link grants no project writes. Use desktop for **Pregeneration**. Choose **End preview link** to disconnect and return to offline sketches. Editing or closing either project also ends sharing. To preview a changed project, open the updated ZIP on desktop and pair again. Sessions expire after one hour.

## Pair a local server

Pair the desktop app or the [hosted editor](https://iris.volmitsoftware.com) with a Bukkit server that has the authoring pack installed. On the same computer this needs no setup. For a server elsewhere, first [give it an HTTPS address](#pair-a-server-on-another-computer). For example, `plugins/Iris/packs/overworld/dimensions/overworld.json` corresponds to `pack=overworld`.

1. Run `/iris studio editor pack=overworld` in the local console or as a player with `iris.all`. The console reports a private `.pair` file in the Iris data folder. In game, click the first message to copy the code and the second to open the hosted editor.
2. In **Projects**, choose **Connect to server** and open the file or paste the code. Check the server address, fingerprint and pack. Select **Open server draft**. If Chrome asks to reach devices on your local network, allow it. The code works once for ten minutes. Issuing a new code closes the previous link.
3. Edit the local draft. The default read-only link transfers authoring resources, including models and images. The server pack and running worlds stay unchanged.
4. Select **Server snapshot** and **Check for updates**. Use the comparison button beside each file to see the local and incoming values. Files changed in both copies start unchecked. Selecting one replaces your copy, including a deletion. **Import selected** records the changes as a single undoable edit.

On a graphical Bukkit host with `gui.useServerLaunchedGuis` enabled, the local console can open the connection form while issuing a code. Both shortcuts leave the code in the private file. Select **Open .pair file** and choose the file named in the console.

- For a browser, run `iris studio editor pack=overworld launch=web`. It opens the hosted editor. To use a local copy instead, extract the standalone web ZIP into `plugins/Iris/studio/` so `index.html`, `static/` and `packages/` sit together.
- On a Mac with Iris Studio installed, run `iris studio editor pack=overworld launch=desktop`.
- For a headless server or an editor already open, omit `launch` or use `launch=manual`. If a shortcut fails, use the file from the same command before it expires.

To go straight to the connection form, open the browser build’s `index.html#connect`. On a Mac, **Open Studio desktop** opens the installed app with a blank form. To fill in the details from the console, select the `.pair` file in Finder and choose **Open With → Iris Studio**. Finish or close any open project first. Review the pack, server address, fingerprint and access level before choosing **Open server draft**. Keep the file private and never put the code in a URL.

Every link, including a read-only one, also sends the server's block, item and other registry keys with its Iris and Minecraft versions. It expires one hour after pairing. **Disconnect** keeps the local draft. Closing the project also forgets the link. Run `/iris studio editor stop=true` to revoke the session and close the listener.

### Pair a server on another computer

Browsers only allow plain HTTP to the same computer, so a remote server needs an HTTPS address. Set up `studio.editor` in the [Iris settings](/iris/03-configuration#studio) in one of these ways, then issue a new code.

With a reverse proxy or tunnel that already has a certificate, forward it to a fixed local port. Use its public address as `advertisedUrl`, without a path.

```json
"editor": {
  "port": 8443,
  "advertisedUrl": "https://iris.example.com"
}
```

Without a proxy, let Iris serve the certificate. Put both PEM files in `plugins/Iris/` and open the port in your firewall. Browsers reject a self-signed certificate.

```json
"editor": {
  "listenAddress": "0.0.0.0",
  "port": 8443,
  "advertisedUrl": "https://iris.example.com:8443",
  "tlsCertificate": "studio-cert.pem",
  "tlsPrivateKey": "studio-key.pem"
}
```

The listener runs only while a code or session is active. A server that cannot expose an HTTPS port cannot pair remotely. Use ZIP export for it.

### Review and apply server changes

To edit an installed authoring pack, start with a code issued by the **local console** using `iris studio editor pack=overworld apply=true`. Keep the file private. The grant allows writes to this pack for the life of the session. Changes stay in your draft until you apply them. Apply needs the same version of Iris and Studio. **Server snapshot** shows both.

1. Close in-game Studio and make sure no engine uses the authoring directory. Select **Server snapshot** and **Check for updates**. Resolve incoming changes first.
2. Select **Review Apply**. Inspect the file list, including any deletions. Select a file to see the change from the installed pack to the draft. Resolve any project errors before continuing.
3. Check **Replace these files on the server** and select **Apply to server**. Iris checks the original revision, validates a staged copy, retains the previous folder under `plugins/Iris/packs/.backups/` and reloads the authoring pack. The editor reads the installed files back and reports the verified revision and backup folder.

If the source changes during review, check for updates again. Apply supports the paired dimension and its JSON resources, PNG images and IOB models. For large transfers above 12 MiB of changed files, use ZIP export. Existing world copies keep their own terrain and packs.

### Monitor the server

In **Server snapshot**, select **Server diagnostics** to see the current Iris version, authoring pack use, in-game Studio activity, pending operations and the last recorded validation counts. The panel refreshes every three seconds while open. During [pregeneration](/iris/07-pregeneration), it shows progress, chunks in flight, failures, generation rate and estimated time remaining for the server-wide job. The job can belong to another world.

To control that job, pair with `/iris studio editor pack=overworld pregen=true`. The panel then names the world and offers **Pause**, **Resume** and **Cancel pregeneration**. Cancelling finishes the chunks in flight first. The buttons only affect the job on screen. If it ends and another starts, wait for the panel to refresh.

## Review a local build

A development preview opened from disk can refresh after a new local build. Complete the creation wizard or close any open dialog, finish editing the current field and wait for **Draft saved**. Disconnect server and desktop preview links before refreshing. After the page refreshes, the saved project reopens at the selected tool or resource. The distributed browser client opens without automatic refresh.

## Connect a local MCP agent

1. Open a project in the desktop app. Select **Agent access (MCP)** in the footer.
2. Choose **Read only** for inspection or **Edit draft** for navigation and undoable pack edits. While enabled, local programs running under your account can use this access.
3. In your MCP client, add a local stdio server. Use the executable path shown in the panel as the command with no arguments. For example, in a shell with Codex CLI installed, substitute that path for the example below.

```sh
codex mcp add iris-studio -- "/path/to/iris-studio-mcp"
```

Ask the agent to inspect the active project with `iris_project`. To see the same view you see, use `iris_views` and pass the zero-based canvas index to `iris_viewport`. This captures the preview, including its cuts or map selection. Use `iris_render` for a specific resource, `iris_map` for a map or `iris_region` for a generated region. For a tree comparison, keep the seed and variant fixed and ask for images before and after the change.

To compare water with terrain, request `iris_map` with layer `RIVER` and then `iris_region` with the same seed. Both default to the region selected in **3D world**. The map reports its center in blocks, its scale in blocks per pixel and whether the plan is complete. If `complete` is false, request the map again before treating blank space as dry land. For another region, use region indices in `iris_region` and block coordinates in `iris_map`. For example, region (−1, 0) has its center at (−256, 256). A scale of 1 covers that whole region.

At scales 1 and 2, inspect `materialSamples` for the number of map pixels per surface block. A pixel can span several blocks at scale 2. Set `surfaceMaterials` to `true` for block colors or `false` for feature colors. The returned `surfaceMaterials` flag tells you which colors the PNG uses. A partial plan can have no surface samples.

With **Edit draft**, ask the agent to check an edit with `dryRun` first. The edit must use the current project revision. Review the result with `iris_validate` and **Undo** if needed. Server Apply, export and deployment stay outside the agent tools. Select **Off** or leave the project to end access.

## Edit a local draft

**Open folder** accepts a pack root. **Open ZIP** accepts the pack files at the archive root or in a wrapper directory. Choose one pack containing `dimensions/<key>.json`. The editor works on a copy and stores drafts in the application’s local data or the browser profile. Export a ZIP before clearing browser storage or moving to another machine.

**Projects** waits for pending saves before closing the draft. Select **Keep editing** to stay in the workspace. Returning through **Recent projects** restores the open tabs, selected tool, seed, map position, region coordinates, viewing angle and slice ranges saved when you returned to Projects. Workspace settings stay on this device.

If a save fails, select **Unsaved** in the status bar. Free up local storage and select **Retry save**, or use **Save recovery ZIP** to copy the current project files even if the pack has validation errors. Check the downloaded file before choosing **Close after backup**. Use **Open ZIP** to resume from that copy. The archive excludes local version history.

### Find a setting or switch files

Select **Search everywhere** in the top toolbar or press **Command+K** on Mac or **Ctrl+K** on Windows and Linux while outside a text field. Search the current project by file path, key, value or tool name. Use **Files**, **Settings** or **Actions** to narrow the results. Press the up and down arrows to select a result, **Enter** to open it or **Escape** to close search.

For example, search for `oak_stairs` and select the palette entry in the biome you want. Studio opens the matching list item in **Settings**. To look for an optional property that the current resource omits, use **Settings → Available keys** in the search panel. This opens the nested settings browser with the same search text. **Locate** selects a property. **Add path** creates missing parents and their initial values in one undoable edit.

Open **Pack** to browse files. Studio keeps up to 15 editor tabs and remembers each file’s location, filter and active pane. Opening another file closes the least recently used tab. Use **Open editors** to find a tab outside the visible strip. Middle-click a tab to close it. Right-click for options to close the other tabs or those to its left or right. Closing a tab keeps your edits. Switch to **Views** to use the map and design tools.

In **Pack**, search for all or part of a file path. Choose a JSON file and open **Settings**. **All** includes optional properties the file omits. **Set** shows the properties it contains. Hover over a row for help. Expand a nested object in place or select a setting to inspect its path, allowed range and supported formats. List positions in paths start at zero.

To compare land distribution, open the dimension file with **Command+E** or **Ctrl+E**, find `landChance` and select its row. Try **Archipelago** or **Continental** and choose **Expand comparison**. The two sketches use the same seed. **Apply value** writes just this setting in one edit. **Discard** resets the preview. Selected biome, water and noise settings also support comparisons. These sketches estimate the effect of an edit. Generate with Iris to check the result.

For terrain and cave sampling, choose an interval of 1, 2, 4 or 8 blocks. Biome bounds support 4, 8, 16 or 32 blocks. If an imported dimension uses an unsupported interval, select the issue in **Export dimension** to correct it in the inspector.

Open **Source** to inspect the current JSON without editing it. **Full file** shows the saved formatting. When a setting or a nested object is selected, **Selection** formats just that value. The path above the text uses zero-based list positions.

For a procedural setting such as a stem’s `taper`, select its row and select **Edit curve**. Choose **Keyframes**. Drag a point, click the graph to add a point, or enter exact positions and values below it. Positions run from 0 at the base to 1 at the tip. **Apply taper** saves the curve in one edit. **Cancel** leaves the resource unchanged.

### Edit settings and references

1. Open `regions/starter.json` and select **Land biomes**. **Add item** can add a reference or a weighted entry. Follow the arrow beside an existing reference to edit the linked biome. **Back** returns to the source.
2. Open **Layers**, the first item, **Palette**, and its first item. Select **Block**, search for `oak_stairs`, select a facing and choose **Use block**. The **Data** object holds the selected block states. Select **Add** next to a state to set it explicitly. Removing a state lets the block use its default.
3. Use **Root** to return to the resource. Search for a property at the current level, then select **Add** to insert it. **Add property** also supports custom keys and value types. Confirm text and numbers with Enter or **Set**. Changes go into the local draft.
4. Use **References** to follow incoming and outgoing links. **Pack references** searches links across the pack. **Manage resource** lets you duplicate or rename a file and review affected references. Renaming updates recognized references in the same revision. **Undo** and **Redo** move through saved revisions, including after reopening the draft.

### Reuse a block and edit pack mods

1. Open **Views → Blocks and mods**. Use **New blocks** in an empty library or the plus beside the resource search to create a block. Enter a key such as `roof`.
2. Select **Edit block and states**, choose `oak_stairs` and set the facing. Choose **Use block**. **Choose backup** sets a fallback material for versions that cannot create the primary block.
3. Open a palette and choose **Pack blocks** in the picker. Select `roof`. The preview uses its inherited states. Set a different facing for this placement or select **Default** to inherit the definition. **Used by** lists links back to the settings that reference this block.
4. To create a pack modification, choose the plus beside the resource search and select **mods**. Choose a target dimension or leave it empty. A sea level of `-1` keeps the original fluid height.
5. Use a replacement rule to swap biomes, regions, objects or noise styles. **Replace blocks** opens the picker twice. Choose the material to match first, then the replacement. Edit the replacement palette, exact state matching and chance on the rule.
6. Choose **Inject biome** to add a biome to a region. **Place object in biome** and **Place object in region** select a target and an object. Set chance and density, then open the placement settings for additional conditions. These rules live in the mod file and leave the original resources intact.

### Reuse projects and components

1. Start from a built-in world or open a draft. Choose **Export dimension → Save as template** for the whole project. For a component, open the file and choose **Manage resource → Save as template**. Component templates include the files reached through recognized Iris references.
2. Enter a template name and an optional collection. Select the starting parameters you want to change each time. The name and other top-level settings appear first. Use **Filter parameters** to find nested settings such as generator heights. Choose **Save template**.
3. Open **My templates** from the welcome screen, **Overview** or **New resource**. Search by collection, file or name. Select a star to mark a favorite. **Organize** changes the collection or removes a template from this device.
4. Select the template, choose a key and set its starting values. A dimension opens as a new draft. For a component, open the destination project first. Review the file list. Studio renames conflicting dependencies and updates the copied references. For a biome, choose **Add to region**, select a region and choose **Land**, **Sea**, **Shore** or **Caves**. **Add to project** makes the import and assignment one undoable edit.

To reuse part of an Overworld or Underworld pack, open **Overview → My templates → Browse Iris templates**. Choose a source and search its regions, biomes, caves, generators, procedural recipes, objects or expressions. For example, select **Underworld → Biomes**, search for `Emberbark Woods`, enter `glow` as the resource key and choose **Add to region**. Review the destination paths and select **Add to project**. The copy uses the destination dimension’s hydrology settings.

Use **Export template ZIP** and **My templates → Import template ZIP** to transfer a template. The library stores its own copy. Editing or removing a template leaves existing drafts intact.

### Compare and restore versions

Open **History** and choose **Name version** to keep a checkpoint. Editing after **Undo** replaces the later revisions. Named versions remain available under **Named versions**.

Select a revision to compare it with your draft. Select the current revision to compare it with the preceding one. Choose a changed file to see individual settings or preview a model or image. **Restore this file** copies one file and leaves its dependencies unchanged. **Restore version** brings back the full snapshot. Both actions add a revision you can undo.

Use **Open as copy** to start a separate draft or **Save version ZIP** to export that snapshot. The revision list stays on this device. Exported packs and duplicate projects contain only the chosen files.

**Search nested** searches paths, settings and stored values below the current level. Return to **Root** before searching the whole resource. For example, in a dimension enter `hydrology climate enabled`. **Locate** takes you to the matching row. **Add path** creates any missing parent objects or list entries and selects the new setting. Set the switch and review the result. **Undo** reverses each edit.

Select a setting to inspect the available controls. Use the RGB sliders or enter a hex color such as `#548D42` for a map color. **Value format** switches between supported representations, including a plain reference and a weighted entry. **Extract snippet** saves an inline object under its [snippet type](/iris/24-pack-mods-snippets) and points the setting at that file. **Inline copy** copies a referenced snippet back into the current resource. Subsequent edits to the snippet leave this copy unchanged.

Open a dimension or region in **Pack** and choose **Expand preview**. Use the four icons to switch between **Biome map**, **Height map**, **Rivers map** and **3D terrain**. A dimension preview uses the selected dimension. A region preview focuses the terrain on that region even when the dimension does not reference it. Neither operation changes the pack.

Choose **Measure preview** and drag a rectangle on the map. **3D terrain** opens the 512 × 512 block region at the center of the rectangle. Without a selection it uses the map center. Switch to **Rivers map** to see the same region at one block per pixel. Use **Pop out Preview** to keep that resource visible while editing another file. Each window follows edits and undo independently. Desktop generates these previews with Iris. The browser estimates them locally.

Select a biome in **Pack** or **Views → Geography**. **3D terrain** shows the current MCA region with the chosen biome across all 32 × 32 chunks. Use the [three rulers](#slice-and-walk-through-terrain) to cut into it. **Layers** shows the stack of surface materials. **Height map** and **Rivers map** use the same biome and seed. To inspect a channel, measure a rectangle on **Rivers map** and switch to **3D terrain**. Choose **Show surface materials** to see block percentages for the selection.

In packs with multiple dimensions, Studio checks the main dimension first, then the other dimensions in key order. It uses the first dimension that includes the region or biome. Unassigned resources use the main dimension. The preview leaves the pack’s assignments unchanged.

Under **Design** in a region, enter a biome key and choose a landscape to create the biome and generator and add the biome to `landBiomes`. In a biome, enter a tree key and choose **Branching oak** or **Tall spruce** to create and place a recipe. **Add a placement** links an existing model, procedural object, cave, structure or spawner. To import a model separately, select **New resource**, choose **objects**, enter a resource key and select **Import .iob**.

## Build a material palette

Choose **Palettes** or press P. Search the palette list for a biome and choose **Surface**, **Sea floor**, **Cave ceiling**, **Walls** or **Slabs**. Choose the dimension to edit base rock or fluid instead. **Layer settings** opens every setting on a layer, including slope conditions and generator style.

1. Select **Material templates** and **Replace with Forest floor**, or use **Append Forest floor** to keep the existing layers above it.
2. Select **Layer 1**. Set **Min thickness** to `1` and **Max thickness** to `3`. Use the arrows to change the order. The first layer sits at the surface.
3. Click a block to replace it, or use **Add block** to choose another material and its block states. Each weight is relative to the sum in that layer. A weight of `3` beside a weight of `1` gives the first block three quarters of the selection range.
4. Use **Only this layer** to isolate the selection. **Resample** changes the sample without editing the pack. Right-drag to orbit around a block and use the three rulers to slice the layers. **Save palette image** saves the current view, including the cuts. **Pop out Preview** keeps the sample visible while you edit the layers.

## Import and place a fixed object

Open **Views → Objects**, select **Import .iob**, enter `crystal` and choose an [Iris model](/iris/19-objects). Select a model in the sidebar to see its dimensions, block states and existing placements. **Replace object** keeps the resource key and changes the model everywhere that key is used. **Save file** saves the original binary.

Left-drag to pan, right-drag to orbit and scroll to zoom. Use the [three rulers](#slice-and-walk-through-terrain) to isolate part of the model. Select a material to highlight matching blocks. The saved model stays unchanged.

Select **Place object** and choose a biome or region. Set **Chance per chunk** to `0.32`, **Density per chunk** to `2` and the placement mode to **MAX_HEIGHT**. For a minimum distance between origins, set **Spacing** in blocks. A positive value replaces density with one candidate per chunk.

**Placed** shows a 512 × 512 block region with your proposed settings. Choose **Original** to generate the same area without the edit. Studio counts changed blocks and columns, including changes to nearby features. Select **Focus changed blocks** to frame the change closest to the center. Switch between **Original** and **Placed** to compare the same cut, or choose **Object** to inspect the model alone.

Choose **On water** to anchor at the fluid surface or **Underwater** to anchor on the bed. Iris waterlogs supported submerged blocks. Use **Y offset** to shift the placement vertically. For a hanging model, choose **CEILING_HANG** and inspect a region with carved openings.

Desktop uses Iris for the comparison. Browser previews estimate terrain and object positions. **Sampled objects** means the sketch displays a subset of dense placements. **Cancel** leaves the project unchanged. **Add placement** saves the rule and opens its [placement settings](/iris/20-object-placement) for rotation, scale and placement conditions.

## Design a procedural object

1. Go to **Views → Object designer → New template**. Choose **Branching oak**, enter `trees/larch` and select **Create procedural**. The designer opens the new [recipe](/iris/17-procedural-objects).
2. Select the trunk under **Parts**. Use the pencil beside **length** to set a range of `11` to `15`. For **taper**, choose **Keyframes** and click the graph to edit its profile. Position `0` is the start and `1` is the end. Apply each edit to update the sketch.
3. Select **Add child → Add blob**. Choose the crown role and set the X offset to `3`. In **Hierarchy**, select **Subtree** to isolate the selected part and its descendants. Choose **Whole model** to see all parts again. **Save part** stores a copy and its materials in your local library. Select another parent and use **Add child** to insert it. **Move part** reattaches an existing subtree.
4. Under **Materials**, choose a block for each role. Renaming a role updates references to it within the recipe. **Add rule** adds a conditional material. Set its face and chance, or open **Edit rules** for all conditions.
5. Under **Variants**, select a thumbnail and try a **Preview seed**. **Use seed** writes it to the recipe. Select parameters under **Mutation locks** to preserve them when you click **Mutate**. Use **Undo** to restore the previous values.
6. Under **Placement**, choose **Place object** to use the recipe or **Place #2** to use just variant 2. Variants start at zero. Choose the target biome or region, [compare the placement](#import-and-place-a-fixed-object) and select **Add placement**.

The construction sketch approximates shape and materials during editing. On desktop or in a paired browser, **Generate variants** builds the models with Iris.

### Compare two models

Open **Views → Compare objects** and choose a model above each preview. Fixed IOB objects appear directly. Procedural objects start as sketches. The bundled engine or a paired desktop generates the variants automatically. The **Iris** label identifies the generated result.

Each side has its own camera and three slice rulers. Use the arrows below a procedural object to change variants. Drag the vertical divider to give one side more room. Drag the horizontal divider to resize both previews together. The table below lists block counts by state. **Change** is the right count minus the left count. Select a block to inspect it or use **Swap sides** to reverse the comparison.

## Shape a terrain generator

Open **Views → Noise** or press N. Select a generator in the file list. **Continents**, **Ridges**, **Valleys**, **Dunes** and **Eroded cliffs** replace its layers. **Undo** restores the previous list.

1. Select a row under **Layer**. Its thumbnail shows a sketch of that branch. Click the larger style preview to browse [noise styles](/iris/45-noise-atlas). Adjust zoom, exponent, cell frequency and opacity. Choose **Set style seed** to give several styles the same seed.
2. **Add layer** contributes another field to the output. **Add fracture** uses a child layer to distort the selected layer’s coordinates. To move a whole branch, choose **Move branch…** and select its new parent. Choose the output row to make a fracture a top-level layer. **Solo** previews just the selected branch as a sketch.
3. Use **Add style warp** to distort the style itself. Adjust **Strength** and **Zoom**. Add a second warp to distort the first. Removing a warp keeps its children.
4. Under **Output**, choose **Average** to combine layers by opacity or **Multiply** to use them as masks. Adjust interpolation, offsets, cliffs and cells. **Choose cliff source** varies the step height between the minimum and maximum. See [Generators, Noise & Expressions](/iris/14-generators-noise) for how interpolation groups affect height.
5. Choose **Use in biome**, select a biome and enter minimum and maximum offsets of `4` and `54`. At sea level 63 this gives the generator a band from Y 67 to 117. Other generator groups can contribute more height.

Under **View**, set the seed, center and span. The map shows the generator before biome height bands are applied. Studio sketches the field using cached Iris style samples. On desktop, the bundled engine samples the full generator or expression automatically when editing or movement pauses. **Iris** marks the sampled result. In a paired browser, choose **Sample with Iris** to request a sample. The offline browser and **Solo** refine the sketch to 512 × 512 samples. A selection stays over the same area as the sample count increases. Wait for refinement before using **Save noise image** or **Create heightmap**. Changing a linked expression, snippet or image updates the preview in its own window. You can work on an independent generator while other biomes and regions are unfinished. Expressions that read world data require the full pack.

Drag the 2D field to pan, scroll to zoom and click to read a value. Choose **Measure area** and drag a rectangle to restrict the histogram, range, mean and counts to the selection. Middle-drag to pan while measuring. Right-click to clear the selection. **3D** shows relief. **Fit range** stretches the displayed colors and heights. Values and the histogram keep their original scale.

Use **Pop out Preview** to monitor several generators while editing. Each window retains its own seed, position and span. Switch between the map and relief in the window header. **Dock Preview** returns the field to the editor.

To design an expression, select **New expression** and enter `island`. Select **Island**, add a variable named `radius` with a value of `240` and set **Formula** to `max(0, 1 - sqrt(x*x + y*y) / radius)`. In 2D, `y` is world Z. Return to the generator, select a layer and choose **Expression → island**. Use the desktop engine to evaluate expressions that depend on Iris streams or custom functions.

## Place a PNG in the world

Open **Views → Image maps** or press I. Select **Import .png** in an empty library or **Import PNG** above an existing map, enter `coast` and choose a [supported PNG](/iris/37-image-maps). Each source lives under `images/`. Its interpretation lives separately under `image-maps/`, so one image can supply several maps.

1. Select **Create image map**, choose a map type compatible with the source and click **Create map**. Alternatively, **Create heightmap** in the Noise view saves the sampled field as a 16-bit grayscale PNG. Values below zero and above one are clipped to that interval.
2. For a grayscale heightmap, set the minimum and maximum terrain heights to `67` and `124`. Under **Position**, choose four blocks per pixel and **DEG_90**. **Center source** puts the center pixel at the specified world origin.
3. Click a pixel in either view to inspect the source coordinates, world coordinates and decoded result. The world view faces north. Drag to pan and scroll to zoom. The dimmed area outside the source uses the selected [out-of-bounds rule](/iris/43-image-map-config-coordinates).
4. Choose **Bindings → Bind to dimension**, choose **TERRAIN_HEIGHT** and click **Add binding**. For a separate grayscale mask, add a **MASK** binding named `inlet`. Return to the height binding and use **Add mask** to choose `inlet`. **SUBTRACT** removes the mask weight from the accumulated weight. Renaming the binding here updates its mask references.
5. For an RGB color map, open **Legend** and choose **SURFACE_BLOCK**, **REGION** or **BIOME**. Click each source color and use **Assign target**. Review unknown and ambiguous pixels. Bind the map to the same application under **Bindings**. A biome target must occur in exactly one land, sea or shore role.

For a scalar map such as a grayscale heightmap, choose **Sample with Iris** on desktop or in a paired browser. **Iris samples** shows the normalized source values before masks and grid overlays. Check the displayed center and span, then pan or zoom the world view and sample again to inspect another area.

**Replace PNG** changes every map that reads that source. **Save source** copies the PNG without applying the map’s transforms. **Save interpretation** saves the world preview.

## Design and assign a cave

Open **Views → Cave explorer** (**F1**) and choose **Region caves**. The inverted view shows air in mint, water in blue and lava in orange between solid layers. Open sky and exposed water are hidden. Other sheltered spaces, such as the gap under a bridge, can appear alongside caves.

In **3D**, adjust the [three rulers](#slice-and-walk-through-terrain) to inspect a volume. Choose **All** for the whole region. For a flat cut, choose **Section**, then **X**, **Y** or **Z**. A horizontal section starts at the layer with the most visible blocks. Click the ruler and use the arrow keys to step through adjacent slices. Pop out **Region caves** to watch the region update as you edit the pack.

1. Choose **Cave design** to inspect an individual resource. Select **Cave templates → Flooded chambers**, enter `pools` and choose **Create caves**.
2. In **Shape**, set the cavern size and height. Choose **Add pillars** and use the sliders icon beside thickness to vary it between two values. Choose a noise style to distribute the range. Under **Limits**, set the bottom and top in world Y. **Fluids** sets the water or lava level and floor requirement.
3. Choose **Assign cave**, select a dimension, region or biome and choose how its shapes combine with the parent. **ADD** keeps inherited shapes, **REPLACE** starts a new list and **DISABLE** suppresses the shapes at this level. Noise profiles have a separate selection. A host can use one named noise profile or one `caveProfile` setting.
4. Set the center under **Position**. Inspect a 64-block cube with **Across X**, **Across Z**, **From above** or **3D cutaway**. Move the slice slider and point at a flat slice to read coordinates, material and any assigned biome. **Save cave image** saves the current view as a PNG.

The shape sketch approximates the openings, pillars and fluids. On desktop or in a paired browser, **Sample design** runs the named design through Iris. **Combined carving** runs the pack's carving at the same position and shows grottos and sinking rivers with their standing and falling water. After both samples, **Difference** shows shared openings in mint, design-only openings in gold and combined-only openings in pink. **Density** is available for noise profiles. See [Caves and carving](/iris/15-caves-carving) for shape parameters, cave biome selection and fluids.

## Shape rivers, ponds and underground water

1. Open **Views → Hydrology** (H) and select a dimension. Choose **Water templates → Mountain stream** to turn on hydrology, set a catchment threshold and add a gravel and andesite bed. A template changes the named features and keeps unrelated tiers and settings.
2. In **Channels**, choose a tier. Set its half-width range, depth, bank style, waterfall drop and estuary. Add blocks to the bed, shore and bank palettes. Use **Add water plant** to place seagrass on the floor, lily pads on the water surface or reeds along the bank.
3. Use **Climate** for wet and dry zones, drainage and bank slope. **Ponds** controls natural and seeded ponds, dams, lakes and shelves. **Coasts** sets the shape of sea inlets and grottos. **Caves** sets how far sinking rivers run and drop, the lowest Y they may reach, their waterfalls and the hall at the end. **Passages**, in both tabs, picks the tunnel or cavern that grottos and sinking rivers lead into. To use lava below a cave pool cutoff, choose **Fluids → Add lava and crust**, then choose `lava` as the deep fluid under **Caves**. Set its upper limit in world Y.
4. Select a region or biome. Under **Policy**, choose **Wetlands** or set rainfall and pond density directly. **Effective policy** lists the source of each override. Select a parent when several regions or parent biomes can place this biome. Inheriting a setting removes its local override. **No plants** writes an empty decorator list to keep inherited plants out. A local wetness range replaces both inherited bounds.
5. Choose **Channel** or **Pond** to inspect a material sample. Scroll to zoom, left-drag to pan, right-drag to orbit and use the three rulers to cut through the bed. **Pop out Preview** keeps the sample visible as you edit. **Save water image** saves the current angle and cuts.
6. Select **Map** to see where the draft places water. On desktop, Iris samples the map automatically. In a paired browser, choose **Sample water** for the main dimension. Drag a rectangle to measure the share of each water feature within it. The percentages include dry space. Right-click to clear the selection. Middle-drag or use arrow keys to pan. Scroll to zoom. **Fit current region** frames all 512 × 512 blocks around the selection or map center.
7. Choose **3D** to inspect that region alongside the hydrology settings. Change **Water density** under **Climate** and watch the terrain update. **Pop out Preview** keeps the region visible in a separate window. Switch to **Map** to inspect the same location. These two views follow the dimension selected in Hydrology, including a secondary dimension.
8. For the main dimension, open **Rivers map** or press **4**. Desktop draws water as Iris resolves each area. The legend marks partial percentages with **so far** and updates a measured selection as the plan fills in. Click a feature in the legend to highlight it and click it again to clear the highlight. Highlighting leaves the measured area and percentages unchanged. Use two blocks per pixel or closer for detailed coverage. **Refresh water** resumes an incomplete plan. Select **View in 3D** to open the region containing the center of your selection or the map. In **3D world**, choose **Rivers in this region** to return to the water plan at one block per pixel.

To compare the map with the blocks in **3D**, use **Fit current region** or zoom to two blocks per pixel or closer. At a boundary, a pixel can include several blocks. Studio uses a material from the feature shown in that pixel. Zoom to one block per pixel to inspect individual columns. When the visible samples include lava, obsidian or other blocks besides water, the map uses block colors by default. A water-only map starts in feature colors. Use the palette icon beside the percentages to switch between **Show water features** and **Show surface materials**. A paired browser can use surface samples from the desktop preview. Hover over a channel to read its material. A lava stream can have an obsidian edge where it meets a pond. If water spills over that edge, the map reports water. Lower the upper **Y** limit in **3D** to see the obsidian underneath. Drag a rectangle to measure both features and materials as a share of the selected area. Features without a material sample keep their feature colors.

When a channel crosses a biome boundary, follow it upstream in **Rivers**. Iris uses the fluid at the upstream end of each stretch, so the channel can carry water into a biome that fills its own channels with lava. For ponds and lakes, the policy at the basin floor determines the fluid. With an obsidian seam configured for lava, a lava fall can form a crust over water. Use **Show surface materials** to locate the crust and lower the upper **Y** limit in **3D** to inspect the water below. Use the desktop preview to check where a stretch changes fluid. The offline browser estimates fluid from the local biome.

To inspect a **Grotto**, open its region in **3D world** and lower the upper **Y** limit to see beneath the roof. The map shows the grotto’s footprint, which can include dry edges. Check the fluid in 3D. A sea inlet can contain lava in a dimension that uses lava for its ocean.

In **Hydrology**, select **Region caves** to inspect enclosed spaces in the same region as **3D**. The wave icon toggles **Fluids only**. Blue marks water and orange marks lava. Use **Section** to inspect one layer. Switch between terrain and caves to keep a separate camera and cuts for each view.

In Hydrology, let the region finish and return to **Map**. From **3D world**, return to **Rivers**. If you return while the region is building, Rivers refreshes when the last tile arrives. At one block per pixel, hover over a pool to identify the highest pool fluid in that column. Surface features take priority where they overlap a pool. To see beneath a river, select an area on **Rivers** and open **Cave explorer** (F1). Choose **Rivers in this region** to return to the map. After changing the pack or seed, generate the region again to see its pools.

To compare pools with biome boundaries, open **Biomes** and turn on **Water**. On desktop, select **Use bundled Iris** and **Picks**. The overlay keeps the underlying biome names and percentages. At a wider zoom, a single lava pool takes priority over water pools in the same map pixel. Use two blocks per pixel or closer on **Rivers** for the fluid breakdown. Disabling the mantle or its `RIVER_HYDROLOGY` component leaves surface channels and ponds in the plan and skips cave pools and falling water.

Desktop uses the bundled Iris engine. The unpaired browser estimates streams, rivers, ponds and lakes from the draft. Its map and terrain share the same estimated watercourses. The browser estimates standing pools from the cave floor at four-block intervals and shows them on the map after the region loads. The 3D estimate uses the draft’s fluid, bed, shore depth and bank materials. Connected pond and lake cells share one water level within the region. At two blocks per pixel or closer, the browser estimates drops from the same water levels as the 3D view. A channel drop of at least two blocks appears as a cascade until it reaches the upstream tier’s `waterfallMinDrop` setting. Larger drops and drops exactly at that threshold appear as waterfalls. A one-block drop keeps its channel label. **Channel**, **Pond** and the estimated region show bed plants below the waterline, surface plants on still water and shore plants on dry ground. Tall seagrass needs room for both halves and a full block of water above the top. For stacked plants, **Top threshold** controls where the top palette begins. A threshold of 1 uses it only for the tip. The sea biome list selects the biome. Its terrain generator can put the ground above sea level, so a sea assignment alone does not flood the terrain. Use desktop to check the final drainage, bank shape, waterfalls and underground water.

If several dimensions use the same region or biome, its **Policy** fluid list includes the profiles available in every participating dimension with hydrology enabled. A seam such as obsidian can line an edge. To use a fluid inside the channel, choose a filling profile or inherit the parent setting. In **Channels**, switch tiers while **3D** stays open to inspect the effect of each edit.

When hydrology is enabled, open **Project issues** to locate invalid tier thresholds, fluid references, plant settings and area ranges. Select an error to open its setting. For example, if the minimum pond area exceeds the maximum, reduce **minArea** or raise **maxArea** under **Ponds → Natural ponds**. **Save ZIP** becomes available when all blocking errors are resolved.

See [Hydrology](/iris/36-rivers), [Hydrology policy](/iris/36b-river-policy) and [Water inspection](/iris/36c-river-inspection) for rules and map colors.

## Assemble a structure

Open **Views → Jigsaw replay** (J). Select **Structure templates** and choose **Basic dungeon**, **Branching tunnels** or **Modular settlement**. Enter a key such as `hearth`. Leave placement selected to add the kit to the dimension. **Create structure** creates the fixed models, pieces, weighted pools and structure in one edit.

1. Set **Assembly seed** and select **Assemble**. The offline sketch approximates joins and collisions. Desktop and paired browsers use the [Iris assembly rules](/iris/21b-jigsaw-resources), including themes, minimum counts, neighboring connectors and required caps. Edits invalidate the previous result. Assemble again after changing the graph.
2. Use the timeline, **Next piece** or **Next rejection** to inspect a decision. A blue footprint is the selected piece, green shows earlier placements and red marks a rejected bound. Click a footprint to go to its placement. **Textured model** shows the assembled objects. **Cutaway** opens the middle of the model. Adjust both ends of the X, Y and Z rulers to isolate a smaller section. Right-drag a block to orbit, left-drag to pan and scroll to zoom. The same controls work in **Jigsaw connections → 3D piece**.
3. Under **Graph**, open the paths pool. Select an entry to set its chance and weight. **Empty end** adds a weighted choice that stops a branch. A mandatory fallback needs a compatible terminal piece. **Edit member piece** opens the connector inspector.
4. In **Jigsaw connections** (F4), select a point or connector row. **Move on grid** sets X and Z with a click. Y remains adjustable. **Snap to face** centers the connector on its chosen face. Use **Matches** to check the target name, channel, orientation and joint against candidates. Spaces and case count. Select a candidate to inspect its matching connector.
5. **Piece** sets the fixed object and collision and rotation flags. **Rules** sets depth, counts, allowed themes and terminal behavior. Return to **Jigsaw replay → Placement** to choose a dimension, region or biome and configure the distribution, anchor and terrain settings. Placement determines where Iris attempts the structure in the world. The replay assembles the pieces around a local origin.

**Placement** shows the candidate chunks for this structure. Change **World seed** to test another distribution. **Assembly seed** controls how the pieces fit together in the model. Desktop checks the dimension, region and biome rules at each chunk. The browser estimates the distribution locally. In a paired browser, choose **Sample placements** to use desktop.

Scroll to zoom and middle-drag to pan. Drag a rectangle to count candidate chunks inside it and right-click to clear it. Click a marker to read its chunk coordinates. Choose **View in 3D** to open the region containing the marker or the center of the selection. A shared placement can choose a different structure from its list. Use **Pop out Preview** on the textured assembly to keep the model open beside the placement map.

A connector’s **Final block** records its state for capture and export. Imported model bytes stay intact. For vanilla export, match that state to the existing model cell and review the [portable graph requirements](/iris/21b-jigsaw-resources#strict-export-blockers).

## Design geography and vegetation

Select **Views → Geography** (9). Choose a dimension, region or biome in the file list. **Design** on those resources opens the same controls.

1. Set the sea level, build limits, land chance and zoom in the dimension. Use **Create region** to name a new region, choose its first land biome and set rainfall and pond density. Studio adds it to the dimension.
2. Open the region. Choose **Create biome** and a starting point such as **Tundra** or **Meadow**. Give it a name and a key. Choose the terrain, layers, Minecraft biome, local climate, object, ground cover and optional cave.
3. Set **Water policy**. **From climate** uses rainfall and pond density from the local climate. **Wetlands** allows streams and ponds and increases pond density. **No local sources** blocks both types of source. If hydrology is off, turn on **Enable hydrology** to activate it for the named dimension. Leaving the switch off saves the local settings for later.
4. Choose **Fluid profile** or keep **Inherit**. A shared region offers filling fluids common to its enabled dimensions. Profiles used for seams are excluded. Under **Water plants**, **Inherit** follows the parent policy, **None** clears inherited plants and a choice such as **Lily pads** sets a local decorator.
5. Compare **Rivers map** and **3D terrain**. **Biome only** fills the preview with the new biome. Choose **In region** to see where neighboring biomes meet it and how water crosses the boundary. **Create biome** writes the linked files and adds the biome to the land list. A cave selection enables dimension carving. **Undo** reverses the creation and its dimension changes together.
6. Use **+** beside a region or biome list to add an existing resource. Use the up arrow to change adjacency. With plain keys, Iris uses each resource’s rarity. Enter a weight from 1 to 1,000 to switch the list to weights. Remaining plain keys count as one. Return all weighted entries to plain keys to restore rarity selection. See [Regions](/iris/12-regions).
7. Select the biome to edit terrain offsets, follow its generator into **Noise**, or use **Add ground cover** to choose plants and set the placement chance. **Edit material layers** opens the palette inspector. **Edit hydrology** opens the policy for the selected resource.

Check the terrain range below **Elevation shift** before creating the biome. Studio shows world Y for the new terrain and the first land biome with a single generator and explicit integer limits. **Align height** moves the new range to match the other range’s midpoint to the nearest block. The difference between the minimum and maximum stays the same. For example, at sea level 63, aligning rolling hills at Y 66–95 with a plain at Y 159 shifts the hills up 79 blocks to Y 145–174. **Reset elevation shift** restores the preset elevation. Selecting a different terrain shape also resets the shift.

Assignment sketches show approximate shares for the sample area. Select **View map** on desktop to inspect an Iris-generated sample.

### Set the vertical range

Open the dimension in **Pack** and choose **Design → Build limits**. Choose a preset or use the arrows to adjust the floor and ceiling in steps of 16. The ceiling is exclusive. For example, a floor of −64 and a ceiling of 320 give 384 blocks, with the top block at Y 319. The floor must be between −2032 and 2031 and the span must be 16 to 4064 blocks.

**Sea level** uses world Y. **Fit sea level** moves the water surface into the new range when possible. **Logical height** measures the distance from the floor used for teleportation. Choose **Use full height for teleportation** to keep it equal to the span as you resize. **Apply limits** saves the settings together. Use **Undo** to restore them together.

A dimension with no height range uses −64 and 320. In a partial range, Iris supplies 16 for an omitted minimum and 32 for an omitted maximum. The default logical height is 256. If the result is too tall for the range, select the error under **Export dimension** to open **Build limits**.

With a linked range such as `snippet/range/islands`, adjusting sea level or logical height keeps the link. To change the limits for this dimension alone, select **Use a local height range**, change the limits and apply. To edit the shared range, open its file from the dimension’s **Design** pane.

## Configure entities, spawners and loot

Open **Views → Entities and loot** (E) or use **Create spawn group** in the **Design** tab of a dimension, region or biome.

1. Choose **Night patrol**, enter a spawn key such as `rangers` and select a biome under **Spawn in**. Use **Creature**, **Position** and **Surface** to adjust the preset. **Replace vanilla drops** adds a linked loot table. **Initial population** runs once when a chunk becomes ready.
2. Select **Create linked resources**. The spawner, entity, optional loot and assignment share one undo step. In the spawner, set the chunk limit and choose **Night**, **Day** or a custom time window. The strip highlights the active hours. The light, time, weather and rate controls affect ongoing spawns.
3. Follow the entity under **Uses** to choose equipment, name and behavior. Each equipment slot has a 1-in-N roll. Follow the loot table to edit quantities, rarity and roll limits. Use **Add item** to select from the item catalog or **Add supplies** for bread, torches and iron ingots.
4. To spawn at an object instead, select **Use object marker** when creating the group. In the marker, choose **Tag placement block** and select a biome or region placement. Pick a material from the fixed model or browse the block catalog. The marker applies to one matching block per placement. Open the placement in **Settings** to change that limit.

See [Entities and spawners](/iris/23b-entities-spawners), [Loot](/iris/23-loot) and [Markers](/iris/23c-markers) for the runtime rules.

## Preview and export a local draft

Select **Views** to open the map tools. Middle-drag the map to pan and use the wheel to zoom. Left-drag a rectangle to measure only the selected area. Right-click to clear it. **Position** sets the seed, center and sampling scale. Choose a map sample to open the corresponding resource. Click a legend row to highlight the resource, or use its pencil to edit it. Escape clears the highlight. The desktop engine generates from a temporary copy of the draft. The unpaired browser shows an assignment sketch based on the draft.

On desktop, **Biomes** and **Regions** show the noise distribution alongside the map. **Weight** shows each entry’s share of the noise range. **In view** shows its share of the samples in the current area. **No hits** means no sample here picked that entry. The biome chart shows the percentiles Iris uses to distribute [biome shares](/iris/12-regions#biome-shares). Use **Noise** or **Both** to see the field that drives selection. **Preview region** shows how the chosen region assigns biomes across the map.

Open **Views → 3D world** to see a 512 × 512 block region from the draft. The desktop app uses the bundled Iris engine and displays each group of chunks as it finishes. The [paired browser](#generate-browser-previews-on-this-computer) receives a complete region from desktop. An unpaired browser labels its estimate **Offline sketch**. The cave explorer uses the same region and seed.

Use **Live region** to keep terrain beside the editor. Use the pop-out icon on a preview to put it in a separate window. You can monitor a biome, an object and a cave at the same time. Each window follows the selected file while you work elsewhere. **Dock Preview** returns that preview to the editor.

In **3D world**, drag with the right mouse button to turn the camera, drag with the left to pan and scroll to zoom. Use the [slice and walk controls](#slice-and-walk-through-terrain) to inspect underground terrain. The download icon saves a PNG. **Pregeneration** generates an isolated square of chunks and displays the center. In **Pack**, open a procedural recipe and select **Design** to generate variants. **Vary seed** changes the recipe in the draft.

### Resolve project issues

Select **Project issues** at the top right. A red icon indicates errors that block export. A yellow icon indicates warnings. Select a row to open the affected resource. **Ignore warning** hides a warning for this session. Use **Show ignored** and **Restore warning** to bring it back. If all warnings are hidden, open **Overview → Manage ignored warnings**. Errors stay visible until resolved.

Open **Overview** or **Export dimension**. Under **Project health**, select **Review issues** to filter by file or key. Select a row to inspect the setting. For a missing link, choose **Repair** and either create the resource at its original key or choose a replacement. Review the affected files before selecting **Apply replacement**. The checkbox updates all matching links reachable from the dimensions in one revision. **Undo** reverses the edit.

A circular block reference needs a base material. Open one of the linked definitions and select a concrete block. **Block compatibility** lists materials or states outside the bundled Minecraft catalog. Select a warning to check its setting. **Files with unlisted keys** identifies extra properties that Studio preserves. These two lists allow export.

### Export a ZIP or folder

1. Select **Export dimension** and inspect the local height and reference checks. Optional design observations such as a biome without vegetation do not block export.
2. **Save ZIP** writes a complete pack under `river-valley/`. **Save as template** stores the project in **My templates**. On desktop, **Export pack folder** creates a new directory for Iris or a Git working tree. Choose a destination without a folder of that name.
3. For Bukkit, extract the example ZIP under `plugins/Iris/packs/` so the dimension is at `plugins/Iris/packs/river-valley/dimensions/river-valley.json`. After Iris discovers the pack, run `/iris pack validate pack=river-valley`. Check for blocking errors before opening it with `/iris studio open river-valley seed=1337`. See [Pack Management](/iris/25-pack-management) for the server workflow.

### Compile and share a dimension

Set the region and world seed in **3D world**. Choose **Export dimension → Region screenshot** to frame the 512 × 512 block region. Right-drag to orbit, use the rulers to cut away layers and zoom in to capture details. Once the region finishes loading, choose **Save region PNG**. The image stays separate from the exported pack. The unpaired browser labels estimated terrain.

On desktop, **Validate with Iris** checks the draft in isolation.

- **Compile .iris** selects linked resources and includes snippets, reusable block definitions, expressions, mods, procedural recipes, cave and image libraries. Turn off **Minify JSON** to keep the source formatting. Studio preserves object keys and snippet references. It validates the selected files and the unpacked archive. Use **Open ZIP** to open a compiled `.iris` file as a draft.
- **Minecraft datapack** runs the [Iris worldgen exporter](/iris/49-datapack-export) for Minecraft 26.3 or 26.4.1. Choose **Overworld**, **Dimension** or **Preset**, set a namespace and choose whether to include objects. Active cavern and tunnel designs can prevent export. Check the report for differences in biome data and other limits before saving the ZIP.
- **Git handoff** creates a standalone bundle with the draft files at the repository root. It contains a single snapshot on `main`, attributed to `Iris Studio <studio@localhost>`. For a dimension named `river-valley`, run `git clone river-valley.bundle river-valley` in the download directory. The handoff works offline and excludes draft history.

For either desktop build, select **Build and review**. Read the validation and export messages, then save the artifact. **Save report** writes the diagnostic details separately. Use **Save ZIP** for the complete authoring folder, including loose notes and unassigned resources.

## Inspect a procedural object

Open the Studio map’s Procedural view and select a [named recipe](/iris/17-procedural-objects). Choose a variant to inspect its shape. A preview seed changes the preview without editing the saved recipe. Click a visible block to see the nested part path, material role and matching rule or base material. Attached blocks show the index in `decorations`. Indices start at zero.

In the pack editor, `procedural/` files use the procedural schema. A placement can select the entire recipe or a numbered variant such as `procedural/trees/estranged/baobab-giant#0`.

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

Choose **Inspect → Pack references**. Filter on a folder or key such as `caves/shapes/lush/moss-pillars`. **Used by** lists files that name it. **Uses** lists the resources it names. Each row includes the JSON field and list position. Double-click a row to follow it, then choose **Back** to return.

Select **Missing or unreadable** to find files needing attention. A loop shows the path back to the selected resource. Jigsaw pools can intentionally lead back to earlier pieces. Choose **Rescan** to read the current files again.

### Inspect underground shapes

Choose **Inspect → Cave explorer**. Set X, Y and Z in world coordinates and select **Sample**. Each sample covers a 64-block cube. **Combined carving** runs the pack’s carving stage on temporary terrain. Later decoration, blocks placed by players and the final hydrology pass are outside this preview.

Select a named design such as `caves/shapes/lush/moss-pillars` to isolate its shape on the local terrain. The shape seed offset changes only that isolated shape. Zero uses its normal seed. Gold highlights rock retained by pillars. Purple indicates a request for the dimension palette. Pink indicates a pocket that failed the support check. Pockets reaching outside the available sample can fail this check.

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

Open `biomes/carving/moss-pillars.json` in the Overworld workspace. Follow its `shapes/lush/moss-pillars` key to `caves/shapes/lush/moss-pillars.json`. Increase `cavern.pillars.spacing` to 32 and save. Generate fresh terrain in that biome to see the larger gaps. Editing a shared design affects every host that lists it. For an independent variant, copy the file to a new key and change just one list.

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

Folders with schemas: `dimensions`, `regions`, `biomes`, `generators`, `image-maps`, `loot`, `entities`, `spawners`, `markers`, `blocks`, `expressions`, `mods`, `structures`, `jigsaw-pools`, `jigsaw-pieces`. Binary files under `objects/`, `images/` and `matter/` have no JSON schema.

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
