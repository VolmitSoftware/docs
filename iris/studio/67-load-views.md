---
title: "Iris Studio: Load layers"
description: "Read the map layers Object load, Decorator load and Layer load and find the biome that asks for the most work"
published: true
date: 2026-12-30T00:00:00.000Z
tags: "iris, iris-studio, load, objects, decorators, layers"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Three layers of the [map](/iris/studio/50-maps) color your world by the amount of things you put into each biome. Use them when one part of the world takes longer to appear than the rest, or when you have built several biomes and want to see which one is overloaded.

| Layer | Key | What it looks at |
|---|---|---|
| **Object load** | `F6` | [Objects](/iris/studio/01-concepts#object): trees, rocks, ruins, and [procedural objects](/iris/studio/56-procedural) that Studio builds from settings |
| **Decorator load** | `F7` | [Decorators](/iris/studio/01-concepts#decorator): grass, flowers, mushrooms, single blocks on the ground |
| **Layer load** | `F8` | [Layers](/iris/studio/01-concepts#layer): grass, dirt, stone and whatever lies below |

They read your settings. They do not measure time, so the same color can cost more on one server than on another.

## Read the map

<div class="studio-demo">
<p><strong>From a red spot to the setting</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/load-clip-editor.webm" aria-label="Opening the layer Object load, clicking a red place and opening the biome with the most objects" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Press `M`, then click **Object load** at the end of the tabs above the map.
2. Click a red place. The panel on the right names the biome.
3. Click its row in the panel, or the button with its name at the top right. The biome opens on **Design**.
4. **Vegetation and objects** is on the tab [Geography](/iris/studio/52-geography#the-other-settings-of-a-biome). **Settings** has the same entries under `objects`, `proceduralObjects` and `decorators`.

![The layer Decorator load with numbered places](https://media.volmitsoftware.com/iris-assets/studio/generators/load.webp)

| | Name | What it does |
|---|---|---|
| 1 | The three layers | Switch between them with the keys `F6`, `F7` and `F8` |
| 2 | The map | Each biome has one color for its load. Drag with the middle mouse button to move the map, scroll to zoom |
| 3 | The legend | The biomes on the map and their share of it. The colored squares are the colors of the biomes on the layer **Biomes**. They are *not* the load colors |

### What the colors mean

Studio adds up one number for each biome:

| Layer | The number behind the color |
|---|---|
| **Object load** | `density` × `chance` of every object entry and every procedural object. This is about the number of tries per chunk |
| **Decorator load** | `chance` of every decorator. A plant that grows several blocks tall counts with its `stackMax` |
| **Layer load** | The number of layers |

For example, a biome with two object entries, one with `density` 3 and `chance` 0.4 and one with `density` 1 and `chance` 0.05, has 1.2 + 0.05 = 1.25 tries per chunk.

The color compares this number with the heaviest biome of your dimension:

| Color | Share of the heaviest biome |
|---|---|
| Dark gray | Nothing, or almost nothing |
| Green | About a third |
| Orange | About two thirds |
| Red | The heaviest biome, or close to it |

Colors in between are mixed, so an olive place lies between green and orange. The heaviest biome is always red, also in a small and fast pack. Green means *much less than the heaviest one*, not *little*.

The same piece of land in all three layers:

| **Object load** | **Decorator load** | **Layer load** |
|---|---|---|
| ![A large gray area in the middle, mostly yellow and green land around it, and two small red forests at its right edge](https://media.volmitsoftware.com/iris-assets/studio/generators/load-object.webp) | ![The same place with the gray area in the middle, dark green land around it and several red areas near the edges](https://media.volmitsoftware.com/iris-assets/studio/generators/load-decorator.webp) | ![The same place with a large green area in the middle and orange, red and light green land around it](https://media.volmitsoftware.com/iris-assets/studio/generators/load-layer.webp) |

The number does not know how large an object is. A meadow with ten bushes per chunk is redder than a forest with two giant trees. So read the red color as *look here*, and then look at the entries of the biome.

### Colors with the desktop app

When Iris itself draws the map, after a click on **Exact map** in the [desktop app](/iris/studio/73-desktop-app), each layer has one hue: yellow-green for objects, green for decorators and blue for layers. White stands for nothing, a pale color for a small share and the full color for the heaviest biome.

## What the numbers do to a server

Iris does this work once, when a piece of the world is made. Land that exists already does not get slower. Players notice it when they walk or fly into land where nobody has been: chunks appear later, and with many players at once the server falls behind. [Pregeneration](/iris/studio/65-pregeneration) moves this work to a time when nobody waits for it.

| Layer | What Iris does for each entry | What makes it more work |
|---|---|---|
| **Object load** | For each try it searches a place, turns the object and writes each of its blocks | More tries, and larger objects. A tree of 2000 blocks is 2000 blocks to write, a bush is ten |
| **Decorator load** | It rolls once for each column of blocks. A chunk has 256 columns | More entries. Each one is another 256 rolls per chunk, also if its chance is small |
| **Layer load** | It goes through the layers in each column and chooses a block for each position | More layers, and thicker ones |

The three layers leave out [caves](/iris/studio/62-cave-explorer), [rivers and lakes](/iris/studio/60-hydrology), [structures](/iris/studio/63-structures) and [noise](/iris/studio/58-noise). These cost time too.

Afterwards, plants and trees also cost a little on each player's computer, because there is more to draw.

## Lower a high number

### Object load

Open the biome and go to its `objects`. [Objects](/iris/studio/54-objects) explains how entries are made.

| Setting | What it does | What changes in the world |
|---|---|---|
| `chance` | How likely a chunk gets this entry, from 0 to 1 | Half the number is half as many. The rest of the forest stays the same |
| `density` | How many are tried in a chunk that passed the chance | 1 in place of 4 leaves a thin forest. Lower `density` before `chance` if the trees stand too close, and `chance` if they stand everywhere |
| `place` | The objects of this entry | Put all sizes of one tree into *one* entry. Ten entries with one tree each ask for ten times as many tries |
| The object | Its size | A tree with a hollow trunk or fewer leaves has fewer blocks |

### Decorator load

Go to `decorators` in the biome.

| Setting | What it does | What changes in the world |
|---|---|---|
| `chance` | The share of the ground that gets this plant | 0.1 is one column in ten. Above 0.5 the ground is covered |
| `palette` | The blocks of this entry | Several flowers can share one entry. Iris then rolls once for all of them. The color does not show this: one entry with `chance` 0.3 counts as much as three with 0.1. Flowers that should grow in different spots need entries of their own |
| `stackMax` | The greatest height, for sugar cane, bamboo or kelp | Fewer blocks, and a smaller number on this layer |

Here is a forest (1) with twelve plants, a steppe (2) with five and a meadow (3) with two. On the right each plant of the forest has a fifth of the chance:

| Each plant with `chance` 0.05 | Each plant with `chance` 0.01 |
|---|---|
| ![The forest is red, the steppe is green and the meadow is dark green](https://media.volmitsoftware.com/iris-assets/studio/generators/load-before.webp) | ![The forest is olive, the steppe is red and the meadow is green](https://media.volmitsoftware.com/iris-assets/studio/generators/load-after.webp) |

Now the steppe is the heaviest biome, so it is the red one. Its plants are the same as before.

### Layer load

Go to `layers` in the biome. Put blocks that mix with each other into the `palette` of one layer, and use a second layer only for something that lies *below*. [Materials](/iris/studio/53-palettes) shows how to mix blocks.
