---
title: "Iris Studio: Check and export"
description: "What every message means, how to fix it, and all the ways to take your pack with you"
published: true
date: 2026-12-25T12:00:00.000Z
tags: "iris, iris-studio, export, issues, zip, datapack"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Studio checks your pack while you work and tells you what would not work in the game. When everything is fine, you export the pack and give it to a server. This page explains the messages and every kind of export.

## Project issues

The sign at the top right of the workspace tells you how the pack is doing:

| Sign | Meaning |
|---|---|
| None | Nothing to do |
| Yellow triangle | Warnings. The pack works, but something may not be what you want |
| Red sign | At least one error. Fix it before you export |

Click it to see the list.

![The list of issues with one error and one warning](https://media.volmitsoftware.com/iris-assets/studio/workspace/issues.webp)

| Name | What it does |
|---|---|
| **Filter results** | Finds messages by a name or a word |
| A message | The upper line says what is wrong, the lower one where. Click it to go to that setting |
| A message with an arrow | Several places have the same problem, for example **4 places in 4 files**. Click it to see them below, then click one to go there |
| **Repair** | Helps with a [missing file](#repair-a-missing-file) |
| The crossed-out eye | **Ignore warning**. Hides the message with all its places until you close the project |
| **Show ignored** | Shows the hidden ones, where **Restore warning** brings them back |

An error is something that Iris refuses. A warning is something that Iris reads differently from what is written, or a name that looks like a typing mistake. Errors cannot be ignored.

The numbers above the list count messages, not places. Hints about your world, unused files and unknown settings that don't look like a typing mistake are not in this list. You find them under [Project health](#project-health).

## Repair a missing file

The most common error is a setting that names something which is not there, for example because it was deleted.

<div class="studio-demo">
<p><strong>Repair a region that lost a biome</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/repair-editor.webm" aria-label="Opening the error, choosing another biome and applying the replacement" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the red sign. The message reads **Needs biome Meadows · Temperate**.
2. Click **Repair**.
3. Click **Choose replacement** and pick another biome, here **Temperate Flower Forest**.
4. Click **Apply replacement**.

![The Repair reference panel](https://media.volmitsoftware.com/iris-assets/studio/workspace/repair-panel.webp)

| Name | What it does |
|---|---|
| **Used by** | The places that need the missing entry |
| **Update all … matching references** | Changes every place that needs it. It is there when more than one place does |
| **Choose replacement** | Uses something else |
| **Create missing resource** | Makes a new entry with the missing name. Every place that needs it works again |

If you deleted the entry by mistake, **Undo** is quicker.

## Errors and what to do

| Message | What it means | What to do |
|---|---|---|
| **Needs …** | A setting names something that does not exist | Click **Repair** |
| **Needs a region** | A dimension has no region, so it has no land | Open the dimension and add an entry to `regions` |
| **Needs land biomes** | A region has no biome for land | Open the region and add an entry to `landBiomes` |
| **Has no layout** | A structure has no `layout`, so Iris has nothing to build | Open the structure, choose its kind in the tab **Design**, and [fill it](/iris/studio/63b-generated-structures#start-without-a-template) |
| **Unknown noise style “…”** | Iris has no noise of this name | Click the message and choose a style |
| **Unknown value “…”** | The setting takes a name from a list, and this one is not in it | Click the message and choose one from the list |
| **Unknown key “…”, which Iris refuses** | Caves, 3D terrain and the weighted biomes and regions of a list allow only settings that Iris knows | Correct the name of the setting or remove it |
| **… is below the minimum of …**, **… is above the maximum of …**, **Must be one of …** | A number that Iris does not take here, for example in a loot table, a recipe, a cave or the layout of a structure | Click the message and choose a number that is allowed |
| **Cannot read …** | The file is not valid JSON. This happens with packs that were edited by hand | Open the file in a text editor, fix the place it names and open the pack again |
| **Must contain a JSON object** | The file is empty or holds something else | The same |
| **Creates a circular block reference to …** | A block of your pack is based on itself, maybe through another one | Open one of them and choose a normal block |
| **Min picked exceeds max picked** and similar | The smallest number is above the largest | Swap them or change one |
| **Must be between 0 and … blocks**, **Needs a range …**, **Choose a floor …**, **Choose a height …** | The height of the world, its logical height and the sea level do not fit together | Click the message. The panel **Build limits** opens |
| **Is not an object that Iris can load** | The `.iob` file of a placed object has an old format or holds something else | Click the message, then replace the object with a schematic or with a build you save with [`/iris object save`](/iris/19-objects) |
| **… is not a tunnel or cavern.** | An underground river needs a cave that is a tunnel or a cavern | Choose another cave |
| A message about `hydrology` or `hydrologyPolicy` | Rivers, lakes or cave water have a value that cannot work. The message says what to set, for example **Choose at least one block for …** | Click it. [Water](/iris/studio/60-hydrology) explains the settings |
| A message about `imageMaps` | A picture that shapes the land is missing or has the wrong type | Click it. See [Image maps](/iris/studio/59-image-maps) |

## Warnings and what to do

A warning never stops an export.

| Message | What it means | What to do |
|---|---|---|
| **Unknown key “…”, perhaps “…”** | Iris does not know the setting and ignores it. The name looks like a slip of the second one | If you meant the second one, set it and remove the first |
| **Unknown value “…”** | The name is not in the list. Iris loads the pack, but does not use what is written here | Check the spelling or choose one from the list |
| **… is below the minimum of …**, **… is above the maximum of …**, **Must be one of …** | Iris changes the number when it loads the pack, so the world does not use the one in the file | Choose a number that is allowed |
| **… exceeds …** in a spawner | The smallest number is above the largest. Iris swaps them | Swap them or change one |
| **… is outside the block catalog** | Minecraft, or a mod that Studio knows, has no block of this name | Check the spelling or choose another block |
| **… has no listed state …** | The block does not have this state, for example after you changed the block but not its states | Open the block and choose the state again |

Studio has no message for a block of a mod or plugin that it does not know, because it cannot say whether the block exists. [Blocks from mods](/iris/studio/57-blocks-mods) shows how Studio gets to know them.

## When Iris refuses the pack

When Iris can't load the pack, a view that needs it shows a red panel in place of the picture, or above the last one.

| Title | What it means |
|---|---|
| **Iris cannot use this pack** | Lists up to five problems. Click one to open the setting that causes it. The button **Project issues** opens the whole list |
| **Preview failed** | Iris stopped for a reason that has no place in the pack. The text says what happened |

The problems from Iris are in **Project issues** too, as errors, until you change the setting. In the design steps there is no list, so the panel shows the text alone.

## Project health

**Overview** and **Export dimension** both show **Project health**. It sums up the result and has some hints that **Project issues** does not show.

![The export page with three numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/export-page.webp)

| | Name | What it does |
|---|---|---|
| 1 | The buttons | The [ways to export](#export) your pack |
| 2 | The result | **Local reference checks passed.** means that you can export. Otherwise it says how many issues are left, with the first ones and **Review issues** below. **… errors from Iris** counts what only Iris [reported in a view](#when-iris-refuses-the-pack). You can still save the pack with these, but Iris will refuse it on a server too |
| 3 | **Design observations** | Hints about your world, for example a land biome without trees and plants. If you want bare ground there, do nothing. Otherwise [add plants](/iris/studio/17-course-plants). **Unused resources refer to …** means that something nothing uses names a missing file |

There can be more groups. Click one to see what is in it.

| Group | What it lists |
|---|---|
| **Block compatibility** | Blocks and states that are not in the block catalog |
| **Unlisted keys** | Settings that Iris does not know and ignores, each with the places that have it. If you typed one yourself, look for a typing mistake |
| **Unused** | Only in **Overview**. Everything that the dimension does not use. It does no harm. The export can [leave it out](#leave-out-unused-files) |

If you ignored warnings, **Manage ignored warnings** brings you to them.

## Export

1. Click **Export dimension** at the bottom right, or press `Ctrl` + `S` (on a Mac `Command` + `S`).
2. If **Project health** names an issue, fix it first. The buttons stay gray until then.
3. Click **Save ZIP**. Your browser downloads `amber-hills.zip`. The desktop app asks where to put it.

The ZIP holds a folder with the name of your dimension and all its files. To use it on a server, unpack it into the folder `plugins/Iris/packs`, so that the dimension is at `plugins/Iris/packs/amber-hills/dimensions/amber-hills.json`. [Play your dimension](/iris/studio/21-course-play) goes on from there. If Studio is [connected to the server](/iris/studio/70-connect-server), you do not need the ZIP.

A ZIP is also the best backup. **Open ZIP** on the start page turns it into a project again, on any computer.

| Way to export | What you get | Browser | Desktop |
|---|---|---|---|
| **Save ZIP** | One file with the whole pack | Yes | Yes |
| **Export pack folder** | The pack as a folder, without unpacking | No | Yes |
| **Save as template** | A copy in [My templates](/iris/studio/44-projects-templates#my-templates) | Yes | Yes |
| **Git handoff** | A file that [Git](#git-handoff) can clone | Yes | Yes |
| **Region screenshot** | A [picture of the land](#region-screenshot) | Yes | Yes |
| **Validate with Iris** | A report from Iris itself | No | Yes |
| **Compile .iris** | One compiled file | No | Yes |
| **Minecraft datapack** | A world for Minecraft without Iris | No | Yes |

**Export pack folder** makes a folder with the name of your dimension at the place you choose. There must not be a folder of that name yet. To keep a folder up to date while you work, [link it](/iris/studio/73b-linked-folder) instead.

Two switches below the buttons change what **Save ZIP**, **Export pack folder** and **Git handoff** write. Both start on **False**.

| Name | What it adds or leaves out |
|---|---|
| **VSCode and Zed files** | Adds project files for these two text editors, so that they suggest settings and values and mark mistakes while you [edit the JSON files](/iris/studio/73b-linked-folder#edit-the-files-in-vscode-or-zed). A server ignores them |
| **Remove unused files** | Leaves out [files that the pack does not use](#leave-out-unused-files) |

### Leave out unused files

A pack collects things over time: a tree you tried and took out again, or the loot table of a chest that is gone. **Remove unused files** leaves them out of the export. Your project keeps them.

1. Click **Export dimension** and set **Remove unused files** to **True**.
2. The button beside it says how many files that are and how large they are together. Click it to see the list. **Show … more** loads the rest.
3. Click a file in the list to open it, if you are not sure about it.
4. Click **Save ZIP**.

Studio looks for unused biomes, regions, terrain shapes, noise designs, objects, structures, loot tables, creatures, spawners, markers and blocks of the pack. A file counts as used when a dimension names it, or another file that is used itself. Files in all other folders stay, together with everything they name, because Iris can find those without a name. If a plugin or a command on your server uses an object by its name, leave the switch off.

## Git handoff

Git is a program that keeps the history of files, often used by teams. If you keep your packs in Git, this is for you. If not, use the ZIP.

![The Git handoff panel](https://media.volmitsoftware.com/iris-assets/studio/workspace/export-git.webp)

1. Click **Git handoff**, then **Save Git bundle**. You get `amber-hills.bundle`.
2. Open a terminal in the folder with the download and run the command from the panel:

```bash
git clone amber-hills.bundle amber-hills
```

The new folder `amber-hills` holds the pack with one commit on the branch `main`. The history from Studio is not in it. Nothing is sent over the internet.

## Region screenshot

**Region screenshot** makes a picture of a piece of land, 512 × 512 blocks. To save the blocks and not only a picture, use [Download](/iris/studio/47-download-blocks) in the 3D world. It uses the region and the seed you have open in the [3D world](/iris/studio/51-world-3d).

![A region ready for its picture](https://media.volmitsoftware.com/iris-assets/studio/workspace/export-screenshot.webp)

1. Go to a place you like in **3D world**.
2. Open **Export dimension** and click **Region screenshot**.
3. Hold the right mouse button and drag to turn the land. Scroll to come closer. The rulers cut it open.
4. Wait until the land is complete, then click **Save region PNG** below it.

## Build with Iris on the desktop

The [desktop app](/iris/studio/73-desktop-app) has Iris inside. Its export page has one more group, **Build with Iris**. Studio gives Iris a copy of your pack, so nothing here changes your project. To use it for a project from the browser, save a ZIP and open it in the desktop app.

### Validate with Iris

Iris loads the pack the way a server does and reports what it finds. This is the most exact check there is. The report says **Iris validation passed** or lists the errors. **Save report** keeps it as a file.

### Compile an .iris file

An `.iris` file is the pack in one compiled file.

| Name | What it does |
|---|---|
| **Minify JSON** | Leaves out spaces and line breaks, which makes the file smaller. Switch it off if you want to read the files inside later |
| **Hide object names** | Gives every object in the file a random name, so nobody can read from the file what an object is. The project, the ZIP and the datapack keep the names |
| **Remove unused files** | Leaves out [files that the pack does not use](#leave-out-unused-files). It is the same switch as on the export page |
| **Build and review** | Builds the file, opens it again as a check and shows the report |

With **Hide object names**, commands and plugins on a server cannot find an object of this file by its real name, and the report shows the random names. **Validate with Iris** shows the real ones.

In the report, the button **Save**, followed by the name of the file, puts it on your disk. Keep the ZIP as well: it is the copy that you can unpack and edit in any program.

### Minecraft datapack

A datapack changes the world of Minecraft without a plugin. Your dimension then works in a single-player world, too.

| Name | What it does |
|---|---|
| **Target version** | The Minecraft version, 26.3 or 26.4.1 |
| **World type** | **Overworld** puts your land into the normal world. **Dimension** adds a world of its own that you reach by its name. **Preset** adds a choice to the world types when a player creates a world |
| **Namespace** | The first part of all names in the datapack. Small letters, digits, `_` and `-` |
| **Include objects** | Also takes your trees and builds along |
| **Remove unused files** | The same switch as on the export page. A datapack holds only what its world uses in either case |

Minecraft can do less than Iris. Some things look different, and others are left out, such as caverns and tunnels that you designed. **Different from Iris** in the panel lists them [for your pack](/iris/studio/73-desktop-app#different-from-iris) before you build. [Datapack export](/iris/49-datapack-export) has the details.
