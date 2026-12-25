---
title: "Iris Studio: Structures from your own pieces"
description: "Take rooms from a template or from your own builds, change them in Minecraft, and let Iris join them door to door"
published: true
date: 2026-12-25T18:00:00.000Z
tags: "iris, iris-studio, structures, assemblies, objects, doors, worldedit"
editor: markdown
dateCreated: 2026-12-25T00:00:00.000Z
---

An assembly is a structure made of rooms that you built block by block. You make a few halls, stairs and corners, and Iris joins them at their doors in another order at every spot. This page goes from a template to rooms of your own and back out as a file for others. You need WorldEdit on a server or in single player.

<div class="studio-demo">
<p><strong>A hall goes to Minecraft and comes back</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/structures/pieces-editor.webm" aria-label="Exporting the hall of a template, importing it again with other walls and seeing it in the whole structure" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

## Start from a template

1. In **Pack**, click **New** and choose **Structure**.
2. Type `My vaults` under **Name**, click **Start with** and choose **Sunken vaults**.
3. Click **Create**. Studio adds the structure `structures/my-vaults.json`, seven objects in the folder `objects/my-vaults` and their doors.

The seven objects are a crossing, a hall, a bend, stairs, a cell, a vault and a wall that closes open ends. The other two templates with pieces are **Cloister** and **Keep over crypts**. [Assemblies](/iris/studio/63b-generated-structures#assemblies) compares them.

## Take the pieces to Minecraft

1. Open the list **Building parts** and click **Object grid** at its top. Choose the folder **My vaults**.
2. Click **Select**, then **All**, then **Export**.
3. Leave **Format** on **Schematic** and click **Save ZIP with 7 objects**.
4. Unpack the ZIP into the folder for schematics of WorldEdit, which is `plugins/WorldEdit/schematics` on a server. [Load a schematic with WorldEdit](/iris/studio/47-download-blocks#load-a-schematic-with-worldedit) lists the others.
5. In the game, load a piece, paste it with its air and select it:

```none
//schem load my-vaults/hall.schem
//paste -s
```

6. Change what you like: walls, lamps, furniture, chests.
7. Save it under the same name:

```none
//copy
//schem save my-vaults/hall -f
```

Two things have to stay as they are, or you set the doors again later:

- **The box.** `//paste -s` selects it, and `//copy` takes it as it is.
- **The doorways.** Their place and their size are in the list of doors.

## Bring them back

1. In the object grid, open the folder **My vaults** and click **Import**. Choose the changed `.schem` files.
2. **Folder** says `objects/my-vaults`, and the panel counts the names that are in use. Click **Replace**.
3. Leave **Keep air** on **True**. The air of a room tells Iris what to dig out.
4. Click **Import**, followed by the number of objects.

The structure uses the changed pieces at once. Look at one of them and check that the glass of its doors still stands in the doorways.

## Add a piece of your own

1. Build it with the front to the south. Its doorways need the same size as those of the other pieces, 3 by 3 for the vaults.
2. Save it with WorldEdit and import it, as above.
3. Open it and [set its doors](/iris/studio/54b-doors#set-a-door).
4. Open the structure, open **Pieces** and click the plus. Under **Place**, choose the new piece.

**Weight**, **Min**, **Max** and **Zone** decide [how often it appears and where](/iris/studio/63b-generated-structures#assemblies).

To start with no template at all, import your pieces and set their doors first. Then choose **Structure** under **New** and **Assembly** under **Start with**. It begins with an object of your pack. Without doors it stays the only piece.

## Look at the result

The browser joins the pieces to one picture, **Assembly**, at the end of the sketch. In the [desktop app](/iris/studio/73-desktop-app), Iris plans the structure, and the list **Refused** says which pieces found no place and why. [What did not fit](/iris/studio/63-structures#what-did-not-fit) explains the reasons.

When the plan looks right, [place it in the world](/iris/studio/63b-generated-structures#place-it-in-the-world).

## Keep the set as a template

1. Open the structure, click **Manage resource** (the three dots) and then **Save as template**.
2. Type a name and click **Save template**. The template holds the structure, its objects, their doors and their markers.
3. To give it to somebody, open **Overview**, then **My templates**, choose the template and click **Export template ZIP**.

The other person clicks **Import template ZIP** in **My templates**. [Projects and templates](/iris/studio/44-projects-templates#my-templates) has more about it.

- [Doors *Set and correct the doorways of a piece*](/iris/studio/54b-doors)
- [Assemblies in Iris *Every field, with three finished examples*](/iris/21c-generated-structures#assemblies)
{.links-list}
