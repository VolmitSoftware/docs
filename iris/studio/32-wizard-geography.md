---
title: "Iris Studio: Geography"
description: "Height of the land, size of land and sea, and the seeds, with pictures of what every value does"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, iris-studio, reference, design steps, terrain"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

**Geography** is the fourth of the [design steps](/iris/studio/30-wizard-project). It decides how high the land is, how wide its hills are and how much of the world is sea. Come here when the land is too flat, too steep, too wet or too dry.

![Geography with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard/geography.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Terrain scale** | How wide hills, continents and oceans are |
| 2 | **Land chance** | How much of the world is land |
| 3 | **Generator seed** | Which hills you get from the same settings |
| 4 | **World seed** | Which world the picture shows |
| 5 | The map | The height of the land from above. Blue is everything up to the sea level, darker where it is deeper. Green is low land, brown and white are high. A river that lies above the sea is a narrow green groove |
| 6 | The heights | The lowest, highest and average height on the map, and how much of it lies in each band |

[The picture on the right](/iris/studio/30-wizard-project#the-picture-on-the-right) explains how to move and measure the map, and how to turn the land in **3D**.

## The height of the land

Two more fields appear when no ready-made region is chosen. That is so in **Blank**, and in every other foundation after **Clear regions** in the step [Regions](/iris/studio/33-wizard-regions-biomes).

![Geography with the two fields for the height of the land](https://media.volmitsoftware.com/iris-assets/studio/wizard/offsets.webp =480x)

| | Name | What it does |
|---|---|---|
| 1 | **Low offset** | How far the lowest land lies above the sea |
| 2 | **High offset** | How far the highest land lies above the sea |

Ready-made regions bring mountains and valleys of their own. While one is chosen the fields are hidden, and the starter biome has the heights of its foundation. [The foundations](/iris/studio/30-wizard-project#the-foundations) lists them. The starter biome of **Blank** then lies 3 to 32 blocks above the sea.

**End** never has these two fields, and no **Land chance** either. Its islands have [settings of their own](#starter-islands-in-end).

## Try it

This film uses **Rolling hills** without its ready-made regions and without rivers, so that you see only the land you are changing.

<div class="studio-demo">
<p><strong>From gentle hills to mountains with lakes</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard/geography-clip-editor.webm" aria-label="Raising the high offset, widening the terrain, lowering the low offset below zero and changing the generator seed while the 3D land follows" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Choose **Rolling hills** in **Foundation**. Open **Regions** and click **Clear regions**. Open **Water** and turn **Rivers, ponds and lakes** off.
2. Open **Geography** and click **3D**. **Low offset** and **High offset** stand at the top. The hills reach from 3 to 32 blocks above the sea.
3. Type `110` in **High offset**. The hills become mountains.
4. Type `3` in **Terrain scale**. The mountains get wide and calm.
5. Type `-40` in **Low offset**. The valleys sink below the sea and fill with water.
6. Type `42` in **Generator seed**. You get other mountains with the same settings.

## All settings

| Name on screen | What it does | Starts with | When you raise it | When you lower it | Where it is stored |
|---|---|---|---|---|---|
| **Low offset** | The height of the valleys, in blocks above the sea | From the foundation: 3 in **Rolling hills**, 96 in **Blank** | Valleys come up. The land gets flatter if **High offset** stays | Valleys sink. Below 0 they are under water | `generators[0].min` in `biomes/starter.json` |
| **High offset** | The height of the hilltops, in blocks above the sea | From the foundation: 32 in **Rolling hills**, 96 in **Blank** | Higher and steeper hills | Flatter land. Below 0 all of it is under water | `generators[0].max` in `biomes/starter.json` |
| **Terrain scale** | Stretches the land sideways | 1. **Continental** 2.6, **Fantasy** 1.6, **Tropical** 0.81, **Archipelago** 0.48 | Wider hills with softer slopes, bigger continents and oceans | Narrow, steep hills, many small islands and seas | `continentZoom` in the dimension, six times your number (left out for a **Blank** without coast, biomes or regions), and `zoom` in `generators/terrain.json` |
| **Land chance** | The share of land, from 0 to 1 | From the foundation: 0.68 in **Rolling hills**, 0.31 in **Archipelago**, 1 in **Skylands** | More land. At 1 there is no ocean | More ocean. At 0 there is almost no land | `landChance` in the dimension |
| **Generator seed** | Picks the shape of the hills | 310 | Any other number gives other hills at the same height. The coast stays | | `seed` in `generators/terrain.json` |
| **World seed** | Picks the world that the picture shows | 1337 | Any other number shows another world with your settings | | Not in the pack. The server has a seed of its own |

"The dimension" is the file `dimensions/<identifier>.json`. All its fields are listed under [Dimensions](/iris/studio/settings/dimensions), and those of the hills under [Generators](/iris/studio/settings/generators).

### Limits

| Setting | Allowed values |
|---|---|
| **Low offset**, **High offset** | Whole numbers. **Low offset** must not be above **High offset**. The land has to fit between **Floor** and **Ceiling** |
| **Terrain scale** | 0.01 to 85 |
| **Land chance** | 0 to 1 |
| **Generator seed**, **World seed** | Any whole number |

The yellow sentence **Keep terrain above the floor and below the ceiling.** means that the sea level plus one of the offsets ends outside the world. Change the offsets if you see them, or change the height of the world in [World settings](/iris/studio/31-wizard-world).

> **Generator seed**, and the width of the hills in **Terrain scale**, work on the starter biome and on [biomes of your own](/iris/studio/33-wizard-regions-biomes#your-own-biomes). The hills of ready-made regions keep their shape. If nothing seems to happen on the map, look at a place where the starter region is, or clear the regions for a moment. **Land chance**, and the size of land and sea in **Terrain scale**, work in the whole world.
{.is-info}

## What the settings change

The pictures of each group show the same place from the same side. Only one value is different. In the pictures of hills **Rivers, ponds and lakes** is off, so that no river changes the land.

### High offset

| High offset 32 | High offset 110 |
|---|---|
| ![Gentle hills up to 32 blocks above the sea](https://media.volmitsoftware.com/iris-assets/studio/wizard/high-32.webp) | ![Steep mountains up to 110 blocks above the sea](https://media.volmitsoftware.com/iris-assets/studio/wizard/high-110.webp) |

The hills stand in the same places. They only grow. Trees and structures stand on the slopes, so land that is very steep has fewer good places for buildings.

### Terrain scale

| Terrain scale 1 | Terrain scale 3 |
|---|---|
| ![Many narrow mountains](https://media.volmitsoftware.com/iris-assets/studio/wizard/scale-1.webp) | ![A few wide mountains with soft slopes](https://media.volmitsoftware.com/iris-assets/studio/wizard/scale-3.webp) |

At 3 every hill is three times as wide, and its height stays the same. High mountains usually look better with a scale above 1.

The hills of **Desert**, **Frozen**, **Volcanic**, **Continental** and **Fantasy** keep their width, because these foundations have a shape of their own. There **Terrain scale** changes only the size of land and sea.

### Low offset

| Low offset 3 | Low offset -40 |
|---|---|
| ![Dry valleys between mountains](https://media.volmitsoftware.com/iris-assets/studio/wizard/low-3.webp) | ![The same valleys filled with water](https://media.volmitsoftware.com/iris-assets/studio/wizard/low-minus-40.webp) |

Everything below the sea level fills with the fluid of the ocean. This makes lakes and flooded valleys without a real ocean. Rivers and ponds on the land are a different thing. You set them up in [Water](/iris/studio/35-wizard-water).

### The same number in both offsets

| 3 and 32 | 32 and 32 |
|---|---|
| ![Gentle hills](https://media.volmitsoftware.com/iris-assets/studio/wizard/high-32.webp) | ![A flat plain at one height](https://media.volmitsoftware.com/iris-assets/studio/wizard/flat-32.webp) |

When both offsets are the same the land is completely flat, and **Generator seed** has no effect. **Blank** starts like this, with 96 in both fields. As long as all land of the design has this one height, Studio stores the generator as `generators/flat.json`. With an ocean, or with a biome of your own that has hills, it is `generators/terrain.json`, which makes soft slopes between the heights.

### Generator seed

| Generator seed 310 | Generator seed 42 |
|---|---|
| ![Mountains with seed 310](https://media.volmitsoftware.com/iris-assets/studio/wizard/generator-seed-310.webp) | ![Other mountains with seed 42](https://media.volmitsoftware.com/iris-assets/studio/wizard/generator-seed-42.webp) |

Use it when you like your settings but not the place where a mountain stands.

### Land chance

These maps show **Standard Overworld**, 3072 by 3072 blocks.

| Land chance 0.3 | Land chance 0.68 | Land chance 0.95 |
|---|---|---|
| ![Mostly ocean with some islands](https://media.volmitsoftware.com/iris-assets/studio/wizard/land-30.webp) | ![Land with several seas](https://media.volmitsoftware.com/iris-assets/studio/wizard/land-68.webp) | ![Almost only land](https://media.volmitsoftware.com/iris-assets/studio/wizard/land-95.webp) |

> A region needs biomes for the sea before it can have an ocean. All ready-made regions have them. The starter region gets them from the switch **Dedicated ocean and shore biomes** in [Water](/iris/studio/35-wizard-water). Without it, **Land chance** makes no ocean there.
{.is-warning}

### Terrain scale on the map

| Terrain scale 0.5 | Terrain scale 1 | Terrain scale 3 |
|---|---|---|
| ![Many small seas](https://media.volmitsoftware.com/iris-assets/studio/wizard/continents-05.webp) | ![Seas of a medium size](https://media.volmitsoftware.com/iris-assets/studio/wizard/continents-1.webp) | ![Few and large pieces of land and sea](https://media.volmitsoftware.com/iris-assets/studio/wizard/continents-3.webp) |

**Land chance** decides how much sea there is. **Terrain scale** decides if it is one big ocean or many small ones.

Regions and biomes keep their size when you change **Terrain scale**. A small scale puts several seas into one region, and a large scale puts several regions onto one continent. For real continents use a scale well above 1, or start from **Continental**.

### World seed

| World seed 1337 | World seed 2024 |
|---|---|
| ![A map with seed 1337](https://media.volmitsoftware.com/iris-assets/studio/wizard/world-seed-1337.webp) | ![Another map with seed 2024](https://media.volmitsoftware.com/iris-assets/studio/wizard/world-seed-2024.webp) |

Try a few seeds before you create the project. Good settings look good with every seed. **Water**, **Structures** and **Review** use the same number, and **Create project** hands it to the [3D world](/iris/studio/51-world-3d).

## Floating islands in Skylands

With the foundation **Skylands** the step has three more settings in the group **Floating meadows**.

![The three settings for floating islands](https://media.volmitsoftware.com/iris-assets/studio/wizard/skylands.webp =480x)

| | Name on screen | What it does | Starts with and limits | When you raise it | When you lower it | Where it is stored |
|---|---|---|---|---|---|---|
| 1 | **Minimum island Y** | The lowest height for islands, as a real height in the world | 155. More than 24 blocks above the highest land of the starter biome | Islands start higher | Islands come closer to the ground | `minHeightAboveSurface` |
| 2 | **Maximum island Y** | The highest height for islands | 196. More than 24 blocks below **Ceiling** | Islands spread over more height | Islands lie closer together | `maxHeightAboveSurface` |
| 3 | **Island threshold** | How rare islands are | 0.52, from 0 to 1 | Fewer and smaller islands | More islands. The sky fills up | `footprintThreshold` |

All three are in `floatingChildBiomes` of `biomes/starter.json`, and of the land biomes of the regions you chose. The file holds the same numbers as the step. Both heights are real heights in the world, even though the names of the fields end in `AboveSurface`.

If a value does not fit, the step says **Leave room for islands above the terrain and below the ceiling.** Raise **Ceiling** in [World settings](/iris/studio/31-wizard-world) for more room.

**3D** shows the islands with your numbers, also where you cut the land open. The map **Height** shows the land below them.

| Island threshold 0.4 | Island threshold 0.52 | Island threshold 0.65 |
|---|---|---|
| ![Islands that nearly close the sky](https://media.volmitsoftware.com/iris-assets/studio/wizard/islands-40.webp) | ![Large islands with gaps between them](https://media.volmitsoftware.com/iris-assets/studio/wizard/islands-52.webp) | ![A few small islands](https://media.volmitsoftware.com/iris-assets/studio/wizard/islands-65.webp) |

| Islands from Y 155 to 196 | Islands from Y 250 to 290 |
|---|---|
| ![Islands close above the trees](https://media.volmitsoftware.com/iris-assets/studio/wizard/islands-52.webp) | ![The same islands high above the land](https://media.volmitsoftware.com/iris-assets/studio/wizard/islands-250.webp) |

A small change of the threshold does much. Go in steps of 0.05 and look at **3D** each time.

## Starter islands in End

With the foundation **End** the step has the same three fields in the group **Starter islands**. They shape the small islands of the starter region and of your own biomes. The ready-made regions keep the shape of their islands.

![The three settings for the islands of the starter region](https://media.volmitsoftware.com/iris-assets/studio/wizard/end-islands.webp =480x)

| | Name on screen | What it does | Starts with and limits | When you raise it | When you lower it | Where it is stored |
|---|---|---|---|---|---|---|
| 1 | **Minimum island Y** | The lowest ground on the islands | 52. At least 40 blocks above **Floor** | The lowest islands come up | Islands spread over more height | `expressions/islands/top.json` |
| 2 | **Maximum island Y** | The highest ground on the islands | 84. At most 240 blocks above **Floor**, and 24 below **Ceiling** | Islands spread over more height | Islands lie closer together | The same formula |
| 3 | **Island threshold** | How rare islands are | 0.52, from 0 to 1 | Fewer and smaller islands | More and larger islands | `expressions/islands/edge.json` |

**Terrain scale** makes the islands wider or narrower, and **Generator seed** gives other islands. The three files hold formulas with your numbers in them. [Write a formula](/iris/studio/58-noise#write-a-formula) shows how to change such a file after **Create project**.

The map **Height** cannot show islands, because it knows one height for each place. Use **3D** to see them.

## More shapes than this step has

The step covers the whole world with a few numbers. After **Create project** you can go further:

| You want | Where |
|---|---|
| Different heights for each biome, ready-made shapes such as mesas and coastal cliffs | [Geography](/iris/studio/52-geography) in the workspace |
| Bigger or smaller regions and biomes | **Region zoom** and **Land biome zoom** in the same place |
| Overhanging rock and arches | [Terrain in the course](/iris/studio/12-course-terrain) |
| Your own noise, the random pattern behind the hills | [Terrain shapes](/iris/studio/58-noise) |
| A world drawn from a picture | [Image maps](/iris/studio/59-image-maps) |

[Biomes](/iris/13-biomes#height-generators) in the Iris guide explains how the heights of neighboring biomes blend into each other.
