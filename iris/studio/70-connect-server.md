---
title: "Iris Studio: Pair a server"
description: "Pair Studio with a running server by one link, then open and change its packs"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, server, pairing"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Studio can open the packs of a running Minecraft server and send your changes back. A [pack](/iris/studio/01-concepts#pack) is the folder with all the files of your dimension. You pair Studio and the server once with a link. After that the server stands on the start page, and one click opens a pack.

It works with the plugin, for example on Paper, Purpur or Spigot, and with the mod on Fabric, Forge and NeoForge. Studio may run in the browser or as the [desktop app](/iris/studio/73-desktop-app).

You need a pack on the server, and either the server console or a player who may use the command. That is an operator, or with the plugin a player with the permission `iris.editor.pair`. [Commands and permissions](/iris/04-commands-permissions#pair-iris-studio) has the details.

## Pair

<div class="studio-demo">
<p><strong>Open the pack of a server</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/server/connect-editor.webm" aria-label="Choosing Pair a server, pasting the link of the server, checking what it allows, pairing and looking at the server on the page Connection" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. On the server, run this command. Replace `pine-coast` with the folder name of your pack. In the console, leave out the slash.

   ```none
   /iris editor pair pack=pine-coast
   ```

2. Open the link:
   - **As a player**, click **[Open editor]** in the chat.
   - **In the console**, copy the address that follows `Link ready.` into your browser.
3. Studio shows **Pair** and the name of the server. Check what the link allows.
4. Click **Pair** or press `Enter`. If the browser asks whether the page may reach devices on your local network, allow it.

The pack opens as a project on your computer. The server keeps its files until you [apply your changes](/iris/studio/71-server-changes).

You can leave out `pack=`. If the server has one pack, Studio opens it. If it has several, Studio shows them and you click one.

> The first person who opens the link can change your packs. Do not post it. It works once and for ten minutes. **[Revoke]** in the chat cancels it.
{.is-warning}

![The window Pair Survival with seven numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/connect-card.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Link** | Says until when the link works |
| 2 | **Allows** | Lists what Studio may do on this server. [See below](#what-a-pairing-may-do) |
| 3 | **Remember this browser** | **False** keeps the pairing in this tab only. Choose it on a computer that other people use |
| 4 | **Fingerprint** | Belongs to this one server. `/iris editor status` shows the same |
| 5 | **Direct** | The address of the server. A link that goes over the [relay](#how-studio-reaches-the-server) has a line **Relay** |
| 6 | **Browser name** | The name of this browser in the list on the server |
| 7 | **Pair** | Uses the link and opens the pack |

Click **Details** to see 4, 5 and 6. A link for certain packs also names them under **Packs**. **Open Studio desktop** hands the link to the desktop app on a Mac.

### Paste a link

Did the link reach you in another window, or do you use the desktop app? Then start in Studio:

1. On the start page, click **Pair a server** under **Servers**. In a project you also find it on the page **Connection**, near the end of the tree.
2. Click **Copy** and run the command on the server.
3. Paste the link into **Pairing link**. Studio reads it at once.

![The window Pair a server with three numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/connect-form.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Run on the server** | The command that makes a link |
| 2 | **Copy** | Copies the command |
| 3 | **Pairing link** | Takes the link |

## Your servers

<div class="studio-demo">
<p><strong>Switch between servers and packs</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/server/servers-editor.webm" aria-label="Two paired servers with their packs on the start page, opening the page of one, forgetting it and taking that back with Undo" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Every paired server stays on the start page with its packs. Pair as many servers as you like. Several people can pair with the same server, and one person can pair several browsers.

![Two servers on the start page with three numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/servers.webp)

| | Name | What it does |
|---|---|---|
| 1 | The server | Its name, with its state on the right. Click it to open its page |
| 2 | A pack | Opens the pack. **Draft** beside it means that you changed something that the server does not have |
| 3 | **Pair a server** | Adds another server |

| State | What it means |
|---|---|
| **Online** | Studio and the server are connected |
| **Checking** | Studio is trying to reach the server |
| **Not reachable** | The server is off, restarting or without a connection. Studio tries again by itself |
| **Pairing ended** | Click the server to pair it again |

A pack that you opened before is there at once, with your own changes in it. Studio then fetches only what somebody changed on the server.

## The page of a server

In a project, click **Connection** in the tree, under **Iris**. The end of the line names the server that the project comes from. The page lists all your servers, and shows more about one of them below the list. Click another server to see that one.

![The page of a server with five numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/connection.webp)

| | Name | What it does |
|---|---|---|
| 1 | State | See the table above |
| 2 | A pack | The packs of a server are below its name. Click one to open it |
| 3 | **Allows** | What Studio may do on this server |
| 4 | **Pairing ends** | The day on which the pairing ends if you do not use it until then |
| 5 | **Forget server** | [Ends the pairing](#how-long-a-pairing-lasts) |

**Details** has the address in use, the version of Iris, the fingerprint, the name of the pairing on the server and the name of your browser.

Two more lines of the tree belong to the server. [Server changes](/iris/studio/71-server-changes) sends your changes and shows where somebody else changed the same file. [Monitor](/iris/studio/72-server-monitor) shows what Iris is doing.

## When the server does not answer

<div class="studio-demo">
<p><strong>Keep working while the server restarts</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/server/break-editor.webm" aria-label="The server goes away, a biome is changed in the meantime, the server comes back by itself and the change waits under Server changes" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Go on working. The bottom bar says **Survival not reachable**, with the name of your server. Studio tries again every few seconds, and the line goes away when the server is back. What you changed in the meantime waits on the page [Server changes](/iris/studio/71-server-changes).

![A server that does not answer, with two numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/break.webp)

| | Name | What it does |
|---|---|---|
| 1 | The line in the bottom bar | Stands there on every page. Click it to open the page of the server |
| 2 | **Try now** | Asks the server at once |

## How long a pairing lasts

A pairing lasts as long as you use it. It ends after seven days without use. Restarting the server or the computer does not end it.

You can end it earlier:

- **In Studio**, click **Forget server** on the page of the server. **Undo** in the notice takes it back for ten seconds. After that Studio also ends the pairing on the server.
- **On the server**, `/iris editor tokens` lists all pairings. `/iris editor revoke` and the name of one ends it, and `/iris editor revoke all` ends all.

A pairing that a player made also ends when that player loses the permission for the command.

When a server says **Pairing ended**, click it, or **Pair again** on its page. Studio shows a command that gives the same rights as before. Your projects stay on your computer in any case, with everything you changed.

## What a pairing may do

Without other options, a link reaches all packs and has the first four rights. Name them after `scopes=` to give fewer or more:

| `scopes=` | Studio shows | What it allows |
|---|---|---|
| `read` | **Read packs** | Copy the packs. Studio also gets the names of all blocks, items, creatures and similar things that the server knows, and its mods and datapacks. That is how it can offer you blocks from other plugins |
| `monitor` | **Monitor the server** | Follow a [pregeneration](/iris/studio/01-concepts#pregeneration) on the page [Monitor](/iris/studio/72-server-monitor) |
| `pregen` | **Control pregeneration** | Pause, resume and cancel it |
| `apply` | **Apply packs** | [Write changed files](/iris/studio/71-server-changes) into the packs |
| `apply:commands` | **Apply files that run console commands** | Write [files with commands](/iris/studio/71-server-changes#files-that-run-commands) too. A link has this right only if you name it |

For a [watch link from Minecraft](/iris/studio/72-server-monitor#open-a-job-from-minecraft), `/iris editor pair scopes=read,monitor` permits reading packs and watching progress. A player who receives a watch URL still needs their own pairing.

No pairing can type commands into the server, read the files of other plugins or change worlds. Hidden files and files that Iris does not use stay on the server.

The options go after the command in any order:

| Option | Without it | What it does |
|---|---|---|
| `pack=` | | Opens this pack after pairing. The folder must contain a dimension file of the same name, such as `dimensions/pine-coast.json` |
| `packs=` | all packs | Limits the pairing to these packs, with commas between them |
| `scopes=` | `read,monitor,pregen,apply` | What the pairing may do |
| `expires=` | `7d` | Ends the pairing after this time without use, from `30m` over `12h` to `365d` |
| `label=` | | A name for the pairing in the list on the server. Put a name with spaces in brackets |

This link is for somebody who may look at one pack for a day:

```none
/iris editor pair packs=pine-coast scopes=read expires=1d label=[Guest of Mira]
```

## How Studio reaches the server

You do not have to open a port. The server connects to a relay on the internet, Studio connects to the same relay, and the relay passes the messages on. The server connects when somebody makes the first link, and stops a day after the last pairing has ended.

> Volmit Software runs this relay. Whoever runs a relay can read what passes through it: the packs, and the keys with which Studio identifies itself to the server. The relay stores none of it. If you do not want that, use one of the direct ways below and [turn the relay off](#turn-the-relay-off).
{.is-info}

### Studio on the same computer

If you play on a server that runs on your own computer, the link of the chat contains the address `http://127.0.0.1:9798`. Studio then talks to the server directly. This also works in the browser, and in a single-player world with the mod.

A link from the console goes over the relay, because the console does not know where your browser is. Turn the relay off, and console links have the direct address too.

### Your own HTTPS address

Browsers accept another computer only over HTTPS, the encrypted form of a web address. Choose one of the two ways and write it into the group `editor` of `iris.json`. With the plugin the file is in `plugins/Iris`, with the mod in `config/iris`. Then make a new link.

**You already have a proxy or a tunnel with a certificate.** Send it to port 9798 on the server and tell Iris the public address:

```json
"editor": {
  "advertisedUrl": "https://mc.example.com"
}
```

**Iris answers by itself.** Put your certificate and its key as PEM files into the folder of `iris.json` and open the port in the firewall:

```json
"editor": {
  "listenAddress": "0.0.0.0",
  "advertisedUrl": "https://mc.example.com:9798",
  "tlsCertificate": "studio-cert.pem",
  "tlsPrivateKey": "studio-key.pem"
}
```

Browsers refuse a certificate that you signed yourself, so use one from a certificate authority.

A link has both ways when both are on. Studio prefers the direct one and takes the relay when the direct one does not answer.

### Turn the relay off

```json
"editor": {
  "relayEnabled": false
}
```

Iris reads the file again when you save it. Studio keeps the addresses from the link it was paired with, so a browser that has only the relay needs a new link.

You can also run a relay of your own and name it in `relayUrl`. [Configuration](/iris/03-configuration#editor) lists every setting.

## What the messages mean

| Message | What happened and what to do |
|---|---|
| **This link was already used.** | It works once. It also stops working when somebody revokes it. Run the command again |
| **This link expired.** | The ten minutes are over. Run the command again |
| **This is not a pairing link.** | A part of the link is missing. Copy it again |
| **The server did not answer.** | The server is off, or a firewall or proxy blocks its address. Start the server or check `advertisedUrl` |
| **The server is not connected to the relay.** | The server is off, or it cannot reach the internet. `/iris editor status` names the reason |
| **The relay did not answer.** | Your computer cannot reach the relay. Check your connection |
| **A different server answered.** | The address leads to another server than the one that made the link. Check your proxy, then make a new link |
| **The browser blocked the connection to your server.** | Allow access to the local network for this page in the settings of the browser and click **Pair** again |
| **The server does not accept this editor's address.** | You use Studio from an address of your own. Add it to `allowedOrigins`. Studio shows what to add |
| **Too many pairing attempts.** | Iris allows ten a minute. Studio counts down the seconds |
| **Refused** as the state of a server | Another server answers at the address, or the server has a new key. Click **Pair again** |
| **Use the local console or a player.** (on the server) | The command came from a command block, a function or a remote console |
| **You lack the permission 'iris.editor.pair'** (on the server) | Ask an administrator for the permission or for a link |
