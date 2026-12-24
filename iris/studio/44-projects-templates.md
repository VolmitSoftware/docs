---
title: "Iris Studio: Projects and templates"
description: "Open, copy and keep your projects, and reuse a biome or a whole world in another one"
published: true
date: 2026-12-24T00:00:00.000Z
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
| 2 | **Open folder** | Opens a pack that is a folder on your computer |
| 3 | **Open ZIP** | Opens a pack ZIP or an `.iris` file |
| 4 | **Connect to server** | Works on a pack that is [on a server](/iris/studio/70-connect-server) |
| 5 | **My templates** | Things you [kept for later](#my-templates) |
| 6 | **Browse blocks** | Shows [all blocks](/iris/studio/42-blocks-references#look-at-blocks-without-a-project) |
| 7 | **Recent projects** | Your projects, the last one first |
| 8 | **Start from a template** | Ready-made worlds. Click one to see it |
| 9 | **Use template** | Starts a project with this world |
| 10 | The tabs and regions | What the large picture shows |
| 11 | The places | Other parts of the same world |

On the right you can look at a ready-made world before you use it. **Iris samples** shows pieces of land that Iris really generated. **Terrain** shows the shape of the land. The names after them, such as **Painted mesas**, are regions of this world. The small pictures at the bottom show other places in it.

## Recent projects

Click a project to go on with it. Your tabs, your view and your place on the map come back.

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

The name in the list is the identifier of the dimension. To change it, open the project and rename its dimension file:

1. Press `Ctrl` + `E` (on a Mac `Command` + `E`). The dimension file opens.
2. Click **Manage resource**, the three dots at the top right.
3. Type another **New key** and click **Rename**.

The name that players read is a different thing. It is the setting `name` in the same file.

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

The list has no button to delete a project. In the desktop app every project is a folder. Its name is `pack-` and a long number. Close Studio and delete the folder whose date fits the time in the list. In a browser, only deleting the website data removes a project, and that removes all of them.

## Open a pack

You can open any Iris pack, no matter who made it or with which program.

- **Open folder** wants the folder that has `dimensions` in it, for example `plugins/Iris/packs/overworld` on a server.
- **Open ZIP** takes a ZIP of such a folder. The files may be at the top of the ZIP or in one folder inside. It also opens an `.iris` file, which is a pack in one compiled file.

Studio works on a copy. The folder or the ZIP on your disk does not change until you export.

If the pack has more than one dimension, the one with the same name as the folder becomes the main dimension. For previews you can use another one: open its file, click **Manage resource** and then **Use for preview**.

## Save a template

A template is something you want to use again: a tree, a biome, a cave or a whole world. It goes into **My templates** together with every file it needs.

<div class="studio-demo">
<p><strong>Take a biome from one project to another</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/template-editor.webm" aria-label="Saving the meadow of Amber Hills as a template and adding it to a region of Red Dunes" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open the project that has the biome, here `amber-hills`, and open `biomes/temperate/meadows.json`.
2. Click **Manage resource**, then **Save as template**.
3. Type `Flower meadow` into **Template name** and click **Save template**.
4. Open the other project, here `red-dunes`.
5. Click **Overview**, then **My templates**, then **Flower meadow**.
6. Click **Add to region** and choose the region that gets the biome, here `regions/starter.json`. Leave **Biome role** on **Land**.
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

To save the whole project, click **Export dimension** at the bottom right and then **Save as template**. This makes a world that you can start from again and again.

## My templates

Open it from the start page, from **Overview** or from **New resource**.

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
| **New resource key** | The name of the copy in this project |
| **Add to region** and **Biome role** | For a biome: which region gets it, and if it grows on land, in the sea, on the shore or in caves |
| **Place in** | For a region, a tree, a building, a cave or a spawner: the file that should use it. A type that needs no place does not ask |
| The list of files | Everything that comes along. If a name is taken, the copy gets a number, such as `oak-2` |
| **Add to project** | Copies all of it. One **Undo** takes it back |
| **Export template ZIP** | Saves the template as a file for somebody else |
| **Organize** | Changes the collection or removes the template |

The copy is on its own. If you change or remove the template later, projects that used it do not change. **Existing files stay untouched**, so a template can never overwrite your work.

If you leave the place empty (**Leave unassigned**), the files are added but nothing uses them. You can [point at them](/iris/studio/42-blocks-references#choose-another-file) later.

To remove a template, click **Organize**, then **Remove template** and **Confirm removal**.

Like projects, templates stay on this device. Use **Export template ZIP** to move one.

## Parts of the ready-made worlds

**Browse Iris templates** opens the two worlds that come with Studio, **Overworld** and **Underworld**. You can take a single region, biome, cave, tree, building or loot table out of them.

1. Click **My templates**, then **Browse Iris templates**.
2. Choose **Overworld** or **Underworld**, then a type, for example **Regions**.
3. Click **Cinder highlands**. The panel shows a picture and all files that come with it.
4. Choose your dimension under **Place in** and click **Add to project**.

![Regions of the Overworld](https://media.volmitsoftware.com/iris-assets/studio/workspace/iris-templates.webp)

This is the fastest way to a rich world. Start with a landscape you like, then add a region from here and change it until it is yours.
