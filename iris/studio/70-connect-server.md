---
title: "Iris Studio: Connect to a server"
description: "Open the pack of a running server in Studio with a one-time code"
published: true
date: 2026-12-25T00:00:00.000Z
tags: "iris, iris-studio, server, pairing"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Studio can open a pack straight from a running Minecraft server, so you do not have to move ZIP files around. A [pack](/iris/studio/01-concepts#pack) is the folder with all the files of your dimension. Use this page when the pack you want to change is installed on a server with Iris. It works with the plugin, for example on Paper, Purpur or Spigot, and with the mod on Fabric, Forge and NeoForge.

You need the server, a pack that is installed there, and either the server console or a player who may use the command: with the permission `iris.all` for the plugin, or with permission level 2 or higher (an operator) for the mod.

This guide writes the folders of the plugin. With the mod they have other names:

| | Plugin | Mod |
|---|---|---|
| Packs | `plugins/Iris/packs` | `config/irisworldgen/packs` |
| Settings, certificates and `.pair` files | `plugins/Iris` | `config/iris` |

Studio may run in the browser or as the [desktop app](/iris/studio/73-desktop-app).

## Connect

<div class="studio-demo">
<p><strong>Open the pack of a server</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/server/connect-editor.webm" aria-label="Choosing Connect to server, entering the code, checking the pack and address, and opening the server draft" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. On the server, run the command below. Replace `pine-coast` with the folder name of your pack. In the console, leave out the slash.

   ```none
   /iris studio editor pack=pine-coast
   ```

2. Get the code:
   - **As a player**, click the first chat message, **Copy the Studio code for pine-coast**. That copies the code. The second message leads to Studio: with the plugin a click opens it in your browser, with the mod it copies the address.
   - **In the console**, look for the line that begins with `Studio code for pine-coast saved to`. It names a file such as `studio-1234567890.pair` in the Iris folder.
3. On the start page of Studio, click **Connect to server**. If a project is open, click **Iris** in the sidebar, then **Connection**, and **Connect to server** there. Studio keeps the open project.
4. Paste the code into **Studio code**, or click **Open .pair file** and choose the file from the console.
5. Check what Studio shows about the code: the pack, the address and what this connection is allowed to do.
6. Click **Open server draft**. If the browser asks whether the page may reach devices on your local network, allow it.

The workspace opens with a copy of the server's pack. This copy is called the draft. You can change anything in it, and the server notices nothing until you [apply the changes](/iris/studio/71-server-changes).

> A code opens your pack to whoever has it. Do not post it in a chat, and do not send the `.pair` file to anybody. It works once, for ten minutes. A second code for the same server closes the first connection.
{.is-warning}

![The Connect to server window with three numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/connect-form.webp)

| | Name | What it does |
|---|---|---|
| 1 | The command | What to run on the server. `overworld` stands for the folder name of your pack |
| 2 | **Studio code** | Takes the code. The characters show as dots |
| 3 | **Open .pair file** | Reads the code from the file the console named |

As soon as the code is in the field, the lower part of the window tells you what is behind it:

![The pack, address, fingerprint and access of a code](https://media.volmitsoftware.com/iris-assets/studio/server/connect-card.webp)

| | Name | What it does |
|---|---|---|
| 1 | Pack | The folder name of the pack that will open |
| 2 | Address | Where Studio finds the server. `127.0.0.1` means this computer |
| 3 | Fingerprint | A number that belongs to this one code. Studio uses it to make sure that it talks to the server that made the code |
| 4 | Access | What this connection may do. See the next section |
| 5 | **Open server draft** | Uses the code and copies the pack into Studio |

## What a connection may do

You decide this on the server when you make the code. Add the words to the command, for example `/iris studio editor pack=pine-coast pregen=true`.

| Add to the command | Studio shows | What it allows | Who can make the code |
|---|---|---|---|
| nothing | **Read only** | Copy the pack, look for changes on the server and watch it on the page [Monitor](/iris/studio/72-server-monitor) | The console and players who may use the command |
| `pregen=true` | **Pregeneration control** | Also pause, resume and cancel a running [pregeneration](/iris/studio/01-concepts#pregeneration) | The console and players who may use the command |
| `apply=true` | **Apply enabled** | Also write reviewed changes into the pack on the server | The console only |
| `apply=true pregen=true` | **Apply and pregeneration control** | Both | The console only |

Start with **Read only**. To change the rights later, make a new code and connect again.

A connection cannot start commands, read other plugins, change worlds or open packs other than the one in the code. It sends the pack files that Iris uses (settings, models, image maps) and the names of all blocks, items, entities and similar things the server knows. That is how Studio can offer you blocks from other plugins. Hidden files and files of other kinds in the pack folder stay on the server.

The other options of the command:

| Option | Default | What it does |
|---|---|---|
| `pack` | `overworld` | The folder name in `plugins/Iris/packs`. The folder must contain a dimension file of the same name, such as `dimensions/pine-coast.json` |
| `launch` | `manual` | For the console of a computer with a screen. `web` opens Studio in the browser there, `desktop` opens the desktop app on a Mac. `manual` opens nothing |
| `stop` | `false` | `stop=true` ends the connection from the server's side |

## A server on the same computer

This works without any preparation. Iris picks a free port and answers only to programs on the same computer. The address in Studio begins with `http://127.0.0.1`.

Studio in the browser works here too, although the page comes from the internet. The browser talks to the server on your computer directly.

## A server on another computer

Browsers and Studio accept other computers only over HTTPS, the encrypted form of a web address. Your server therefore needs an HTTPS address. Choose one of the two ways and write it into the `studio` part of the [Iris settings](/iris/03-configuration#studio) (`plugins/Iris/iris.json`). Then make a new code.

**You already have a proxy or a tunnel with a certificate.** Send it to a fixed port on the server and tell Iris the public address:

```json
"editor": {
  "port": 8443,
  "advertisedUrl": "https://mc.example.com"
}
```

**Iris answers by itself.** Put your certificate and its key as PEM files into `plugins/Iris/` and open the port in the firewall:

```json
"editor": {
  "listenAddress": "0.0.0.0",
  "port": 8443,
  "advertisedUrl": "https://mc.example.com:8443",
  "tlsCertificate": "studio-cert.pem",
  "tlsPrivateKey": "studio-key.pem"
}
```

Browsers refuse a certificate that you signed yourself, so use one from a certificate authority.

| Setting | Default | What it does | What to watch for |
|---|---|---|---|
| `listenAddress` | `127.0.0.1` | The network address Iris answers on. `127.0.0.1` is this computer only, `0.0.0.0` is every network of the computer | Anything other than this computer needs both certificate files |
| `port` | `0` | The port of the connection. `0` takes any free port | Choose a fixed port as soon as you use `advertisedUrl`, a firewall rule or a tunnel |
| `advertisedUrl` | empty | The address that goes into the code | It must begin with `https://` and must not contain a path such as `/studio` |
| `tlsCertificate`, `tlsPrivateKey` | empty | The certificate files, seen from `plugins/Iris/` | Set both or none |
| `trustedProxies` | empty list | Addresses of your own proxies | Iris allows 12 pairing attempts a minute for each visitor. Behind a proxy that is not in this list, all visitors count as one |

Iris answers on this port only while a code or a connection is open. If your host gives you no port for it, save the pack as a ZIP instead and [put it on the server by hand](/iris/studio/21-course-play).

## While you are connected

Click **Iris** in the sidebar. The first line says **Server** and the name of the pack, and three pages belong to it:

| Page | What it does |
|---|---|
| **Connection** | Shows the server, what this connection may do and when it ends. It lasts one hour. **Disconnect** is here too |
| **Server changes** | Compares your draft with the pack on the server and sends your changes. See [Changes on a server](/iris/studio/71-server-changes) |
| **Monitor** | Shows what Iris is doing on the server. See [Watch a server](/iris/studio/72-server-monitor) |

![The page Server changes with four numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/snapshot.webp)

| | Name | What it does |
|---|---|---|
| 1 | Pack and address | The pack and the server you are connected to |
| 2 | **Revision** | A short name for the state of the pack that you copied. Any change to a file on the server gives another one. The number of your own changes stands beside it |
| 3 | **Check for updates** | Asks the server whether somebody changed the pack |
| 4 | **Review Apply** | Shows what you would send. It is there when the connection may write and you changed something |

Two more lines appear when they matter. If Iris and Studio have different versions, the page shows both versions. Everything except applying still works. **Blocks not read** names plugins whose blocks Iris could not list.

## End the connection

- In Studio, open **Iris → Connection** and click **Disconnect**. Studio answers **Disconnected. Your local draft is still open.**
- Closing the project also ends it. So does the hour running out.
- On the server, run `/iris studio editor stop=true`. The server answers **Studio link closed.**

Your draft is an ordinary project from then on. To send more changes to the server, connect again with a new code. That opens the pack of the server as another project, so apply your changes before you disconnect.

## What the messages mean

| Message | What happened and what to do |
|---|---|
| **This code expired. …** | The ten minutes are over. Run the command again |
| **This link expired or was used. Request a fresh code in Iris.** or **Session expired. Request a fresh code in Iris.** | The code was used already, a second code replaced it or the hour is over. Run the command again |
| **Choose a valid, direct Iris Studio code.** | The text is not a complete code. Copy it again, or use **Open .pair file** |
| **Cannot reach Iris. Check the server and local network access.** | The server is off, a firewall blocks the port or the browser may not use the local network. For `127.0.0.1`, Studio and the server must run on the same computer |
| **The pack is busy, changed during transfer or could not be read. Retry or open a ZIP.** | Somebody saved a file while Studio copied the pack. Click **Retry snapshot** |
| **Too many pairing attempts. Wait a minute before trying again.** | More than 12 attempts in a minute |
| **Only the local console can grant Apply.** (on the server) | A player asked for `apply=true`. Type the command in the console window of the server |
| **Use the local console or a player with iris.all.** (on the server) | The command came from a command block, a remote console or a player without the permission |
