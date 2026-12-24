---
title: "Course 5: Water"
description: "Give Pine Coast a river, streams, lakes and ponds, and learn what decides where water runs"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris, iris-studio, course, water, rivers, lakes, sea"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Pine Coast has a sea and dry land. In this lesson rain falls on it: streams start in the hills, a river runs to the coast, and the hollows fill with lakes.

![Finished land: a lake in the forest, and a river that runs from the mountains to the sea](https://media.volmitsoftware.com/iris-assets/studio/course/water-done.webp)

You need only two clicks for that. Most of this lesson is about understanding what Iris does with them.

## The words you need

- **Hydrology**: everything about water on land, in one group of settings. The sea does not belong to it.
- **Channel**: any water that flows. Iris has three sizes and calls them **stream**, **river** and **major**.
- **Catchment**: the land whose rain runs to one place. The larger it is, the more water arrives there.
- **Lake** and **pond**: water that stands in a hollow. A lake is a large pond.

You never draw a river. Iris looks at the land you made, lets rain fall on it and follows the water downhill. When enough water has come together a stream begins, streams join and become a river, and the river ends in the sea or in a lake. That is why water comes after terrain: other hills give other rivers.

## The sea you already have

Two things decide what the sea looks like, and you have set both:

| What | Where it is | Value in Pine Coast | Another value |
|---|---|---|---|
| How high the water stands | **Geography**, `dimensions/pine-coast`, **Build limits**, **Sea level** | `63` | Every biome counts its height from here. With `75` sea and land both rise by 12 blocks, and the coast stays where it is |
| How deep the bottom lies | **Geography**, `biomes/sea`, **Min** and **Max** | `-36` and `-6` | `-12` and `-3` is a shallow sea that players can walk through in places. `-60` and `-20` is a dark one |

> To get more sea, do not raise the sea level. Lower **Land chance** in the dimension, as you saw in [lesson 3](/iris/studio/13-course-biomes#how-large-everything-is).
{.is-info}

## Streams and a river

<div class="studio-demo">
<p><strong>Turn water on with Winding river</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/river-editor.webm" aria-label="Opening Hydrology for the dimension, choosing Winding river in Water templates and opening 3D" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Hydrology** in **Views**, or press `H`. Click `pine-coast` in the list if it is not open.
2. A line says **Hydrology is off in pine-coast.** That is why there is no river yet. You could switch it on with **Enable hydrology** beside it, and the template in the next step does it for you.
3. Click **Water templates** and choose **Winding river**. It turns water on and gives the river long bends, a stony bed and flat ground beside it.
4. Click **3D** above the preview to see the land with its water.

![The Hydrology view with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/course/hydrology.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Water templates** | Ready groups of settings. You can use several, one after the other |
| 2 | **Channel**, **Pond**, **Map**, **3D** | What the preview shows. **Channel** cuts through one river, so you see its bed and banks |
| 3 | **stream**, **river**, **major** | The size you are changing |
| 4 | The tabs | **Climate** is about how much water there is, **Channels** about flowing water, **Ponds** about ponds and lakes |
| 5 | **Catchment** | The land that has to drain to a place before this size begins, in square blocks |
| 6 | **Half width** | The distance from the middle of the water to its edge, from the start of the river to its end |

The template has set these values:

| Size | **Catchment** | **Half width** | What it is in the game |
|---|---|---|---|
| **stream** | `1500` | `0.5` to `2` | One to four blocks wide. You step over it |
| **river** | `20000` | `4` to `12` | 8 to 24 blocks wide. Good for a boat and a bridge |
| **major** | `320000` | `8` to `16` | Needs land of about 570 by 570 blocks that drains to one place. Most coasts of Pine Coast are too short for it |

**Catchment** answers the question every beginner has: why is there a stream here and a river there? The river begins where 20,000 square blocks of land have sent their rain. Type `10000` instead and rivers begin further up, so there are more of them. With `60000` only the longest valleys have one. On small or flat land a stream reaches the sea before it is a river. There a larger **Continent zoom** helps, or a smaller **Catchment**.

## Lakes and ponds

<div class="studio-demo">
<p><strong>Turn large hollows into lakes with Lake country</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/lakes-editor.webm" aria-label="Choosing Lake country in Water templates after Winding river and opening 3D" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Water templates** again and choose **Lake country**. The river stays as it is, because this template changes only ponds and lakes. A template writes over the numbers you typed for the same settings, and `Ctrl` + `Z` takes it back in one step.
2. The tab **Ponds** opens. Scroll down to **Fill lakes** and look at **Min area**. The template has set it to `16384` square blocks, which is a lake of about 128 by 128 blocks.
3. Click **3D** above the preview. Ponds and lakes stand in the low ground, each with a flat surface. The preview looks the same as after **Winding river**, because every dimension with water fills its hollows. The template turns the large hollows into lakes, makes the shores uneven and gives the ponds a wide and shallow edge. You see those shores in the finished land.

| Finished land before this lesson | After it |
|---|---|
| ![The coast with dry hollows between the hills](https://media.volmitsoftware.com/iris-assets/studio/course/materials-done.webp) | ![The same coast with a lake, a river and small streams](https://media.volmitsoftware.com/iris-assets/studio/course/water-done.webp) |

The two pictures show the same place. The lake lies in the hollow that was dry, and the river has cut a valley from the hills to the bay. A lake can also lie high up, in a hollow between two hills.

| Name | What it does | Value here | Another value |
|---|---|---|---|
| **Fill hollows** | Fills low places that have no way out | on | Off leaves them dry |
| **Fill lakes**, **Min area** | How large a hollow has to be to count as a lake | `16384` | `65536` is the value without the template. Then only hollows of 256 by 256 blocks become lakes |
| **Cut new ponds**, **Density** | Digs small ponds where the land has no hollows | on, `4` | `0` leaves only the natural ones. `12` gives a land full of puddles |
| **Shelf** | How wide the shallow edge of a pond is. Only the finished land shows it | `9` | `0` gives a pond that is deep from the first step |

## How much water is right

Scroll up and open the tab **Climate**. The first number, **Water density**, is the easiest way to get more or less of everything.

| Finished land with **Water density** `1` | `0.3` |
|---|---|
| ![The coast with a lake, a river and streams](https://media.volmitsoftware.com/iris-assets/studio/course/water-done.webp) | ![The same coast with less water](https://media.volmitsoftware.com/iris-assets/studio/course/density-03.webp) |

At `1` every place where water could be has water. At `0.3` Iris keeps about a third of them, and at `0` none. Pine Coast stays at `1`, because a northern coast is wet and because a river is the easiest way for players to find their way home.

Rain also depends on the biome. You have already set it: **Climate** in the window **Create biome** gave the meadow **Temperate** and the highlands **Polar**. Click `biomes/highlands` in **Geography** and scroll to **Local climate** to see the two numbers behind it.

| Biome | **Rainfall** | **Pond density** | What it means |
|---|---|---|---|
| Meadow | `1` | `1` | Normal rain |
| Highlands | `0.4` | `0.25` | Fewer streams begin on the peaks, and hardly any ponds |

Press **Tropical** for the meadow if you want it wet: more streams, and more than twice as many ponds.

[Hydrology](/iris/studio/60-hydrology) explains every setting of this view, and [Rivers](/iris/36-rivers) in the Iris guide shows deltas, gorges and waterfalls.

## Find your river

> The browser draws the water as a sketch: rivers run through the valleys of the sketched land, and ponds and lakes stand in its low places. In the finished land they lie in other places, because Iris works out their exact way when it builds the land. You see that in the [desktop app](/iris/studio/73-desktop-app) and in the game, and in the pictures marked "Finished land" on this page.
{.is-info}

<div class="studio-demo">
<p><strong>From the Rivers map to the river bank</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/find-river-editor.webm" aria-label="Opening the Rivers map, clicking River in the list and opening the middle of the map in 3D world" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Rivers** in **Views**, or press `4`. The land is dark, so the water stands out.
2. Click **River** in the list on the right. Everything else fades.
3. Click **View in 3D**, the cube beside **Edit hydrology**. **3D world** opens with the middle of the map as blocks, a square of 512 by 512.

![The Rivers map with streams, rivers, a pond, a lake and a pink sinking river](https://media.volmitsoftware.com/iris-assets/studio/course/rivers-map.webp)

The pink line is a **Sinking river**: a side river that runs into a cave and ends in a lake below the ground. You find it again in the next lesson.

## Check your work

- Open **Hydrology**, click `pine-coast` and open the tab **Climate**: **Enable hydrology** is on.
- **Rivers** shows streams, at least one river, and a pond or a lake. If the map has none, open **3D world**, click the arrows beside **Seed** and go back to **Rivers**.
- There is no **Project issues** sign at the top right.

Save a ZIP and rename it to `pine-coast-5.zip`.

## Next

The land above is finished. Go on with what lies below it: [caves](/iris/studio/16-course-caves).
