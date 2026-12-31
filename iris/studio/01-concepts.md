---
title: "Iris Studio: The words"
description: "Dimension, region, biome, generator, palette, seed and every other word in Studio, explained with pictures"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, glossary, beginner"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

This page explains the words you meet in Studio. You do not have to learn them first. The other pages link here when a word comes up.

## How the parts fit together

A dimension is divided into regions. A region is divided into biomes. A biome says how the ground rises, what it is made of and what stands on it.

![A dimension map with colored regions, one of its regions, one biome of that region, and the generator, layers and object of the biome](https://media.volmitsoftware.com/iris-assets/studio/learn/nest.webp)

| Part | How many | Decides |
|---|---|---|
| [Dimension](#dimension) | One | Height of the world, sea level, share of land and sea, list of regions |
| [Region](#region) | A few | Which biomes can appear in this part of the world |
| [Biome](#biome) | Many | Shape, blocks, plants, objects and creatures of one landscape |
| [Generator](#generator) | One or more per biome | Where the ground goes up and down |
| [Layers](#layer) | One or more per biome | Which blocks lie on top and which below |
| [Objects](#object) and [decorators](#decorator) | As many as you like | What stands on the ground |

A part that nothing refers to is not built. A biome file, for example, only shows up in the world after a region lists it.

## The world and its parts

### Dimension

A dimension is a whole Minecraft world with its own land, sky and rules. The Overworld, the Nether and the End are dimensions. A project in Studio begins with one dimension, and everything else in the project belongs to it.

It sets what is true everywhere: the [world height](#world-height), the [sea level](#sea-level), how much of the map is land and which [regions](#region) exist. In Studio: the steps **World settings** and **Geography**, later **Dimension** in the [tree](/iris/studio/03-screen-tour#the-tree). In Iris: [Dimensions](/iris/11-dimensions).

### Region

A region is a large area with a character of its own, for example a wet lowland or a range of high mountains. It is a list of the [biomes](#biome) that may appear inside it: some for land, some for the sea, some for the shore and some for caves.

![The same piece of the map with five regions and with the biomes inside them](https://media.volmitsoftware.com/iris-assets/studio/learn/region-biome.webp)

The blue, teal and purple bands in the right picture are water, which Studio draws over the biomes. The map layer **Rivers** (`4`) lists what each of these colors means.

Regions are why a desert does not start in the middle of a snow field. Biomes that belong together sit in the same region. In Studio: the step **Regions**, later **Regions** in the tree, and **Map** with the layer **Regions** (`2`). In Iris: [Regions](/iris/12-regions).

> Minecraft also uses the word region for the files it saves the world in. Those are [region files](#region-file), 512 by 512 blocks each, and they have nothing to do with the regions you design.
{.is-info}

### Biome

A biome is one landscape: a meadow, a pine forest, a beach. Most of your work happens in biomes, because a biome holds the shape of the ground, its [layers](#layer), its plants and [objects](#object) and the [creatures](#spawner) that live there.

![A 512 by 512 block sample of the Golden Poplar Grove biome, full of yellow trees on low hills](https://media.volmitsoftware.com/iris-assets/studio/learn/biome.webp)

A biome file does not say what kind of biome it is. The list in the region that names it gives it a role:

| Role | List in the region | Where it appears |
|---|---|---|
| Land biome | `landBiomes` | Ground above the shore |
| Shore biome | `shoreBiomes` | The strip between land and water |
| Sea biome | `seaBiomes` | Ground below sea level |
| Cave biome | `caveBiomes` | Walls, floors and ceilings of caves |

Rivers and lakes run through these biomes and bring their own beds and banks. [Water](/iris/studio/35-wizard-water) covers them.

In Studio: the step **Biomes**, later **Biomes** in the tree, and **Map** with the layer **Biomes** (`1`). In Iris: [Biomes](/iris/13-biomes).

### Rarity and weight

Lists in a pack use one of two numbers to say how often an entry is picked. **Rarity** counts down: an entry with rarity 2 appears half as often as one with rarity 1. **Weight** counts up: an entry with weight 3 appears three times as often as one with weight 1.

### Seed

The seed is a number that decides which version of your dimension you get. The design stays the same, and every hill, coast and tree moves to another place. The same design with the same seed always gives the same world.

![The same dimension and the same place with seed 1337 and with seed 42](https://media.volmitsoftware.com/iris-assets/studio/learn/seed.webp)

Studio starts with `1337`. Try other seeds while you design: a good design looks right with any of them. In Studio: **World seed** in the steps, **Seed** in the 3D world and **Position** on the maps. A single generator has a seed too, which moves its hills and leaves the rest alone.

## The shape of the ground

### Generator

A generator sets the shape of the ground. It gives every place on the map a number, usually between 0 and 1. The biome turns that number into a height: 0 becomes the lowest ground you ask for, 1 the highest.

Two biomes can share one generator. A plain may use it between 3 and 10 blocks above the sea and a mountain between 40 and 150. In Studio: **Terrain shapes** in the tree, which shows each one as a picture. In the step **Geography**, **Low offset** and **High offset** set the two heights of the first biome, as long as the design has no ready-made regions. In Iris: [Generators and noise](/iris/14-generators-noise).

### Noise

Noise is a pattern that looks random and still has soft shapes, like clouds. Iris uses it wherever something in the world should vary: hills, the edges of biomes, patches of flowers, streaks in the rock.

![A gray noise picture and the same noise as raised land](https://media.volmitsoftware.com/iris-assets/studio/learn/noise.webp)

The style of the noise sets the look. Some are smooth, some are sharp, some make cells or streaks. The zoom sets the size: a higher zoom stretches the pattern, so hills get wider. **Octaves** set how much fine detail lies on top. **Noise styles** in the tree (`N`) opens the [Noise atlas](/iris/studio/68-noise-atlas), which shows all of them side by side.

### Interpolator

An interpolator blends the heights where two biomes meet. Without it a meadow would end at a cliff wherever a mountain biome begins. A bigger horizontal scale makes the slope between them longer. It belongs to the generator.

### Sea level

The sea level is the height of the water surface, `63` at the start. The file calls it `fluidHeight`, because it does not have to be water. Volcanic, for example, uses lava.

Heights of biomes count from the sea level. An offset of 10 means 10 blocks above the sea, and -20 means 20 blocks below it. When you raise the sea level, the land rises with it. For more sea and less land, lower **Land chance** or give your biomes lower offsets.

### World height

The world height is the space between the lowest and the highest block, the floor and the ceiling. A dimension starts with a floor at Y -64 and a ceiling at 320.

![A cut through a dimension with the floor, sea level, lowest and highest land and the ceiling](https://media.volmitsoftware.com/iris-assets/studio/learn/height.webp)

Both numbers are multiples of 16, and the ceiling itself is the first height that does not count: with 320 the top block is at Y 319. Tall mountains need a high ceiling, deep caves a low floor. Set this before you create a world, because an existing world keeps its height. In Studio: the step **World settings**.

### Cave

Caves are openings that Iris cuts out of the finished ground. A cave design sets their shape, and [cave biomes](#biome) cover their walls and floors. In Studio: the step **Underground**, later **Caves** in the tree (`C`), where you also look inside. In Iris: [Caves](/iris/15-caves-carving).

![A piece of land cut open. Below the lakes and forests, the rock is full of cave openings, with lava at the bottom](https://media.volmitsoftware.com/iris-assets/studio/learn/inside.webp)

### Hydrology

Hydrology is the word for everything that is water inside the land: rivers, lakes, ponds, springs and the coast they run into. In Studio: the step **Water** and later **Water** in the tree. The map layer **Rivers** (`4`) shows the result.

## The blocks

### Block state

Many blocks have details beside their name. A log lies or stands, a stair faces north or east, a plant can be under water. Each of these details is a state. Studio shows them next to the block when you choose it.

### Palette

A palette is a list of blocks to choose from. Every place in the world takes one of them. A palette with grass only is even, and one with grass, moss and coarse dirt looks natural. The [weight](#rarity-and-weight) sets how often each block comes up, and [noise](#noise) decides whether they mix like salt and pepper or lie in patches.

### Layer

A layer is a palette with a thickness. Layers are stacked from the surface down, for example one block of grass, then two of dirt, then one to three of dirt and coarse dirt. Below the last layer comes the rock of the dimension.

![The Materials editor with the ground of a biome, its list of layers and the blocks of the chosen layer](https://media.volmitsoftware.com/iris-assets/studio/learn/layers.webp)

| | Name | What it shows |
|---|---|---|
| 1 | The ground | A small piece of the biome with all its layers |
| 2 | **Surface** | The layers, from the top down, with their thickness |
| 3 | **Blocks** | The palette of the layer you clicked |

In Studio: the step **Materials**, later the page of a biome with **Design → Materials**. In Iris: [Surfaces](/iris/16-surfaces-decorators-deposits).

### Deposit

A deposit is a small pocket of another block in the rock, such as ore, gravel or granite. You choose the block, the size, how many there are and between which heights they lie. In Studio: the step **Materials**.

## What stands on the ground

### Decorator

A decorator scatters single blocks and small plants over the ground: grass, flowers, mushrooms, cactus. Its chance sets how much of the ground they cover. A decorator belongs to a biome. In Studio: `decorators` in the settings of a biome.

### Object

An object is a model made of blocks that Iris places as a whole: a tree, a rock, a tent, a house. Biomes and regions say which objects appear, how often and on which ground.

![The same land without and with plants and objects](https://media.volmitsoftware.com/iris-assets/studio/learn/plants.webp)

There are two kinds. A saved object is a fixed copy of a build, in a file that ends in `.iob`. A procedural object is a set of rules, and every tree made from it looks a little different. In Studio: **Trees**, **Plants and rocks** and **Objects** (`O`) in the tree. Each list has both kinds. In Iris: [Objects](/iris/19-objects) and [Object placement](/iris/20-object-placement).

### Structure

A structure is made of several objects that belong together: a village, a castle, a crypt. Its file says which buildings it has, how many of each and what lies between them, such as roads, walls or corridors. Iris makes a plan from these rules for every place, so no two villages are the same.

![The eight models that Studio's hamlet is made of: well, cottage, farmhouse, barn, animal pen, windmill, village bell and street lamp](https://media.volmitsoftware.com/iris-assets/studio/learn/hamlet.webp)

In Studio: the step **Structures**, later **Towns**, **Castles**, **Dungeons** and **Structures** (`J`) in the tree. In Iris: [Structures](/iris/18-structures-overview).

## Creatures and treasure

### Entity

Entity is Minecraft's word for everything that moves, and in Studio it means a mob. The entity file sets the kind of mob, its name, its health, what it wears and what it drops.

### Spawner

A spawner says where and when mobs appear and how many. It can put animals into the land once, when the land is made, and it can keep adding mobs while players are around, for example only at night. A dimension, a region or a biome lists the spawners that work in it.

![The first animals of a spawner: a cow, a sheep and a pig, each with its smallest and largest number and how often it is picked](https://media.volmitsoftware.com/iris-assets/studio/learn/spawner.webp)

This is not the spawner block with the small spinning mob in its cage. In Studio: **Spawns** in the tree for the rules and **Creatures** for the mobs. In Iris: [Entities and spawners](/iris/23b-entities-spawners).

### Loot table

A loot table is a list of items with chances. Chests in your buildings are filled from it, and it can also decide what a mob or a block drops. You set how many entries are taken at least and at most. In Studio: **Loot** in the tree. In Iris: [Loot](/iris/23-loot).

### Marker

A marker is a named spot inside an object, for example next to the bed of a house. It points to a [spawner](#spawner), so the villager appears in the house and not on the roof. In Studio: **Markers** in the tree. In Iris: [Markers](/iris/23c-markers).

## Where things are

### Block coordinates

Three numbers describe a place in Minecraft, and one step of each is one block. **X** counts from west to east, **Z** from north to south and **Y** from bottom to top. The middle of the world is X 0, Z 0. On the maps in Studio north is at the top.

### Chunk

A chunk is a column of the world, 16 by 16 blocks wide and as high as the world. Minecraft and Iris build and load the world chunk by chunk.

### Region file

Minecraft saves 32 by 32 chunks in one file. That is a square of 512 by 512 blocks, and it is also the piece of land that Studio shows in 3D. Its name says where it lies: `r.0.0` begins at X 0, Z 0 and ends at X 511, Z 511. One step to the east is `r.1.0`, one step to the south `r.0.1`. West and north of the middle the numbers are negative.

In a world of the End, Studio shows squares that lie half a square further north and west. The one in the middle goes from X -256, Z -256 to X 255, Z 255, so the whole main island is in it.

![Nine region files on a map. The one in the middle, r.0.0, is divided into its 1024 chunks](https://media.volmitsoftware.com/iris-assets/studio/learn/files.webp)

In the 3D world you type these numbers behind **Region**, in **X** and **Z**. The file itself ends in `.mca`, as in `r.0.0.mca`.

### Pregeneration

Iris normally makes a chunk when the first player comes near it. Pregeneration makes a whole area ahead of time, so nobody has to wait for the land. In Studio: **Iris checks** in the tree (`F9`) tries it with a small area, in the [desktop app](/iris/studio/65-pregeneration). In Iris: [Pregeneration](/iris/07-pregeneration).

## Files and projects

### Pack

A pack is the folder with all files of a dimension. The folder has the name of the dimension, and inside there is one folder for each kind of file: `dimensions`, `regions`, `biomes`, `objects` and so on. Studio writes the files and Iris reads them. In Studio: the tree of the workspace, which sorts the files by what they are and shows their names. In Iris: [Pack layout](/iris/05-concepts-pack-layout).

### Resource

A resource is one file of a pack, for example one biome or one loot table. Most are text files that end in `.json`, with one setting per line. Objects are `.iob` files and image maps are pictures.

### Key

The key is the name that other files use for a resource. It is the path inside the folder, without the ending. The file `biomes/temperate/meadows.json` has the key `temperate/meadows`. Studio shows you names instead: that biome is called **Meadows**. You see the key only in **Source** and in the exported pack. When you rename something in Studio, the key and every place that uses it change too.

### Shared setting

A shared setting is a part of a file that is kept on its own so that several files can share it, for example one flower mix for five forests. You change it once and all of them change. In Studio: **Shared settings** in the tree. In Iris they are called [snippets](/iris/24-pack-mods-snippets) and live in the folder `snippet`.

### Template

A template is a finished design that you copy as a beginning. Studio has thirteen of them for a whole dimension, and more for trees, towns and other things, and you can save your own. The design steps call the one for the dimension **Foundation**. When you make a new thing, the templates for it are under **Start with**.

### Draft

A draft is your project as Studio keeps it on your computer. Studio saves it by itself after every change, and the bottom bar shows **Draft saved**. A draft is not on your server and nobody else can see it.

### ZIP

A ZIP is one file with the whole pack inside. You use it as a backup, to move a project to another computer and to bring the pack to a server. In Studio: **Export** in the tree, then **Save ZIP**.

### Sketch

In the browser, Studio works out the land with the same code as Iris. Regions, biomes, coasts and the height of the ground lie where the finished world has them. The caves have the shape that Iris gives them, except close to the surface. What stands on the ground and flows over it is a sketch: rivers, trees and plants have the right kind, size and number, but other places. The line below the 3D picture then says **Estimate**. The [desktop app](/iris/studio/73-desktop-app) contains Iris itself and shows the finished land. [What a sketch leaves out](/iris/studio/51-world-3d#what-a-sketch-leaves-out) has the details.

### Schema version

The schema is the list of all settings that Iris knows, with their limits and starting values. Studio uses it to offer the right fields and to warn you about a setting that Iris does not have.

Each version of Studio carries the list of the Iris version with the same number. The start page shows it at the bottom left:

![Iris Studio 5.0.0 / Minecraft 26.4.1](https://media.volmitsoftware.com/iris-assets/studio/learn/version.webp)

Use the same version of Iris on your server. A dimension file also has a setting named `version`. That one is a number of your own, and it starts at 1.
