---
title: "Iris Studio: Changes on a server"
description: "Send your changes to a server, see what others changed there and go back to an older pack"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, iris-studio, server, apply, backup"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

When you open a pack from a [paired server](/iris/studio/70-connect-server), you work on a copy of it, your draft. What changes on the server comes into the draft by itself. What you change goes to the server when you say so. This page shows both, what happens when two people change the same file, and how to get an older pack back.

## Send your changes to the server

<div class="studio-demo">
<p><strong>Apply a change</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/server/apply-editor.webm" aria-label="Changing the rarity of a biome, opening Server changes, checking the difference and applying it to the server" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Change something. In the film, [`rarity`](/iris/studio/settings/biomes#rarity) of a biome goes from `1` to `3`, so the biome turns up less often.
2. Click **Iris** in the sidebar, then **Server changes**.
3. Look through the list **Local changes**. Click a file to see what changes in it. The value before the arrow is the one on the server, the value after it is yours.
4. Click **Apply to server**.

![The page Server changes with three numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/review-apply.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Local changes** | Every file that differs from the server, with their number. **Replace** overwrites a file, **Add** makes a new one, **Delete** removes one |
| 2 | The difference | What changes in the selected file, setting by setting |
| 3 | **Apply to server** | Sends all files in the list |

A [studio world](/iris/25-pack-management#studio-worlds) that is open on the server may stay open. It reloads after you apply, so you can stand in it and watch. Only a world that generates directly from the pack folder has to be stopped first. The page [Monitor](/iris/studio/72-server-monitor) tells you whether there is one.

Iris does the rest in this order:

1. It makes sure that nobody changed the pack in the meantime. If somebody did, nothing is written, and Studio shows you the new state first.
2. It puts your files into a second copy of the pack and checks that copy.
3. It keeps the old pack in `packs/.backups` and puts the checked files in its place. If one of them cannot be written, the old ones come back. If the server stops in the middle, they come back at the next start.
4. Studio shows **Applied** and the name of the backup.

The connection may break while this goes on. Iris finishes what it began, and Studio asks for the result when the server is back. The dimension file itself can be changed but not deleted.

### When the studio world does not reload

After applying, Studio shows **Studio world reloaded** or **Studio world not reloaded**. In the second case your files are on the server, and the studio world still shows the pack from before.

The reasons are listed below that line. A reason that names a file has a row below it. Click the row, and Studio opens the setting. Fix it and apply again.

A studio world that is open cannot take over some settings, such as [`dimensionHeight`](/iris/studio/settings/dimensions#dimensionHeight). Close it with `/iris studio close` and open it again. [Hotload rules](/iris/25-pack-management#hotload-rules) lists them.

### When you cannot apply

| Studio shows | What it means | Next step |
|---|---|---|
| **Apply needs the same version of Iris and Studio.** | The server has another version of Iris. You can still look at the pack and follow its changes | Install the same version of both |
| **Not in this pairing: Apply packs** | The link was made without this right | Click **Copy** beside the command below it, run it on the server and open the new link |
| **Fix the project errors before applying.** | A field holds a value that is not allowed, or a file names something that does not exist | Fix the entries in the list. [Project issues](/iris/studio/45-check-export) explains them |
| **Apply to server** is gray | A list above it still waits for [your decision](#when-you-both-changed-a-file), the server does not answer or your last change is still being saved | Decide, or wait a moment |
| **A running world uses this pack.** | A world on the server generates directly from this folder | Stop that world and apply again |
| **The pack does not load.** | The check of the second copy found an error, so nothing was written | Click a row in the list to open the setting, and fix it |
| **The pack changed on the server.** | Somebody saved a file there at the same moment, so nothing was written | Look at the changes that come in and apply again |
| **Nothing was written. Apply again.** | The server stopped before it began to write | Click **Apply to server** once more |

### Files that run commands

Some files of a pack make the server run commands from its console. Those are files with `rawCommands` or `commandRegistry`, and objects that hold a command block or a sign with a command. An object also counts when Iris cannot read the data of one of its blocks. Whoever writes such a file can do everything on the server, so Studio needs a right of its own for it.

If the pairing does not have it, Studio says **Not in this pairing: Apply files that run console commands**, lists the files and shows the command for a new link. This also happens when the command was in the file before and you changed something else in it. Run the command in the server console, or as a player with the permission [`iris.editor.commands`](/iris/04-commands-permissions#pair-iris-studio):

```none
/iris editor pair scopes=read,monitor,pregen,apply,apply:commands pack=pine-coast
```

## What others change on the server

Other people can edit the pack while you work, with a text editor or with Studio. Studio sees it within seconds.

A file that you did not touch comes into your draft by itself. [History](/iris/studio/43-search-history) shows it as one step with the name of the server, and **Undo** takes it back. The server keeps its version in that case, and the difference stands under **Local changes**.

### When you both changed a file

<div class="studio-demo">
<p><strong>Decide about a file that both changed</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/server/update-editor.webm" aria-label="Two files come in from the server by themselves, a third was changed on both sides and is kept with Keep local versions" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Studio never overwrites your work. If you changed a file and somebody changed it on the server too, the bottom bar says **1 conflict with Survival**, with the name of your server. Click it.

![A file that both changed, with four numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/incoming.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Changed in Studio and on Survival** | The files that wait for you, with their number |
| 2 | A file | Click it to take the version of the server. Click it again to keep yours. The word on the right says which one you chose, **Studio** or **Server** |
| 3 | **Studio → server** | The difference. The value before the arrow is yours, the value after it is on the server |
| 4 | **Keep local versions** | Carries out your choice. The button reads **Import selected** when you take files of the server, and **Import 1, keep 2** when you mix |

The button at the end of a row shows the difference of that file.

A decision is always about a whole file:

- **Keep yours.** When you apply it later, your file replaces the one on the server, with everything the other person changed in it. To have both, type the other value into your file by hand.
- **Take the one of the server.** Your changes in this file leave the draft. **Undo** brings them back.

## What happens to worlds that exist

Applying changes the pack in the folder `packs` of the server. Iris uses that folder when it makes a new world.

- **Worlds that run already** keep their own copy of the pack. Nothing in them changes, neither the land that exists nor the land that is still to come.
- **An open studio world** reloads. Chunks that exist keep their terrain, and the chunks you visit next use the new pack.
- **A new world** that you create after applying uses the new pack.
- To give an existing world the new pack, run `/iris pack update-world world=myworld pack=pine-coast confirm=true` on the server. Read [Update a world's pack](/iris/06-worlds-lifecycle#update-a-worlds-pack) first. It explains what happens at the border between old and new land.

## Go back

**You have not applied the change yet.** Press `Ctrl` + `Z` (`Command` + `Z` on a Mac) in Studio, or open [History](/iris/studio/43-search-history).

**You applied it and Studio is still open.** Undo the change in Studio and apply again.

**You want the pack as it was before an apply.** Iris keeps the pack that each apply replaced. The folder `packs` is in `plugins/Iris` with the plugin and in `config/irisworldgen` with the mod.

1. Close the studio world with `/iris studio close`, and stop worlds that generate directly from the folder.
2. In `packs`, rename the folder of your pack, for example to `pine-coast-old`.
3. Open `packs/.backups`. The folders there have the name of the pack and a long number, such as `pine-coast-40c57a2b-…`. Studio shows the right name after applying, and the console of the server has it too.
4. Copy that folder to `packs` and rename the copy to `pine-coast`.
5. Restart the server.

> Iris keeps the ten newest backups of each pack and deletes older ones. Copy a backup to another place if you want to keep it for longer.
{.is-info}

This concerns the pack only. Land that a world has already generated with a pack stays in the world.
