---
title: "Connect an assistant (MCP)"
description: "Let a program on your computer read and edit the open workspace"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "gloss, editor, web, mcp"
editor: markdown
dateCreated: 2026-12-28T00:00:00.000Z
---

The [Gloss Editor](https://gloss.volmitsoftware.com) can open the current workspace to an assistant program that runs on your computer. Both sides use MCP, a common way for such programs to offer each other tools. The assistant can then look up settings, read documents, ask for pictures of them and, if you allow it, edit your draft.

You need a program that can start MCP servers and [Node.js](https://nodejs.org) 20 or newer. If you do not use such a program, you can skip this page.

## Turn it on

1. Open a workspace in the [Gloss Editor](/gloss/18-web-editor).
2. Click the robot symbol **Agent access (MCP)** at the bottom right.
3. Press **Download gloss-mcp.mjs** and move the file to a folder where it can stay. You need this step once per browser.
4. [Add the file to your program](#set-up-your-program) and start your program.
5. Choose **Read only** or **Edit draft**.
6. Your browser asks whether the page may reach apps on this device. Allow it.

![The panel Agent access (MCP) over the bottom bar, with Access, Program and Command](/gloss-assets/20-agent-access.png)

**Status** says **Connected** when both sides have found each other.

| Name | What it does |
|---|---|
| **Off** | No program can reach the page. This is the setting after every start of the page, and when you open another workspace or server |
| **Read only** | The assistant can read files and settings, check the workspace and ask for pictures |
| **Edit draft** | It can also change files of the workspace and switch views. Every change is one step that **Undo** takes back |
| **Try now** | Connects at once. The page looks for the program by itself, first after a few seconds and then once a minute |
| **Program** | Saves `gloss-mcp.mjs`, the small program that connects both sides. The button beside it makes a **New key** |
| **Command** | How your program starts the file, as long as it lies in the folder for downloads |

> While access is on, every program that runs under your user account can use it, not only the one you had in mind. Choose **Off** when you are done.
{.is-info}

## Set up your program

Add a local server of the type `stdio`. The command is `node`, and its only argument is the full path of the file. How to do that depends on your program. Many read a file like this one:

```json
{
  "mcpServers": {
    "gloss": {
      "command": "node",
      "args": ["/Users/you/Documents/gloss-mcp.mjs"]
    }
  }
}
```

Write the whole path. Most programs do not know `~`. On Windows write each backslash twice, as in `C:\\Users\\you\\Documents\\gloss-mcp.mjs`.

With the Codex command line it is one line:

```none
codex mcp add gloss -- node "/Users/you/Documents/gloss-mcp.mjs"
```

If your program answers that no page is connected, the file works and the page has not found it: turn access on and keep the page open, or press **Try now**.

The file holds a key that only this browser and the file know. Do not give the file to anybody. Another browser needs a file of its own. **New key** makes every file from before worthless, for example when you have lost one. In Chrome a page that you open from disk shares its storage with every other HTML file that you open from disk, so such a file could read the key.

## If it does not connect

| **Status** says | What to do |
|---|---|
| **Waiting for gloss-mcp.mjs** | Start your program, then press **Try now** |
| **Not connected** | The page has stopped looking, because nobody was at it for ten minutes. Press **Try now** |
| **The browser asks for permission** | Answer the question of the browser |
| **Blocked by the browser** | Allow access to apps on this device in the site settings of the browser. Chrome and Edge call it **Apps on device**, Firefox **Access this device** |
| **Wrong key** | The file belongs to another browser or to an old key. Download it again and restart your program |
| **Other version** | The file belongs to another version of the editor. Download it again and restart your program |
| **Another page has the access** | A second tab has turned access on. One page at a time has it |
| **Not possible in this browser** | Safari does not let the page reach programs on your computer. Use Chrome, Edge or Firefox |

Several programs can use the file at the same time. They share one connection to the page.

## What the tools can do

| Tool | What it does | Needs |
|---|---|---|
| `gloss_project` | Names the open workspace, its documents by kind, the server and what waits for **Publish**, the document you are looking at and what the assistant may do | **Read only** |
| `gloss_list`, `gloss_search`, `gloss_read` | List documents by kind and folder, find text in them and read them | **Read only** |
| `gloss_schema`, `gloss_catalog` | Explain settings, and list items, entities, particles, sounds, images, emoji, animations, triggers, functions, variables, placeholders and the starting points for new documents | **Read only** |
| `gloss_references` | Shows which documents a document names and which ones name it | **Read only** |
| `gloss_validate` | Lists errors and warnings, of one document or of the whole workspace | **Read only** |
| `gloss_views` | Says what the page shows: the view, the open document and its tabs | **Read only** |
| `gloss_viewport` | Takes a picture of the stage or the [World](/gloss/18-web-editor#world) that you see at this moment | **Read only** |
| `gloss_render` | Draws one document without touching what you see. See [Pictures](#pictures) | **Read only** |
| `gloss_play` | Lists what a press or a trigger does. See [Presses and triggers](#presses-and-triggers) | **Read only** |
| `gloss_open` | Shows you a document, a place in it, a tab, a list or the World | **Edit draft** |
| `gloss_edit` | Changes up to 256 places in one step | **Edit draft** |
| `gloss_create`, `gloss_rename`, `gloss_delete` | Make a document from a starting point or as a copy, move it, or delete it. When a menu moves, the links and world panels that name it follow | **Edit draft** |
| `gloss_undo`, `gloss_redo` | Take back the last change of the assistant, or repeat it. They refuse if you changed something since | **Edit draft** |

Edit, create, rename and delete can also be tried without keeping anything. The assistant may do that with **Read only** too.

There is no tool for publishing to a server, for pairing, for exporting or for deleting a workspace. Those stay with you.

## Pictures

`gloss_render` draws every kind of document as its stage in the editor does: menus, holograms and nameplates in a small world, scoreboards, boss bars, titles and chat on the screen of a player, inventories and the server list as windows of the game. With the picture come the texts that a player reads there.

You can ask in your own words, for example for the shop menu from the left at night. The assistant can choose:

- **Design** or **Play**, for menus, inventories, container previews and flow maps with a world panel
- the size of the picture, up to 1920 by 1080 pixels
- the eyes of the player, or how far to go around, how steeply to look down, and how near
- the time of day
- the moment, for animations and moving texts
- the player: name, groups, permissions, world, health, level and what else that kind of document asks for under **Sample**
- a part, such as one of the looks of a menu

`gloss_viewport` leaves out labels and buttons that lie over the stage.

## Presses and triggers

`gloss_play` works out what happens when a player presses a button of a menu, clicks a slot or a hologram, or sets off a trigger of a behavior. The assistant gets every action in order with its tick, the texts as this player reads them, the behaviors that start because of it, the menu that is open afterwards and the variables at the end. Nothing of it happens in the editor or on your server.

The assistant can choose the click, the player, variables from before the press, and what came with a trigger, such as the amount of damage. For a prompt it can play the actions that follow with an answer of its own.

- What depends on chance can end differently each time.
- The player has every item that a `take` action asks for, except when a menu is played with **Has too few items**.
- Surfaces with triggers of their own do not show up in the list.
- A list ends after 300 actions.

## Work with it

- Ask for a picture before and after a change, from the same side and at the same moment. That way you compare the change and nothing else.
- A change that would give a document a new error is refused, and the assistant reads why.
- The assistant has to wait while you type in a field, or while a field holds a value that is not allowed. Finish it and let the assistant try again.
- Look at every change yourself. One **Undo** takes back one of them.

## Turn it off

Choose **Off** in the same panel. Closing the workspace or the page ends access as well.
