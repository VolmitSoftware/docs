---
title: "Iris Studio: Download blocks"
description: "Save a building, a tree or a piece of land as a schematic or an Iris object, load it with WorldEdit and bring it back into your pack"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, download, schematic, worldedit, objects"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Everything that Studio shows in 3D with real blocks can be saved as a file: a tree, a furnished house, a village, or a piece of land from the 3D world. You can then open the file in WorldEdit, change it by hand, or bring it back into your pack.

## The Download button

The button with the arrow pointing down is at the bottom right of every 3D picture, next to the sliders. It opens a menu with three entries:

| Entry | File | Use it for |
|---|---|---|
| **Picture** | `.png` | An image of what you see now |
| **Schematic** | `.schem` | WorldEdit, FastAsyncWorldEdit and Litematica |
| **Iris object** | `.iob` | Your pack. [Import it](#put-the-file-back-into-a-pack) as an object |

Under **Schematic** and **Iris object** the menu shows the size of the file: width × height × depth in blocks.

The file holds what the picture shows. If you have cut something off with the X, Y or Z slider, that part is not in the file. Drag both ends of a slider back to the outside to get everything again.

With the keyboard, move to the button with Tab, open it with Enter, choose with the arrow keys and press Enter again.

## Where you find it

| Where | What you save |
|---|---|
| [**Objects**](/iris/studio/54-objects), **Trees**, **Plants and rocks** and **Building parts** | The object or the variant that is open. An object from your pack that you have not cut is saved exactly as it is in the pack. To save several at once, select them in [the grid](/iris/studio/54-objects#work-on-several-objects) and click **Export** |
| **Towns**, **Castles**, **Dungeons** and [**Structures**](/iris/studio/63-structures) | The structure as it stands at the present step. The [desktop app](/iris/studio/73-desktop-app), or a browser linked to it, saves the whole place with the ground around it. The browser alone saves its buildings side by side. Choose **Textured model** first if you see the footprint |
| [**3D world**](/iris/studio/51-world-3d) | The region, 512 × 512 blocks at full height, or your cut of it |
| [**Iris checks**](/iris/studio/66-iris-checks) | The chunk that Iris has made |

Where Studio shows no real blocks, you save only a picture. These are the maps, the noise, and the caves that Studio draws as open space in colors. The button with the arrow saves the picture right away, without a menu.

If the file name ends in `-sketch`, Studio drew the blocks itself. Iris can place other blocks at the same spot. [Studio desktop](/iris/studio/73-desktop-app), or a [browser linked to it](/iris/studio/73-desktop-app#share-the-preview-with-the-browser), shows what Iris makes, and those files have no `-sketch` in their name.

While a region is still loading, the button is off.

## Save a piece of land

1. Click **3D world** at the top of the tree.
2. Go to the region that you want with the arrow buttons, or type its numbers into **X** and **Z** at the top.
3. Wait until the land is complete.
4. Drag the ends of the X, Z and Y sliders at the edges of the picture until only the part that you want is left.
5. Press **Frame selection** to see that part up close.
6. Open **Download** and read the size. Choose **Schematic** or **Iris object**.

The cut goes straight through hills, lakes and caves. Make it a little larger than you need, so that you can shape the edges yourself.

## Load a schematic with WorldEdit

1. Copy the `.schem` file into the folder `plugins/WorldEdit/schematics` of your server. In single player with the WorldEdit mod it is `config/worldedit/schematics`. With FastAsyncWorldEdit it is `plugins/FastAsyncWorldEdit/schematics`.
2. Stand where the building should go.
3. Type `//schem load farmhouse-0.schem`, with the name of your file and its ending. The Tab key completes the name.
4. Type `//paste -a`. The `-a` leaves out the air, so that the building does not cut a box out of a hill.

The middle of the lowest layer lands where you stand. If the house has a foundation, stand that much lower. `//undo` takes the paste back.

Land remembers where it came from. `//paste -o` puts it at the same coordinates that it has in Studio.

After the paste, Minecraft checks the blocks as if you had placed them. Grass, seaweed and vines at the edge of a cut can disappear, because the ground that held them is not in the file, and glass panes connect to walls next to them. To keep every block as it is in the file, type `//perf neighbors off` and `//perf update off` before you paste, and turn both on again afterwards.

If WorldEdit says that the schematic is from a newer version of Minecraft, your server is older than the version that Studio works with. Blocks that your server does not know become air.

## Put the file back into a pack

1. Click the plus beside **Objects** in the tree and open the tab **Import**.
2. Click **Import objects** and choose the file. Studio reads `.schem`, `.nbt` and `.iob` files.
3. Click **Import 1 object**. The object opens.
4. The name of the file becomes its name. To change it, click the three dots beside the object in the tree and then **Rename**.

You can also drop the file on the page. Chests, signs, banners and spawners keep what is in them.

To bring back a building that you changed, open the object and click **Replace object** beside its picture. The name stays, so every biome and structure that uses it gets the changed building. [Import your own object](/iris/studio/54-objects#import-your-own-object) explains the other choices, such as what happens to the air around the building.

## What is not in the file

- Chests that Iris fills are empty. Iris chooses their loot when it makes the world.
- Item frames, paintings, armor stands, animals and villagers are missing, because they are not blocks.
- Signs, banners, spawners and chests with loot from an `.iob` file in your pack keep their contents in both formats.

## If the file is too large

An Iris object holds up to about 8.3 million blocks. Air does not count. That is about a cut of 256 × 256 blocks with 120 blocks of ground. If your cut has more, Studio tells you how many there are. Cut it smaller, or choose **Schematic**, which has room for a whole region.

A large file needs memory where you use it. For a region, give your server several gigabytes, or save the land in parts.
