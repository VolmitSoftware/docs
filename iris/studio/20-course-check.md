---
title: "Course 10: Check and Save"
description: "Find mistakes before your players do, save the pack as a ZIP and keep versions you can go back to"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, iris-studio, course, check, export, history"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---
Pine Coast is complete. Before it goes to a server, you check it, save it and learn how to go back to an older state. Studio does the checking. You only read what it says.

![A named version in the history, with the one setting that has changed since](https://media.volmitsoftware.com/iris-assets/studio/course2/history.webp)

## The words you need

- **Reference**: one file naming another. The pine forest names the tree **Pine**. If the file of the tree is missing, the reference is broken.
- **Error**: something that stops the pack from working. While there is an error, **Save ZIP** stays gray.
- **Warning**: something that works but may not be what you want.
- **Revision**: one step in the history of your project. Every change makes one.

## Look for problems

<div class="studio-demo">
<p><strong>Find a broken reference and repair it</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/issues-editor.webm" aria-label="Deleting a terrain shape, clicking the red sign, looking at Repair and undoing the change" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Look at the top right. A yellow triangle means warnings, a red sign means errors. No sign means that Studio found nothing. This is how Pine Coast looks when you have done all lessons.
2. Break something on purpose to see an error. Click **Terrain shapes** in the tree and then **Hills**. Click the three dots beside its name and choose **Delete**. The window lists the four biomes that use the shape. Click **Delete**.
3. The red sign appears. Click it. **Overview** opens on its tab **Issues** and lists everything, the errors first. Four biomes have lost their terrain shape. They have the same problem, so they share one line.
4. Read the line. It names what is missing, and below it says **4 places in 4 files**. Click it to see the four biomes. A click on one of them opens it at the setting that causes the error.
5. Click **Undo** in the top bar. The terrain shape is back and the sign is gone.

![The list of issues with three numbered places](https://media.volmitsoftware.com/iris-assets/studio/course2/issues.webp)

| | Name | What it does |
|---|---|---|
| 1 | The count | Errors have to be fixed. Warnings are advice |
| 2 | A line | Names the problem and how many places have it. Click it to see them. A problem in a single place names that place, and a click goes there |
| 3 | **Repair** | Lets you choose another file in place of the missing one, or make a new one |

**Undo** takes the last change back, which is the quickest way out right after a mistake. **Repair** helps when the mistake is older.

A line with a warning has a crossed-out eye, **Ignore warning**, in place of **Repair**. It hides the line. **Show ignored** lists the hidden ones, and **Restore warning** beside a line makes it count again. A typical warning names a block that does not exist, or a setting whose name looks like a typing mistake.

Studio also has advice about the design. A biome without plants is no mistake, but maybe you forgot them. You find such advice in **Overview** on the tab **Design observations**. The tab is there only when Studio has advice, so Pine Coast does not have it.

## What Studio cannot see

The check in the browser looks at the files: names, numbers, references, blocks that exist. It does not run Iris. These things show only in the finished land:

- where exactly a river or a lake lies
- whether a structure found enough level ground
- whether a building looks right on a real slope
- how creatures and chests behave

The desktop app has Iris inside. It makes real chunks from your pack under **Iris checks**, and reports what goes wrong. In the browser this page has the button **Connect**. It leads to **Connection**, where you type a code from the desktop app on the same computer. [Iris checks](/iris/studio/66-iris-checks) shows both. You can also skip this step, since your own server makes the same land in the next lesson.

## Save the pack

<div class="studio-demo">
<p><strong>From the project to a ZIP</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/export-zip-editor.webm" aria-label="Reading the result of the check in Overview, opening Export and saving the ZIP" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Overview** in the tree. **No issues.** means that every file the pack names is there.
2. Click **Export**, the last row of the tree, or press `Ctrl` + `S` (`Command` + `S` on a Mac).
3. Click **Save ZIP**. Your browser downloads `pine-coast.zip`.

![The export page with four numbered places](https://media.volmitsoftware.com/iris-assets/studio/course2/export.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Save ZIP** | Saves the whole pack for a server, for a friend or as a backup |
| 2 | **Git handoff** | A file for people who keep their work in Git. You do not need it for playing |
| 3 | **VSCode and Zed files** | Adds files that help these two editors to check the pack, for people who also edit it by hand |
| 4 | **Remove unused files** | Leaves out what no part of the pack uses |

When the pack has an error, this page shows how many there are, and **Show errors** leads to them.

To start another dimension from this one later, click **Dimension** in the tree, then the three dots at the top right and **Save as template**. For a picture of the land, for example for a server page, open **3D world**, click the arrow below the picture at the right (**Download**) and choose **Picture**.

## What is in the ZIP

Open the ZIP and you find one folder with everything you have made:

```none
pine-coast/
  README.txt                     the name and the description of the pack
  dimensions/pine-coast.json     the dimension: height, sea level, rivers, regions
  regions/                       lowlands and uplands
  biomes/                        pine-forest, meadow, highlands, beach, sea, moss-cave
  generators/                    the shapes of hills, meadow and highlands
  caves/                         the cave halls and passages
  procedural/                    your pine, the boulders and the stones of the circle
  snippet/                       blocks and parts that several objects share
  objects/                       the lookout
  structures/                    the stone circle and the crypt
  spawners/, entities/           foxes and sheep
  loot/                          what sheep drop, what chests hold and the offering on the altar
```

Each file is plain text, except for the `.iob` objects. The folder name, the name of the file in `dimensions` and the identifier you chose in the first lesson are the same word, and they have to stay the same. Do not rename one of them by hand.

You can drop the ZIP on Studio's start page at any time and go on working with it, on this computer or on another one. **Open folder** on the start page does the same with a pack you have extracted. In the browser, Studio works on a copy: it does not notice when you change files in the folder later. Change the pack in Studio and save it again, or [pair Studio with the server](/iris/studio/70-connect-server). The app keeps the folder and the project [the same](/iris/studio/73b-linked-folder).

> Your project lives in the storage of this browser. Clearing the browser's data deletes it. Save a ZIP after every session and keep it somewhere safe.
{.is-warning}

## Keep versions

Studio remembers your steps while you work. A **named version** is a step you want to find again.

<div class="studio-demo">
<p><strong>Name a version and go back to it</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/versions-editor.webm" aria-label="Naming a version, making the highlands twice as high, comparing with the version and restoring it" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **History** in the tree. The newest step is on top. Click the pencil at the end of its line.
2. Type a name that tells you what was good, for example `Before the storm hills`. Click **Save version**.
3. Try something wild. Click **Highlands** under **Biomes**, then **Geography**. Type `272` in **Max** under **Terrain offsets** and press Enter. The highlands are twice as high.
4. Open **History** again and click your version under **Named versions**. You see what is different and which settings changed.
5. Click **Restore version** to bring the old state back. **Max** is `136` again.

| Button | What it does |
|---|---|
| **Restore version** | Puts the old state in place of the present one. This is one more step in the history, so **Undo** takes it back |
| **Restore Highlands**, or the name of another entry | Brings back only the entry you have selected on the left |
| **Open as copy** | Opens the old state as a project of its own |
| **Save version ZIP** | Saves the old state as a ZIP |

Name a version before every big change, and one for every ZIP that goes to your server. Then you always know which land your players see. Versions stay in this browser. They are not in the ZIP.

## Check your work

- The top bar shows no sign.
- **Overview** says **No issues.**
- `pine-coast.zip` is on your computer, and you can open it.
- **History** has at least one named version.

## Next

The pack is ready. [Put it on a server and walk into it](/iris/studio/21-course-play).
