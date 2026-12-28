---
title: "Web Editor & Sync"
description: "Use the Gloss web editor and pair it with a server"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "gloss, editor, web, pairing"
editor: markdown
dateCreated: 2026-08-19T00:00:00.000Z
---

The web editor runs in the browser at <https://gloss.volmitsoftware.com>. It edits menus, holograms, scoreboards, chat surfaces and the other Gloss JSON documents, with previews of how they look in game. It works on its own in the browser, and against a live server once [paired](#pairing). [World](#world) shows all documents of a workspace together, in a place that you walk through. A walkthrough is in [Web editor tutorial](/gloss/18-web-editor-tutorial). To run your own relay, see [Self-Hosted Editor Relay](/gloss/18b-sync-relay).

## Start page

The editor opens on its start page:

- **In this browser** has **New document**, **Open the example set** and **Import** for documents kept in this browser only. [Open the example set](#example-set) is there while that workspace is empty. Export them as files to use them on a server, or pair a server to edit its documents.
- **Pair a server** shows the command to run on the server, with a copy button, and a **Pairing link** field. A complete link opens its page by itself. See [pairing](#pairing).

Once this browser has a paired server, or its own workspace holds more than the sample menu, the page leads with **Continue**: a row for each paired server and one for **This browser**. Each row shows how many documents and images it holds, and a server's row also shows its state: Online, Checking, Not reachable, Refused or Pairing ended. Select a row to open that workspace. A server that is not reachable is checked again every 10 seconds while the page is open. The **...** button of a server opens its page in **Settings**. A server whose pairing ends within three days says "Pairing ends in n days unless used."

## The editor

One bar runs along the top:

| Control | What it does |
|---|---|
| **Hide library** | Folds the library away or brings it back |
| Gloss logo | Back to the start page |
| Workspace menu | Named after the open workspace. Switches to another paired server or **This browser**, and has **Pair a server** and **Start page** |
| **New document**, **Import**, **Images** | Open their dialogs |
| **Search** | Commands and documents. `Ctrl+K`, or `Cmd+K` on a Mac |
| **Undo**, **Redo** | Step through edits |
| **Menu** | The appearance, **Language**, **Settings**, **Keyboard shortcuts**, **Guided tour** and **Help** |
| **Publish** | In a server's workspace: sends your changes, with their count |

On screens 1080 pixels wide or less, the panel on the right opens over the document from a button in its header. At 760 pixels or less the library does the same, the settings are in the **Properties** tab only, and the controls that do not fit fold into the **...** menu.

The bar at the bottom shows when the document was saved, its file on the server, where the pointer is on the stage, the zoom, the editor build, the connection to the server and the number of problems. Select the number for the **Problems** panel, which lists the problems of this document, of the workspace or of the server's files; a problem opens the setting it is about.

### Library

The **Library** tab on the left lists every document in the open workspace. Its first row, **World**, opens all of them together as [one place](#world). The documents are grouped by kind:

| Group | Kinds |
|---|---|
| Menus and screens | Menus, Container previews, Inventories, Flow maps |
| HUD and server list | Scoreboards, Tab lists, Surfaces, MOTDs, Leaderboards |
| Chat | Chat channels, Connection messages, Emoji, Bubble styles |
| World | Holograms, Markers, Waypoints, Damage indicators, Real drops, Entity overlays |
| Players | Nameplates, Nametags |
| Shared resources | Animations, Strings, Names, Glyphs, Behaviors, Presets |

**Search library** matches titles, runtime ids, kinds and folders. **Folders** lists the same documents by folder; **New folder** makes one, and you drag a document onto a folder to move it. A folder's **...** menu has **New document here**, **New folder here**, **Rename**, **Move to folder** and **Delete folder**, which moves its documents up.

Each document has a **...** menu, also on right-click and in the document's header: **Open**, **Rename**, **Change runtime id**, **Duplicate**, **Move to folder**, **Randomize**, **Copy link**, **Copy JSON**, **Export**, **Server versions** (in a server's workspace) and **Delete**. Entries a kind cannot use are not shown. Deleting happens at once, and the notice has an **Undo** button.

### Contents

The **Contents** tab lists the parts of the open document: the document itself, then its lists, such as components, pages, actions and looks. Select a part to edit it. The **+** beside a list adds a part, and a part's **...** menu, `F2`, `Delete` and `Ctrl+D` (`Cmd+D`) rename, delete and duplicate it. Drag a part, or press `Alt+Up` and `Alt+Down`, to reorder it.

A look is an alternative presentation with its own condition, stored as a variant in the file. The document's own content is the look **Default**, which shows when no other condition matches.

### Design, Properties, Play and Code

The document's header has its name, which you select to rename it, and its tabs:

| Tab | What it shows |
|---|---|
| **Design** | The [stage](#previews): the document drawn as players see it, with the settings of the selected part beside it |
| **Properties** | All settings of the selected part, with the stage beside them |
| **Play** | Menus, container previews, inventories, and flow maps with a world panel: the document in front of a player, where you [use it](#play) |
| **Code** | The JSON that Gloss loads |

Settings sit in groups that fold. The search field above them finds one by name, and **Set** shows only the settings the file contains. Each has a reset button, and its (i) explains what Gloss does with it.

A stage fits its content when a document opens. Once you zoom or pan by hand, that view stays with the document. **Reset view**, or `0` or `F` with the stage focused, fits it again.

In **Code**, **Apply** writes the text into the document, **Revert** drops text that is not applied yet, and **Format** indents it. `Ctrl+Space` suggests keys and values, and `Ctrl+I` (`Cmd+I`) explains the key at the caret. Text you have not applied stays with the document, which is marked "Text not applied" until you do.

### New document

**New document** lists the kinds on the left; **Search kinds** narrows them. For the selected kind, choose what to start with: **Blank**, one of its templates or **Random**. The new document opens with its name ready to type.

Kinds with one fixed file (connection messages, damage indicators, entity overlays, MOTD, names, presets, real drops and the tab list) offer their existing document instead of a second file the server would not load. **Replace with** puts a template or a random sample into it as one undoable step. Those kinds cannot be duplicated or given another runtime id.

### Import and export

**Import** takes files you choose, drop on the page or paste as JSON: documents, whole workspaces, images, and the [custom item catalog](/gloss/14-custom-items#the-custom-item-catalog). Each file has a choice, such as **Add**, **Replace** or **Skip**, before anything changes.

**Export** saves the open document or the whole workspace as a file and shows where the file goes on the server. When the document uses images, **images.zip** holds them. In a server's workspace, Export is in the document's **...** menu.

### Appearance and language

**Menu** has **Match system**, **Light** and **Dark**, and the editor's language. The browser remembers both. Interface motion follows your operating system's reduced-motion preference.

## Previews

Every kind has a stage in **Design**, drawn with the block models, textures and letters of the Minecraft client:

| Stage | Kinds |
|---|---|
| A place in a block world | Holograms, markers, damage indicators, real drops, entity overlays, nameplates, nametags, bubble styles and animations. In **Play** also menus, container previews and world panels |
| The player's screen | Scoreboards, tab lists, surfaces, MOTDs, leaderboards, inventories, waypoints, chat channels, connection messages, emoji, strings, names and glyphs |
| A small [World](#world) with what the document needs | Behaviors and presets |

In **Design**, menus and container previews are drawn flat so that you can move their parts, and a flow map shows its routes.

![A hologram on its stage with the settings of the document beside it](/gloss-assets/15-hologram.png)

### Looking around

A stage in the world has **Orbit** and **Player** at the left of its bar:

- **Orbit** looks from outside. Drag to turn, drag with `Shift` or with the middle or right button to move, and scroll or use two fingers to zoom. `W` `A` `S` `D` or the arrow keys fly, `Space` goes up and `Shift` down.
- **Player** looks from the player's eyes. Drag to look around, walk with `W` `A` `S` `D` or the arrow keys, jump with `Space` and sneak with `Shift`. A press on the ground walks there.

Press the stage once before you use its keys. On a touch screen, holding a finger for half a second is the right mouse button.

`+` and `-` zoom, and `0` or `F` resets the view. **View** in the bar has what the kind offers: **Block grid**, **Person beside it**, **From behind**, **Press boxes**, or the **GUI scale** of the player's screen. **Full screen** gives the stage the whole window.

### Sample

**Sample** in the bar sets the player who looks and the values of the server: name, groups, permissions, world, health, level, ping, game mode and the number of players online. Every stage uses the same sample.

- **Time of day** sets the light and the sky. Type the ticks or drag on the strip, which has the colors of the sky at each hour.
- **Distance** is how far the player stands from what the document shows. The marks at 32, 64 and 128 blocks are the defaults of [`fullDistance`, `reducedDistance` and `cullDistance`](/gloss/02-configuration#visibility). The limits of the open document, such as the **View range** of a hologram, are marks on the same strip; drag one to change the document.
- Some kinds add rows, such as the amount and the critical hit of a damage indicator, the item of a drop, **Sneaking**, or **Panel access** for a world panel.
- **Reset sample** puts everything back.

![Sample on the stage of a hologram, with the time of day at night and the distance strip](/gloss-assets/19-sample.png)

The stage picks the look that this player would get. A look that is open in **Properties** is drawn even when its condition is false.

### Time

When something on the stage moves, a row under the picture has the time, in server ticks:

| Control | Key | What it does |
|---|---|---|
| **Pause** or **Play** | `K` | Stops and goes on |
| Time line | Arrow keys | Drag to a moment. The arrow keys go by one tick, with `Shift` by one second, `Home` and `End` to the ends |
| Speed | | 0.25x, 0.5x, 1x or 2x |
| **Again** | `R` | From the start |
| **New roll** | | Damage indicators and real drops: another throw of the random values |

Marks on the time line name what happens there. Some belong to a setting, and dragging one changes the document: the fade in, stay, fade out and repeat of a title, the duration of a scoreboard page, and the interval of an animation. On an animation, a hollow mark is a frame that no server tick reaches, so players never see it.

When your system asks for reduced motion, a stage stands still until you press **Play**.

### Trying it out

A press on the picture does what a click does in game:

| Kind | Press | What happens |
|---|---|---|
| Menus, world panels | A component | Its actions run, for left and right clicks and with `Shift`. See [Play](#play) |
| Container previews in Play | The block, or a slot of its card | The block opens and its items fall in one after another; the next press closes it. A slot gives its stack to your hand, or takes what you hold |
| Inventories in Play | A slot | Its actions run, toggles flip and lists turn their pages |
| Holograms | A line | In **Player**, within 8 blocks: the click actions run and the pages turn |
| Damage indicators | The mob | A hit. The right button heals |
| Entity overlays | The mob | A hit, down to zero health and back |
| Real drops | The item or the thrower | The next item is thrown, or the same one when **Sample** names it. **Next item** goes through all of them. A press on the pool throws into the water |
| Nameplates, nametags | The player | Sneaks for two seconds |
| Bubble styles | The player, or the chat line | Says the next sentence, or the one you type |
| Chat channels, emoji, glyphs | The chat line | You type a message. **Steve**, **Morgan** and **Alex** above a channel show how each of them reads it; Alex is the sender. A press on a glyph puts it into the line |
| Connection messages | A name in the player list | That player leaves or joins. **New player** joins for the first time |
| Surfaces | The text | It is sent again and goes through its delivery policy. A press on a boss bar moves its progress |
| Scoreboards | The sidebar | The next page |
| Tab lists | A cell or section | Its settings open. Drag it to move it, or drag its edge to resize a section |
| MOTDs | The server in the list | A new ping. A press on the player count shows the hover sample, and the arrow on the icon joins, where **Server Links** is in the pause menu |
| Leaderboards | A row | That player rises above the next one |
| Waypoints | The dot | The player turns to the waypoint |
| Strings, names | The text | The next entry |

In **Orbit**, a press on the text of a hologram, a name or a label opens its settings.

### Handles

Values that are a place or a size have handles in **Orbit**, such as the click box and line width of a hologram, the beam of a marker, the path of a damage number, the label of a drop, the distance between chat bubbles, and the scale of a world panel. They show while the group of the setting is open in Properties or the pointer is on the thing. Drag one to change the setting. `Shift` makes finer steps, and `Escape` during a drag puts the old value back. One drag is one step for **Undo**.

### Notes on a stage

The line in the bar names the look that is drawn and says why something is missing:

| Note | Meaning |
|---|---|
| **Hidden beyond 48 blocks**, **Hidden within 3 blocks** | The sample's **Distance** is outside the range of the document |
| **Nothing is sent beyond 128 blocks** | Farther away than Gloss shows anything with the default configuration |
| **Hidden by "Hide while sneaking".** | A setting of the document hides it from this sample |
| **The show condition is false for this sample.** | Change the sample or the condition |
| **The viewer condition does not match this sample.** | The document is for other viewers |
| **No lines are visible for this sample.** | Every line has a condition, and none holds |
| **It cannot be seen from behind.** | The hologram has a fixed direction. Walk to its front |
| **Refused: more than 15 rows** | The server does not show this sidebar |
| **Filter drops it**, **Too fast**, **Said twice** | Why the channel does not send the message |
| **Furnace wins for this container** | Another container preview has the higher priority. **Open Furnace** goes to it |
| **By a surface action**, or the name of an event | What brings the surface up. Press the stage to send it |
| **Sound** with a name, **Boss music** | What the player would hear. The editor plays no sounds |

### What a preview leaves out

- Skins of players by name. Heads and tab list cells wear a default skin, and the note says **Skins not loaded**.
- Zombies, skeletons, creepers, pigs, cows, sheep, players and minecarts have their models. Other mobs are flat pictures of about one block.
- Items of other plugins show the vanilla item from the [custom item catalog](/gloss/14-custom-items#the-custom-item-catalog), or a barrier without one. Models of a resource pack are not drawn.
- PlaceholderAPI, economy, live permissions, regions and server metrics. The sample stands in for them.
- What depends on the other plugins and players of your server, such as two plugins that write to the same action bar.

A browser without WebGL 2 shows items, blocks and mobs as flat pictures and says so in the bar.

## World

**World** shows the whole workspace at once, in a meadow that you walk through. Open it with **World**, the first row of the library, or with **Search**.

![World with the example set: a hologram, a world panel, a container and the player's screen, and the list What you see](/gloss-assets/18-world.png)

Holograms, markers, waypoints and world panels stand as far apart as on the server, and a container stands there for each container preview. Scoreboards, boss bars, titles, the action bar, chat and the player list are on your screen. Behaviors, menus and inventories wait for their trigger or command. Other players, mobs, items and blocks are there only when a document needs them: Alex, Morgan and Steve, for example, when there are nameplates, bubble styles or chat channels.

What you change in a document shows here at once. A boss bar with **Darken sky** or **Create fog** changes the sky around you, and a teleport in an action takes you to the place. A teleport to another world changes the sample's **World**, and behaviors that wait for a change of world run.

### Walking and pressing

<div class="gloss-demo" data-demo="world-editor">
<p><strong>World walkthrough</strong> Browser editor. Silent capture.</p>
<video src="https://media.volmitsoftware.com/gloss-assets/demos/world-editor.webm" aria-label="World with the example set, browser editor" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

World starts in **Player**, and its keys work as soon as the page is open. After you have used the panels beside it, press the picture once.

| Key | What it does |
|---|---|
| `W` `A` `S` `D`, or the up and down arrow keys | Walk. Press `W` twice to run |
| Drag, or the left and right arrow keys | Look around |
| `Space`, `Shift` | Jump, sneak |
| `1` to `9`, or scroll | Choose the item in your hand |
| `Q` | Throw the item. Walk over it to pick it up |
| `T` or `Enter` | Open the chat |
| `/` | Open the chat with a command. It suggests the commands of your behaviors, menus and inventories, and `Tab` completes them |
| `Tab`, held | The player list |
| `R`, `K` | Start again as a player who joins; pause |
| `Escape` | Close the menu, window or chat |

The left button hits mobs and players, breaks a block of the wall and clicks menus and holograms. The right button uses a block, opens a container, places the block in your hand and right-clicks. A thing that is too far away is walked to first. Press the slot in your hand again to throw its item, and press the ground twice to walk there.

On a touch screen, drag to look, press twice on the ground to walk, hold a finger for the right button, and use **Players** and **Chat** on the picture. On a phone, **World** and **What you see** are two tabs.

**Orbit** shows the meadow from outside with your player in it. A double press on the ground sends the player there. **Again**, the speed, **Pause** and **Full screen** are in the bar, and **View** has **Press boxes** and **Block grid**. **Sample** is the same as on every stage, so its permissions, world and time of day decide what you see.

### What you see

The panel **What you see** lists every document of the workspace under **Shown**, **Waiting** and **Not shown**, each with the reason:

| Reason | Meaning |
|---|---|
| **Lower priority than staff**, **Same priority as staff** | Another document won. Gloss shows one scoreboard or nametag at a time |
| **Condition is false**, **Needs vip.board** | The player of the sample does not match |
| **In world_nether** | The document belongs to another world |
| **70 blocks away**, **Hidden within 3 blocks** | You are too far away or too near |
| **Switched off** | The document is off, or its show condition is `false` |
| **Opens by a command**, **Runs on Join**, **Waits for Join**, **While Tab is held** | What brings it up |
| **You write in global** | The chat uses another channel now |
| **On the panel spawn-shop** | The menu is part of a world panel |
| **Used in texts** | Animations, strings, names, glyphs and presets have no place of their own |
| **This file cannot be read** | The JSON has an error. Open the document to repair it |

Some rows have a button that helps:

- **Open**, **Run**, **Join**, **Say something**, **Hit** or **Write here** does what the document waits for.
- **Go there** takes you to it.
- A button named after a value, such as **Permission vip.board** or **World world_nether**, changes the sample. **Reset sample** takes it back.
- **Show** switches the document on. This changes the document, and **Undo** takes it back.

Press a row to turn to its document in the picture. The settings button of a row, or a press on the thing in the picture, shows the settings of the document in place of the list. The arrow **What you see** goes back to the list, and **Open** opens the document in **Design**. Two presses on a text or a part of the screen open it too.

### Example set

**Open the example set** adds small documents of most kinds that work together: a hologram, menus, a world panel, a scoreboard, names, chat channels, containers and more. It stands on the start page, in the empty workspace, in **Search**, and in World while the workspace has few documents. Documents you already have stay as they are, and the notice has **Undo**. The workspace of a paired server does not offer it.

### What World leaves out

- Only one world at a time. The sample's **World** chooses it, and the ground is always the meadow under the sky of the overworld.
- Commands and changes of server are not run. A gray line in the chat names them.
- Rain darkens the sky without drops. Camera rides and sounds are named at the place where they happen.
- The MOTD is not part of a world. Open the document for the server list.
- At most 48 holograms are drawn, the nearest first.
- When you come back to World you stand where you left. Items you picked up, chat and variables start anew, as they do with **Again**.

## Editing

<div class="gloss-demo" data-demo="menu-shop-editor">
<p><strong>Shop menu authoring</strong> Browser editor. Silent capture. Browser editing and previews; game rendering is shown in the Minecraft client clips.</p>
<video src="https://media.volmitsoftware.com/gloss-assets/demos/menu-shop-editor.webm" aria-label="Shop menu authoring, browser editor" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

The editor provides settings, JSON editing, undo and redo, image import, and previews for the document kinds below. Code shows the JSON with validation and completion. A few runtime fields have no control of their own; they stand under **Other keys** and in Code. **Images** in the bar takes PNG, GIF and supported Minecraft skins; imported assets are saved under `plugins/Gloss/images/`.

The **+** beside **Components** adds a button, decoration, toggle, list, slider, text field or tabs. Lists have a source expression and a page size; sliders have bounds, step, label and click width; text fields have a label, an initial value and a prompt; tabs have spacing and pages with ids and labels. List templates and flow, and other fields without a control, stand under **Other keys**. Actions without controls of their own keep their complete payload.

Right-click free space on the menu stage to add a component there, or a component for **Align**, **Distribute** and its place in the depth order. `Alt` while you drag copies the component, and `Shift` ignores **Snap**. **Block grid** and **View** switch the helpers, the backdrop and the grid size.

Hologram lines are text, items, player heads, blocks or entities, in the document's order. Editing text, moving lines, copying a document and exporting preserve object content, scale and conditions.

A component's **Motion** group edits its [motion](/gloss/10-components-hitboxes#motion) and validates the expressions. **Real positions**, under **View** on the menu stage, applies the motion once per tick using variable defaults and `time.*`. It shows where the runtime places the component, without the client's easing, and session values changed by a running sequence do not move it.

### Play

**Play** puts the open document in front of a player. **Orbit**, **Player** and the keys work as on [every stage](#looking-around), and you click with the mouse in both. `Enter` clicks what is at the crosshair, and `Shift+Enter` clicks it with `Shift`.

**Menus.** The menu hangs in the world as `/gloss menu open` would open it. Each press runs the actions of the component, and **Actions** on the right lists them. What a player sees of them comes up on the stage: chat lines, titles, boss bars, dialogs, books, the inventory windows of the workspace, and the sign, anvil or chat prompt of a text field. Commands, teleports and changes of server are not run; a gray line in the chat names them. Economy transactions are only listed. A left click raises a slider and a right click lowers it; `Shift` uses five steps. Tabs, toggles, pages of lists and links to other menus work.

- The line in the bar says how far away you are and which component is under the pointer. A menu closes when you walk away, as in game. **Reopen here** opens it again where you stand.
- **View** has **Press boxes**, **Plane normals**, **Anchors**, **Distance ring** and **Menu center**, on the keys `1` to `5`, and **Preview uiScale**, which stands for `uiScale` under `[menus]` in `gloss.toml`.
- **Sample** adds **Dies** and **Teleports**, to see whether the menu closes, and **Has too few items**, for actions that take items.

**Container previews.** The block stands in the world with its card over it. A press on the block opens it and lets its items fall in one after another, and the next press closes it. A press on a slot of the card takes the stack into your hand, and on an empty slot puts it there; the right button takes half of it or puts one item. **Simulation** on the right has the **Clock**, the **Values** that the card reads, such as the burn time, and the **Items** of each slot. A value that you set stays until you unpin it. **Target** in the bar chooses among the blocks and entities that the document matches, **Step one second** goes on by 20 ticks, and **View distance** under **View** draws the range. **May not open** in **Sample** shows what a player gets who may not open the container.

**Inventories.** The window is open on the player's screen, and a press on a slot runs its actions. **Open** opens it again after it was closed.

**Flow maps.** With a linked world panel, the panel stands in the world. **Panel access** in **Sample** chooses whether the player sees and presses it, only sees it, or does not see it.

### What you can edit

| Group | Kind | Where it lands | Reference |
|---|---|---|---|
| Menus and screens | Menus | `menus/` | [Hologram Menus](/gloss/09-menus), [Components & Hitboxes](/gloss/10-components-hitboxes) |
| Menus and screens | Container previews | `previews/` | [Container Previews](/gloss/15-container-previews) |
| Menus and screens | Inventories | `inventories/` | Chest GUI resolution, mask, keys and slots |
| Menus and screens | Flow maps and world panels | `panels/` | [Panels](/gloss/16-panels) |
| HUD and server list | Scoreboards | `boards/` | [Scoreboards & Groups](/gloss/05-scoreboards-groups) |
| HUD and server list | Tab lists | `tablist.json` | [Tablist](/gloss/06-tablist) |
| HUD and server list | Surfaces | `surfaces/`, one per action bar, boss bar or title | [Screen Surfaces](/gloss/06c-screen-surfaces) |
| HUD and server list | MOTDs | `motd.json` | [Server List MOTD](/gloss/06b-server-list-motd) |
| HUD and server list | Leaderboards | `leaderboards/` | [Leaderboards](/gloss/29-leaderboards) |
| Chat | Chat channels | `channels/` | [Chat formatting and mentions](/gloss/08-chat-bubbles#chat-channels-and-mentions) |
| Chat | Connection messages | `connections.json` | [Connection Messages](/gloss/26-connection-messages) |
| Chat | Emoji | `emoji/` | [Emoji, Text & Animations](/gloss/07-emoji-text-animations) |
| Chat | Bubble styles | `bubbles/` | [Chat Bubbles](/gloss/08-chat-bubbles) |
| World | Holograms | `holograms/` | [Holograms](/gloss/04-holograms) |
| World | Markers | `markers/` | World, player or entity targets, labels, beams, trails and edge arrows |
| World | Waypoints | `waypoints/` | Anchor, color, style, range and audience conditions |
| World | Damage indicators | `damage-indicators/default.json` | [Damage Indicators](/gloss/08b-damage-indicators) |
| World | Real drops | `real-drops/default.json` | [Drop Labels](/gloss/08c-drop-labels) |
| World | Entity overlays | `entity-overlays/default.json` | [Entity Overlays](/gloss/20-entity-overlays) |
| Players | Nameplates | `nameplates/` | [Permission-selected holographic player nameplates](/gloss/20-entity-overlays#permission-selected-nameplates) |
| Players | Nametags | `nametags/` | [Permission-selected player identities](/gloss/20-entity-overlays#permission-selected-nametags) |
| Shared resources | Animations | `animations/` | [Emoji, Text & Animations](/gloss/07-emoji-text-animations) |
| Shared resources | Strings | `strings/<locale>.json` | [Localization](/gloss/19-localization) |
| Shared resources | Names | `names.json` | [Game-object names](/gloss/13-expressions-placeholders#game-object-names) |
| Shared resources | Glyphs | `glyphs/` | [Font bitmaps, overlays, spacing and waypoint styles](/gloss/28-resource-packs) |
| Shared resources | Behaviors | `behaviors/` | [Event triggers, state and bounded chat matching](/gloss/19b-behaviors) |
| Shared resources | Presets | `presets.json` | Collection defaults and named preset inheritance |

Entity overlays use schema 2, holograms schema 3, bubble styles schema 5, and damage indicators and Real Drops schema 4; see [Data Files & Hot Reload](/gloss/03-data-files).

Presets list the supported document collections in Contents. A collection's **Default values** and each of its named presets have the same settings as a document of that kind, and **Add preset** makes a new one. **Extends** names a parent in the same collection. Objects merge recursively; an authored array replaces the inherited array. Validation reports missing parents, inheritance cycles, and forbidden identity fields. The catalog always saves as `presets.json`; its revision remains server-owned. Other documents have an **Inheritance** group with a **Preset** picker. Selecting a preset preserves authored overrides; reset a setting to use the inherited value.

Glyphs edit the font's namespace and name, the space provider's range, and in Contents the bitmap glyphs with their metrics and fallbacks, the overlays and the waypoint styles with ordered sprites. Image paths are relative to `images/`; add the PNG files through **Images**. The stage shows every glyph with its height and ascent, and a text with them in chat and in the world. **Without pack** shows the fallbacks for players who did not load the resource pack. Waypoints accept a namespaced custom style plus a `default` or `bowtie` fallback for viewers without the loaded pack.

Leaderboards set what the board **Counts** (**Statistic**, **Placeholder** or **Metric**), its **Rows**, **Order**, **Resets** and **Include offline players**, and the **Value** and **Name** row text. The stage fills the board with sample numbers and shows it in the hologram and the scoreboard of the workspace that read it, or in plain ones.

Surfaces set automatic selection, named bossbar groups, native bossbar flags, and queue delivery policies. **Events** in Contents holds join, world-change, server-change and interval events with conditions and delays. Backend world changes and Velocity server changes follow the selected platform. The stage names the event that a surface waits for, and a press on the stage sends the surface.

Scoreboard rows preserve stable ids, conditions and score formatting during edits. Contents has **Sections**, reusable row lists whose renaming updates every reference, **Pages**, which rotate with conditions, durations and title inheritance, and **Objectives** for the player-list and below-name slots. **Rotation and refresh** sets the overflow policy and independent title, text and value intervals for Default and every look. The stage expands sections, rotates the eligible pages on the time line, and shows an objective in the player list or under a name while it is open.

Inventories set the window, its keys and slots, a list, and independent title, slot, condition and list refresh rates. The **Dialog** action edits a native dialog's title, kind, timeout, Escape behavior, body, inputs and buttons. The dialog opens in **Play**, and the editor reports invalid inputs. **Named action** runs a list from **Actions** in the document's Contents; renaming that list updates every action that calls it. Validation reports missing names and recursive calls.

Looks of markers, nameplates, inventories, channels, holograms, menus and overlays keep each authored condition and override. Where a look can follow Default, each group has a **Same as Default** switch; turn it off to give the look its own values. Connection messages include the server first-join message.

MOTD controls edit rotation, request selectors, icon sets, count and sample policies and independent server links. **Simulate request selection** in the stage's **Sample** accepts a hostname, client protocol, time and server state, with Paper, Spigot and Velocity to choose from. See [Server List MOTD](/gloss/06b-server-list-motd).

Scoreboards, tablists, MOTD and connections have field descriptions and validation in the editor,
with matching JSON schemas in Gloss's `schema/` directory. Tablist schema 3 covers fixed cells, named skins, independent roster sections, ordered sort keys, NPC and hat options, overflow policies, and complete conditional layouts. The stage fills the list with sample players and applies the conditions, filters and order. Drag a cell or a section to move it. Named skins are not loaded.

Holograms, bubbles, damage indicators, and drop labels have **Display refresh**. Content, visibility and motion each take an independent interval of 1 to 1200 ticks; **Default** removes it.

Display style, boxes and card geometry use the same fields as the server documents; see [Display style and boxes](/gloss/11-icons#display-style-and-boxes) and [Container Previews](/gloss/15-container-previews).

Show conditions accept a boolean or a Gloss expression, evaluated in the preview against the sample. See [Expressions & Placeholders](/gloss/13-expressions-placeholders).

Text previews support authored MiniMessage, legacy colors, expressions, emoji and animations. Entity names, Adapt Insight details and player chat stay literal data. Particle controls cover the applicable whole-surface, component, line and named-span targets; see [Particle Layers](/gloss/25-particle-layers).

Global feature switches, service limits and defaults stay in `gloss.toml`. The document editors do not replace it; see [Configuration](/gloss/02-configuration).

Strings have a locale, a fallback and editable text entries. Numeric-looking
values and empty strings stay text. The text under a field of Strings and Names keeps braces as they are,
because Gloss puts the entry into a text without calculating it. Waypoints set a world, player, or entity anchor,
color, style, range and the viewer condition. The stage shows the locator bar of a player at the sample's
**Distance**, and **Orbit** shows where the waypoint stands, with its range on the ground when it is less than 32 blocks.

### Nametags, nameplates, and mentions

**Assignment** sets the document's **Required permission**, **Priority** and **Condition**, and **When** sets those of each look. Sample values describe the wearer as `subject` and the reader as `viewer`. Nameplate previews inherit the selected nametag from the same workspace, so `subject.name` shows the composed identity. **Permissions** in **Sample** tests which document and look a player gets.

**Randomize** in the document's **...** menu generates an editable presentation; adjust its permission assignments before exporting.

The stage of a chat channel opens with three messages: an ordinary one, one that names a player, and one with an item and a link. **Player mentions** has its switch, the tagged name style, the tagged message format, and the sound. Channel documents use schema 2.

**Filter policy** has every input, output, expression, match, work, and elapsed limit, plus **Drop message** or **Keep completed** behavior. Each look can follow or replace the whole policy. The stage runs the RE2 filters with literal replacements on every message; unsupported expressions and limits appear as validation errors, and the line in the bar names a limit that a message reached. How long a filter takes in the browser says nothing about the time on the server. Import older channels through the server importer before opening them here.

## World panels and flow maps

A flow map shows the workspace's menus and the routes between them. Drag the menus to lay them out, or use **Arrange**; Contents lists the menus with their routes, and Properties the menus in cycles and the routes that lead nowhere. It can hold a linked runtime world panel: **World panel** in Contents has **Create world panel**, which takes a root menu, panel id, world key and world UUID, and **Import world panel**, which reads an existing definition. Once linked, **Export world panel** writes the runtime panel without the local flow-map layout. Duplicating a linked panel gives the copy a separate runtime id and UUID. The bar of the stage switches between **Flow map** and **World panel**, which shows the panel in the world with handles for its place and scale, and **Play** uses it. A flow map without a panel is for the editor only. See [panel authoring](/gloss/16-panels#browser-authoring).

## Seeded randomizer

<div class="gloss-demo" data-demo="seeded-randomizer-editor">
<p><strong>Seeded document generation</strong> Browser editor. Silent capture. Browser editing and previews; game rendering is shown in the Minecraft client clips.</p>
<video src="https://media.volmitsoftware.com/gloss-assets/demos/seeded-randomizer-editor.webm" aria-label="Seeded document generation, browser editor" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

In **New document**, choose **Random** to generate a complete editable sample of a kind. Flow maps, leaderboards, waypoints, presets, names, strings, glyphs and behaviors do not have it. The **Seed** field shows the seed, and **New seed** picks another. The same seed, document identity and workspace assets reproduce the same result.

**Randomize** in a document's **...** menu replaces its content with a new sample, and in a menu component's **...** menu that component's, each as one undoable edit.

Samples exercise the supported finite choices across seeds but do not enumerate every expression, numeric combination, custom asset or provider value.

**React installed** and **Adapt installed** in the **Sample** of entity overlays affect the stage only. Configure Adapt's `restrictGlossToInsight` option in Adapt itself.

## Connecting an assistant

**Agent access (MCP)** at the bottom right lets an assistant program on your computer read the open workspace and, if you allow it, edit your draft. It cannot publish. See [Connect an assistant (MCP)](/gloss/18c-mcp).

## Pairing

Pairing gives one browser a token for one server. Run on the server, in game or from the console:

```none
/gloss editor pair [label=] [scopes=a,b] [folders=a,b] [expires=7d]
```

In game the reply is one line, "Link ready. Open it within 10 minutes", with **[Open editor]**, which opens the link, **[Copy]**, which copies it, and **[Revoke]**, which puts `/gloss editor revoke <token>` in your chat box. Revoking before the link is opened cancels it. The console prints the link and a second line with the scopes, folders, lifetime and token id:

```none
[Gloss]: Link ready. Open it within 10 minutes: https://gloss.volmitsoftware.com/#/pair/GLS1...
[Gloss]: Scopes read, history, publish:screens, publish:hud, publish:chat, publish:world, publish:players, publish:shared, publish:images; all folders; ends after 7d unused; token tok_1a2b3c4d5e6f
```

Open the link within 10 minutes; it works once. The server's clock decides, so a wrong clock on your computer does not matter. A server restart cancels links not opened yet. If a browser cannot use the link because its address is not in `allowedOrigins` or the link expired, the player who made it gets a chat line saying so and the console logs it once. When the link has no direct address and the relay stays unreachable for 15 seconds, that player is told too.

The link opens one page, **Pair** and the server's name. The name is `serverName` under `[editor]` in `gloss.toml`, else the first line of the server's MOTD, else its folder name.

- **Link** says until when it works.
- **Allows** lists what the link allows in words, such as "See documents and images".
- **Folders** is there when the link is limited to some folders.
- **Remember this browser** is on by default: every tab of this browser stays paired until the pairing ends or you **Forget server**. Turn it off on a shared computer; the pairing then ends with the tab.
- **Pair** exchanges the link for a token and opens the server's workspace. **Cancel** goes back to the start page.

**Details**, folded, shows the **Fingerprint** (check it matches `/gloss editor status`), the **Direct** and **Relay** addresses, the **Browser name** and the **Link name**. The browser name is how `/gloss editor tokens` lists this browser; the editor fills in one such as "Chrome on macOS". The editor removes the link's code from the address bar once it has read it. A link can also be pasted into **Pairing link** on the start page or under **Pair a server** in the workspace menu.

When pairing fails, the page says what happened in one sentence and the next step:

- The link was already used, expired or is not a pairing link: the page shows the command to run again and takes the new link in **Pairing link**. The command has the `scopes=` and `folders=` of the link that failed.
- The server does not accept the editor's address: add the page's origin to `allowedOrigins` under `[editor]` in `gloss.toml`, then press **Pair** again. The editor tells this apart from a server that is down or a dropped connection, and says the same when a paired server later refuses the page's address.
- The server did not answer, or is not connected to the relay: check that it is running, then press **Pair** again.
- The relay does not answer: check `relayUrl` under `[editor]` in `gloss.toml`, or pair over the direct listener. When the link also has a direct address, the page says before **Pair** that the relay does not answer and that the pairing uses the direct address.
- The browser blocked the connection to your server, as it can when an `https` page reaches a local or LAN address: allow local network access for the site in the browser's site settings, then press **Pair** again.
- A different server answered: something else runs at the address in the link. The editor has sent it nothing. Make a new link on the right server.
- There were too many pairing attempts: the page counts down the seconds until **Pair** works again. When the server is busy, try again in a moment.

A pairing lasts as long as it is used: it ends after `tokenDays` (7 days) without use, or after the `expires=` time without use. Each use starts the time again. Tokens, the server's key and its fingerprint survive restarts. When the pairing is three days or less from its end, the start page and a notice above the document say so. When the server revokes or expires the token, the notice says that the pairing ended and your changes stay in this browser. **Pair again**, there or on the server's page in **Settings**, opens the pairing page with the command to run; it asks for the same scopes and folders as before.

| Option | Default | Meaning |
|---|---|---|
| `label=` | None | A name shown in `/gloss editor tokens`, at most 64 characters |
| `scopes=` | Every scope except `publish:commands` | What the token may do; list fewer to narrow it |
| `folders=` | All folders | Limit the token to documents and images whose id sits in these folders, such as `folders=shop,events`. Subfolders are included; documents outside a folder are not. Folder names use lowercase letters, digits, `_` and `-`, with `/` for a subfolder |
| `expires=` | `tokenDays` from `gloss.toml` (7 days) | How long the pairing lasts without use, as a number with `d`, `h` or `m`, such as `12h`, at most 365 days |

| Scope | Allows |
|---|---|
| `read` | Reading documents and images, and live changes from the server |
| `history` | Reading stored versions, for **Server versions** in a document's menu |
| `publish:screens` | Publishing menus, container previews, inventories and flow maps (panels) |
| `publish:hud` | Publishing scoreboards, tab lists, surfaces, MOTDs and leaderboards |
| `publish:chat` | Publishing chat channels, connection messages, emoji and bubble styles |
| `publish:world` | Publishing holograms, markers, waypoints, damage indicators, real drops and entity overlays |
| `publish:players` | Publishing nameplates and nametags |
| `publish:shared` | Publishing animations, strings, names, glyphs, behaviors and presets |
| `publish:images` | Uploading and deleting images |
| `publish:commands` | Publishing documents that run console commands. Never a default; see below |

### Console commands

A [`command` action](/gloss/12-actions#command) with `"source": "server"` runs its command from the console when a player triggers it, so publishing such a document is as good as console access. A [behavior](/gloss/19b-behaviors) runs any command as whoever sets it off, which may be an operator.

A publish needs `publish:commands`, as well as the scope of each kind, when a document that it changes

- runs a command from the console, or is a behavior that runs any command
- takes such a command from its preset. A changed preset counts for every document that uses it
- gives a value to the console command of another document, such as an `emit` whose `args` a behavior puts into its command
- is no strict JSON, or names a field twice

Without the scope the publish is refused and nothing is written. The editor names the documents, and you may not have touched some of them, for example when you changed a preset.

- Deleting a document does not need the scope.
- Only the console, or a player with `gloss.editor.commands`, may pair `publish:commands`. No default pairing has it: `/gloss editor pair scopes=read,publish:screens,publish:commands`.
- A player who loses `gloss.editor.commands` loses `publish:commands` from their tokens at the next check (every 60 seconds); the rest of each token keeps working.

### Managing tokens

| Command | Effect |
|---|---|
| `/gloss editor status` | State, listener, relay and token count. In game **[Details]** adds the listener address, open connections and streams, and the fingerprint; the console prints both lines |
| `/gloss editor tokens [page=1]` | Each token's id, label, scopes, folders, expiry, last use, the browser it paired from and its open streams (`streams N`) |
| `/gloss editor revoke <token>` | Revoke a token, or `all`. Its connections close at once. A link not opened yet is cancelled the same way |

```none
[Gloss]: Editor ready | listener 127.0.0.1:9799 (http) 1/64 connections | relay wss://gloss-relay-437930007071.us-central1.run.app registered | 1 token | 1 streams
[Gloss]: Fingerprint sha256:3f9a...
```

The listener opens with the first pairing too, so before it the console shows `listener waits for the first pairing`. When the relay cannot be reached, the first line says `relay <url> unreachable` and the second ends with why and `the direct listener still works` (or, with the listener off, that no browser reaches the server until the relay answers).

All of these need `gloss.editor.pair`, which `gloss.editor` and `gloss.*` grant; operators have it by default. Only the server console and players can run them; command blocks, functions and RCON are refused. A token a player made is revoked when that player loses `gloss.editor.pair`, checked every 60 seconds, also while the player is offline. For an offline player the check asks LuckPerms, or the permission plugin behind Vault, and then reads the operator list and the node's default. When LuckPerms denies the node, the token ends for an operator too. When another permission plugin runs without Vault, the server cannot ask it about offline players, and the token keeps working for at most 7 days after the last confirmation, then it is revoked and the player pairs again. Tokens made from the console are not checked. A server holds at most 256 tokens and 64 links waiting to be opened.

**Forget server**, on the server's page in **Settings**, removes the server from this browser at once. The notice says how many unpublished changes go with it. Its **Undo** brings everything back. When the notice is gone, or the page closes, the editor ends the pairing on the server too. If the server cannot be reached then, the editor tries again the next time you open it; `/gloss editor revoke <token>` on the server ends the pairing as well. Published changes stay on the server.

## Connecting the server

The editor reaches a server over the relay or directly. Both are on by default and open with the first pairing. The editor asks every address of the pairing at the same time and keeps the first on which the server proves itself: the server signs a random challenge from the browser with its key, and the editor checks the key against the fingerprint of the pairing before it sends a secret or a token. When a connection drops, it tries again within a second. **Path** on the server's page in **Settings** shows **Direct** or **Relay**.

A pairing link names `127.0.0.1` only when a player on the server's own computer ran the command, or when the relay is off. Links from the console go over the relay, because the console may belong to a hosted server. A browser asks for permission to reach the local network only when a link has such an address.

**Relay.** The server opens an outbound WebSocket connection to a relay, so it works behind NAT and on hosts that allow no inbound ports. By default it uses the hosted relay at `wss://gloss-relay-437930007071.us-central1.run.app`; a `gloss.toml` that already has a `relayUrl` line keeps that address until you delete the line or change it. The connection opens at the first `/gloss editor pair`, not before, so a server where nobody pairs makes no outbound connection; after that it opens at every start while a token exists, and closes a day after the last one ended. A relay cannot pose as your server, because it does not have the server's key. The relay stores nothing, but its operator can read the requests and documents it forwards; set `relayUrl` to a [relay you run yourself](/gloss/18b-sync-relay), or turn the relay off with `relayEnabled = false`. A browser keeps the addresses from the link it paired with, so pair browsers again after you change `relayUrl`. A request larger than one relay message (1 MiB by default) is refused, and the editor says to connect directly or publish fewer documents at once.

**Direct listener.** The server listens on `127.0.0.1:9799` from the first pairing on. A browser accepts a plain `http://` address only for `127.0.0.1` or `localhost`, so a direct connection from another machine needs HTTPS:

- Put a TLS proxy in front of the loopback listener and set `advertisedUrl` to its public `https://` address, or
- Set `tlsCertificate` and `tlsPrivateKey` to PEM files in the Gloss folder and set `listenAddress` to the address to bind.

Gloss refuses a non-loopback `listenAddress` without TLS. When the port is taken, for example by a second server on the same machine, the log says `Editor listener failed: cannot bind 127.0.0.1:9799 (...); set [editor] port to a free port or listenerEnabled = false. The relay still works`, and the server tries the port again every 30 seconds. `allowedOrigins` must include the address the editor runs at; by default it holds `https://gloss.volmitsoftware.com` and the editor's two `web.app` and `firebaseapp.com` addresses.

The listener checks the token and scope from the request head before it reads a body, so only a paired browser can send a large one, up to `requestBodyBytes` (4 MiB). Pairing and the other open requests take at most 4 KiB. A request head must arrive within 5 seconds, and a body without a token within 5 seconds of the head. An idle connection closes after 15 seconds, and one address may hold at most 16 of the `openConnections`; an IPv6 address counts by its /64. One pairing may send `requestsPerSecond` (20) requests a second, bursting to twice that, and run `concurrentRequestsPerToken` (8) at once. One address may try `pairAttemptsPerMinute` (10) pairings a minute.

```toml
[editor]
listenerEnabled = true
listenAddress = "127.0.0.1"
port = 9799
advertisedUrl = "https://gloss.example.com"
relayEnabled = false
```

Every `[editor]` key applies when `gloss.toml` reloads, and paired browsers stay paired. See [Configuration](/gloss/02-configuration#editor) for every key, its default and range.

## Editing a live server

After **Pair** the editor opens the server's own workspace, apart from the browser workspace, with every document the pairing reaches listed in the library at once. Documents load in the background and the bottom bar says "Loading n of m" meanwhile; a document you open before it has loaded is read first. Kinds this editor has no form for are counted under **Read only here** on the server's page in **Settings** and stay on the server unchanged.

An edit changes only the keys you set; keys the server file leaves out stay out. A document undone or typed back to the server's text is not a change, and Publish sends nothing for it.

Changes made on the server reach the editor while it is open, whatever made them: a command, another editor, or a file edited on disk. Changes Gloss writes arrive within about a second, and a file edited on disk within about two. Documents you have not edited take the server copy, including the one you have open. Documents you edited keep your copy and need a [choice](#conflicts). New documents on the server are added, and a document deleted on the server is removed if you had not edited it.

When the server stops, the editor says that it does not answer and keeps your changes. It reconnects by itself as soon as the server is back and reads the server's list again. **Try now** in the notice asks at once.

The browser keeps a copy of the server's workspace plus your unpublished changes. If the browser lost that copy (cleared site data, for example) or it came back empty, the editor reads the server again on the next open; it never offers the missing documents as deletions.

### Changes

The **Changes** tab on the left is there in a server's workspace. It lists every document and image that differs from the server. Select one to open it.

| Group | Contents |
|---|---|
| **Needs a choice** | Documents that changed here and on the server. Each has **Keep mine** and **Use server copy** |
| **Publish writes** | Documents and images the next publish creates or replaces |
| **Publish deletes** | Documents and images the next publish removes |

**Use server copy** in a row's **...** menu drops your change, and the notice has **Undo**. **Sync** reads the server's list again.

Library rows carry the same marks: **Changed here**, **New** for a document that exists only here, and **Changed on the server too** for one that needs a choice.

### Publish

<div class="gloss-demo" data-demo="live-sync-editor">
<p><strong>Connected editor publication</strong> Browser editor. Silent capture. Browser editing and previews; game rendering is shown in the Minecraft client clips.</p>
<video src="https://media.volmitsoftware.com/gloss-assets/demos/live-sync-editor.webm" aria-label="Connected editor publication, browser editor" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

<div class="gloss-demo" data-demo="editor-live-sync-pov">
<p><strong>Published hologram in Minecraft</strong> Minecraft client. Silent capture.</p>
<video src="https://media.volmitsoftware.com/gloss-assets/demos/editor-live-sync-pov.webm" aria-label="Published hologram in Minecraft, first person" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Autosave keeps every edit in this browser. The server changes only when you publish. **Publish** in the top bar shows how many changes are waiting and sends only the documents and images you changed. The server checks them and writes them to `plugins/Gloss/`. If a document is invalid, the server refuses the publish and writes nothing; **Changes** shows the server's reason beside the document. A publish too large for one request goes in parts, and each part is written whole or not at all. One notice reports the whole publish, such as "Published 30 changes".

The editor records a publish in the browser before it sends it. If the connection drops before the answer arrives, the editor sends it again on reconnect, and the server applies it only once.

A publish that deletes more than 25 documents and images, and more than a fifth of what the pairing reaches, asks first and names the count; the server refuses such a publish unless the editor says the count was confirmed.

Renaming a document in a server's workspace renames its file on the server: the next publish writes the new file and removes the old one. Kinds with one fixed file keep their file name.

The bottom bar shows the state of the connection:

| State | Meaning |
|---|---|
| Connecting | Reaching the server |
| Loading | Reading the server's list and documents |
| Online | Paired and connected |
| Publishing | Sending your changes |
| Not reachable | The server does not answer. Changes are kept and the editor connects again by itself |
| Not connected | You chose **Disconnect**, or another tab uses the connection |
| Pairing ended | The server revoked or expired the token. Changes are kept; **Pair again** |
| Refused | A different server answered, or the server refused the connection |

Select it for the server's page in **Settings**: what the server holds, when the pairing ends, what it allows, the fingerprint, the direct and relay addresses and the token. **Disconnect** stops this tab's connection only: the documents stay in this browser and the pairing stays valid. **Reconnect** connects again.

### Conflicts

Publish skips documents that need a choice until you decide in **Changes**:

- **Keep mine** keeps your copy. The next publish replaces the server copy.
- **Use server copy** replaces your copy with the server's, or removes it if the server deleted it.

When only some changes conflict, the rest are published and the notice says how many need a choice, such as "Published 3 changes, 1 need a choice".

### Server versions

**Server versions** in a document's **...** menu lists the versions the server keeps, with their time and where each came from. Select one to compare it with the open document. **Restore** puts it into the open document as one undoable edit; publish to apply it.

### Two tabs

A workspace is edited in one tab at a time. Another tab with it open shows it read only, says "Open in another tab. Here it can only be read." and offers **Edit here**. When the first tab closes or leaves the workspace, the second takes over by itself.

## In-game notices

Online players with `gloss.editor.notify` (operators by default) see one chat line when a browser pairs, publishes or is revoked, and when a link cannot be used, such as:

```none
[Gloss]: Steve's editor: Published 3 changes.
```

The player who made a link sees the lines about pairing it, revoking it and failed pairings even without the permission. The console logs each pairing and publish.

## Security

- Treat a pairing link like temporary administrator access to the Gloss files its scopes reach. It works once, within 10 minutes.
- Pair with fewer scopes, or with `folders=`, for someone who should edit only part of the server.
- End pairings you no longer use: **Forget server** in the editor for that browser, `/gloss editor revoke` for any. **Disconnect** does not end a pairing.
- Back up `plugins/Gloss/` before large edits.

## Recovery

If the server refuses a publish, read the reason in **Changes**, fix the named document or field, and publish again. For a conflict, choose **Keep mine** or **Use server copy**. To bring back an earlier version, use **Server versions**.

Restored config and watched content files, including panel files, apply automatically. Panel restores must satisfy the current revision and identity rules in [Panels](/gloss/16-panels).
