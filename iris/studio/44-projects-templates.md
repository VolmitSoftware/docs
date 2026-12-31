---
title: "Iris Studio: Projects and templates"
description: "Open, copy and keep your projects, and reuse a biome or a whole world in another one"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, projects, templates, drafts"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A project is one pack that you work on. The start page is where projects begin and where you find them again. This page also shows how to keep a biome, a tree or a whole world as a template and use it somewhere else.

## The start page

**Projects**, the folder in the toolbar, brings you here from any project.

![The start page with numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/start-page.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Create dimension** | Starts the [wizard](/iris/studio/30-wizard-project), which asks you step by step |
| 2 | **Open folder** | Opens a pack that is a folder on your computer. The app also [links it](/iris/studio/73b-linked-folder) |
| 3 | **Open ZIP** | Opens a pack ZIP or an `.iris` file |
| 4 | **Pair a server** | Opens packs of a [running server](/iris/studio/70-connect-server). Paired servers stand above it with their packs |
| 5 | **Overworld** | Gets the [Overworld pack](#official-packs) from GitHub |
| 6 | **Underworld** | Gets the Underworld pack from GitHub |
| 7 | **End** | Gets the End pack from GitHub |
| 8 | **My templates** | Things you [kept for later](#my-templates) |
| 9 | **Browse blocks** | Shows [all blocks](/iris/studio/42-blocks-references#look-at-blocks-without-a-project) |
| 10 | **Recent projects** | Your projects, the last one first |
| 11 | **Start from a template** | Ready-made worlds. Click one to see it |
| 12 | **Use template** | Starts a project with this world |
| 13 | The tabs and regions | What the large picture shows |
| 14 | The places | Other parts of the same world |

On the right you can look at a ready-made world before you use it. **Iris samples** shows pieces of land that Iris really generated. **Terrain** shows the shape of the land. The names after them, such as **Painted mesas**, are regions of this world. The small pictures at the bottom show other places in it.

## Official packs

**Overworld**, **Underworld** and **End** are the packs of Iris. Studio gets their current state from [GitHub](https://github.com/IrisDimensions) and makes a project of it. Use this when you want to change one of them for your server.

This state can be ahead of the release that [`/iris download`](/iris/25-pack-management#download) puts on a server. To change exactly the pack that your server has, open its folder or [pair the server](/iris/studio/70-connect-server).

In the desktop app, click the pack you want. The size of the download counts up beside the name, and then the project opens.

On the website, the pack takes two steps:

1. Click the pack, then **Download ZIP**. The browser saves the ZIP from GitHub.
2. Click **Open ZIP** and choose that file.

The ZIP has to be the one from GitHub, unchanged.

### Update an official pack

The project shows its state as the name of the pack and the short number of the commit on GitHub, such as **Overworld 7a4c9b4**. You find it at the top right of **Overview**.

Studio asks GitHub for a later state when you open the project, and again when you click the name. If there is one, the button reads **Update Overworld to c8aa75e**, and the line at the bottom of the window has the same button.

1. Click **Update Overworld to** and the number. The website asks for **Download ZIP** and **Open ZIP** again.
2. If you have not changed the pack, the update is done.
3. If you have, a panel lists the files you changed, each marked **Added**, **Changed**, **Removed** or **Changed in both**. The last one means that the update changes the same file.
4. Choose what happens to them:

| Button | What it does |
|---|---|
| **Keep my changes** | Updates everything else. Your files stay as they are, also those changed in both |
| **Discard my changes** | The project becomes the state on GitHub |
| **Cancel** | Leaves the project as it is |

**Undo** takes the update back. In [History](/iris/studio/43-search-history#look-at-an-older-version) the update has the name of its commit.

A copy that you make with **Duplicate** is a project of its own and gets no updates.

## Recent projects

Click a project to go on with it. Your tabs, your page, the layer of the map and your place on it come back.

Each project shows its name and the time of the last change. A linked project also shows the end of the path to its folder, and an official pack the short number of its commit.

<div class="studio-demo">
<p><strong>Make a copy to try things out</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/projects-editor.webm" aria-label="Duplicating the project amber-hills from the list of recent projects" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Projects** in the toolbar.
2. Click the two sheets behind `amber-hills`. The copy opens.
3. Change whatever you like. The original does not change.
4. Click **Projects** again. Both are in the list, and the copy is called `amber-hills (2)`.

The copy starts with a history of its own.

### Rename a project

The name in the list is the identifier of the dimension. To change it, open the project and rename its dimension:

1. Click **Dimension** in the tree.
2. Click **More**, the three dots at the top right, then **Rename**.
3. Type another **Name** and click **Rename**. Studio makes the identifier from it: `Red Hills` becomes `red-hills`.

To change only the name that players read, change the setting `name` on the tab **Settings**.

### Where projects are

| Studio | Where your projects are |
|---|---|
| In the browser | In the storage of this browser, for this browser profile only |
| Desktop on Windows | `%APPDATA%\com.volmitsoftware\Iris Studio\drafts` |
| Desktop on a Mac | `~/Library/Containers/com.volmitsoftware.irisStudioDesktop/Data/Library/Application Support/com.volmitsoftware.irisStudioDesktop/drafts` |
| Desktop on Linux | `~/.local/share/com.volmitsoftware.iris_studio_desktop/drafts` |

Another browser, another computer and a private window do not see them. To move a project, [export it as a ZIP](/iris/studio/45-check-export#export) and open the ZIP there.

> If you delete the website data of your browser, your projects are gone. Save a ZIP of everything you want to keep.
{.is-warning}

### Remove a project

1. Click the bin behind the project.
2. The panel **Remove project** names it. Click **Remove**.

This deletes the project with its whole history from this device, and **Undo** does not bring it back. Save a ZIP first if you want to keep anything. A [linked folder](/iris/studio/73b-linked-folder) on your disk stays, and the panel shows its path.

## Open a pack

You can open any Iris pack, no matter who made it or with which program.

- **Open folder** wants the folder that has `dimensions` in it, for example `plugins/Iris/packs/overworld` on a server.
- **Open ZIP** takes a ZIP of such a folder. The files may be at the top of the ZIP or in one folder inside. It also opens an `.iris` file, which is a pack in one compiled file.

Studio works on a copy of a ZIP, and in the browser also on a copy of a folder. The original on your disk does not change until you export. In the [desktop app](/iris/studio/73-desktop-app), **Open folder** links the folder to the project: both have the same files from then on. [Linked folder](/iris/studio/73b-linked-folder) explains it.

If the pack has more than one dimension, the one with the same name as the folder becomes the main dimension. The tree then has a list below **Dimension**. To see another one on the map and in all pictures, right-click it there and choose **Use as world**.

## Save a template

A template is something you want to use again: a tree, a biome, a cave or a whole world. It goes into **My templates** together with everything it needs.

<div class="studio-demo">
<p><strong>Take a biome from one project to another</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/template-editor.webm" aria-label="Saving the meadow of Amber Hills as a template and adding it to a region of Red Dunes" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open the project that has the biome, here `amber-hills`. Click **Biomes** in the tree, then **Meadows**.
2. Click **More**, the three dots at the top right, then **Save as template**.
3. Type `Flower meadow` into **Template name** and click **Save template**.
4. Open the other project, here `red-dunes`.
5. Click the plus beside **Biomes**, then **My templates**, then **Flower meadow**.
6. Click **Add to region** and choose the region that gets the biome, here **Oasis country**. Leave **Biome role** on **Land**.
7. Click **Add to project**. The biome comes with its trees, its flowers and everything else it needs.

![Saving a template](https://media.volmitsoftware.com/iris-assets/studio/workspace/template-save.webp)

| Name | What it does |
|---|---|
| **Template name** | What you see in the list |
| **Collection** | A word to group templates by, for example `Trees`. You can leave it empty |
| **Favorite** | Gives it a star, so that it shows up under **Favorites** |
| **Starting parameters** | Settings that Studio asks you for each time you use the template. Good ones are a name, a color or a height |
| **Filter parameters** | Finds a setting in this list |
| **Save template** | Keeps it |

To save the whole project, click **Dimension** in the tree, then **More** and **Save as template**. This makes a world that you can start from again and again.

## My templates

The start page has the button **My templates**, which shows all of them. The panel that a plus in the tree opens has it too, and shows those of its kind.

![The list of templates](https://media.volmitsoftware.com/iris-assets/studio/workspace/template-list.webp)

| Name | What it does |
|---|---|
| **Browse Iris templates** | Shows parts of the [worlds that come with Studio](#parts-of-the-ready-made-worlds) |
| **Import template ZIP** | Adds a template that somebody gave you |
| **Favorites** | Shows only those with a star |
| **Search templates and collections** | Finds a template by name or collection |
| The star | Makes it a favorite, or takes the star away |

Click a template to use it. A whole world opens as a project of its own. For a part, open the project first that should get it.

![A template before it is added](https://media.volmitsoftware.com/iris-assets/studio/workspace/template-open.webp)

| Name | What it does |
|---|---|
| **Name** | What the copy is called in this project |
| **Add to region** and **Biome role** | For a biome: which region gets it, and if it grows on land, in the sea, on the shore or in caves |
| **Place in** | For a region, a tree, a building, a cave or a spawn: who should use it. A template that needs no place does not ask |
| The list below | Everything that comes along. If a file name is taken, the copy gets a number, such as `oak-2` |
| **Add to project** | Copies all of it. One **Undo** takes it back |
| **Export template ZIP** | Saves the template as a file for somebody else |
| **Organize** | Changes the collection or removes the template |

The copy is on its own. If you change or remove the template later, projects that used it do not change. A template never overwrites anything in your project.

If you leave the place empty (**Leave unassigned**), the copy is in the pack but nothing uses it. You can [choose it](/iris/studio/42-blocks-references#choose-something-else-in-the-pack) in a region or biome later.

To remove a template, click **Organize**, then **Remove template** and **Confirm removal**.

Like projects, templates stay on this device. Use **Export template ZIP** to move one.

## Parts of the ready-made worlds

**Browse Iris templates** opens the worlds that come with Studio, **Overworld** and **Underworld**. In a project of the End it opens **End** as well. You can take a single region, biome, cave, tree, building or loot table out of them.

1. Click the plus beside the kind you want, for example beside **Regions**.
2. Click **My templates**, then **Browse Iris templates**.
3. Choose **Overworld** or **Underworld** and click **Cinder highlands**. The panel shows a picture and everything that comes with it.
4. Choose your dimension under **Place in** and click **Add to project**.

![Biomes of the Overworld](https://media.volmitsoftware.com/iris-assets/studio/workspace/iris-templates.webp)

This is the fastest way to a rich world. Start with a landscape you like, then add a region from here and change it until it is yours.
