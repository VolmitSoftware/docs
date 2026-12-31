---
title: "Iris Studio: Connect an assistant (MCP)"
description: "Let a program on your computer read and edit the open project in the desktop app"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, desktop, mcp"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

The desktop app can open the current project to an assistant program that runs on your computer. Both sides use MCP, a common way for such programs to offer each other tools. The assistant can then look up settings, read files, ask for pictures of the land and, if you allow it, edit your draft.

You need the [desktop app](/iris/studio/73-desktop-app) and a program that can start MCP servers. The browser version of Studio does not have this function. If you do not use such a program, you can skip this page.

## Turn it on

<div class="studio-demo">
<p><strong>Choose what an assistant may do</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/server/agent-editor.webm" aria-label="Opening Agent access in the desktop app and choosing Read only, then Edit draft, then Off" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open a project in the desktop app.
2. Click **Agent access (MCP)** in the tree, under **Iris**.
3. Choose **Read only** or **Edit draft**.
4. Copy the path under **Command for an MCP client**. You need it once, to set up your program.

![The page Agent access with four numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/agent.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Off** | No program can reach the project. This is the setting whenever you open a project |
| 2 | **Read only** | The assistant can read files and settings, check the project and ask for pictures |
| 3 | **Edit draft** | It can also change files of the pack and open pages in Studio. Every change is one step that **Undo** takes back |
| 4 | The path | The small program that connects both sides. It lies beside the app |

> While access is on, every program that runs under your user account can use it, not only the one you had in mind. Choose **Off** when you are done.
{.is-info}

## Set up your program

Add a local server of the type `stdio`. The command is the path from the page, without any arguments. How to do that depends on your program. Many read a file like this one:

```json
{
  "mcpServers": {
    "iris-studio": {
      "command": "/Applications/Iris Studio.app/Contents/MacOS/iris-studio-mcp"
    }
  }
}
```

With the Codex command line it is one line:

```none
codex mcp add iris-studio -- "/Applications/Iris Studio.app/Contents/MacOS/iris-studio-mcp"
```

On Windows the file is called `iris-studio-mcp.exe` and lies in the folder of the app. In a JSON file, write each backslash of the path twice.

If your program answers **Open a project in Iris Studio desktop and turn on Agent access (MCP) in the Iris group of the sidebar.**, the connection works and access is off.

## What the tools can do

| Tool | What it does | Needs |
|---|---|---|
| `iris_project` | Names the open project, its state, the file you are looking at and what the assistant may do | **Read only** |
| `iris_list`, `iris_search`, `iris_read` | List files, find text in them and read them. Images and models too | **Read only** |
| `iris_schema`, `iris_catalog` | Explain settings and list allowed values, blocks and other names | **Read only** |
| `iris_references` | Shows what a file uses and what uses it | **Read only** |
| `iris_validate` | Lists errors and warnings of the project | **Read only** |
| `iris_views`, `iris_viewport` | Take a picture of what you see in Studio at this moment | **Read only** |
| `iris_render`, `iris_map`, `iris_region` | Make a picture of a thing in the pack, a map or a whole region of 512 by 512 blocks with Iris. With `perspective` set to `true`, `iris_render` draws near blocks larger than far ones | **Read only** |
| `iris_open` | Opens a page or an entry of the pack in Studio | **Edit draft** |
| `iris_edit` | Changes up to 256 places in one step. It can also try a change without keeping it. When it deletes a file, the parts of that file go too, such as the doors of an object, and the answer names them | **Edit draft** |
| `iris_undo`, `iris_redo` | Take back the last change of the assistant, or repeat it. They refuse if you changed something since | **Edit draft** |

`iris_open` takes the names that you see in the tree, such as `Structures`, `Water` or `Monitor`. A layer of the map has the name of the map in front, as in `Map: Regions`, and the caves of the 3D world are `3D world: Caves`. For an entry of the pack it also takes the tab, for example `Settings`.

There is no tool for applying to a server, for exporting or for deleting a project. Those stay with you.

An answer may take up to three minutes, because a region is generated first. After that the request ends.

## Work with it

- Ask for a picture before and after a change, with the same seed and the same camera. That way you compare the change and not two different places.
- Studio does not accept an edit while a panel is open or a field holds a value that is not allowed. Close the panel and let the assistant try again.
- Look at every change yourself. [History](/iris/studio/43-search-history) lists the steps, and one **Undo** takes back one of them.

## Turn it off

Choose **Off** on the same page. Closing the project or the app ends access as well.
