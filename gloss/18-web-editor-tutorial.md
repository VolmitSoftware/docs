---
title: "Web editor tutorial"
description: "Open the Gloss web editor and export a document"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "gloss"
editor: markdown
dateCreated: 2026-09-18T00:00:00.000Z
---

Use the [Gloss web editor](https://gloss.volmitsoftware.com/) to create menus, holograms, scoreboards, and other Gloss documents. This tutorial covers editing and previewing a document, then exporting its JSON for the server.

Pairing, publishing, and the settings of each kind are in [Web Editor & Sync](/gloss/18-web-editor).

## Open the editor

You can work in the browser with no server. Every change is saved in this browser. The server does not change until you export a file or publish from a paired server's workspace.

| How you open it | What you get |
|---|---|
| Visit [gloss.volmitsoftware.com](https://gloss.volmitsoftware.com/) | The start page. **New document** under **In this browser** opens the browser workspace, which starts with a sample menu. **Open the example set** fills it with documents that work together and opens [World](#world) |
| `/gloss editor pair`, then open its link | A pairing page for your server. **Pair** opens the server's own workspace with all its documents listed |

A pairing link works once, within 10 minutes. Do not share it: it gives the browser that opens it access to the server's Gloss files. Pairing, scopes and tokens are covered in [Pairing](/gloss/18-web-editor#pairing).

## The first-run tour

The first time you open the browser workspace, a tour walks it in seven steps: your library, the stage, Properties, the views, Search, your server, and help and settings. The tour does not start in a server's workspace.

![The first-run tour pointing at the library](/gloss-assets/02-tour-library.png)

**Next** and **Back** step through it. Once you finish or close it, it does not start again in this browser. Reopen it with **Menu > Guided tour**.

## The library

The **Library** tab on the left lists your documents under six groups: Menus and screens, HUD and server list, Chat, World, Players, and Shared resources. **Search library** finds a document by title, runtime id, kind or folder. **Folders** lists the same documents by folder.

The **Contents** tab beside it lists the parts of the open document, such as a menu's components. Select a part to edit it.

The bar under the editor shows when the document was saved and how many problems it has. Select the number, or press `J`, for the list. An error there means Gloss will refuse or misread the file.

## Create a document

Select **New document** in the top bar, or press `N`. Choose a kind on the left, then what to start with:

- **Blank** makes an empty valid document.
- A template, such as **Welcome hub** or **Shop row**, starts from a finished sample.
- **Random** generates a complete sample you can edit. Some kinds do not have it.

![The New document dialog with the templates for a menu](/gloss-assets/14-new-document.png)

The document opens at once with its name ready to type, and the file you already had stays unchanged.

## Views

<div class="gloss-demo" data-demo="project-workflow-editor">
<p><strong>Browser project workflow</strong> Browser editor. Silent capture. Browser editing and previews; game rendering is shown in the Minecraft client clips.</p>
<video src="https://media.volmitsoftware.com/gloss-assets/demos/project-workflow-editor.webm" aria-label="Browser project workflow, browser editor" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

The view tabs sit next to the document's name. Tabs a kind cannot use are not shown.

| View | Key | What it shows |
|---|---|---|
| Design | `V` | The stage: the document as players see it, with the settings of the selected part beside it |
| Properties | `E` | All settings of the selected part, with the stage beside them |
| Play | `P` | The document in front of a player, where you use it. Menus, container previews, inventories, and flow maps with a world panel |
| Code | `C` | The runtime JSON |

**Design** for a menu is the block canvas: drag a component to move it, scroll to zoom, space-drag or
middle-drag to pan. The canvas fits the menu when it opens and whenever the pane changes size, until
you zoom or pan; that view then stays with the document. **Reset view**, `0` or `F` fits it again.
The settings on the right belong to the whole menu until you select a component, and each (i) beside a
field explains what Gloss does with it.

**Play** places the menu in a block world. In **Orbit** a drag turns the camera; **Player** looks from the player's eyes, and you walk with `W` `A` `S` `D`. Click a button of the menu: chat lines, titles, dialogs and prompts come up as in game, and **Actions** lists everything the click would do on the server.

![Play with a menu in a rendered world and the list of actions](/gloss-assets/10-preview-menu.png)

Other kinds have one stage in **Design**, and you try them there. Hit the mob of a damage indicator, type into the chat of a channel, or press a scoreboard for its next page. **Sample** in the bar sets the player, the time of day and the distance. What each kind answers to is in [Previews](/gloss/18-web-editor#previews).

**Code** is the file Gloss will load. **Format** tidies the text, **Apply** writes it into the document, and **Revert** drops what you have not applied. The **Problems** panel lists errors and warnings against the plugin contract.

![Code view showing a menu's JSON](/gloss-assets/11-code-view.png)

## World

**World**, the first row of the library, shows all documents of the workspace together. You walk among the holograms, world panels and containers, and scoreboards, boss bars, titles and chat are on your screen.

![World with the example set and the list What you see](/gloss-assets/18-world.png)

<div class="gloss-demo" data-demo="world-editor">
<p><strong>World walkthrough</strong> Browser editor. Silent capture.</p>
<video src="https://media.volmitsoftware.com/gloss-assets/demos/world-editor.webm" aria-label="World with the example set, browser editor" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Walk with `W` `A` `S` `D`, open the chat with `T` and type a command with `/`. **What you see** on the right lists every document and says why one does not show. Its buttons open a menu, say something in chat or change the sample. More is in [World](/gloss/18-web-editor#world).

## Images

<div class="gloss-demo" data-demo="image-library-editor">
<p><strong>Image library and import</strong> Browser editor. Silent capture. Browser editing and previews; game rendering is shown in the Minecraft client clips.</p>
<video src="https://media.volmitsoftware.com/gloss-assets/demos/image-library-editor.webm" aria-label="Image library and import, browser editor" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Select **Images** in the top bar. Choose **Upload** for PNG or GIF files used by `textImage` icons, **Skin heads** to turn a Minecraft skin into an 8x8 head, or type a name under **Head by name** and select **Add head**. **Download all** saves `images.zip`; unzip it into `plugins/Gloss/images/`.

![The Images dialog](/gloss-assets/13-images.png)

Uploaded images are scaled down to fit 16x16. The player name is the only value sent to the skin host.

## Export and install

Select **Export** in the document's header, or press `Cmd+Shift+S` (`Ctrl+Shift+S`). The dialog names the file and the install path.

![The Export dialog for a menu](/gloss-assets/12-export.png)

1. Select **Download**. If the menu uses images, select **images.zip** too.
2. Drop the file at the path the dialog shows, such as `plugins/Gloss/menus/my-menu.json`.
3. Grant the permissions listed in the menu's **Properties** under **On the server**.
4. Run the test command from the same group, such as `/gloss menu open my-menu`.

Gloss watches most of those folders. You do not restart the server for a new menu file. In a paired server's workspace, **Publish** sends your changes without a download. See [Publish](/gloss/18-web-editor#publish).

## Other surfaces

A hologram uses a world stage instead of a menu canvas, with its lines, placement and display style beside it. Drag to turn around it, or choose **Player** to see it from the ground.

![A hologram on the world stage with its settings](/gloss-assets/15-hologram.png)

A scoreboard stands at the edge of the player's screen. Its title and lines belong to a look, and **Default** is the look players see when no other one matches. A scoreboard can also have sections, pages, objectives, row settings and refresh intervals.

![A scoreboard on the player's screen with the look Default selected](/gloss-assets/16-scoreboard.png)

Tab list, MOTD, emoji, bubbles, damage indicators, entity overlays and real drops use the same layout; only the stage and the settings change.

## Keyboard shortcuts

Press `?` or choose **Menu > Keyboard shortcuts** for the full list.

![The keyboard shortcuts sheet](/gloss-assets/17-shortcuts.png)

Useful keys, with `Ctrl` in place of `Cmd` on Windows and Linux:

| Action | Binding |
|---|---|
| Search | `Cmd+K` |
| New document | `N` |
| Export | `Cmd+Shift+S` |
| Undo / redo | `Cmd+Z` / `Cmd+Shift+Z` |
| Design / Properties / Play / Code | `V` / `E` / `P` / `C` |
| Library / settings panel | `[` / `]` |
| Search the library | `/` |
| Rename / delete / duplicate the selected row | `F2` / `Delete` / `Cmd+D` |
| Problems | `J` |
| Next / previous pane | `F6` / `Shift+F6` |
| Reset the view of a stage | `0` or `F` |
| Pause a stage / start it again | `K` / `R` |
| Walk in Player, Play and World | `W` `A` `S` `D` |
| World: chat / command / player list | `T` / `/` / `Tab`, held |
| Shortcut sheet | `?` |

Click the canvas or the stage once before you use its own keys, such as `0` and `W`. Inside Code, `Cmd+S` applies the text to the document.

## Next

- [Web Editor & Sync](/gloss/18-web-editor) for the top bar, previews, World, pairing, publishing and what each kind can set
- [Connect an assistant (MCP)](/gloss/18c-mcp) to let a program on your computer read or edit the workspace
- [Hologram Menus](/gloss/09-menus) for menu JSON and open commands
- [Holograms](/gloss/04-holograms) for world text
- [Scoreboards & Groups](/gloss/05-scoreboards-groups) for sidebars
