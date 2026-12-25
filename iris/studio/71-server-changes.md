---
title: "Iris Studio: Changes on a server"
description: "Send your changes to a server, take over changes from it and go back to an older pack"
published: true
date: 2026-12-25T00:00:00.000Z
tags: "iris, iris-studio, server, apply, backup"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

After you [connect to a server](/iris/studio/70-connect-server), two copies of the pack exist: the one on the server and your draft in Studio. This page shows how to send your changes to the server, how to take over changes that somebody made there, and how to get an older state back.

## Send your changes to the server

Writing needs a code with the right **Apply enabled**. Make it in the server console:

```none
iris studio editor pack=pine-coast apply=true
```

A [studio world](/iris/25-pack-management#studio-worlds) that is open on the server may stay open. It reloads after you apply, so you can stand in it and watch. Only a world that generates directly from the pack folder has to be stopped first. The page [Monitor](/iris/studio/72-server-monitor) tells you whether there is one.

<div class="studio-demo">
<p><strong>Apply a change</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/server/apply-editor.webm" aria-label="Changing the rarity of a biome, opening Review Apply, checking the difference and applying it to the server" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Change something. In the film, [`rarity`](/iris/studio/settings/biomes#rarity) of a biome goes from `1` to `3`, so the biome turns up less often.
2. Click **Iris** in the sidebar, then **Server changes**. The page says **1 local change**.
3. Click **Review Apply**.
4. Read the list of files. Click a file to see what changes in it. The value before the arrow is the one on the server, the value after it is yours.
5. Tick **Replace these files on the server**.
6. Click **Apply to server**.

![The outgoing changes with four numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/review-apply.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Outgoing changes** | Every file that will change. **Replace** overwrites a file, **Add** makes a new one, **Delete** removes one |
| 2 | The difference | What changes in the selected file, setting by setting |
| 3 | **Replace these files on the server** | Your confirmation. **Apply to server** stays gray without it |
| 4 | **Apply to server** | Sends the files |

Iris does the rest in this order:

1. It makes sure that the pack on the server is still the one you copied. If somebody changed it, nothing is written.
2. It puts your files into a second copy of the pack and checks that copy.
3. It moves the old pack to `plugins/Iris/packs/.backups` and puts the checked copy in its place.
4. It reads the pack again. Studio compares the result with your draft and shows **Iris verified**, the new revision and the name of the backup folder.

While a studio world is open, step 3 is different. Iris first copies the old pack to `.backups` and then replaces only the files that changed. If one of them cannot be written, it puts all of them back. After that the studio world reloads, and the land you visit next has your changes.

Studio sends up to 12 MiB of changed files at once, and says **Changes exceed 12 MiB. Export a ZIP.** when there are more. Then [save a ZIP](/iris/studio/45-check-export) and copy it to the server. The file of the dimension itself can be changed but not deleted.

### When the studio world does not reload

The message after applying ends with **Studio world reloaded.** or **Studio world not reloaded.** In the second case your files are on the server, and the studio world still shows the pack from before.

The page **Server changes** then has a list with the reasons under **Studio world not reloaded**. A reason that names a file has a row below it. Click the row, and Studio opens the setting. Fix it and apply again.

A studio world that is open cannot take over some settings, such as [`dimensionHeight`](/iris/studio/settings/dimensions#dimensionHeight). Close it with `/iris studio close` and open it again. [Hotload rules](/iris/25-pack-management#hotload-rules) lists them.

### When you can apply

| Studio shows | What it means | Next step |
|---|---|---|
| No **Review Apply** on the page | The connection is **Read only**, or your draft has no changes | Read-only: make a code with `apply=true` in the console. No changes: there is nothing to send |
| **Review Apply** is gray | Iris and Studio have different versions, or **Check for updates** found another state on the server | Install the same version of both, or take over the changes from the server first |
| **Fix the project errors before applying.** | A field holds a value that is not allowed, or a file names something that does not exist | Fix the entries in the list. [Project issues](/iris/studio/45-check-export) explains them |
| **A running world uses this pack, or the link ended. Stop the world or connect with a new code.** | A world on the server generates directly from this folder, or the connection is over | Look at [Monitor](/iris/studio/72-server-monitor). Stop the world, or connect again if the page does not answer |
| **No Apply grant. Connect with a new code from the console.** | The code was made without `apply=true` | Make another one in the console |
| **Iris rejected the changes. Check the resources and validation report.** | The check of the second copy found an error, so nothing was written | Open the pack in the [desktop app](/iris/studio/73-desktop-app#check-and-build-with-iris) and run **Validate with Iris**. Its report names the file |
| **Apply could not be confirmed. Check for updates before retrying.** | The answer of the server did not arrive or the pack changed in between | Click **Check for updates**. If the server already has your values, it was applied |

## What happens to worlds that exist

Applying changes the pack in `plugins/Iris/packs`. Iris uses that folder when it makes a new world.

- **Worlds that run already** keep their own copy of the pack. Nothing in them changes, neither the land that exists nor the land that is still to come.
- **An open studio world** reloads. Chunks that exist keep their terrain, and the chunks you visit next use the new pack.
- **A new world** that you create after applying uses the new pack.
- To give an existing world the new pack, run `/iris pack update-world world=myworld pack=pine-coast confirm=true` on the server. Read [Update a world's pack](/iris/06-worlds-lifecycle#update-a-worlds-pack) first. It explains what happens at the border between old and new land.

## Take over changes from the server

Other people can edit the pack on the server while you work. **Check for updates** compares three things: the pack as you copied it, your draft and the pack on the server.

<div class="studio-demo">
<p><strong>Import changes and keep your own</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/server/update-editor.webm" aria-label="Checking for updates, looking at three incoming files, one of them a conflict, and importing two of them" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Iris → Server changes** and click **Check for updates**.
2. If nothing changed, Studio says **Your draft includes the latest server changes.** You are done.
3. Otherwise you see the list **Incoming changes**. Click the compare button at the end of a line to see the difference. The value before the arrow is in your draft, the value after it is on the server.
4. Tick the files you want to take over. Click a file name to add or remove its tick.
5. Click **Import selected**.

![The list of incoming changes with four numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/incoming.webp)

| | Name | What it does |
|---|---|---|
| 1 | A file marked **Conflict** | You changed this file, and so did somebody on the server. It has no tick at first, so your version stays |
| 2 | A file marked **Update**, **Add** or **Delete** | Changed only on the server. It has a tick and will be taken over |
| 3 | Compare | Shows the difference below the list |
| 4 | **Import selected** | Takes over the files with a tick. The number counts them |

The import is one step in your history, so one **Undo** takes all of it back.

### Solve a conflict

A conflict is always about a whole file. You have two choices:

- **Leave the tick out.** Your file stays as it is. When you apply it later, your version replaces the one on the server, including the change that somebody made there. If you want to keep both, type the other value into your file by hand.
- **Set the tick.** The file from the server replaces yours. Your change in this file is gone from the draft. **Undo** brings it back.

If you keep all your files, the button reads **Keep local versions**. Click it anyway. It tells Studio that you have seen the changes, and **Review Apply** works again.

## Go back

**You have not applied the change yet.** Press `Ctrl` + `Z` (`Command` + `Z` on a Mac) in Studio, or open [History](/iris/studio/43-search-history).

**You applied it and Studio is still open.** Undo the change in Studio and apply again.

**You want the pack as it was before an apply.** Every apply keeps the pack it replaced on the server:

1. Close the studio world with `/iris studio close`, and stop worlds that generate directly from the folder.
2. In `plugins/Iris/packs`, rename the folder of your pack, for example to `pine-coast-old`.
3. Open `plugins/Iris/packs/.backups`. The folders there have the name of the pack and a long number, such as `pine-coast-40c57a2b-…`. The message after applying names the right one, so keep it if you think that you may want to go back.
4. Copy that folder to `plugins/Iris/packs` and rename the copy to `pine-coast`.
5. Restart the server.

> Iris does not clean up `.backups`. Delete old folders yourself when you no longer need them.
{.is-info}

This concerns the pack only. Land that a world has already generated with a pack stays in the world.
