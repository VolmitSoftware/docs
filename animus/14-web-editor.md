---
title: "Animus: Web Editor"
description: "Pairing the web editor with a server and what it edits"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "animus, editor, web, pairing"
editor: markdown
dateCreated: 2026-11-05T00:00:00.000Z
---

The web editor runs in the browser at <https://animus.volmitsoftware.com>. It edits NPCs, trait groups, routes, recordings, skins, behaviors, quests, packs, shops, chest GUIs, menus, holograms, text animations, rigs and animations, and draws them [in 3D](#3d-views). In [the town](#the-town) a player walks among all NPCs at once. The editor works on its own against local files, and against a live server once paired.

## Working without a server

A workspace lives in the browser and is never uploaded. The start page lists the ways in under **Open**:

- **Pair a server** opens the [pairing](#pairing) page.
- **Open folder** and **Open zip** take a copy of the data folder (`plugins/Animus`, or `config/animus` on mod servers). You can also drop a folder or a zip on the page. Open folder shows only in browsers that can pick a folder.
- **Blank workspace** makes an empty workspace and opens the form for a new NPC.
- **Import** brings NPCs, shops and scripts from Citizens, Shopkeepers, dtlTraders and Denizen. See [importing](#importing).

**Examples** holds an innkeeper, a quest giver, a shopkeeper and a town guard. The first press shows the character in 3D; **Open** under it, or a second press, opens a workspace with its files. **All 8** opens every example.

On a first visit the middle of the page shows how to pair a server. Once this browser keeps a server or a workspace it lists them instead: **Servers**, each with its state and the number of files not applied, and **In this browser**, each workspace with its number of files. A row's menu has **Rename**, **Duplicate**, **Export zip** and **Delete workspace** for a workspace, or **Export zip** and **Forget server** for a server. Delete asks first; [Forget server](#managing-tokens) has an Undo. **Restore** brings the files of a deleted workspace or a forgotten server back until you close the tab.

<div class="animus-demo">
<p><strong>Workspaces on the start page</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/13-offline-home-editor.webm" aria-label="Starting a workspace, then renaming, copying and restoring one" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Opening a folder copies it into a new workspace: edits stay in the browser until you export or send them, and do not go back into the folder. **Export zip** in the toolbar saves the workspace as a zip, to copy back to a server by hand. A folder or zip with no Animus files, such as an empty folder, the server root or `plugins/` itself, opens nothing and saves nothing; the editor says what it found and what to pick.

<div class="animus-demo">
<p><strong>Export a workspace</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/17-export-workspace-editor.webm" aria-label="Exporting a workspace as a data folder zip" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

NPC definitions and trait groups at an older [schema version](/animus/12-storage-recovery#schema-versions) are upgraded in the browser as a folder, zip or stored workspace opens, the same way the server upgrades them. A message counts the upgraded files, and an export or a send writes the current version.

If the browser cannot keep workspaces (some private windows have no IndexedDB), a notice under the toolbar says so: everything works until the tab closes, so press **Export zip** first. If the browser refuses to store an edit, for example when it is out of storage space for the site, the edit stays on screen and the notice names the cause, with **Export zip** and **Save again**.

### The window

- The **toolbar** holds the workspace menu, **Search**, Undo, Redo, the theme, and **Export zip**, or **Apply** in a server's workspace. The workspace menu switches between servers and workspaces and holds **Overview**, **Rename**, **Duplicate**, **Import**, **Export zip** and **Delete workspace** or **Forget server**.
- The **list** at the left has three tabs: **NPCs**, **Library** and **Server**. The first row under NPCs, **Town**, opens [the town](#the-town). Library groups the other files under Say and do, Trade and show, Move, Look and Shared settings.
- The **middle** shows the open file.
- The **panel** at the right shows the file's **Preview** and its **Problems**, plus **Test** or the settings of a picked point, slot or bone where the file has them.
- The **line at the bottom** says whether the work is saved or applied, names the open file, and shows the connection. Press the connection for **Overview**, and the count of problems for the list of them.

The buttons at both ends of the toolbar hide the list and the panel, as `[` and `]` do.

The theme follows your system until you pick **Light** or **Dark**.

**Overview** shows the workspace's name, or a server's connection and pairing, then **Files with problems**, **Files not read**, such as notes or another plugin's files, and **Upgraded files**. Press a file with problems to go to its first one.

<div class="animus-demo">
<p><strong>Files with problems</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/43-workspace-overview-editor.webm" aria-label="Opening a zip and finding the files that need repair" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

### Files, problems and code

**New file** (N) lists the kinds of files with a short form for each; the **+** of a list opens the same form for its kind. An NPC starts from its name and body, and a behavior from a conversation, greeter, question, patrol, shop, guard, delivery quest or server behavior, or blank. **Give to NPC** adds the new behavior to an NPC at once. New files named `folder:name` start in the folder most of the workspace uses, and behaviors in one folder share their flags and quests. The form also shows the **Folder** and the **Id** the file will get.

<div class="animus-demo">
<p><strong>New file</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/14-new-document-editor.webm" aria-label="Creating a behavior from New file and reading its steps and its code" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Press a file's name in its header to rename it. The **...** menu beside it has **Duplicate**, **Change id**, **Copy id** and **Delete**. Files that name a renamed file follow. Deleting needs no confirmation: the message that names what was deleted has **Undo**. `server-behaviors.json` and `gui/presets.json` keep their names.

**Find a setting** above a file's settings finds a row by its words, and **Set** beside it shows only the rows that hold a value.

Every file is checked against the Animus schemas as you type. A problem shows as a plain sentence at its field, and **Problems** in the panel lists all of them. Press one to go to its field. A problem the editor can repair has a button for it, and **Fix all** takes every such repair at once.

**Show code** (`{}`) shows the file's JSON in place of the form, or beside it with **Code beside the form** in the **...** menu of a wide window. Text typed there joins the file only with **Use this code**; **Discard** drops it. Until then it stays with the file while you open others, and a notice says that it is not used yet. A file that is not a JSON object says where it stops being one, with **Open code**.

<div class="animus-demo">
<p><strong>Code view</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/21-json-view-editor.webm" aria-label="Renaming an NPC in the JSON while the form and the preview follow" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

A field that takes another file, such as an NPC's rig or shop, opens a list with a search field. It ends with a row that makes a new file from what you typed, such as **New rig "golem"**, and one that shows all files of that kind. Recordings are made in game, so their list has **Record in game** instead, which gives the command to run.

The editor does not open schematics.

### 3D views

NPCs, trait groups, holograms, menus, routes, recordings and rigs have a 3D view, and so has [Test](#testing). All of them work the same way:

- Drag to turn, hold Shift to move, and use Ctrl (Cmd on a Mac) with the wheel to zoom. With the view focused, the arrow keys turn, Shift and the arrows move, + and - zoom, and 0 resets. On a touch screen, drag sideways to turn and use two fingers to move and zoom.
- **Reset view** and **Full screen** sit above the picture. The **...** menu beside them has **Time of day** (Day, Dusk or Night), which stays for the views you open next, and what else the view can show, such as **Player beside**, a player to compare the size with.
- Where something moves, a row under the picture plays it: Play, a time line to drag, the **Speed** and **Again**. The marks on the time line are what happens on the way. **New roll** plays it again with other random picks. If your system asks for reduced motion, nothing starts by itself.
- What a view cannot draw, such as an item without a model, is listed in its (i).

### NPCs, trait groups, routes, recordings, skins and packs

<div class="animus-demo">
<p><strong>Create an NPC</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/02-create-npc-editor.webm" aria-label="Creating an NPC from New NPC and previewing it" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

**NPCs** lists every NPC in its folders with its face, its name and marks for despawned NPCs, problems and changes not applied. On a paired server every NPC is listed as soon as the editor connects, and an NPC is read when you open it. **Search NPCs** finds every word you type. The filter beside it sorts by name, folder, world or status and shows only spawned or despawned NPCs, those with problems, those not applied, or those with a certain folder, body, world or tag.

**New NPC**, the **+** above the list, asks for a name and a body, picked from every body the editor draws (type to search, such as "llama"), and opens the new NPC. The NPC starts where the player who paired the editor stands, facing their way. When that player is offline, or the pairing came from the console, it starts at 0.5, 0.5 on the ground the server's terrain shows there, else at Y 64. An NPC made on a paired server gets the pairing player as its owner.

An NPC's menu in the list has **Open**, **Duplicate**, **Move to folder**, **Select** and **Delete**, on a paired server **Spawn now** or **Despawn now**, and **Discard changes** while it has changes that are not applied. **Duplicate** asks for the copy's name and saves the copy despawned, as **Copy** in the game menu does, so it does not stand on top of the NPC it came from.

A folder's menu has **New NPC here**, **Rename** and **Move folder**. Rename and Move folder take every NPC of the folder and its subfolders along, in one undo step. A folder exists only while it holds NPCs: moving NPCs to a typed path makes one, and moving the last NPC out removes it.

Folder names follow the server's rules: 1-64 lowercase letters, digits, `_` or `-`, starting with a letter or digit, at most 8 folders deep. A name the server would refuse is refused before anything changes.

<div class="animus-demo">
<p><strong>NPC folders</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/27-npc-folders-editor.webm" aria-label="Making, renaming and moving NPC folders" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

You can change several NPCs together. Pick them with Ctrl+click (Cmd+click on a Mac), Shift+click, Space or **Select** in an NPC's menu, or press Ctrl+A for every NPC the list shows. The middle then shows what they share:

- **Spawn now** and **Despawn now** act on the server at once, without Apply. They need a paired server and the `spawn` scope. Despawn asks first, because Undo does not reach the server.
- **Spawned in file**, **Folder**, **Tags** and **Modules** change their files. Each change is one undo step.
- **Trait groups** adds the NPCs to a [trait group](/animus/18-trait-groups) or takes them out, like `/animus groups assign` and `unassign`. An NPC takes at most 16 groups. To reach one folder or every NPC with a tag, filter the list first, then press Ctrl+A.
- **Delete** removes them, and Undo brings them back.

An NPC opens in six tabs: Basics, Look, Movement, Talk and trade, Combat, and More.

- **Basics**: the name, the body, the skin, whether the NPC is spawned, and its place: world, position, facing and head tilt.
  - **World** picks from the worlds the paired server has loaded; without a server it is typed.
  - **Position** is where the NPC's feet are, so Y is one above the block it stands on. **Use my position** takes the place of the player who paired the editor. With the `terrain` scope, feet inside a block, under the ground, over a drop or in water get a warning, with **Stand on the ground**.
  - **Trait groups and tags** lists the NPC's trait groups in merge order, its tags, and what it gets from each group, with a link to it. **Identity** holds the UUID and the **Owner**, picked by name from the players the paired server has seen or typed as a UUID. **Named places** holds named facings for the `animus:pose` action and anchors for walking and teleporting.
  - Fields left from another body, such as a pose or another body's settings, are listed under the body with **Remove what is left over**. The server refuses a skin on any body but a player: after a change of body the skin stays in the file and Basics offers to take it off.
- **Look**: equipment, the settings of the body (a horse's coat, a sheep's wool, a villager's profession and the rest), the pose and size, the name and the text above it, effects such as glowing, the boss bar, who sees the NPC, its rig, and what LibsDisguises, Model Engine and MythicMobs give it.
  - Equipment shows as inventory slots, and only the slots the body shows appear. Press a slot to pick its item. The arrow keys move between slots, Delete empties one, and dragging a slot onto another swaps their items.
  - The text above an NPC shows each line colored as in game: a line takes the color and format of the lines above it.

<div class="animus-demo">
<p><strong>Equipment</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/23-npc-equipment-inventory-editor.webm" aria-label="Giving an NPC a golden helmet, a leather chestplate and three bread in the main hand" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

- **Movement**: **Moves** picks Stands still, Route or Recording. A route has points of its own or is a saved one, with **Open** to edit it and **Copy for this NPC**, which makes a route only this NPC uses. A [recording](/animus/19-performance-recordings) plays once, in a loop, back and forth, or as the recording itself says. The tab also holds how the NPC walks, Looks at players, Returns home, Schedule, what it **Rides on** (an NPC, or a real entity such as a horse, boat or minecart), the **Seat for players** and **Players can ride it**.
- **Talk and trade**: the behaviors the NPC runs, with **Add behavior** and **New conversation**, then what a click does: the shop it opens, on which click and in which window, and the GUI it opens. Hiring and the NPC's stored items are on this tab too.
- **Combat**: **Fights** turns [combat](/animus/08-combat) on or off, and off keeps its settings. **Who it fights** picks a preset such as attackers only or monsters, and reads Custom when the target rules hold more than a preset does. **Can be hurt** makes the NPC [killable](/animus/08-combat#health-and-death), with **Max health** in hearts. With **Fights** on, the tab shows every combat setting; with **Can be hurt** on, every damage, drop and respawn setting. It also holds the combat [attributes](/animus/04-npc-definitions#attributes). A dead NPC that stays dead has a **Dead until revived** row with **Revive**.

<div class="animus-demo">
<p><strong>Combat</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/26-npc-combat-locations-editor.webm" aria-label="Setting a guard's targets and a return point" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

<div class="animus-demo">
<p><strong>Health and death</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/25-npc-health-editor.webm" aria-label="Setting an NPC's health, armor, regeneration and respawn delay" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

- **More**: the other attributes, what an import kept from Citizens, Shopkeepers or Denizen, modules of other plugins (typed as `plugin:name`), other fields of the file, and **Effective values**: the definition the server runs once trait groups are merged, with **Copy**. **Add attribute** lists attributes by name and marks the ones that do nothing on this body.

<div class="animus-demo">
<p><strong>Attributes</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/24-npc-attributes-editor.webm" aria-label="Setting an NPC's scale to 2 and seeing it on the stage" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

**Preview** draws every body type with the client's own models, with its trait groups merged, its skin, equipment, pose, text and rig. An NPC with no skin wears the default skin players see on it: one of Minecraft's nine default characters, picked from its UUID as the game picks it. The (i) under the picture names the skin and what the picture draws differently from the game. **On click** below says who answers a right click, a left click and a sneaking right click.

Press the NPC in the picture to click it as a player does. It turns, speaks and moves as its behaviors say, and its lines and answers stand under the picture. A shop, a chest GUI or a menu opens in the picture, where you can use it. The right button hits the NPC: one that **Can be hurt** loses health, dies and comes back after its respawn delay.

The **...** menu of the picture has more for an NPC:

- **Range** draws a ring on the ground for each distance the NPC has: how near a player must be for it to look, to stop on its route, or to show itself, its text or its boss bar, and how far it searches for its mount. Drag the handle of a ring to change the distance, or use the arrow keys, half a block with Shift. The ring of a distance also shows while its field has the focus. A distance from a trait group has no handle.
- **Hit box** draws the box that takes the clicks, and **Player beside** puts a player next to the NPC.
- **Open in town** goes to the NPC in [the town](#the-town).

While **Place** on Basics is open, the handle on the ground turns the NPC.

#### Skins

**Change** beside **Skin** opens **Choose a skin**, with the figure beside it wearing what you pick. **Wear** puts it on the NPC.

- **Saved** holds the skins of the workspace, and **Built-in** a guard, a merchant, a villager, a noble, a miner, a traveler, a smith and a scholar.
- **Upload PNG** takes a file, and **PNG address** loads a picture of 64 by 64 pixels from a site that lets other pages read it. **Arms** says whether the picture has classic or slim arms.
- **Player name** wears the skin a Minecraft account has now, and **MineSkin** takes the link or id of a skin MineSkin already signed. A paired server looks them up; without one the browser asks playerdb.co and mineskin.org itself.
- **Skin id** takes a skin the server has and the workspace does not.

Players see a skin only once Mojang signed it. Skins from **Player name** and **MineSkin** come signed. On a paired server, a new picture goes to the server, which signs it through [MineSkin](/animus/04-npc-definitions#skins). That can take up to two minutes, and **Continue in background** closes the window meanwhile. Without a paired server the picture is kept in the workspace, and the server signs it when an NPC first wears it. A skin that is not signed says so beside **Skin**, with **Sign** on a paired server.

**Skin options** holds the skin layers, **Follow this player**, which wears the player's new skin when they change it, and **Skin from its name**, which gives an NPC with no skin that of the Minecraft account named like it. The last two are `refresh` and `fromName` of `animus:skin`.

<div class="animus-demo">
<p><strong>NPC skin</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/22-npc-appearance-skin-editor.webm" aria-label="Putting a saved skin and then a built-in skin on an NPC" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

**Skins** in the Library lists the skin files. A skin file has a label, its arms, its signature, its picture (load one from a file or a web address that allows it) and who wears it. Changing the arms there changes them for everyone who wears it. A signed skin keeps its arms, since they are part of the signed data.

#### Trait groups

A [trait group](/animus/18-trait-groups) opens in the tabs of an NPC, with **Members** in place of Basics: its description, its tags and its members, with **Add members** and **Remove from trait group**. Its other tabs hold the values it gives its members, each **Not set** until you pick one. **Shown on** in the preview picks the member it is drawn on. Renaming a trait group updates every NPC that lists it.

#### Routes

**Routes** in the Library lists the saved routes, and under **On NPCs** the NPCs with points of their own. A route opens on its map, seen from above, with its points numbered from 1 and listed beside or under it.

- **Add points** places a point where you press the map, and **Add at end** adds one past the last. **Add guides**, with the order Random, places points that shape the paths without being stops. **Select** picks and drags points.
- From the keyboard, Tab reaches each point, A adds one at the end, the arrow keys move the picked point and Delete removes it.
- **Add recording step** adds a point that plays part of a recording. It is listed and numbered with the points but not drawn. **Make a recording step** and **Make a position** switch a point between the two.
- **Order** (In order, Back and forth, Random, Wander nearby) and **Loop** are above the map. **Route settings** holds Travel (walking, swimming or flying), Speed, Style, Wait, Random picks (`seed`), Start at (`startOffset`), Spread (`jitter`) and Link reach (`linkDistance`). Waits are typed in seconds and stored in ticks, as one number or a range.
- The **Point** tab of the panel holds the picked point: its wait and position, its own spread, style and speed, and under **On arrival** a place to teleport to, its next points and its weight.

The **3D** tab of the panel shows the NPC that uses the route walking it, or a villager when no NPC does. Over the server's [terrain](#terrain) it takes the way the server would find, up steps, through water and doors and around walls; without terrain it goes straight from point to point. It waits at its points and plays the recording steps. The map shows the same walk.

- **Follow** keeps the view on the NPC. The row under the picture plays the walk, and its time line has a mark for each leg.
- Press a point to pick it, then drag it over the ground to move it.
- "No way to Point 3" under the picture names a point the NPC cannot reach.
- An NPC with **On click** set under what stops its route also stops here when you press it.

![A route on its map and in the 3D tab, where the NPC goes around a wall](/animus-assets/editor/route-3d.webp)

#### Recordings

Recordings are made in game; **New recording** gives the `/animus record start` command, and the editor changes everything around the frames. A recording opens in **3D**, played by the first NPC that uses it, or by a player when none does. **Map** draws the recorded steps from above instead. Under both are **Play**, a slider to scrub, and the preview speed. **Follow** keeps the 3D view on the figure, and a press on the recorded way plays from there. The **Events** are rings on the way and a list in the panel, where pressing one jumps to it.

To trim, move the slider and press **Set start** and **Set end**; the part to be cut turns pale, and **Trim** cuts the frames and events outside it in one step that Undo reverses. The kept start becomes tick 0 and the new origin, every position stays where it was, and the equipment worn at the new start is kept.

Below are the description, the tags, the default playback (Once, Loop or Back and forth), the speed, who uses it and its facts. **Make route** makes a route from the recorded path.

<div class="animus-demo">
<p><strong>Recordings list</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/29-recordings-list-editor.webm" aria-label="Browsing recordings and opening one" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

<div class="animus-demo">
<p><strong>Recording playback</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/31-recording-playback-editor.webm" aria-label="Playing and scrubbing a recording and jumping to an event" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

<div class="animus-demo">
<p><strong>Recording details</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/30-recording-details-editor.webm" aria-label="Changing a recording's description, tags and playback" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

#### Packs

A pack's manifest edits its name, version and description, and the Java modules its behaviors use. Each module is required (without it the pack is unavailable) or optional, with its own configuration.

<div class="animus-demo">
<p><strong>Pack manifest</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/28-npc-packs-editor.webm" aria-label="Making a pack's Java module optional" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

### Conversations

<div class="animus-demo">
<p><strong>Conversation by keyboard</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/05-conversation-editor.webm" aria-label="Writing a conversation with the keyboard, testing it and attaching it to an NPC" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

A behavior shaped like a conversation opens in two tabs, **Conversation** and **Steps**. **Starts** says how it begins: a click, a key, a player nearby, or a command. **Said by** lists the NPCs and trait groups that run it: **Add NPC or trait group** adds one, and each change updates the `behaviors` list of that NPC or trait group at once.

The conversation is a tree, and what each answer leads to sits under that answer. **Add step** at the end of each list adds one of these:

- **Say**: a line the NPC says, with color codes and MiniMessage tags. **Line settings** in its menu adds a delay, a sound and an animation. The same menu inserts the player's or the NPC's name.
- **Ask**: a question with 1 to 8 answers. **Answer settings** in an answer's menu gives a color, hover text, style and the block it leads to.
- **If**: a flag, quest stage, permission, item held, flag with this NPC or expression, with a Yes and a No list.
- **Do**: an action, such as set a flag, give or take an item, run a command, open a shop, play an animation, teleport or start a quest.
- **Go to**: continue at another block, for a loop back.
- **End**: stop here.

Drag a step by its grip, or use its **...** menu to move, duplicate or delete it. The conversation is made for the keyboard too:

| Keys | Does |
| --- | --- |
| Enter in a line | Adds the next line |
| Enter in a line ending in `[Yes] [No]` | Turns it into a question with those answers |
| `/ask`, `/if`, `/do`, `/goto` or `/end`, then Enter, in an empty line | Turns it into that step |
| Enter in an answer | Adds the next answer |
| Ctrl+Enter in an answer | Adds what follows it, or jumps there |
| Backspace in an empty line or answer | Removes it |
| Alt+Up, Alt+Down | Moves the step or answer |
| Ctrl+D | Duplicates the step or answer, with copies of what follows it |
| Up, Down | Moves between fields |

Several lines pasted into a line become a line each.

The conversation is written as an ordinary behavior. Each block is a routine, a question is `animus:choices`, and each answer that leads somewhere gets a `dialogue_choice` trigger. Ids are made once from the text and then kept, so editing an answer's text later does not rename its routine or trigger. The clicks, the drop key and the swap hands key, each alone or while sneaking, are an `interaction` trigger with that [action](/animus/07-behaviors#interaction-actions); a sneaking right-click also claims the click, so a shop on the NPC opens only without sneaking. **Player nearby** is a `proximity` trigger with its radius. **By command** adds no trigger; run it with `/animus behaviors run <npc> <behavior>`. A hand-written behavior that uses only these pieces opens the same way. Anything else, such as a loop, a timer trigger or a binding, opens in Steps.

Problems show under their step: blocks nothing leads to, answers that lead to a missing block, more than 8 answers, text over the server's limits (1,024 characters for a line, 512 for a question, 128 for an answer), and flags or quests no behavior of the namespace sets.

### Behaviors

The **Steps** tab shows a behavior's **Triggers**, its routines with their steps, its **Variables** and its **Settings**. A behavior that is not a conversation has this tab alone.

- A step's row says what it does in plain words. Press the row to open its fields; the arrow folds the steps inside it.
- Move a step by dragging it into any list of the behavior, or with Alt+Up and Alt+Down. Ctrl+C copies the picked step, Ctrl+V pastes it after a step in this or another behavior and declares the variables it uses there, and Ctrl+D duplicates it. Undo brings a deleted step back.
- **Add step** groups the steps under Talk, Move, Look, Items, Flags and quests, World, Combat, Menus, Server and Flow. Its search reads descriptions and everyday words: "attack" finds Fight, "wait" finds Wait. It also takes the key of another plugin's step.
- Changing a step's type keeps what it holds where the new type can hold it.
- A wait also takes a time, such as `2 seconds`, `1.5s` or `3 min`.

<div class="animus-demo">
<p><strong>Behavior steps</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/18-behavior-nodes-editor.webm" aria-label="Folding a behavior's steps and adding a Say step to the end of a routine" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

- A field of a step takes a value, or is filled when the step runs: the menu beside it offers **A value**, **From a variable**, **From an expression** and **From a template**. Text players read and commands take `{{ }}` holes as you type: `Halt, {{ player.name }}!` becomes a template, which the server fills when the step runs.
- Expressions and templates check themselves as you type: names and syntax, and whether the result fits the field. An If or Repeat while test must give true or false and a Wait a number, `==` must compare two values of one kind, and a single `=` gets "Use == to compare". The line under the field says what the expression gives, such as "Gives a number".

<div class="animus-demo">
<p><strong>Typed values</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/19-typed-values-editor.webm" aria-label="Filling a repeat count from an expression that checks itself as it is typed" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

- Anything the server refuses is an error at its field: a Leave loop or Next round outside a loop, two triggers with one id, a routine or variable that does not exist, and arguments the server's checks refuse. A test or Wait whose expression gives the wrong kind of value is an error too: it compiles, but every run fails there.
- A step that runs a command, gives items or can pay a quest's rewards says that it needs the permission Run commands (`apply:commands`, see [console commands](#console-commands)). Without it, the Server tab lists the behavior under **Fix before Apply**; pair again with `apply:commands` to apply it.
- **Run on the server**, under **Settings**, makes the behavior server-wide. What needs an NPC leaves the lists, timers start at 20 ticks, and the behavior joins the list of server behaviors.

`server-behaviors.json` is that list: **Server behaviors** in the Library. Only listed behaviors run, in the order of the list. **Add a behavior** picks from the behaviors with Run on the server turned on, and a row can be moved, opened or removed.

<div class="animus-demo">
<p><strong>Server behaviors</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/20-server-behaviors-editor.webm" aria-label="Making a behavior server-wide and adding it to server-behaviors.json" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

### Testing

**Test**, in the panel beside a behavior, a conversation or an NPC, runs behaviors in the browser. The NPC stands on a stage above the chat and acts out what happens. When several NPCs run the behavior, **On stage** picks one.

1. Pick how it starts under **Starts** and press **Run** (Ctrl+Enter). A behavior that starts with a click also starts when you press the NPC.
2. Read what the NPC says and asks in a chat like the game's, and press an answer or its number to follow it. **Take back the last answer** returns to the question.
3. Use a shop, a chest GUI or a menu that opens over the stage as a player would. Escape closes it.
4. Drag the time line under the stage to see any moment again. Pressing a line in the chat opens its step.

Loops, expressions and templates run in the browser. Facts only a server knows, such as a player's health or the time, use sample values, and **Assumed** lists each one that a condition reads, so you can flip or change it. A step that reads from the server, such as a ray trace, continues with a sample result you can edit. Steps whose effect only a server has, such as commands, building, payments and quests, are counted as steps that run on the server only. Lines show as the server prints them: a template is filled with the sample player, and `{{ }}` in plain text stays as typed.

**Run next** goes on in the same test with another start, and **State after the test** shows the flags and quests the run left behind.

<div class="animus-demo">
<p><strong>Behavior test</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/16-dry-run-editor.webm" aria-label="Running a behavior in the Test pane and answering its questions" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

### The town

**Town**, the first row of the **NPCs** tab, puts every spawned NPC where its file places it and lets you walk among them as a player. The NPCs walk their routes, play their recordings, keep their [schedules](/animus/30-npc-schedules), look at the player and run their behaviors. All of it happens in the browser, also without a server; with a paired server's [terrain](#terrain) they stand on its blocks.

![The town, with an innkeeper asking a question and the Chat tab beside it](/animus-assets/editor/town.webp)

| To | Mouse and keys | Touch screen |
| --- | --- | --- |
| Walk | W, A, S and D or the arrow keys. W twice sprints, Space jumps, Shift sneaks and gets off a mount | The left thumb |
| Look around | Drag | The right thumb |
| Click an NPC | Press it, or Enter for the one in front | Tap |
| Hit an NPC | Press it with the right button | Hold |
| Answer | Press the answer, or its number | Tap the answer |

Press an NPC that is too far away, and the player walks to it first. Shops, chest GUIs and menus open in the picture, where you can use them. Quests are offered, counted and handed in, and an NPC that can be ridden carries the player. Press an NPC twice to open its file.

The bar above the picture has Play, the **Speed** and **Again**, which sends everybody back to the start. Beside them stand the time of day, which the schedules follow, the **World** when the NPCs stand in more than one, and **Seen as**. It says who the player is: the money and levels, whether the player **Has every item** an NPC asks for, each permission your files name, and the quests finished before. When a schedule minds the weather, the **...** menu has **Storm**.

The panel has three tabs:

- **Properties** lists the NPCs. Press one to go to it and to change its settings while the town goes on; only that NPC starts again. **All NPCs** returns to the list, and **Open** opens the file.
- **Chat** keeps what was said, with the answers. Under **Quests**, **Do one** counts an objective once without playing it.
- **Problems** lists each step that failed, with its NPC and behavior, and the problems in the file of the NPC you picked.

NPCs do not fight in the town. NPCs that are not spawned, behaviors that run on the server, dropped items and leads are left out.

### Quests

A [quest](/animus/38-quests) opens in three tabs, with its preview in the panel. A new quest asks for a title and, optionally, the NPC that offers it, and starts with one stage that collects wheat and an experience reward.

- **Quest**: the title (color codes and MiniMessage), the description players read in the offer and the journal, the journal icon, the givers and the NPC to turn it in at. **Who and how often** holds how it repeats (once per player, after a cooldown, daily), the required permission, quests finished first and a condition. **Messages** holds the offer, accepted, declined and completed lines.
- **Stages**: each stage has its journal text, whether its objectives count all at once or one after another, and its objectives. **Add objective** starts from talk, bring, kill, reach, collect or custom. Changing an objective's type keeps its id, journal text and every field the new type also takes.
- **Rewards**: items with amounts, money, experience, commands (console or player), and behavior flags with a value and scope.

Problems show at the field and their count marks the tab: anything the schema or the server refuses, objective ids repeated within a stage, NPCs and quests the workspace does not have, unknown items, and a note that reward commands need the command allow-list.

The preview goes through the quest as a player does. **In the chat** shows the giver's offer with Accept and Decline, then each objective with **Done**, and what the player reads and gets. **In /quests** draws the journal at the same point, and **Stage** jumps to a stage, to the return or to the end. Its (i) gives the expression behaviors use to read the stage, such as `quest('player', 'bread')`.

### GUI editors

Shops, holograms, chest GUIs, holographic menus, text animations and the presets file each have a form in the middle and a preview in the panel; the chest GUI is drawn in the middle. **Play** in a preview switches between using it as a player does, where clicks run, items and money change hands and windows open, and pressing a part to open its row. Shops and chest GUIs open with it off. Rows such as offers, lines, components and stages reorder by dragging, with Alt+Up and Alt+Down, or from the row's **...** menu, which also duplicates and deletes. The editors offer only what Animus reads, and flag anything the server would refuse at the exact field.

- **Shop**: the **Offers** tab lists offers as rows that read as what the player gets for what it costs, such as "4 bread 12", grouped by page under **Sells**, **Buys** and **Trades**: what the shop sells, buys and trades. **Add offer** asks which kind to add (Trade, Sells, Buys, Command or Decoration), and pressing a row opens it in place: its **Kind**, the items it gives and takes, the price, levels, a sale, the name and lore, its rules, enchantments and model number, and under **Placement** the id, page and **Slot**, numbered from 1 at the top left as the game numbers it (the file keeps it from 0). A trade shows the first item it gives, or another one set as its **Icon**. Changing an offer's kind removes the fields the new kind cannot use. **Select** picks several offers to remove. See [entry fields](/animus/10-shops#entry-fields).
  The preview shows the window players get, page by page, and follows every edit; pressing an offer in it opens the offer. With **Play** on you buy and sell in it, and the player's money and levels stand below. **Shown as** switches between the trading screen and the chest window, and the **...** menu shows the shop **Sold out**, to a player with a **Missing permission**, or to one with **Nothing to pay with**. A shop with a `layout` chest GUI is drawn in that GUI.
  The **Settings** tab sets the title, the **Owner** (a player picked by name, or None for a server shop), the **Status** with the reason a closed shop gives, and **Opened by**, the NPCs and trait groups whose shop module opens the shop. It also holds the window style, layout and modes, the rules, the pages and up to eight chests.
  A [chest shop](/animus/10-shops#chest-shops) says whose chest its trades come from, and also has a **Kind** (Selling, Buying, Trading or Selling book copies). It trades items for items, so its offers have no price, no stock of their own and no commands. Changing **Kind** rewrites the trades to fit: in a book shop each trade has a book title instead of what it gives.
  A new shop starts from **Blank**, **Chest shop**, **Villager trades**, **Money shop** or **Command shop**. **Chest shop** asks for the owner, the kind and the chest's world and position, and makes the shop as `/animus shop create` does: the trading screen, trades only, and no offers yet.
  Problems show at the offer: anything the server refuses, notes for what the chosen window style cannot show exactly, an item left empty, counts of zero, and limits that work against each other. While paired, an item the server's list lacks is a problem, such as "Brick sword is not an item on this server"; without a server only `minecraft:` items are checked, against the game's own list.
- **Hologram**: the **Lines** tab lists its lines, and pressing one opens its text, item or block with **Show when** and **Scale**. **Add line** adds text, and **Add another kind of line** an item, a player head, a block or an entity. Pages and variants are on this tab too. The **Where** tab places it: a world and position, or **Above NPC** to move it over an NPC once. The **Style** tab sets how it looks, and the **Clicks** tab what a click does and the box that takes it. The preview draws text facing the camera, a color or format carrying on to the rows below until the next color code or `&r`, as the server does. Its clicks and pages work, **Player beside** shows the size, and a paired server's **Terrain** can stand around it. A line the sample player may not see says **Hidden from the player**.

<div class="animus-demo">
<p><strong>Hologram</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/39-hologram-animation-editor.webm" aria-label="Adding a hologram line that plays a text animation" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

- **Chest GUI**: the window is drawn as the game draws it, and it is the editor. Press a slot to edit it in the panel's **Slot** tab: **Own slot** or **Use the mask**, its key letter, and what it shows and does. Pick a letter under **Paint** and drag across slots to paint the mask. **Play** runs the clicks instead of editing. The **Window** tab holds the size, the mask, **Show when**, closing on teleport, the keys, the list, the variants, the named actions and how often it redraws.

<div class="animus-demo">
<p><strong>Chest GUI</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/38-chest-gui-editor.webm" aria-label="Turning a slot into a button that sends a message" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

- **Menu**: the **Components** tab lists its components, and pressing one there or in the preview opens it: a name, a position, what it shows and does, a hover and click box, a tooltip, icon styles, and when it shows and how it moves in. The **Menu** tab holds where it opens, what closes it, constants and named actions. The preview shows the menu through the eyes of the player who opened it. **Walk away** moves the player step by step, so you see whether the menu follows, stays or closes.

<div class="animus-demo">
<p><strong>Menu</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/40-menu-editor.webm" aria-label="Moving a menu component and giving it a hover effect and a sound" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

- **Text animation**: the frames (each shown in color under its field), the **Order** they play in and how long **Each frame** shows, beside a preview that plays them the way the server does, or frame by frame. **Token** gives the text that plays the animation in a menu or a hologram.
- **Presets**: per-kind defaults and named presets for Gloss files. Animus refuses a chest GUI, hologram or text animation that names a preset. Such a file has **Copy fields in**, which copies the kind's defaults and the preset chain under the file's own fields and removes `preset`, and **Remove preset**.

<div class="animus-demo">
<p><strong>GUI presets</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/41-gui-presets-style-editor.webm" aria-label="Copying a preset's fields into a text animation" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

**Import Gloss bundle**, in Search, and **Export Gloss bundle**, in the workspace menu and in Search, read and write Gloss Web workspace files. An exported bundle imports back to the same ids. Gloss folders, titles that are not Animus ids, and images are not kept, and the import lists each one.

### Rig and animation editor

Rigs and animations share one screen: the 3D stage, the timeline under it, and the panel with **Bones**, **Bone**, **Keyframe** or **Event**. **Animation** in the header picks the rest pose or one of the rig's animations, and makes a new one. An animation whose rig is not in the workspace says so. The **...** menu holds **Import .bbmodel** and **Download server files**.

- **Bones.** The tree of bones: **Add child**, **Add at origin**, F2 to rename one (the rig's animations follow), Delete to remove. With the tree focused, Up and Down move between bones, Right goes to the first child and Left to the parent.

<div class="animus-demo">
<p><strong>Bone tree</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/32-rig-tree-editor.webm" aria-label="Adding a bone and moving another under a new parent" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

- **Bone.** Its parent, pivot and rotation, and what it **Shows**: an item, a block or a text, with its offset, turn and scale. **Sockets**, on the Bones tab, hang equipment slots from a bone; the stage shows a sample item at each socket. The server reads sockets but does not attach equipment to them yet.
- **Stage.** **Rig only** and **With body** pick whether the NPC's body is drawn, and the **...** menu picks the body to try it on. **Front**, **Side** and **Top** (1, 2, 3) look at it straight and over a grid. **Move**, **Rotate** and **Scale** pick the handles, which drag along their axis; focus a handle with Tab and use the arrow keys to nudge it (Shift for a quarter step). In the rest pose a handle edits the pivot, rest rotation or visual scale. With an animation open it keys the bone at the playhead. The (i) says which.

<div class="animus-demo">
<p><strong>Stage handles</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/33-rig-gizmo-editor.webm" aria-label="Rotating and moving bones with the stage handles" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

- **Timeline.** It shows with an animation open: play, the speed, what happens after the end, and the length in ticks. **Once** plays to the end and then the NPC goes back to its `idle` animation, which the preview shows too; **Hold last frame** keeps the last pose. **Keyframe** keys the picked bone on the **Channel** you pick, and the menu beside it starts a track that adds, multiplies or replaces. Drag a keyframe along its lane, or focus it and use Left and Right. The panel's **Keyframe** tab has its tick, value and easing, a copy to the playhead, and the blend and order of its track. A bezier easing is written `bezier(x1,y1,x2,y2)` with numbers like `0.25`, and the x values stay between 0 and 1. Shortening the length removes the keyframes and events past the new end; Undo brings them back.

<div class="animus-demo">
<p><strong>Timeline</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/34-rig-timeline-editor.webm" aria-label="Setting an animation's speed, loop mode and duration" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

<div class="animus-demo">
<p><strong>Keyframes</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/35-rig-keyframes-editor.webm" aria-label="Easing one keyframe and adding another" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

- **Events.** **Event here** puts a sound or particles at the playhead, with their arguments. They are saved with the animation; the server does not play them.
- **Animation names**, on the Bones tab, are the names behaviors play an animation by. `idle` and `walk` are the two navigation switches between on its own. Each name can be renamed, pointed at another of the rig's animations, opened or removed. A name whose animation is missing, or belongs to another rig, is marked; the server skips it. **Create** makes a missing animation.

<div class="animus-demo">
<p><strong>Animation names</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/36-rig-animations-editor.webm" aria-label="Adding an animation name for another animation and opening it" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

- **Import .bbmodel** turns a Blockbench model into a rig with its animations. Sound keyframes that name a vanilla sound become sound events. Keyframes with two values keep both. Particle and script keyframes are left out, and catmullrom and bezier curves play as `ease_in_out`; **Problems** lists each. Groups named `hitbox` or `shadow` are Model Engine's hitbox and shadow, not drawn there, so the import leaves them out and warns.

<div class="animus-demo">
<p><strong>Blockbench import</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/37-bbmodel-import-editor.webm" aria-label="Importing a .bbmodel file as a rig with its animations" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

- **Download server files** saves the rig, its animations and their pack sources as a zip named after the rig, such as `town-golem-server-files.zip`. Unzip it into `plugins/Animus` on the server, then run `/animus pack build` to make the resource pack.

### Keyboard and commands

<div class="animus-demo">
<p><strong>Shortcut sheet</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/10-shortcuts-sidebar-editor.webm" aria-label="Opening the shortcut sheet and jumping with single keys" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

The single keys work anywhere outside a text box:

| Keys | Does |
| --- | --- |
| Ctrl+K (Cmd+K on a Mac) or `/` | Search |
| `?` | Show every shortcut |
| Ctrl+Z (Cmd+Z) | Undo |
| Ctrl+Shift+Z or Ctrl+Y (Cmd+Shift+Z or Cmd+Y) | Redo |
| Ctrl+S (Cmd+S) | Save; in a server's workspace, Apply |
| N | New file |
| B | Open the NPC list |
| `[` | Show or hide the list |
| `]` | Show or hide the preview |
| Escape | Close Search, the shortcut sheet, a menu or a dialog |

The shortcut sheet (`?`, or **Shortcuts** at the bottom right) lists these and the keys that work in one place: lists and trees, several NPCs, text fields, numbers, conversations, behavior steps, the test, maps, recordings, slots, the timeline and the 3D picture. Its labels follow your computer, Cmd on a Mac and Ctrl elsewhere.

Each field you change is its own undo step, and typing in one field is one step. Undo and Redo keep 50 steps each per workspace, also after a reload, and the tip of each button names the step.

**Search** has the tabs All, Files, Settings and Actions. It finds a file by its name or id, or by an item it uses ("bread" finds the bakery shop), a setting by its words, and actions such as **New file**, **Pair a server**, **Import**, **Apply changes**, the exports and the theme. Type part of a name, move with the arrow keys and press Enter.

<div class="animus-demo">
<p><strong>Search</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/42-command-palette-editor.webm" aria-label="Opening a file and changing the theme from Search" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

### Field notes

An (i) beside a label holds a short note on the setting. Hover it or reach it with Tab to read the note. Where this wiki has a section on the setting, the (i) is a link to it.

### Connecting an assistant

**Agent access (MCP)** at the bottom right lets an assistant program on your computer read the open workspace and, if you allow it, edit your draft. See [Connect an assistant (MCP)](/animus/40-mcp).

### Completion

<div class="animus-demo">
<p><strong>Autocomplete</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/08-autocomplete-editor.webm" aria-label="Completing a placeholder and a colour tag, then picking an item by name" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Text, expression and id fields complete as you type, and so does the Code view. Ctrl+Space opens the list anywhere, on a Mac too. Arrow keys move, Enter or Tab picks, Escape closes. Each row shows its kind, its type and a short note. Matching is loose: `dsw` finds `diamond_sword`. The item lists of slots, offers and icons go by name, and each typed word narrows them.

| You type | You get |
| --- | --- |
| A name in an expression or inside `{{ }}` | Declared variables with type and scope, `player.`, `npc.` and `server.` facts with their type, the `context.` keys of the triggers that start the routine, and functions with their arguments |
| `{` | Placeholders the field fills, such as `{player_name}` in say text, or a whole `{{ viewer.name }}` hole in GUI text |
| `<` | The tags the server formats: the sixteen colors with a swatch, `#RRGGBB`, `color:`, the decorations and `reset`. `</` closes the open tags |
| `%` | PlaceholderAPI identifiers, when the paired server has PlaceholderAPI. The server fills them for each player who sees the text; see [`[placeholders]`](/animus/03-configuration#placeholders) |
| An id | Items, blocks, sounds, particles, entity types, effects and worlds; routes, recordings, animations, skins, shops and GUIs in the workspace; flag and quest names the workspace already uses |
| The first word of a command | The paired server's commands |

Offline, game ids come from the bundled Minecraft 26.4.1 lists. Paired, they come from the server, modded entries included. A name the server would refuse is underlined: an unknown variable or function, a placeholder the field does not fill, a tag shown as text, or an id missing from a complete list. Hover the underline to read why. On an NPC paired with a server, a body, world, combat mob type or ridden entity type the server's lists do not have is an error at its field, such as "Lama is not a body on this server."

### On a phone

At phone widths one part fills the screen at a time: the list, or the open file with a way back to the list. The panel's pages, such as Preview, Test and Problems, stand as tabs beside the tabs of the file. **More** in the toolbar holds Undo, Redo, the theme, the shortcuts and **Export zip**. In a narrow window on a computer the panel opens over the file with **Show preview**.

### More than one tab

Tabs of the same browser stay in step. A tab that is not being edited reloads a workspace another tab saved; if both tabs edit at once, the tab that saved second reloads and says "Another tab changed this workspace. Your last edit here was not kept." A workspace deleted in one tab closes in the others. In a server's workspace only one tab at a time talks to the server; another tab with it open says "Another tab edits" the server, with **Take over**, and takes over by itself when the first one closes.

### Sending a workspace to a server

In a browser workspace, the **Server** tab of the list sends its files to a paired server. Without one it offers **Pair a server**; with several, pick one. Once the server is online the tab compares by itself: one list of the workspace's files, with a line such as "3 new, 2 changed, 40 same". **When different** picks **Keep server** or **Use mine** for every file that both sides have and that differs; press such a file to compare it and pick for it alone. Only files with a tick go. Then press **Send**, whose label counts the files. It checks with the server first, asks before it replaces files the server holds differently ("Replace 2 files on Survival?"), and sends the rest as one change set. If the answer to a send does not arrive, the tab says "No answer to the last send." with **Check again**, which asks the server what became of it rather than sending it again.

**Get** in place of **Send** lists the server's files and copies them into the workspace as one undo step, with **Keep mine** or **Take server** for those that differ. **Send** also has a **Change note** and **Check**, which runs the server's validators and writes nothing.

<div class="animus-demo">
<p><strong>Compare a data folder</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/15-data-folder-sync-editor.webm" aria-label="Opening a data folder as a workspace and comparing it with a server" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

<div class="animus-demo">
<p><strong>Replace on the server</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/45-live-confirm-editor.webm" aria-label="Confirming an apply that replaces an NPC on the server" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

## Pairing

<div class="animus-demo">
<p><strong>Pair with a server</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/01-pair-server-editor.webm" aria-label="Pasting a pairing link and pairing the editor with a server" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Pairing gives one browser a token for one server. Make a link on the server, in game or in the console:

```none
/animus editor pair [label=] [scopes=a,b] [folders=a,b] [expires=7d]
```

1. In game, click **[Open editor]** in the reply. In the console, copy the link it prints into your browser.
2. The page **Pair** with the server's name shows what the link allows. Click **Pair**. If the browser asks whether the page may reach devices on your local network, allow it.

The editor then opens the server's workspace. A link works once, within 10 minutes. Whoever opens it first can do what it allows, so do not post it.

In game the reply is one line, "Link ready. Open it within 10 minutes", with **[Open editor]**, which opens the link, **[Copy]**, which copies it, and **[Revoke]**, which puts the revoke command in your chat box; revoking before the link is opened cancels it. The console prints the link itself and a second line with the scopes, folders, lifetime and token id. The **Web editor** button in the Animus menu makes a link the same way.

To use a link that reached you elsewhere, choose **Pair a server** on the start page, in the workspace menu or in Search, and paste it into **Pairing link**. The editor reads it at once.

| On the page | What it says |
|---|---|
| **Link** | Until when the link works |
| **Allows** | What the editor may do on this server, in the words of the scopes below |
| **Folders** | The NPC folders the link is limited to. Only a link made with `folders=` has this row |
| **Remember this browser** | **On** keeps the pairing for every tab of this browser. **Off** ends it with this tab, for a shared computer |
| **Details** | **Fingerprint**, which must match what `/animus editor status` prints, the **Direct** and **Relay** addresses, **Link name** from `label=`, and **Browser name**, which `/animus editor tokens` lists and which you can change |

The name of the server is `serverName` in `config.toml`, else the server's MOTD, else its folder name. The editor removes the link's code from the address bar once it has read it.

A pairing lasts as long as it is used: it ends after `tokenDays` (7 days) without use, or the `expires=` time without use. A pairing in use has no greatest age, and restarting the server or the computer does not end it.

When pairing fails, the page says what happened:

- **This link was already used**, **expired** or **was revoked**: the page shows the command for a link with the same scopes and folders. Run it and paste the new link.
- **The server does not accept this editor's address**: add the address the page names to `allowedOrigins` under `[editor]` in `config.toml`, then press **Pair** again.
- **The server did not answer**, **The server is not connected to the relay** or **The relay did not answer**: check that the server is running, then press **Pair** again.
- **The browser blocked the connection to your server**, as it can when an `https` page reaches a local or LAN address: allow local network access for the site in the browser's site settings, then press **Pair** again.
- **A different server answered**: another server uses the address in the link. Make the link on the server you want to edit.
- **Too many pairing attempts**: the page counts the seconds until **Pair** works again.

If a browser cannot use the link (its address is not in `allowedOrigins`, the link expired, or the relay is the only way in and cannot be reached), the player who made it gets a chat line saying so and the console logs it once.

When a pairing ends, a notice under the toolbar says so, with **Pair again** and how many changes are kept. Pair again shows the command for a link with the same scopes and folders. Open that link, and Apply sends the changes.

| Option | Default | Meaning |
|---|---|---|
| `label=` | None | A name shown in `/animus editor tokens`, at most 64 characters. Quote a name with spaces, such as `label="my laptop"` |
| `scopes=` | Every scope except `apply:commands`: `read,validate,preview,apply:npcs,apply:behaviors,apply:gui,apply:rigs,import,spawn,terrain` | What the token may do; list fewer to narrow it. A link for one person who edits a few NPCs needs `read,validate,apply:npcs` |
| `folders=` | All folders | Limit the token to NPCs in these folders under `npcs/`, such as `folders=town,harbor` |
| `expires=` | `tokenDays` from `config.toml` (7 days) | How long the pairing lasts without use, as a number with `d`, `h` or `m`, such as `12h`, up to 365 days. Each use starts it again |

| Scope | In the editor | Allows |
|---|---|---|
| `read` | **See files** | Reading files, schemas, diagnostics, skins, completion lists and live events |
| `validate` | **Check changes** | Checking drafts with the server's validators. Writes nothing |
| `preview` | **Preview in game** | Showing drafts to the token's player. A token paired from the console cannot preview |
| `apply:npcs` | **Edit NPCs** | Applying NPCs, routes, recordings, skins and trait groups |
| `apply:behaviors` | **Edit behaviors** | Applying behaviors, packs and `server-behaviors.json` |
| `apply:gui` | **Edit shops and GUIs** | Applying shops, chest GUIs, menus, holograms, text animations and GUI presets |
| `apply:rigs` | **Edit rigs** | Applying rigs and animations |
| `apply:commands` | **Run commands** | Changing files that run console commands or create items or money, together with the scope of the file. Never a default; see [console commands](#console-commands) |
| `import` | **Import** | Uploading saves for a staged import and applying it |
| `spawn` | **Spawn and despawn** | Spawning and despawning NPCs |
| `terrain` | **See terrain** | Reading loaded terrain where the NPCs the token can see stand and walk, for the stage and the route editor |

Terrain reads (`GET /v1/terrain/surface` for 64 by 64 block tiles, `GET /v1/terrain/blocks` for up to 64 layers of one chunk) cover only chunks within `terrainRadius` of where an NPC in a folder the token can reach stands or goes: its position, every point of its `animus:navigation` route (inline or a reusable route) and the straight legs it walks between them, its `animus:schedule` places and the legs between them in time order, its anchors, and, while it is spawned, where it stands now. A route point that teleports carries the route on in the target world. Farther chunks come back `forbidden`. `GET /v1/terrain/position?npc=<id>` answers where a spawned NPC stands now, read from the server at most once a second. The server reads chunks it already has loaded and never loads one: others come back `unloaded`, which means no player is near them. A world the server has not loaded answers `world-unloaded`. Answers carry no block entities, signs or containers, and each one fits a relay frame. Leave `terrain` out of `scopes=` to keep the world out of the editor.

Importing from the editor needs the `import` scope, which a pairing has unless `scopes=` leaves it out.

### Console commands

A behavior that uses `animus:command` or another privileged capability, and a shop, chest GUI, menu or hologram that runs a command, can run console commands once it is on the [command allow-list](/animus/07-behaviors#commands). Editing one is as good as console access. Files that create items or money out of nothing are close to it, so the editor treats them the same way. It needs the `apply:commands` scope for:

- a behavior that uses `animus:command`, another privileged capability or `animus:give-item`, or that pays out a quest's rewards;
- any behavior in the namespace of a `rawTextBehaviors` entry, since it shares flags with that behavior;
- a chest GUI, menu or hologram with a `command`, `give` or `economy` action, or one that passes a value, by argument or session, to such an action of another GUI;
- a shop with an entry that runs commands (a command entry, or any entry with `commands`) or hands out goods for nothing: a buy entry that costs no money and no levels, also through a discount, or a trade that takes nothing. A shop that buys, sells and trades at a price needs `apply:gui` alone;
- a quest whose rewards include items, money, experience or commands, and any quest in the namespace of a `rawTextBehaviors` entry, since its reward flags and stages reach that behavior;
- an NPC or trait group whose [schedule](/animus/30-npc-schedules) has arrival commands, that drops items or experience when it dies, or that uses a behavior listed in `rawTextBehaviors`;
- an NPC or trait group that names a behavior of this list and did not name it before. Its other edits need `apply:npcs` alone;
- `server-behaviors.json` when it turns on a behavior of this list.

The rules:

- Applying such a file, new or changed, needs `apply:commands` as well as the kind's own apply scope. This holds for any edit to such a file, even one that leaves its commands as they were, because the text and variables around a command decide what it runs. Deleting one does not need it.
- Undo needs `apply:commands` when it would write back a file that runs commands, or an NPC or trait group that names a behavior of the list again.
- The server reads the scope when the change starts to run. A token that loses `apply:commands` while its request waits is refused.
- Import apply needs `apply:commands` when the import's commands need a namespace the allow-list does not name yet, since apply adds it, whenever the allow-list names anything, since an imported file could land under it, and when one of the imported files is on the list above. Rollback never needs it.
- Only the console, or a player with `animus.editor.commands`, may pair `apply:commands`. On mod servers that is an operator of [level 4](/animus/02-commands-permissions#permissions). No default pairing has it: `/animus editor pair scopes=read,validate,preview,apply:behaviors,apply:gui,apply:commands`.
- A player who loses `animus.editor.commands` loses `apply:commands` from their tokens at the next check (every 60 seconds); the rest of each token keeps working. `/animus import citizens apply` in game needs the same permission when it adds a namespace.

Without the scope the apply is refused with `scope-missing` and nothing is written; the editor shows which file needs the scope and why. Values a behavior or GUI fills into a command at run time are limited to a safe set of characters; see [text in commands](/animus/07-behaviors#text-in-commands).

### Managing tokens

| Command | Effect |
|---|---|
| `/animus editor status` | State, listener port, relay and token count; **[Details]** adds the listener address, open connections, streams, previews and the fingerprint |
| `/animus editor tokens [page=1]` | Each token's id, label, scopes, folders, expiry, last use, the browser it paired from and its open streams (`streams N`) |
| `/animus editor revoke <token>` | Revoke a token, or `all`. The connections, relayed streams and previews close at once, and requests still waiting to run are refused without reading or writing anything. A link not opened yet is cancelled the same way |

All of these need `animus.editor.pair`, which `animus.admin` grants. They run for players who type them and for the server's own console. Command blocks, functions, RCON and `/execute as` get `Use the local console or a player`. A token issued by a player is also revoked when that player loses `animus.editor.pair` or `animus.admin`, checked every 60 seconds, and so is a link not opened yet. The check also covers an offline player. On Paper, Spigot and Folia it reads the operator list, the node's default, and LuckPerms, or another permission plugin through Vault. A node that LuckPerms denies ends the token of an operator too. On mod servers it reads the operator list: an operator below level 2 does not hold the node, and a removed operator is revoked. When the server cannot tell, such as for an offline player whose permission plugin it cannot ask, or on a mod server with a permission mod, the token keeps working for at most 7 days after the last confirmation, then it is revoked and the player pairs again. The same rules apply to `animus.editor.commands` for `apply:commands`, with level 4 in place of level 2. The browser asks for a new pairing when its token expires or is revoked.

**Forget server**, in a server's menu on the start page and in the workspace menu, removes the server from this browser at once: its pairing and its workspace, with any changes not applied. **Undo** in the message brings all of it back. Once the message is gone the editor ends the pairing on the server too. When the server cannot be reached at that moment, the editor ends it on your next visit. The server keeps everything already applied.

### After an update

Each of these is done once:

- **Pair every browser again** when the server log says that `state/editor/tokens.json` is damaged and was moved. The pairings in that file have a form this version does not read. The files and the changes not applied stay in the browser, and Apply sends them after pairing.
- **Correct `relayUrl`** under `[editor]` in `config.toml` when it names `wss://animus-relay-823521865655.us-central1.run.app`. Delete the line, or put the [default address](/animus/03-configuration#editor) in it.
- **On Fabric, Forge and NeoForge, give operator level 4** to players who pair `apply:commands`. Level 2 covers the rest of the editor.

## Connecting the server

The editor reaches a server in one of two ways. Both are on by default, and the editor asks over both at the same time and uses the first one that proves to be your server. When that one drops it asks over both again. **Path**, under **Details** on Overview, shows the one in use.

**Relay.** The server opens an outbound connection to a relay, so it works behind NAT and on hosts that allow no inbound ports. By default it uses the relay that Volmit Software runs for all its web editors. The connection opens at the first `/animus editor pair`, not before, so a server where nobody pairs makes no outbound connection; after that it opens at every start while a token or pairing exists, and it closes a day after the last one ended. `/animus editor status` shows `relay waits for the first pairing` until then. Before the editor sends a token or pairing secret over the relay, the server signs a random challenge from the browser with its key, and the editor checks the key against the fingerprint it paired with. A relay therefore cannot pose as your server while the server is not connected to it. The relay operator can still read the requests, files and tokens it forwards, though the relay stores none of them; set `relayUrl` to a relay you run yourself, or turn the relay off with `relayEnabled = false`. The relay and its settings are in [VolmLib](https://github.com/VolmitSoftware/VolmLib/tree/master/editor-relay). One that browsers reach without a proxy in front needs `TRUSTED_PROXY_HOPS=0`, or clients can choose the address it reports. Over the relay, uploads larger than about 756 KiB are refused; use the direct path for large imports.

**Direct listener.** The server listens on `127.0.0.1:9797`, open under the same conditions as the relay connection. A link names that address only when the player who makes it plays on the server's own computer, or when the relay is off, since it leads nowhere from any other computer. A browser accepts a plain `http://` address only for `127.0.0.1` or `localhost`, so a direct connection from another machine needs HTTPS:

- Put a TLS proxy in front of the loopback listener and set `advertisedUrl` to its public `https://` address, or
- Set `tlsCertificate` and `tlsPrivateKey` to PEM files and set `listenAddress` to the address to bind.

Animus refuses a non-loopback `listenAddress` without TLS. When the port is taken, for example by a second server on the same machine, the log says `Editor listener failed: cannot bind 127.0.0.1:9797 (Address already in use); set [editor] port to a free port or listenerEnabled = false`, the banner says `DEGRADED (editor listener)`, and the relay keeps working. `allowedOrigins` must include `https://animus.volmitsoftware.com`, as it does by default.

The listener checks the token and scope from the request head before it reads a body, so only a paired browser can send a large one; pairing and the other open endpoints take at most 4 KiB. A TLS handshake must finish within 10 seconds, a request head must arrive within 5 seconds of its first byte, and a body without a token within 5 seconds of the head. A browser that stops reading an answer is dropped, and an event stream must send its token within 10 seconds of opening. An idle connection closes after 15 seconds, and one address may hold at most 16 of the `openConnections`; an IPv6 address counts by its /64. Behind a TLS proxy, add the proxy's address to `trustedProxies`: the listener then takes each browser's address from `X-Forwarded-For`, so browsers do not share the proxy's connection share and pairing limit.

```toml
[editor]
listenerEnabled = true
listenAddress = "127.0.0.1"
port = 9797
advertisedUrl = "https://animus.example.com"
relayEnabled = false
```

Every `[editor]` key applies when `config.toml` is saved, and paired browsers stay paired. See [configuration](/animus/03-configuration#editor) for every key, its default and range.

## Editing a live server

After **Pair** the editor opens the server's workspace, with the whole server listed by name. Files load in the background when they are needed, and the line at the bottom says "Reading" with how many meanwhile. A file keeps the revision and hash it came from.

**Apply** in the toolbar (Ctrl+S) sends every change at once. The **Server** tab of the list, with the number of changes on it, shows what Apply would send:

- **Changed on the server**: files changed here and on the server since. A row opens **Compare**; its menu also has **Keep mine** and **Take server**. See [applying changes](#applying-changes).
- **Fix before Apply**: files with a problem. Press one to go to the problem. On a paired server this includes an NPC whose body, world, mob type or ridden entity type the server does not have, and files that need the permission Run commands.
- **Not applied**: each changed file with the settings that changed. A row opens Compare; its menu also has **Open** and **Discard changes**, which Undo brings back.
- **Applied**: the last applies, each with **Undo on the server**.

The tab also has a **Change note**, kept with the change in the server's history, **Check**, which runs the server's validators on the changes and writes nothing, **Preview in game** (see [previews](#previews)) and **Activity** with the last messages.

The line at the bottom gives the state, such as "3 files not applied", "Applying 3 files" or "Everything applied", and the connection: Online, Checking, Not reachable, Disconnected, Refused or Pairing ended. While the server is not reachable your changes are kept, and a notice under the toolbar says so, with **Try now**, or with **Connect** after you pressed Disconnect. **Overview** shows when the editor tries again. An apply the server refuses says why in the same place, with **Try again** or **Show changes**.

**Overview** shows the connection, with **Connect**, **Disconnect** or **Try now**, what the pairing allows, the folders it is limited to, and the day it ends unless you use it, with **Pair again**. **Details** adds the path in use, the direct and relay addresses, the version, the fingerprint, and the names of the browser and the link. **Server features** lists what the server has on and off. **Read files again**, in the workspace menu, reads the server's list again.

<div class="animus-demo">
<p><strong>Connection</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/44-live-bar-editor.webm" aria-label="The connection going down, reconnecting and coming back online" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

### Terrain

With a token that has the `terrain` scope, the editor draws the server's world around your NPCs and along everywhere they walk.

- **Preview**: the blocks around the NPC and along its route replace the grass patch, with the pack's own models, including slabs, stairs, fences, glass, leaves and water. The menu of the view turns **Terrain**, the **Route** and **Nearby** NPCs on and off, and picks a radius of 8, 16 or 24 blocks. One view loads at most 256 chunks; past that, every point still loads and the legs load from their start.
- **Other NPCs**: with **Nearby** on, the other spawned NPCs of the same world within the radius stand around the one you edit. The 60 nearest are drawn. A button counts them, such as "60 of 212 nearby", and lists them by name; pressing a figure in the picture shows its name with **Open**.

<div class="animus-demo">
<p><strong>Terrain stage</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/46-terrain-stage-editor.webm" aria-label="Server blocks drawn around an NPC and its route" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

- **Live position**: while the NPC is spawned, the preview shows it where it stands on the server and loads the blocks around each new spot as it walks. It asks every second and a half while the NPC moves and less often the longer it stands still, and only while the preview is on screen and the tab is in front.
- **Route map**: the ground under the map is drawn from above. A route wider than 64 tiles of 64 blocks draws the ground within 24 blocks of it instead of all of it.
- **Placing points**: a point you press onto the map, or drag, lands on the block an NPC can stand on there. Points inside a block, below the surface, more than 3 blocks above the ground or in water are marked, and so are legs that climb more than a block or drop more than 3 in a straight line.
- **3D**: the route stands on its blocks, and the NPC finds its way over them. The world comes from an NPC that uses the route, so a route no NPC uses has no blocks. The menu of the view turns **Terrain** off and picks the radius.

<div class="animus-demo">
<p><strong>Route in 3D</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/47-route-3d-editor.webm" aria-label="Viewing a route in 3D over the terrain and framing one point" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

The editor asks only for the ground it draws, keeps every answer in the browser, and asks again with the answer's hash, so unchanged terrain is not sent twice. Without a paired server, the preview keeps its grass patch and the map has no ground. When the server is paired but cannot send terrain, the view says why:

- **Terrain needs a new pairing**: the pairing has no `terrain` scope. **Pair again** on Overview keeps the pairing's scopes, so add `terrain` to the command, or run `/animus editor pair` alone.
- **Server shares no terrain**: terrain is switched off on the server, or its Animus is too old to share it.
- **This world is not loaded on the server.**
- **Stand near this NPC in game to load its terrain.**: the chunks are not loaded because no player is near them.

### Applying changes

<div class="animus-demo">
<p><strong>Apply and undo</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/09-apply-undo-editor.webm" aria-label="Renaming an NPC, applying it and undoing the apply" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Apply sends nothing while a file needs a fix or a decision. The server then checks every file and writes them all in one transaction, or none of them. Apply sends every edit made before you pressed it. An edit made while the apply is on its way stays a change for the next apply.

If another edit changed a file on the server since you opened it, nothing is written and the Server tab lists the file under **Changed on the server**. **Compare** shows both sides. Settings only one side changed merge by themselves; for each setting both changed, pick **Yours** or **Server**, then press **Use this mix**. **Keep both** takes the merge when no setting clashes. **Keep mine** keeps your changes and takes the server's everywhere else, and **Take server** drops yours; Undo brings them back. Then apply again.

Moving NPCs to another folder, or renaming or moving a folder, changes their ids. In a server's workspace the next apply sends each moved NPC as a move: the server writes the new file and removes the old one in the same transaction, and the NPC keeps its revision history. The Server tab lists each moved NPC as "Moved from" its old id. If the NPC changed on the server since you opened it, or another NPC already has the new id, nothing is written and the editor shows the conflict. Undoing the apply moves the NPCs back.

The editor stores each change set in the workspace before it sends it, and sends nothing if it cannot store that record. An applied change set takes effect as any saved file does. Each one gets a rollback receipt, so **Undo on the server**, in the message right after the apply or in the Server tab's **Applied** list, and `/animus rollback <transaction-id>` both undo it. The editor asks first. An undo that would overwrite a later edit is refused and changes nothing. Undo in the toolbar is separate: it takes back edits in the browser. If the connection drops during an apply, the editor asks the server on reconnect whether the change set went through, instead of sending it twice. When the server cannot say, a notice offers **Check again** and **Stop waiting**.

Two editors, or an editor and an in-game command, never overwrite each other's work. Every file has a revision, and a write made from an older revision is refused: the editor shows the conflict and its merge, and a command answers with a conflict and leaves the file as it is.

The server tells a paired editor about every file that changes, whatever changed it: the editor, a command such as `animus edit`, the Animus menu, an import, a hotload or `/animus reload`. Changes Animus makes arrive within a quarter second; a file edited on disk arrives within about two seconds, whether or not hotload has loaded it yet. Files you have not edited refresh in the editor. One you have edited goes under **Changed on the server**.

After any reconnect the editor asks about unanswered change sets and reads the server's list again, then one message says what it found, such as "Resynced with the server: 1 file refreshed." A browser that stops reading server events, for example on a stalled network, is disconnected once about 1 MiB of events waits for it, without slowing the server or other editors. It reconnects and resyncs the same way.

### Previews

A preview shows your drafts to the in-game player who issued the token, and to no one else. It needs that player online, so a token paired from the console cannot preview: the editor answers `This token was paired from the console; previews show to the pairing player.`

- Previewed NPCs are packet-only and never saved. A draft of an existing NPC replaces the live one for you only; a new NPC appears only for you. Everyone else keeps seeing the live version.
- Preview NPCs stand still at their definition position with their appearance, equipment and skin. They run no behaviors or triggers, take and deal no damage, and do nothing when clicked.
- While a preview replaces a live NPC, you fire none of that NPC's triggers and receive none of its speech, sounds or particles.
- Commands, combat control, item and money changes and trades are refused in previews.
- You have one preview at a time. It ends after `previewMinutes` (15 by default), when you end it, when your editor disconnects, or when you leave the server. Leaving the workspace ends a preview it started. If your player is not on the server, the preview is refused and the editor says to join first.

### Importing

**Import**, on the start page, in the workspace menu or in Search, has four steps: Source, Files, Review and Result.

1. **Source.** Citizens (`saves.yml`), Shopkeepers (`save.yml`) and Denizen scripts convert in the browser. dtlTraders and **Saves on my server** are under **On a paired server**: they need a pairing that may import, and run the same conversion as `/animus import citizens preview`.
2. **Files.** Choose or drop the files, set renamed worlds if the server's worlds have other names, then press **Convert**. While something is missing the button says what. A server import also has **On collision**: refuse, replace the earlier import, or install a second copy.
3. **Review.** What the import makes, the NPCs with their faces, what needs a repair, what was not converted and the warnings, each with the NPC and the setting it is about. A server import has **Install** here: it asks first, names the command namespaces it allows, and installs the import with every NPC spawned as the old plugin had it.
4. **Result.** A browser conversion ends with **Open workspace** (the converted files as a new workspace), **Into this workspace** (when the import started from one), **Send to a server** (with a paired server), **Export zip** and **Add a source**, and keeps the warnings with **Copy warnings**. **Download** beside a source saves its files as a zip for the data folder. After a server import, **Undo on the server** removes it again, and **Open server** leads to the server's workspace.

Behaviors the conversion makes are named after their NPC, such as "Toll keeper commands". Uploads are limited to 16 MiB. dtlTraders files with names dtlTraders does not use are listed as skipped. See [migrating from Citizens](/animus/13-migrating-from-citizens).

<div class="animus-demo">
<p><strong>Server import</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/49-server-import-editor.webm" aria-label="Uploading, reviewing and installing an import on a server" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

### In-game notices

<div class="animus-demo">
<p><strong>Editor link and undo</strong> Minecraft client.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/in-game/30-editor-pair-undo-ingame.webm" aria-label="Getting a pairing link from Home and undoing a rename from chat" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

When the editor changes the server, online players with `animus.editor.notify` (operators by default) hear a short sound and see one chat line saying who changed what, such as:

```
[Animus]: Steve's editor applied 3 NPCs, 1 behavior (tx 1a2b3c4d)
```

The player who paired the token gets the notices for that token even without the permission. Notices cover an apply, an undone apply, an import being applied or rolled back, spawning and despawning from the editor, a completed pairing, a revoked token, and a refused apply, undo, import step or spawn, which plays a low note and names the reason, such as `apply refused: conflict`.

A notice comes once the server has reloaded what changed, so it reports the real result: if the reload refused a file, the line names the number of problems, the hover shows the first one, and the low note plays. Click the `(tx ...)` part to copy the transaction id. Click the rest of the line to put `/animus rollback <transaction-id>` into the chat box without running it.

Changes from one paired browser arrive as one notice when they come close together, so a large import or a burst of applies plays one sound, not one per file. The server log gets one line per notice, and with `/animus debug mode` on, one line per event as it happens. Sounds, chat, the action bar and the log line are set in [`[editor.notify]`](/animus/03-configuration#editornotify).

## Audit log

Every pairing, revocation, validation, preview, apply, undo and import is appended to `state/editor/audit/<yyyy-mm-dd>.jsonl` with the token id, the issuing administrator, the address, the files touched and the result. Files older than `auditDays` (30 by default) are removed at startup and when `config.toml` is hotloaded.
