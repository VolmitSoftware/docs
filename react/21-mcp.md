---
title: "Connect an Assistant (MCP)"
description: "Let a program on your computer read React Web and prepare settings for you"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "react"
editor: markdown
dateCreated: 2026-12-27T00:00:00.000Z
---

[React Web](https://react.volmitsoftware.com) can open your paired servers to an assistant program that runs on your computer. Both sides use MCP, a common way for such programs to offer each other tools. The assistant can then read health, metrics, maps, profiles and the log, and if you allow it, prepare settings that you save yourself.

You need a program that can start MCP servers and [Node.js](https://nodejs.org) 20 or newer. If you do not use such a program, you can skip this page.

## Turn it on

1. Open React Web with a [paired server](/react/01-installation-configuration#pairing).
2. Click the robot symbol **Agent access (MCP)** at the bottom right.
3. Press **Download react-mcp.mjs** and move the file to a folder where it can stay. You need this step once per browser.
4. [Add the file to your program](#set-up-your-program) and start your program.
5. Choose **Read only** or **Edit draft**.
6. Your browser asks whether the page may reach apps on this device. Allow it.

**Status** says **Connected** when both sides have found each other.

| Name | What it does |
|---|---|
| **Off** | No program can reach the page. This is the setting after every start of the page, and when you pair or remove a server |
| **Read only** | The assistant can read what React Web shows of your servers |
| **Edit draft** | It can also open views of the page and put values into your unsaved changes. The server gets them when you press **Save** |
| **Try now** | Connects at once. The page looks for the program by itself, first after a few seconds and then once a minute |
| **Program** | Saves `react-mcp.mjs`, the small program that connects both sides. The button beside it makes a **New key** |
| **Command** | How your program starts the file, as long as it lies in the folder for downloads |

> While access is on, every program that runs under your user account can use it, not only the one you had in mind. Choose **Off** when you are done.
{.is-info}

## Set up your program

Add a local server of the type `stdio`. The command is `node`, and its only argument is the full path of the file. How to do that depends on your program. Many read a file like this one:

```json
{
  "mcpServers": {
    "react": {
      "command": "node",
      "args": ["/Users/you/Documents/react-mcp.mjs"]
    }
  }
}
```

Write the whole path. Most programs do not know `~`. On Windows write each backslash twice, as in `C:\\Users\\you\\Documents\\react-mcp.mjs`.

With the Codex command line it is one line:

```none
codex mcp add react -- node "/Users/you/Documents/react-mcp.mjs"
```

If your program answers **No page is connected**, the file works. Access is off, or the page is closed or has stopped looking: turn access on, or press **Try now**.

The file holds a key that only this browser and the file know. Do not give the file to anybody. Another browser needs a file of its own. **New key** makes every file from before worthless, for example when you have lost one. In Chrome a page that you open from disk shares its storage with every other HTML file that you open from disk, so such a file could read the key.

## What the status means

| **Status** says | What to do |
|---|---|
| **Waiting for react-mcp.mjs** | Start your program, then press **Try now** |
| **Not connected** | The page has stopped looking, because nobody was at it for ten minutes. Press **Try now** |
| **The browser asks for permission** | Answer the question of the browser |
| **Blocked by the browser** | Allow access to apps on this device in the site settings of the browser. Chrome and Edge call it **Apps on device**, Firefox **Access this device** |
| **Wrong key** | The file belongs to another browser or to an old key. Download it again and restart your program |
| **Other version** | The file belongs to another version of React Web. Download it again and restart your program |
| **Another page has the access** | A second tab has turned access on. One page at a time has it |
| **Not possible in this browser** | Safari does not let the page reach programs on your computer. Use Chrome, Edge or Firefox |

Several programs can use the file at the same time. They share one connection to the page.

## What the tools can do

Every tool speaks about the server on screen, or about another paired server that the assistant names.

| Tool | What it does | Needs |
|---|---|---|
| `react_project` | Names your servers and their state, the page you are looking at and what the assistant may do | **Read only** |
| `react_health` | Gives the score of a server, and its problems with cause and place | **Read only** |
| `react_metrics` | Reads the current values, or the course of up to 6 metrics from the last minutes to the first stored value | **Read only** |
| `react_map` | Reads part of a map: the hottest places in blocks, and a picture | **Read only** |
| `react_plugins` | Lists the plugins or mods with what they cost | **Read only** |
| `react_profile` | Reads what the profiler has found, now or in a saved snapshot | **Read only** |
| `react_log` | Reads lines of the server console. Pairing codes and tokens are blacked out | **Read only** |
| `react_catalog`, `react_search` | Find the names of metrics, maps, worlds, actions, settings and plugins | **Read only** |
| `react_list`, `react_read`, `react_schema` | List what has settings, read the values and explain them | **Read only** |
| `react_validate` | Lists your unsaved changes and what is wrong with them | **Read only** |
| `react_views` | Names the views of the page, and what shows at this moment | **Read only** |
| `react_open` | Shows you a view, such as a problem, a metric or a place on the map | **Edit draft** |
| `react_edit` | Puts up to 256 values into your unsaved changes, all of them or none. It can also try a change without keeping it, which works with **Read only** | **Edit draft** |
| `react_undo`, `react_redo` | Take back the last change of the assistant, or repeat it. They refuse if you changed something since | **Edit draft** |

The rights of your pairing hold for the assistant too. If your role does not see the console, it does not get the log.

There is no tool that saves, switches a feature, runs an action or a command, starts the profiler, or pairs a server. Those stay with you. The assistant does not see the address of a server, a key, or a setting that holds a password or a token.

> The log of a server names players, their addresses and what they write. What the assistant reads goes to the company that runs it, if it does not run on your computer.
{.is-warning}

## Work with it

- Start with what you have noticed: when it was slow, and on which server. The prompts `diagnose` and `tune` give the assistant a good order of steps.
- After an edit the page says how many changes a program prepared and for which server, with **Undo**. The value stands in **Tuning** and is marked as not saved. Look at it, then press **Save** or take it back.
- The assistant cannot edit while you type in a field, and cannot open a view while a dialog is open. Finish it and let the assistant try again.

## Turn it off

Choose **Off** in the same panel, or close the page.
