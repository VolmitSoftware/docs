---
title: "Animus: Connect an assistant (MCP)"
description: "Let a program on your computer read and edit the open workspace"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "animus, editor, web, mcp"
editor: markdown
dateCreated: 2026-12-28T00:00:00.000Z
---

The [Animus Editor](https://animus.volmitsoftware.com) can open the current workspace to an assistant program that runs on your computer. Both sides use MCP, a common way for such programs to offer each other tools. The assistant can then look up settings, read NPCs and behaviors, ask for pictures of them and, if you allow it, edit your draft.

You need a program that can start MCP servers and [Node.js](https://nodejs.org) 20 or newer. If you do not use such a program, you can skip this page.

## Turn it on

1. Open a workspace in the [Animus Editor](/animus/14-web-editor).
2. Click the robot symbol **Agent access (MCP)** at the bottom right.
3. Press **Download animus-mcp.mjs** and move the file to a folder where it can stay. You need this step once per browser.
4. [Add the file to your program](#set-up-your-program) and start your program.
5. Choose **Read only** or **Edit draft**.
6. Your browser asks whether the page may reach apps on this device. Allow it.

**Status** says **Connected** when both sides have found each other.

| Name | What it does |
|---|---|
| **Off** | No program can reach the page. This is the setting after every start of the page, and when you open another workspace or server |
| **Read only** | The assistant can read files and settings, check the workspace and ask for pictures |
| **Edit draft** | It can also change files of the workspace and switch views. Every change is one step that **Undo** takes back |
| **Try now** | Connects at once. The page looks for the program by itself, first after a few seconds and then once a minute |
| **Program** | Saves `animus-mcp.mjs`, the small program that connects both sides. The button beside it makes a **New key** |
| **Command** | How your program starts the file, as long as it lies in the folder for downloads |

> While access is on, every program that runs under your user account can use it, not only the one you had in mind. Choose **Off** when you are done.
{.is-info}

## Set up your program

Add a local server of the type `stdio`. The command is `node`, and its only argument is the full path of the file. How to do that depends on your program. Many read a file like this one:

```json
{
  "mcpServers": {
    "animus": {
      "command": "node",
      "args": ["/Users/you/Documents/animus-mcp.mjs"]
    }
  }
}
```

Write the whole path. Most programs do not know `~`. On Windows write each backslash twice, as in `C:\\Users\\you\\Documents\\animus-mcp.mjs`.

With the Codex command line it is one line:

```none
codex mcp add animus -- node "/Users/you/Documents/animus-mcp.mjs"
```

If your program answers **No page is connected. Open Animus Editor, turn on Agent access (MCP) at the bottom right and keep the page open.**, the file works and access is off.

The file holds a key that only this browser and the file know. Do not give the file to anybody. Another browser needs a file of its own. **New key** makes every file from before worthless, for example when you have lost one. In Chrome a page that you open from disk shares its storage with every other HTML file that you open from disk, so such a file could read the key.

## If it does not connect

| **Status** says | What to do |
|---|---|
| **Waiting for animus-mcp.mjs** | Start your program, then press **Try now** |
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
| `animus_project` | Names the open workspace, its files by kind, the server and what waits for **Apply**, the file you are looking at and what the assistant may do | **Read only** |
| `animus_list`, `animus_search`, `animus_read` | List files by kind and folder, find text in them and read them | **Read only** |
| `animus_schema`, `animus_catalog` | Explain settings, and list items, entities, sounds, worlds, actions, conditions, steps, functions, what texts can show and the starting points for new files | **Read only** |
| `animus_references` | Shows which files a file names and which files name it | **Read only** |
| `animus_validate` | Lists errors and warnings, of one file or of the whole workspace | **Read only** |
| `animus_test` | Runs a behavior in the editor and lists what happens in order. The assistant can press answers and change what the test assumes | **Read only** |
| `animus_views` | Says what the page shows: the view, the open file and its tabs | **Read only** |
| `animus_viewport` | Takes a picture of the stage, the window of the game or the map that you see at this moment | **Read only** |
| `animus_render` | Draws one file without touching what you see. See [Pictures](#pictures) | **Read only** |
| `animus_open` | Shows you a file, a place in it, a tab or a list | **Edit draft** |
| `animus_edit` | Changes up to 256 places in one step | **Edit draft** |
| `animus_create`, `animus_rename`, `animus_delete` | Make a file from a starting point or as a copy, move it with the places that name it, or delete it | **Edit draft** |
| `animus_undo`, `animus_redo` | Take back the last change of the assistant, or repeat it. They refuse if you changed something since | **Edit draft** |

Edit, create, rename and delete can also be tried without keeping anything. The assistant may do that with **Read only** too.

There is no tool for sending to a server, for pairing, for exporting or for deleting a workspace. Those stay with you.

## Pictures

`animus_render` draws NPCs, trait groups, skins, rigs, animations, holograms, menus, routes and recordings on a lawn, and shops and chest GUIs as windows of the game. The blocks of your server are not in these pictures. For behaviors there is `animus_test`.

You can ask in your own words, for example for the baker from the left at night. The assistant can choose:

- the size of the picture, up to 1920 by 1080 pixels
- how far to go around the figure, how steeply to look down on it, and how near
- the time of day
- the moment, for animations and moving texts
- a player beside it, to compare the size
- the animation of a rig, the page or variant of a hologram or window, what a shop sells or buys, and a slot whose words show

An NPC that takes its skin from its name wears a default skin in these pictures, unless you have opened its preview before. Only the preview asks your server for that skin.

`animus_viewport` leaves out labels and buttons that lie over a map or a stage.

## Work with it

- Ask for a picture before and after a change, from the same side and at the same moment. That way you compare the change and nothing else.
- A change that would give a file a new error is refused, and the assistant reads why.
- The assistant has to wait while you type in a field, or while a field holds a value that is not allowed. Finish it and let the assistant try again.
- Look at every change yourself. One **Undo** takes back one of them.

## Turn it off

Choose **Off** in the same panel. Closing the workspace or the page ends access as well.
