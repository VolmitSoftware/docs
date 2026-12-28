---
title: "Animus Tutorial: Web Editor"
description: "Pair the web editor, make and edit NPCs, trait groups, conversations, shops and routes, and apply or undo changes"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "animus, tutorial, editor, web, pairing"
editor: markdown
dateCreated: 2026-11-08T00:00:00.000Z
---

This is the last part of the Animus tutorial. The [web editor](https://animus.volmitsoftware.com) edits every Animus file in the browser, with a 3D preview of each NPC. Paired with a server, it reads the server's files and writes your changes back as one transaction. [Web editor](/animus/14-web-editor) is the full reference. The steps below assume the server from the [earlier parts](/animus/22-tutorial-first-npc).

## 1. Pair with a server

Pairing gives one browser a token for one server. Run the pair command in game or from the console and open the link it prints. The pairing page shows the server's name, until when the link works and what it allows; **Details** shows the fingerprint, which should match `/animus editor status`. **Remember this browser** is **On**, so the pairing survives closing the tab; turn it **Off** on a shared computer. [Pairing](/animus/14-web-editor#pairing) lists the scopes and options.

<div class="animus-demo">
<p><strong>Pair with a server</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/01-pair-server-editor.webm" aria-label="Pasting a pairing link and pairing the editor with a server" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

```none
/animus editor pair
/animus editor status
```

- Click **[Open editor]** in the reply, or choose **Pair a server** in the editor and paste the link into **Pairing link**.
- On the pairing page, click **Pair**.
- The editor opens the server's workspace. The **NPCs** tab at the left lists every NPC by name.

The link works once, within 10 minutes. The pairing can do everything but run console commands, including spawning NPCs and importing, and it lasts until it goes unused for 7 days.

## 2. Create an NPC

**New NPC**, the **+** above the NPC list, asks for a name and a body, then opens the new NPC. It also has the folder and the file id, which follows the name. The preview beside the form shows the model as players see it.

<div class="animus-demo">
<p><strong>Create an NPC</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/02-create-npc-editor.webm" aria-label="Creating an NPC from New NPC and previewing it" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

- On the **NPCs** tab, click **+**.
- Type a name, keep the **Player** body and click **Create NPC**.
- Beside **Skin**, click **Change**, pick a built-in skin and click **Wear**. Set where it stands under **Place**.
- Drag the preview to turn the model, and press the NPC in it to click it as a player would.

## 3. Edit an NPC

An NPC opens as a form in tabs beside the 3D preview, and the preview follows every edit. **Basics** holds the name, body and skin; **Look** holds the equipment slots, laid out like a player's inventory. Its **Scale**, under **Pose and size**, makes the NPC larger or smaller. [Web editor](/animus/14-web-editor) describes every tab.

<div class="animus-demo">
<p><strong>Edit an NPC</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/03-edit-npc-editor.webm" aria-label="Changing an NPC's skin, equipment and scale" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

- Open the NPC from **NPCs**. On **Basics**, click **Change** beside **Skin**, pick a skin and click **Wear**.
- On **Look**, click the head or main hand slot and type part of an item's name; the list narrows as you type.
- Under **Pose and size**, set **Scale** to `2`.

## 4. Share a look with a trait group

A [trait group](/animus/18-trait-groups) supplies values to every NPC that lists it. Make one, give it a skin or equipment, then assign it to several NPCs at once. **From trait groups** on each member shows what it gets and from which group.

<div class="animus-demo">
<p><strong>Trait groups</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/04-trait-groups-editor.webm" aria-label="Creating a trait group and assigning it to three NPCs" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

- Open **Trait groups** on the **Library** tab, click **+** and give it an id.
- Set its look on the **Look** tab.
- On the **NPCs** tab, hold Ctrl (Cmd on a Mac) and click the NPCs, then click **Add trait group** in the middle and pick the group.
- Open one member. On **Basics**, **Trait groups and tags** lists what it gets under **From trait groups**.

## 5. Write a conversation from the keyboard

The editor shows a conversation as a tree of blocks, and most of it works without the mouse. A line that ends in answers in brackets becomes a question when you press Enter. **Test** plays the conversation in the browser with the NPC on a stage, and **Said by** attaches it to an NPC. [Conversations](/animus/14-web-editor#conversations) lists every key.

<div class="animus-demo">
<p><strong>Conversation by keyboard</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/05-conversation-editor.webm" aria-label="Writing a conversation with the keyboard, testing it and attaching it to an NPC" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

- Open **Conversations** on the **Library** tab, click **+** and give it a name.
- Type the opening line. Type `{` to insert a placeholder such as `{player_name}`.
- End a line with `[Ferry] [Market]` and press Enter to turn it into a question with two answers.
- In an answer, press Ctrl+Enter (Cmd+Enter on a Mac) to add what follows it.
- Open a step's menu to delete it. Deleting a question leaves the steps its answers led to under **Not reached**; delete those from their own menus.
- On the **Test** tab beside it, press **Run**, then pick an answer.
- Under **Said by**, click **Add NPC or trait group** and pick an NPC.

## 6. Add shop offers

The shop page lists offers as rows that read as what the player gets for what it costs, and draws the window players get beside them. **Add offer** asks what to add: a trade, an item the shop sells or buys, a command offer or a decoration. **Opened by** on the **Settings** tab attaches the shop to an NPC. [GUI editors](/animus/14-web-editor#gui-editors) describes every field.

<div class="animus-demo">
<p><strong>Shop offers</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/06-shop-offers-editor.webm" aria-label="Adding a trade and an item to sell and attaching the shop to an NPC" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

- Open **Shops** on the **Library** tab, click **+**, type the title and keep **Blank**.
- Click **Add offer**, pick **Trade** and set the items. Click it again, pick **Sells** for an item the shop sells and set its price. Money prices need Vault and an economy plugin on the server; without them, use item prices.
- **Shown as** above the preview switches between **Trading screen** and **Chest window**; check both.
- Press **Play** above the preview to buy and sell in it. Press it again to go back to editing.
- On the **Settings** tab, click **Add NPC or trait group** beside **Opened by** and pick the NPC.

## 7. Shape a route

The route editor shows the map first: points on a top-down grid, numbered from 1, with the list of points beside or under it. With **Add points** a click adds a point; drag one to move it. The order and Loop are above the map; **Route settings** holds the speed, the wait (in seconds), random picks, the start and the spread. A picked point can have its own wait and spread on the **Point** tab. With the `terrain` scope, the map shows the server's ground. **3D** shows the NPC walking the route, over the server's blocks where the editor has them. [Routes](/animus/05-movement-mounts-riding#routes) explains each setting.

<div class="animus-demo">
<p><strong>Routes</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/07-routes-editor.webm" aria-label="Making a random route with a wait range and adding points on the map" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

- Open **Routes** on the **Library** tab and click **+**, or pick a route from the list.
- Set **Order** to **Random**. Open **Route settings**, pick **Range** for the wait and type the shortest and longest in seconds, then set **Random picks** to **New each time**.
- With **Add points** on, click the map to add points.
- With **Select** on, click a point and set its wait and spread on the **Point** tab.
- Open **3D** and press Play to watch the walk. **Follow** keeps the view on the NPC.

## 8. Let completion fill names

Text, expression and id fields complete as you type. Ctrl+Space opens the list anywhere. Matching is loose, so `dsw` finds `diamond_sword`. Item fields list items by name. Paired, item and entity ids come from the server, modded ones included. [Completion](/animus/14-web-editor#completion) lists every trigger character.

<div class="animus-demo">
<p><strong>Autocomplete</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/08-autocomplete-editor.webm" aria-label="Completing a placeholder and a colour tag, then picking an item by name" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

- Type `{` for the placeholders the field fills.
- Type `<` for colour and decoration tags.
- In an item field, type part of the item's name and pick it from the list.

## 9. Walk through the town

**Town**, the first row of the **NPCs** tab, puts all your spawned NPCs in one picture and lets you walk among them as a player, before anything reaches the server. [The town](/animus/14-web-editor#the-town) lists what works there.

- Open **Town** and walk with W, A, S and D or the arrow keys. Drag to look around.
- Press an NPC to click it: talk to it, open its shop, take its quest.
- Open **Seen as** and take away the money or a permission, then try again.
- Press an NPC under **Properties** and change a setting. The town goes on with it.

## 10. Apply and undo

Edits to a server stay in the browser until you apply them; the line at the bottom counts the files, and the **Server** tab lists them. **Apply** checks every change and writes them all as one transaction, or writes nothing. The file's revision goes up by one. **Undo on the server**, in the message right after the apply, rolls the change set back after a confirm; the **Applied** list on the Server tab undoes earlier applies too. Online operators see a chat line for each apply. [Applying changes](/animus/14-web-editor#applying-changes) covers conflicts and merges.

<div class="animus-demo">
<p><strong>Apply and undo</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/09-apply-undo-editor.webm" aria-label="Renaming an NPC, applying it and undoing the apply" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

- Change a field, such as an NPC's name.
- Open the **Server** tab to see the change; click its row to compare both sides. Type a **Change note** there if you want one.
- Click **Apply** in the toolbar (or press Ctrl+S, Cmd+S on a Mac).
- Click **Undo on the server** and confirm.

The same change set can be undone in game from its transaction id:

```none
/animus rollback <transaction>
```

## 11. Learn the shortcuts

Press `?` outside a text box for the shortcut sheet. It lists the keys that work everywhere and those of each part, such as conversations, routes and the 3D picture. [Keyboard and commands](/animus/14-web-editor#keyboard-and-commands) lists them too.

<div class="animus-demo">
<p><strong>Shortcut sheet</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/10-shortcuts-sidebar-editor.webm" aria-label="Opening the shortcut sheet and jumping with single keys" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

| Keys | Does |
|---|---|
| `?` | Show the shortcut sheet |
| N | New file |
| B | Open the NPC list |
| Ctrl+K (Cmd+K) or `/` | Search |
| Ctrl+Z (Cmd+Z) | Undo |
