---
title: "Iris Studio: Review"
description: "Check a new dimension, create the project and find every design decision again later"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, wizard, review"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

**Review** is the last of the twelve steps. Studio builds the whole pack, checks it and counts its files. If something does not fit together, you read here what it is. **Create project** then makes the dimension and opens the workspace.

![The Review step with three numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard2/review.webp)

| | Name | What it does |
|---|---|---|
| 1 | **3751 files ready** | The number of files. **Resource references checked.** means that every file another one asks for is there |
| 2 | The list | What the pack holds, by kind |
| 3 | The preview | The region you looked at last, with all steps together |

Two buttons are below the list. Scroll down to see them. **Show names** shows the name of everything in the list. **Create project** makes the files and opens the workspace.

You can open **Review** at any time. The button **Review** at the bottom of every step jumps here, and the list on the left takes you back to any step. Nothing is lost on the way.

## Create the project

<div class="studio-demo">
<p><strong>From the last step into the workspace</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard2/review-clip-editor.webm" aria-label="Reading the counts, opening the list of names and creating the project" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Read the first line. It says how many files are ready.
2. Compare the numbers with your plan. Did you expect six regions?
3. Click **Show names** if you want to see what is behind a number, and **Hide names** to close the list.
4. Turn the land in the preview with the right mouse button. This is the last look before the project exists.
5. Click **Create project**.

The workspace opens at the place you looked at, with the same world seed. From then on, Studio saves the project on this computer after every change. The start page lists it under **Recent projects**.

> **Cancel** below the list of steps closes the wizard and throws the design away. **Create project** is what saves it.
{.is-warning}

## What the numbers mean

A pack is a folder of small files. Studio sorts them by what they are, with the same names as the [tree](/iris/studio/03-screen-tour#the-tree) of the workspace. The list shows only the kinds your design uses. The last column is what a Standard Overworld has.

| Name | What it holds | Which step makes them | Example |
|---|---|---|---|
| **Dimension** | The world itself: height, sea, list of regions, water, caves | [World settings](/iris/studio/31-wizard-world), [Water](/iris/studio/35-wizard-water) | 1 |
| **Regions** | Large areas and the biomes in them | [Regions](/iris/studio/33-wizard-regions-biomes) | 6 |
| **Biomes** | Kinds of landscape: blocks, plants, height. Beaches, seas and caves have their own | [Biomes](/iris/studio/33-wizard-regions-biomes), [Water](/iris/studio/35-wizard-water) | 46 |
| **Terrain shapes** | The rules for the shape of the land | [Geography](/iris/studio/32-wizard-geography) | 16 |
| **Noise designs** | Patterns made from formulas, for example for boards and stripes on buildings | The library regions | 8 |
| **Caves** | The shape of caves | [Underground](/iris/studio/36-wizard-underground) | 28 |
| **Trees**, **Plants and rocks**, **Objects** | Trees, boulders and other models. Most are procedural objects, which look different each time | [Vegetation](/iris/studio/37-wizard-vegetation), [Structures](/iris/studio/38-wizard-structures) | 62 trees and 80 objects |
| **Towns**, **Castles**, **Dungeons**, **Structures** | Places that Iris puts together from many models | [Structures](/iris/studio/38-wizard-structures) | 37, 24, 28 and 63 |
| **Building parts** | The houses, rooms and walls these places are made of | [Structures](/iris/studio/38-wizard-structures) | 582 |
| **Creatures**, **Spawns**, **Markers** | Creatures, when and where they appear, and marked spots inside buildings | [Structures](/iris/studio/38-wizard-structures) | 57, 46 and 46 |
| **Loot** | What chests and creatures give | [Structures](/iris/studio/38-wizard-structures) | 102 |
| **Shared settings** | Parts that several files use, such as a list of wall blocks | The library regions | 2404 |

Most files come with the regions from the library. A design from **Blank** has only a handful. Many files are nothing to worry about: Iris reads the ones it needs.

![The list of names after Show names](https://media.volmitsoftware.com/iris-assets/studio/wizard2/review-files.webp)

If you filled in **Author** or **Description** in the first step, a `README.txt` with that text is in the pack too.

## When something does not fit

<div class="studio-demo">
<p><strong>Read a message and repair the design</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard2/message-clip-editor.webm" aria-label="Setting a deep depth of 200, reading the message in Review, going back to Water, typing 30 and coming back" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. In **Water**, with **Dedicated ocean and shore biomes** on, type `200` in **Deep depth**.
2. Click **Review**. A yellow message says that the ocean floor is below the floor of the world, and **Create project** cannot be clicked.
3. The message names the step that helps. Click **Water**.
4. Type `30` in **Deep depth**.
5. Click **Review** again. The message is gone and **Create project** works.

![Review with a message and a waiting Create project button](https://media.volmitsoftware.com/iris-assets/studio/wizard2/message.webp)

| | Name | What it does |
|---|---|---|
| 1 | The message | What does not fit, and where to change it |
| 2 | **Create project** | Waits until no message is left |

You do not have to wait for the last step to read a message. The one about the name also stands below its field in [Project](/iris/studio/30-wizard-project). All others also stand at the end of [World settings](/iris/studio/31-wizard-world), [Geography](/iris/studio/32-wizard-geography) and [Water](/iris/studio/35-wizard-water). Until you repair these, a small stock picture with the caption **Terrain sketch** stands in for your land in the preview.

| Message | Where to go | What to do |
|---|---|---|
| **Use at least two characters for the name.** | [Project](/iris/studio/30-wizard-project) | Fill in **Dimension name** |
| **Choose a floor from −2032 to 2016 in steps of 16.** | [World settings](/iris/studio/31-wizard-world) | Type a multiple of 16 in **Floor**, such as `-64` |
| **Choose a height of 16 to 4064 blocks in steps of 16.** | World settings | Correct **Ceiling**. The number of blocks from floor to ceiling has to be a multiple of 16 |
| **Sea level must be inside the world.** | World settings | Choose a height between floor and ceiling |
| **Iris sea level must be at most Y 1024.** | World settings | Lower **Sea level** |
| **The End regions need Y -128 to 448.** | World settings | Type `-128` in **Floor** and `448` in **Ceiling** |
| **Keep terrain above the floor and below the ceiling.** | World settings, or [Geography](/iris/studio/32-wizard-geography) | Make the world taller, lower **High offset** or raise **Low offset** |
| **Leave room for islands above the terrain and below the ceiling.** | Geography, or World settings | Skylands needs 24 free blocks between the hills and the lowest island, and 24 more below the ceiling |
| **Keep the starter islands between Y … and ….** | Geography | Correct **Minimum island Y** or **Maximum island Y** |
| **Use an island threshold from 0 to 1.** | Geography | Correct **Island threshold** |
| **Land chance must be between 0 and 1.** | Geography | Type a number such as `0.6` |
| **Terrain scale must be positive.**, **Terrain scale must be at most 85.** | Geography | Type a number such as `1` |
| **Choose distinct names for regions and biomes.** | [Regions and Biomes](/iris/studio/33-wizard-regions-biomes) | Give every region and biome a name of its own |
| **Choose a land biome for** and the name of a region | Biomes | Turn on at least one land biome for that region |
| **Choose regions from the current foundation’s dimension pack.** | Regions | Overworld, Underworld and End regions do not mix. Take out the ones that do not belong |
| **Use a water density from 0 to 1.** | [Water](/iris/studio/35-wizard-water) | Correct **Density (0–1)** |
| **Use a rainfall multiplier from 0 to 16.** | Regions | Correct **Rainfall** |
| **Keep ocean depths between 1 and 2032, with shallow depth first.** | Water | Make **Deep depth** larger than **Shallow depth** |
| **Ocean floor Y … is below the build floor Y …. Reduce deep depth in Water or raise sea level.** | Water, or World settings | A sea cannot be deeper than the world |
| **Use a minimum shore width from 0 to 64 blocks.** | Water | Correct **Minimum shore width** |
| **Use at least one branch and a trunk height of two or more.** | [Vegetation](/iris/studio/37-wizard-vegetation) | Correct **Branches** or **Trunk height** |
| **Use structure spacing between 9 and 4096 chunks.** | [Structures](/iris/studio/38-wizard-structures) | Correct **Spacing in chunks** |
| **Check** and the name of a field | The step with that field | The field is empty, not a number or outside its limits |

## Change your mind later

Every decision of the twelve steps is a value in a file, and every value stays open. You do not come back to the wizard for it. In the workspace, the [tree](/iris/studio/03-screen-tour#the-tree) has a page for each part:

![A new project in the workspace, with the tree of its parts and the map](https://media.volmitsoftware.com/iris-assets/studio/wizard2/after.webp)

<div class="studio-demo">
<p><strong>More water in a finished project</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard2/change-clip-editor.webm" aria-label="Opening Water in the tree, looking at the region in 3D and setting the water density to 1" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Water** in the tree.
2. Click **3D** above the preview.
3. Type `1` in **Water density** and press `Enter`. More streams and ponds appear, as in the [Water](/iris/studio/35-wizard-water) step.
4. Studio saves the change by itself. Press `Ctrl` + `Z` to take it back (`Command` + `Z` on a Mac).

| I want to change | Where in the tree | File and field |
|---|---|---|
| The name of the dimension | **Dimension → Design → [Geography](/iris/studio/52-geography)** | `dimensions/<identifier>.json`: `name` |
| Floor, ceiling and sea level | The same tab, **World settings** | `dimensionHeight`, `fluidHeight` |
| How much is land, and how wide lands and seas are | The same tab, group **Geography** | `landChance`, `continentZoom` |
| Which regions there are and how large they are | The same tab. The [map](/iris/studio/50-maps) shows the result on its layer **Regions** (`2`) | `dimensions/<identifier>.json`: `regions`, `regionZoom` |
| Which biomes a region has | **Regions**, then the region, **Design** | `regions/<key>.json`: `landBiomes`, `seaBiomes`, `shoreBiomes`, `caveBiomes` |
| How high and how rough the hills are | **Biomes**, then the biome, **Design → Geography** for the height. **[Terrain shapes](/iris/studio/58-noise)** for the shape | `generators` in the biome, and `generators/<key>.json` |
| The blocks of ground, seabed and beach | **Biomes**, then the biome, **Design → [Materials](/iris/studio/53-palettes)** | `biomes/<key>.json`: `layers` |
| The rock below | **Dimension → Design → Materials** | `dimensions/<identifier>.json`: `rockPalette` |
| Rivers, ponds, lakes, lava instead of water | **[Water](/iris/studio/60-hydrology)** | `dimensions/<identifier>.json`: `hydrology` |
| Water in one biome only | **Biomes**, then the biome, **Design → Water**, tab **Policy** | `biomes/<key>.json`: `hydrologyPolicy` |
| Shape, depth and pillars of the caves | **[Caves](/iris/studio/62-cave-explorer)**, then **Halls**, **Design** | `caves/halls.json` |
| Trees and how many there are | **[Trees](/iris/studio/56-procedural)** for the tree, the **Geography** of the biome for the number | `procedural/trees/canopy.json`, and `proceduralObjects` in the biome |
| Flowers, grass and other ground plants | **Biomes**, then the biome, **Design → Geography**, **Vegetation and objects** | `biomes/<key>.json`: `decorators` |
| Villages, dungeons and their distance | **[Towns, Castles, Dungeons and Structures](/iris/studio/63b-generated-structures)**, then the place, **Design** | `structures/<key>.json`, and `structures` in the dimension or region |
| Creatures and the contents of chests | **[Creatures, Spawns, Markers and Loot](/iris/studio/61-entities-loot)** | `spawners/`, `entities/`, `loot/` |
| Anything else | [**Search**](/iris/studio/43-search-history) over the tree | Type the word you remember from the wizard |

You can also start again without losing anything: open the start page, click **Create dimension** and make a second project. The first one stays in the list.

Before players see your dimension, look at it in [Iris checks](/iris/studio/66-iris-checks) and save it with [Export](/iris/studio/45-check-export).
