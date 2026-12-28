---
title: "Iris Studio: World settings"
description: "Floor, ceiling, sea level and environment of a dimension, and which of them you cannot change later"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, iris-studio, reference, design steps, height"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

**World settings** is the third of the [design steps](/iris/studio/30-wizard-project). It sets how deep and how high the world goes, where the sea lies, and which kind of Minecraft world yours behaves like. Decide these before you put the dimension on a server, because a world that exists already keeps most of them.

![World settings with five numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard/world.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Floor** | The lowest block of the world |
| 2 | **Ceiling** | Where the world ends at the top |
| 3 | **Sea level** | The height of the sea. All land is measured from it |
| 4 | The environment | The kind of Minecraft world: **NORMAL**, **NETHER**, **THE_END** or **CUSTOM** |
| 5 | The picture | A cut through the world, with the heights your settings give |

Heights in Minecraft are called **Y**. Y 63 is the height of the sea in the normal Overworld, Y -64 is its lowest layer, and Y 319 is the highest place for a block. The step starts with exactly these numbers. **End** starts with a floor of -128 and a ceiling of 448, and has no sea level.

## Try it

<div class="studio-demo">
<p><strong>Make a deeper and higher world</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard/world-clip-editor.webm" aria-label="Changing floor, ceiling and sea level while the cut through the world follows, and the message for a ceiling that is not a multiple of 16" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **World settings**. The picture shows the world from **Floor** to **Ceiling**. The green band is the land of the starter biome, between **Low** and **High**.
2. Type `-128` in **Floor**. The rock below the land gets 64 blocks deeper.
3. Type `512` in **Ceiling**. The sky above the land gets 192 blocks higher.
4. Type `120` in **Sea level**. The sea and the land move up together.
5. Type `500` in **Ceiling**. A yellow sentence says that the height has to go in steps of 16. Type `512` again and it disappears.

## All settings

| Name on screen | What it does | Starts with | When you raise it | When you lower it | Where it is stored |
|---|---|---|---|---|---|
| **Floor** | The Y of the lowest block. Iris puts bedrock there, except in **End** | -64, in **End** -128 | Less room for caves and ores | More room below the land. A deep ocean needs it too | `dimensionHeight.min` |
| **Ceiling** | The Y where the world ends. The highest block is one below it, so 320 allows blocks up to Y 319 | 320, in **End** 448 | Room for higher mountains, floating islands and tall buildings | Mountains that are too high are cut flat | `dimensionHeight.max` |
| **Sea level** | The Y of the sea. The heights of all land count from here | 63, in **Underworld** 36. **End** has no such field | Sea and land move up. More rock below, less sky above | Sea and land move down | `fluidHeight` |
| **NORMAL** **NETHER** **THE_END** **CUSTOM** | Which Minecraft world yours behaves like. See [Environment](#environment) | **NORMAL**, in **Underworld** **NETHER**, in **End** **THE_END** | | | `environment` |

All fields are in `dimensions/<identifier>.json`, together with [many others](/iris/studio/settings/dimensions). Studio also writes `logicalHeight` there, which is the full height from floor to ceiling. Minecraft uses it as the limit for teleports, for example for portals and chorus fruit.

### Limits

| Setting | Allowed values |
|---|---|
| **Floor** | -2032 to 2016, in steps of 16: -64, -80, -96 and so on |
| **Ceiling** | 16 to 4064 blocks above **Floor**, in steps of 16 |
| **Sea level** | From **Floor** up to 1024, below **Ceiling** |
| Land | The lowest land has to be at **Floor** or above it, and the highest below **Ceiling**. This counts for the starter biome, whose heights come from the foundation. Without ready-made regions you set them yourself in [Geography](/iris/studio/32-wizard-geography#the-height-of-the-land) |

When a value does not fit, a yellow sentence below the fields names the rule:

![The message for a floor of -60, which is not a multiple of 16](https://media.volmitsoftware.com/iris-assets/studio/wizard/world-error.webp =420x)

| Message | What to do |
|---|---|
| **Choose a floor from −2032 to 2016 in steps of 16.** | Use a multiple of 16, such as -64 or -128 |
| **Choose a height of 16 to 4064 blocks in steps of 16.** | Change **Ceiling** so that **Ceiling** minus **Floor** is a multiple of 16 |
| **Sea level must be inside the world.** | Put **Sea level** between **Floor** and **Ceiling** |
| **Iris sea level must be at most Y 1024.** | Lower **Sea level** |
| **Keep terrain above the floor and below the ceiling.** | Raise **Ceiling** or lower **Floor**. Without ready-made regions you can also change **Low offset** and **High offset** in [Geography](/iris/studio/32-wizard-geography#the-height-of-the-land) |
| **The End regions need Y -128 to 448.** | Set **Floor** to -128 and **Ceiling** to 448, or click **Clear regions** in [Regions](/iris/studio/33-wizard-regions-biomes) |

A message that starts with **Ocean floor** is about the depth of the ocean, which you set in [Water](/iris/studio/35-wizard-water). **Leave room for islands above the terrain and below the ceiling.** belongs to the foundation **Skylands**, see [Floating islands](/iris/studio/32-wizard-geography#floating-islands-in-skylands). **Keep the starter islands between Y … and ….** belongs to **End**, see [Starter islands](/iris/studio/32-wizard-geography#starter-islands-in-end).

## What the settings change

### Floor

| Floor -64 | Floor -256 |
|---|---|
| ![Land with 127 blocks of rock below the sea](https://media.volmitsoftware.com/iris-assets/studio/wizard/floor-64.webp) | ![The same land with 319 blocks of rock below the sea](https://media.volmitsoftware.com/iris-assets/studio/wizard/floor-256.webp) |

The surface stays the same. The world below it grows. Two other steps follow the floor:

- The ores in [Materials](/iris/studio/34-wizard-materials) keep their share of the world. In a deeper world their bands reach further down.
- The caves in [Underground](/iris/studio/36-wizard-underground) get more room.

### Ceiling

| Ceiling 320 | Ceiling 112 |
|---|---|
| ![Alpine land with its full height](https://media.volmitsoftware.com/iris-assets/studio/wizard/ceiling-320.webp) | ![The same land cut flat at Y 112](https://media.volmitsoftware.com/iris-assets/studio/wizard/ceiling-112.webp) |

The land in both pictures is **Alpine divide**. With a ceiling of 112 there is no place for its mountains, so Iris cuts them off. The message about terrain checks only the starter biome. For ready-made regions look at **3D** in **Geography** before you lower the ceiling.

### Sea level

| Sea level 63 | Sea level 120 |
|---|---|
| ![Cut through a world with the sea at 63](https://media.volmitsoftware.com/iris-assets/studio/wizard/sea-63.webp) | ![Cut through a world with the sea at 120](https://media.volmitsoftware.com/iris-assets/studio/wizard/sea-120.webp) |

**Low** and **High** move with the sea, because every height of land is a number of blocks above or below it. So a higher sea does not flood the land. To put land under water, use a negative **Low offset** in [Geography](/iris/studio/32-wizard-geography#low-offset).

What the sea is made of, water or lava, is a setting in [Water](/iris/studio/35-wizard-water).

### Environment

The environment decides how Minecraft treats the world. It has no influence on the land, so the picture stays the same.

| Name on screen | Sky, fog and light | Rules |
|---|---|---|
| **NORMAL** | Blue sky, day and night | Like the Overworld: beds work, raids can happen |
| **NETHER** | Fog and no sky, always the same light | Like the Nether: beds explode, water evaporates, lava flows far, one block counts as eight in portals |
| **THE_END** | Dark sky without sun | Like the End: beds explode, and players fight the dragon in the middle of the world |
| **CUSTOM** | Like **NORMAL** | Like **NORMAL**. The server treats it as a kind of world of its own |

To change single rules, for example a Nether where beds work, use [`dimensionOptions`](/iris/studio/settings/dimensions#dimensionOptions) in the [workspace](/iris/studio/41-edit-settings). [Dimensions](/iris/11-dimensions#environment-and-dimension-type-options) lists every option.

## What you cannot change later

A server writes some settings into the world when it creates it. If the pack says something else afterward, Iris does not generate that world, and you have to create the world again.

| Fixed when the world is created | Free at any time |
|---|---|
| The identifier, **Floor**, **Ceiling**, the environment | **Sea level** and everything in the other steps |

The free settings change only land that nobody has visited yet. Land that exists keeps its shape, so a different sea level leaves a step in the water at the border. Choose the sea level early too.

> Not sure how high your mountains will be? Take a **Ceiling** of 512. You cannot raise it once people live in the world.
{.is-success}

[Update a world's pack](/iris/06-worlds-lifecycle#update-a-worlds-pack) explains how a changed pack gets into a world that exists.
