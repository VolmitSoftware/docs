---
title: "Add Datapacks"
description: "Use a datapack such as Terralith in Iris worlds, in studio worlds and in Iris Studio"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, datapacks, iris-studio"
editor: markdown
dateCreated: 2026-12-25T00:00:00.000Z
---
A datapack goes to one or two places. The server needs it to generate its content. The Iris Studio app needs it when you want to pick biomes, trees or ores from it for your pack.

| You want to | Go to |
|---|---|
| Have its structures, trees and ores in an Iris world | [Add it to a server](#add-it-to-a-server) |
| Play with it in singleplayer | [Add it in singleplayer](#add-it-in-singleplayer) |
| Test it with your pack | [Use it in a studio world](#use-it-in-a-studio-world) |
| Take single biomes, trees, ores or structures into your pack | [Add it to the Iris Studio app](#add-it-to-the-iris-studio-app) |
| Have its complete land beside your Iris land | [Datapack Land](/iris/48b-datapack-land) |

## Add it to a server

These steps are the same on Paper, Folia, Fabric, Forge and NeoForge, for new and for existing Iris worlds.

1. Download the datapack for the Minecraft version of your server. Take the datapack and not the mod: a ZIP with a `pack.mcmeta` in it, not a `.jar`.
2. Stop the server.
3. Copy the ZIP into the `datapacks` folder of the main world. The main world is the one that `level-name` in `server.properties` names, so this is usually `world/datapacks/`. Do not unpack the ZIP.
4. Start the server. `/reload` is not enough, because Minecraft reads biomes, features and structures only at the start.
5. Run `/datapack list enabled`. The datapack stands there as `file/` and its file name.

```text
world/
  datapacks/
    iris/                 made by Iris, leave it alone
    Terralith.zip
```

> Iris worlds have no `datapacks` folder of their own. A datapack in the main world counts for every world of the server, also for the normal ones. Terralith, for example, then also changes a normal overworld on the same server.
{.is-info}

If the datapack is missing from the list, open the ZIP: `pack.mcmeta` has to be at the top and not inside another folder. If the server does not start any more, the datapack is most often made for another Minecraft version. The log names the file that failed.

### What you get in an Iris world

| Content of the datapack | In an Iris world |
|---|---|
| Structures | Generate by themselves in biomes that fit. [Turn them off or move them](/iris/22-native-structures-datapacks) |
| Trees, ores and plants | Generate by themselves in biomes that present as one of theirs. [Turn them off](/iris/35-vanilla-passthrough#features-of-mods-and-datapacks) |
| Biomes | Only when your pack names them. [Take them over in Iris Studio](/iris/studio/57-blocks-mods#biomes) |
| Terrain, caves and rivers | Only in a region with the [land of the datapack](/iris/48b-datapack-land) |
| Dimensions | Worlds of their own beside your Iris world |
| Recipes, loot tables and functions | As in every other world |

All of this appears in new chunks. Chunks that exist stay as they are.

To see what the server found, run `/iris structure list <dimension>` and go to one of the structures with `/iris goto structure <key>`.

### Take a datapack away again

Delete the ZIP while the server is stopped. New chunks come without its structures, trees and ores. Keep it when your pack uses one of its biomes or its land: Iris does not open a world that was made with them and names what is missing.

## Add it in singleplayer

This needs Iris for Fabric, Forge or NeoForge.

- **New world.** Open **More → Data Packs** while you create the world, drop the ZIP on the window and move it to the right side.
- **Existing world.** Leave the world, copy the ZIP into the `datapacks` folder of the save, and open the world again.

## Use it in a studio world

A studio world, the one that `/iris studio open` makes, uses the datapacks of the server it runs on. It has no folder for them, and Iris deletes the world when you close it.

1. [Add the datapack to the server](#add-it-to-a-server), or to the save in singleplayer, and restart.
2. Open the studio world: `/iris studio open mypack seed=1337` on Bukkit, `/iris studio open mypack 1337` on a mod loader.
3. Fly to new terrain. Structures, trees and ores of the datapack generate there under the same rules as in the finished world.

When you change the pack, the studio world reloads it. Another datapack needs another restart.

## Add it to the Iris Studio app

The app does not read the folder of your server by itself. There are two ways to give it a datapack:

- **From a file.** Click **Mods and datapacks** in the tree, then **Add mod or datapack**, and choose the ZIP, or drop it anywhere on Studio.
- **From your server.** [Pair the server](/iris/studio/70-connect-server) that has the datapack and open its pack. Its datapacks stand under **On the server**. Click **Add** beside the one you want. This way Studio also knows where its biomes lie and what ground they have.

You then choose what your pack takes from it. [Blocks and mods](/iris/studio/57-blocks-mods) shows each step.

Adding a datapack in the app does not install it on a server, and it is not part of an exported pack. Whether the server still needs it depends on what you chose:

| In Iris Studio | Does the server need the datapack? |
|---|---|
| A tree, ore, plant or structure on **Datapack** | Yes |
| The same on **Iris** | No, unless it has blocks that the server does not know |
| A biome that you added to a region | Yes. Without it, a new world comes without the biome, and a world that was made with it does not open |
| **Land** of a region | Yes |

## Related

- [48b - Datapack Land](/iris/48b-datapack-land)
- [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks)
- [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough)
- [48 - Mod Worldgen](/iris/48-mod-worldgen) for mods instead of datapacks
