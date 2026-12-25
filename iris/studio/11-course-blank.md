---
title: "Course 1: A Blank Project"
description: "Start the Pine Coast course: name a dimension, choose its height and look at the four files it begins with"
published: true
date: 2026-12-24T23:45:00.000Z
tags: "iris, iris-studio, course, beginner, project"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

In this course you build a Minecraft dimension from nothing and learn what every part of it does. It is called **Pine Coast**: a cool northern coast with pine forest, a meadow, rocky highlands, a beach, a river, lakes and mossy caves. After the land lessons it looks like this:

![Pine Coast after lesson 6: forest, meadow, highlands and a bay with a beach](https://media.volmitsoftware.com/iris-assets/studio/course/hero.webp)

You need a browser, and for the last lesson a Minecraft server with Iris. You do not need to know anything about world generation. If you have never opened Studio, do [Your first dimension](/iris/studio/10-first-dimension) first. It takes five minutes.

## The lessons

| | Lesson | What Pine Coast gets |
|---|---|---|
| 1 | A blank project (this page) | A name, a height and flat grass |
| 2 | [Terrain](/iris/studio/12-course-terrain) | Hills and valleys with water in them |
| 3 | [Biomes](/iris/studio/13-course-biomes) | Pine forest, meadow, highlands, beach and sea |
| 4 | [Materials](/iris/studio/14-course-materials) | Forest floor, sand, bare cliffs, rock and ores |
| 5 | [Water](/iris/studio/15-course-water) | A river, streams, lakes and ponds |
| 6 | [Caves](/iris/studio/16-course-caves) | Halls and passages with moss and water |
| 7 | [Plants and trees](/iris/studio/17-course-plants) | Pines, ferns, flowers and boulders |
| 8 | [Structures](/iris/studio/18-course-structures) | Buildings |
| 9 | [Creatures and loot](/iris/studio/19-course-creatures) | Animals, monsters and chests |
| 10 | [Check your pack](/iris/studio/20-course-check) | A list of problems, solved |
| 11 | [Play](/iris/studio/21-course-play) | A first walk in Minecraft |

Each lesson ends with a check, so you know that everything worked before you go on. You can stop after any lesson and come back another day.

## At the end of this lesson

You have a project with a name of its own. The land is a flat plain of grass, because you have not told Iris anything about the ground yet.

![A flat square of grass on gray rock](https://media.volmitsoftware.com/iris-assets/studio/course/blank-done.webp)

## The words you need

- **Dimension**: a whole Minecraft world with its own land, sky and rules, like the Overworld or the Nether.
- **Pack**: the folder with all files that describe your dimension. Studio writes these files and Iris reads them.
- **Iris**: the plugin or mod on the server that builds the world from your pack.
- **Y**: the height of a block in Minecraft. The sea of the normal world is at Y 63.

[The words](/iris/studio/01-concepts) explains every other word you meet.

## Create the project

<div class="studio-demo">
<p><strong>A project from nothing</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/blank-editor.webm" aria-label="Opening Create dimension, naming it Pine Coast, choosing Blank, looking at the world settings and creating the project" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Create dimension** on the start page. The design steps open. **Cancel** on the left throws the whole design away.
2. Type `Pine Coast` in **Dimension name**. Studio makes the identifier `pine-coast` from it.
3. Type `Pine forest on a cold coast` in **Description**. Put your name in **Author** if you like.
4. Click **Foundation** on the left and then **Blank**. The preview shows flat grass without hills or trees.
5. Click **World settings** and look at the numbers. Leave them as they are.
6. Click **Review**. It counts five files: the four of the next part, and a `README.txt` with your description. Click **Create project**.

![The Project step with three numbered places](https://media.volmitsoftware.com/iris-assets/studio/course/project.webp)

| | Name | What it does | Starts with | Good to know |
|---|---|---|---|---|
| 1 | **Dimension name** | The name for people | Empty | At least two characters. You can change it at any time |
| 2 | **Author** | Who made the pack | Empty | Goes into the file `README.txt` for people who open your pack. Iris does not read it |
| 3 | **Description** | What the pack is | Empty | Goes into `README.txt` too |

The identifier is the name for files, commands and servers. It has only small letters, digits, hyphens and underscores. A server remembers a world together with its identifier, so do not change it once you play.

To change both names before that, open **Pack** and click **Dimension**. Click **Manage resource**, the three dots at the top right, type another **Name** and click **Rename**. The identifier follows the name.

### Why Blank

A foundation is the landscape a project starts with. The other foundations bring regions, trees, rivers and caves with them. That is a quick way to a finished world, and it is hard to see which file does what. **Blank** has one region and one biome and nothing else, so everything that appears later is something you made.

### The height of the world

![World settings with three numbered places](https://media.volmitsoftware.com/iris-assets/studio/course/world.webp)

| | Name | What it does | Starts with | Another value |
|---|---|---|---|---|
| 1 | **Floor** | The lowest block of the world | `-64` | `-128` gives 64 more blocks for deep caves |
| 2 | **Ceiling** | Where the world ends at the top. The highest block lies one below it | `320` | `512` gives room for much higher mountains |
| 3 | **Sea level** | The height of the water | `63` | The land counts its height from here, so sea and land move together |

**Floor** and **Ceiling** go in steps of 16.

Pine Coast keeps all three numbers. Its highest peak will reach about Y 200, far below the ceiling, and its caves fit between the floor and the sea.

> Decide the height before you create a world on a server. The files can change later, but a world that exists keeps the height it was made with, and you would have to create it again. In the workspace you find the numbers under **Pack → Dimension**, on the tab **Design**, as **Build limits**.
{.is-warning}

## The four files

Your whole dimension is four small files. In this clip you see each of them.

<div class="studio-demo">
<p><strong>What a blank project is made of</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/files-editor.webm" aria-label="Opening Pack and clicking the dimension, the region, the biome and the terrain shape" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Pack** at the top left. The list shows the kinds of things a pack can have, and how many of each yours has.
2. Click **Dimension**. It holds what is true everywhere, and it names the regions.
3. Click **Regions** and then **Starter**. It names the biomes that may grow there. The arrow **Back to Pack** at the top returns to the kinds.
4. Click **Biomes** and then **Starter Plains**. It says what the ground is made of and how high it is. **1 entry** is a closed list. Click `generators` and then **Item 1** to see the two heights, `96` and `96`.
5. Click **Terrain shapes** and then **Flat**. It is the shape of the ground.

![The Pack side with four numbered kinds](https://media.volmitsoftware.com/iris-assets/studio/course/files.webp)

| | In Pack | File in the ZIP | What it says |
|---|---|---|---|
| 1 | **Dimension** | `dimensions/pine-coast.json` | "My only region is `starter`" |
| 2 | **Regions → Starter**, a large area with a list of biomes | `regions/starter.json` | "Land, sea and shore are all the biome `starter`" |
| 3 | **Biomes → Starter Plains**, one kind of landscape | `biomes/starter.json` | "One layer of grass, 96 blocks above the sea" |
| 4 | **Terrain shapes → Flat**, the pattern of high and low ground, also called a generator | `generators/flat.json` | "The same height everywhere" |

The words in the third column are the file names, which Iris calls keys. Studio shows you the names and takes care of the keys.

You only look around here. If you change something by accident, press `Ctrl` + `Z` (`Command` + `Z` on a Mac) or click **Undo** at the top right.

The files form a chain. The dimension names the region, the region names the biome, and the biome names the terrain shape. A file that no other file names is never used. The tab **Uses** of every entry shows its part of the chain. Remember this chain: when something does not show up in your world, the reason is nearly always a missing link in it.

You will hardly ever edit these files as text. The tab **Design** has a picture and controls for everything in this course, and **Views** shows you the result.

## Stop and come back

<div class="studio-demo">
<p><strong>Close the project and open it again</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/back-editor.webm" aria-label="Clicking Projects and opening pine-coast from the list of recent projects" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Look at the bottom right. **Draft saved** means that your last change is stored. Studio saves by itself after every change.
2. Click **Projects**, the folder at the top left. The start page opens.
3. Click `pine-coast` under **Recent projects**. You are back where you stopped.

Projects live in this browser on this computer. Save a ZIP at the end of every lesson, as you did in [Your first dimension](/iris/studio/10-first-dimension#save-your-dimension). Your browser always saves it as `pine-coast.zip`. Rename the file on your computer, for example to `pine-coast-1.zip`, so that you know which lesson it belongs to. The ZIP is also your way back if a later lesson goes wrong: **Open ZIP** on the start page opens it as a separate project.

## Check your work

- **Pack** shows **Dimension**, **Regions**, **Biomes** and **Terrain shapes** with one entry in each list. **Water** is there too. It stays empty until [lesson 5](/iris/studio/15-course-water).
- **3D world** in **Views** shows a flat green square.
- There is no warning sign at the top right, beside the magnifying glass. When Studio finds a mistake in your files, a triangle or an octagon appears there. It is called **Project issues**, and a click on it lists what is wrong and where.
- Click **Overview**, the four rectangles beside the clock at the top. Under **Project health** it says **Local reference checks passed.** Click **Design observations (1)** below it. A window says that **Starter Plains** has no vegetation. That is right: nothing grows here until [lesson 7](/iris/studio/17-course-plants).

## Next

Flat grass is a good place to learn how land gets its shape. Go on with [terrain](/iris/studio/12-course-terrain).
