---
title: "Course 11: Play and Improve"
description: "Take the finished pack to a Minecraft server, walk around in your dimension and keep improving it"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, iris-studio, course, server, paper, singleplayer"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---
In this last lesson you put Pine Coast on a Minecraft server on your own computer and walk through it. The page has two parts:

- [Part 1: Try it](#part-1-try-it) ends with you standing in your dimension. Stop there and play.
- [Part 2: Improve it](#part-2-improve-it) brings a change from Studio into the game. Come back to it when you have seen something you want to change.

You need Minecraft Java Edition. If you have never set up a server, plan an hour for part 1, since Java, Paper and Iris are three separate downloads.

![Finished land: a headland with pines and a beach around it, and the lookout between the trees](https://media.volmitsoftware.com/iris-assets/studio/course2/play-coast.webp)

## The words you need

- **Terminal**: a window for typed commands. You type a line and press Enter.
- **Server**: a program that runs a Minecraft world. You join it from the game. It can run on the computer you play on.
- **Paper**: a server program that can load plugins. Iris is a plugin.
- **Console**: the terminal the server runs in. You read messages there and type commands. In the game, you press `T` and put a `/` in front of a command. In the console you leave the `/` out.
- **Pack folder**: the folder where Iris looks for dimensions, `plugins/Iris/packs`.
- **Chunk**: a piece of land 16 by 16 blocks. Minecraft makes a chunk when somebody comes near it for the first time, saves it and never makes it again.

## Part 1: Try it

### Set up a server with Iris

If you already have a Paper server with Iris, go on with [the pack](#put-the-pack-on-the-server).

1. Install Java 25, for example [Temurin 25 from Adoptium](https://adoptium.net/temurin/releases/?version=25). Java is the program that runs Minecraft servers.
2. Make an empty folder, for example `pine-server`. Download Paper for Minecraft 26.4.1 from [papermc.io](https://papermc.io/downloads/paper), move the file into the folder and rename it to `server.jar`.
3. Open a terminal in that folder:

| System | How to open it |
|---|---|
| Windows | Open the folder, click the address line at the top of the window, type `cmd` and press Enter |
| Mac | Open the program **Terminal**. Type `cd` and a space, drag the folder into the window and press Enter |

4. Type `java -version` and press Enter. The first line has to name version 25. Then start the server:

```none
java -Xmx4G -jar server.jar nogui
```

`-Xmx4G` lets the server use up to 4 GB of memory.

5. The first start stops by itself and leaves a file named `eula.txt`. Read the agreement it links to. If you accept it, change `eula=false` to `eula=true` and save the file.
6. Get the Iris plugin from [its page on Spigot](https://www.spigotmc.org/resources/iris-dimension-engine.84586/), where you can buy it. Its name looks like `Iris v5.0.0 [CraftBukkit] 26.1.2-26.4.1.jar`. Put the file into the folder `plugins` beside `server.jar`. Make this folder if it is not there yet.
7. Start the server again with the same command. Iris downloads what it needs and makes its folders. Wait for this line:

```none
Done (20.658s)! For help, type "help"
```

8. Type `stop` in the console and press Enter. The server saves and ends. The terminal stays open for the next start.

[Installation & Platforms](/iris/01-installation-platforms) lists the other server programs and game versions Iris runs on.

### Put the pack on the server

Keep the server stopped for this part. Iris looks for new packs when the server starts.

1. In Studio, press `Ctrl` + `S` (`Command` + `S` on a Mac) and click **Save ZIP**. You get `pine-coast.zip`.
2. Extract the ZIP. You get a folder named `pine-coast`.
3. Move that folder into `plugins/Iris/packs`. It has to look like this:

```none
pine-server/
  server.jar
  plugins/
    Iris v5.0.0 [CraftBukkit] 26.1.2-26.4.1.jar
    Iris/
      packs/
        pine-coast/
          dimensions/
            pine-coast.json
          regions/
          biomes/
          ...
```

> Some programs put an extra folder around the files, so that you get `packs/pine-coast/pine-coast/dimensions`. Iris does not find the dimension then. Move the inner folder up.
{.is-warning}

4. Start the server. Iris names every pack it found. If `pine-coast` is missing here, compare your folders with the tree above:

```none
[Iris]: Installed packs: pine-coast v1
```

5. Type this in the console to let Iris check the whole pack:

```none
iris pack validate pack=pine-coast
```

The answer has to be:

```none
Pack 'pine-coast' has 0 blocking errors and 0 warnings.
```

When Iris finds something, each line below names one problem, for example a biome that is missing. Repair it in Studio under **Overview** and save the ZIP again.

Iris also mentions that the pack `overworld` is not installed. That is the ready-made pack of Iris. You do not need it for your own dimension.

### Make the world and walk in

1. Choose version 26.4.1 beside the play button of the Minecraft launcher and start the game. The game and the server need the same version. Choose **Multiplayer**, then **Direct Connection**, type `localhost` and join.
2. In the server console, make yourself an operator, which is a player who may use every command. Use your own player name:

```none
op YourName
```

3. In the game, press `T` and type:

```none
/iris create name=coast type=pine-coast seed=1337
```

| Part | What it means |
|---|---|
| `name=coast` | The name of the world on this server. Small letters, digits, `_` and `-`. You choose it |
| `type=pine-coast` | The pack, by the identifier you gave it in Studio |
| `seed=1337` | Which version of the land you get. The pictures of finished land in this course show the land of `1337` |

After a few seconds the console says:

```none
Successfully created your world!
World coast | ready in 7 seconds
```

Iris takes you into the world. You stand in Pine Coast.

4. To come back later, use:

```none
/iris tp coast
```

`/iris worlds` lists the Iris worlds of the server. `/iris tp world` takes you to the normal world, which is named `world` unless you have changed it.

### Make the land in advance

Minecraft makes new land while you move, which can stutter. This command makes the whole land of the map below at once:

```none
/iris pregen start radius=512 world=coast center=512,0
```

| Part | What it means |
|---|---|
| `radius=512` | How far the land goes from the middle to each side, in blocks |
| `center=512,0` | The middle, as X and Z |

In the game you see the progress in a bar at the top of the screen. The console ends with a line such as `Pregen finished: generated=4,225 total=4,225 failed=0`. `failed=0` tells you that every chunk came out well. [Pregeneration](/iris/07-pregeneration) explains the other options.

### Look around

This is the land you know from the map in the browser. With the same seed the regions, biomes, coasts and hills lie at the same coordinates. The halls and tunnels below it are the ones from the tab **Caves** of **3D world**, except close to the surface. The rivers, the lakes and every single tree are new to you: the browser only sketched them, and Iris chose their places when it built the world. Everybody who uses your pack with the seed `1337` gets the land you see now.

A fresh server starts you in survival mode, where you walk. To fly, type `/gamemode creative` and press the space bar twice. `/gamemode spectator` also takes you through walls and into the caves, and `/gamemode survival` brings you back.

Press `F3` to see your position. These places are worth a visit:

![The finished land from above with eight numbered places](https://media.volmitsoftware.com/iris-assets/studio/course2/course-map.webp)

This is the land of `1337` from above, 1,024 by 1,024 blocks, with north at the top. X `0` and Z `0` lie at the left edge, half way down.

| | Place | X Y Z |
|---|---|---|
| 1 | The fixed lookout, with the chest you filled on its top floor | `568 108 288` |
| 2 | The stone circle | `390 69 394` |
| 3 | A meadow at the sea, with patches of flowers and your sheep | `592 70 -46` |
| 4 | The largest lake of this piece, in the pine forest | `94 76 88` |
| 5 | A lake in the hills, with a river that runs down to the sea | `969 80 116` |
| 6 | A scattered lookout in the highlands | `938 200 391` |
| 7 | The mouth of a cave, high in a mountainside | `858 133 72` |
| 8 | The way into a crypt | `/iris goto structure old-crypt` takes you to the nearest one |

Type `/tp` and the three numbers to go there at once, for example `/tp 568 108 288`. That `108` is the top floor of the lookout. The `102` you typed in Studio is the middle of the tower. Dive into the sea north of this lookout to see your kelp. The foxes of your spawner come after sunset, and `/time set night` brings the night.

### Play alone, without a server

Iris also comes as a mod. A mod changes the game itself and needs a loader, which is a small program that starts Minecraft together with its mods. There are three: Fabric, Forge and NeoForge. If you have none, take Fabric.

Your game folder is `%appdata%\.minecraft` on Windows and `~/Library/Application Support/minecraft` on a Mac.

1. Run the [Fabric installer](https://fabricmc.net/use/installer/) and choose Minecraft 26.4.1. The Minecraft launcher then offers one more version with `fabric` in its name.
2. Download the Iris mod from the [Iris releases](https://github.com/VolmitSoftware/Iris/releases). Its name contains the loader and the game version, for example `Iris v5.0.0 [Fabric] 26.4.1+0.20.1.jar`. Put it into the folder `mods` in your game folder. Make this folder if it is not there.
3. Start the Fabric version once and close the game again.
4. Move the extracted folder `pine-coast` into `config/irisworldgen/packs` in your game folder. Start the game.
5. Choose **Singleplayer**, **Create New World** and open the tab **World**. Click **World Type** until it shows the name of your pack with `IRIS:` in front. Type the seed and create the world.

With the mod, leave out `name=`, `type=` and `seed=`. To add the dimension to a world you already play, type `/iris create coast pine-coast 1337` and go there with `/iris tp irisworldgen:coast`.

## Part 2: Improve it

You will see things that you want to change: too many ferns, a hill that is too steep, a lookout that is too rare. The way back is always the same:

1. Change it in Studio and look at it there.
2. Save the ZIP again.
3. Stop the server with `stop`. Delete the old folder `plugins/Iris/packs/pine-coast` and put the new one in its place.
4. Start the server and run `iris pack validate pack=pine-coast` again.

Your world `coast` does not change yet. Iris gave it a copy of the pack when you created it, so that a half-finished edit can never tear a world apart. You decide how the change gets into a world.

### Try it in a fresh world

This is the best way while you are still designing. Every part of the land uses the changed pack.

```none
/iris create name=coast-2 type=pine-coast seed=1337
```

To throw the first world away, use the command below. It deletes the files of that world, and there is no undo.

```none
/iris remove coast
```

You do not have to leave the world first. Iris takes everybody in it to the normal world of the server.

### Bring it into the world you already have

Use this when people have built something you want to keep.

1. Stop the server and copy the whole server folder to a safe place. Start it again.
2. Run this command. Iris prepares the world and then stops the server:

```none
/iris pack update-world world=coast pack=pine-coast confirm=true
```

```none
Staged pine-coast v1 for world 'coast'. A clean restart will activate the pack with terrain blending.
```

3. Start the server again with the same command as before. A server with a start script comes back by itself.

| | What happens after the update |
|---|---|
| Land that exists already, because a player was there or `pregen` made it | Stays exactly as it is, with every building and every chest |
| Land that does not exist yet | Uses the changed pack |
| The border between the two | Iris leads the new land up to the old height, so there is no straight wall. A very different landscape can still show a seam |
| Seed, lowest and highest block of the world | Cannot change. Make a fresh world for that |

New trees, plants and structures therefore appear only in land that does not exist yet. Walk on past the old border, or make a fresh world, to see them.

### Work directly on the server

Studio can open the pack on the server and send your changes straight to it, without a ZIP. [Pair a server](/iris/studio/70-connect-server) shows how.

## Next

You have built a whole dimension: land, biomes, water, caves, plants, buildings, animals and loot. The [reference](/iris/studio/40-workspace) explains every tool in detail. Good places to go on are [Water](/iris/studio/60-hydrology) for rivers and [the procedural object editor](/iris/studio/55-object-designer) for your own buildings.
