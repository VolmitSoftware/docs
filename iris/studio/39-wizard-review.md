---
title: "Iris Studio: Review"
description: "Check a new dimension, create the project and find every design decision again later"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris, iris-studio, wizard, review"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

**Review** is the last of the twelve steps. Studio builds the whole pack, checks it and counts its files. If something does not fit together, you read here what it is. **Create project** then makes the dimension and opens the workspace.

![The Review step with five numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard2/review.webp)

| | Name | What it does |
|---|---|---|
| 1 | **558 files ready** | The number of files. **Resource references checked.** means that every file another one asks for is there |
| 2 | The list | Files by folder |
| 3 | **Review files** | Shows the name of every file |
| 4 | **Create project** | Makes the files and opens the workspace |
| 5 | The preview | The region you looked at last, with all steps together |

You can open **Review** at any time. The button **Review** at the bottom of every step jumps here, and the list on the left takes you back to any step. Nothing is lost on the way.

## Create the project

<div class="studio-demo">
<p><strong>From the last step into the workspace</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard2/review-clip-editor.webm" aria-label="Reading the file counts, opening the list of files and creating the project" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Read the first line. It says how many files are ready.
2. Compare the numbers with your plan. Did you expect six regions?
3. Click **Review files** if you want to see the names, and **Hide files** to close the list.
4. Turn the land in the preview with the right mouse button. This is the last look before the project exists.
5. Click **Create project**.

The workspace opens at the place you looked at, with the same world seed. From then on, Studio saves the project on this computer after every change. The start page lists it under **Recent projects**.

> **Cancel** below the list of steps closes the wizard and throws the design away. **Create project** is what saves it.
{.is-warning}

## What the numbers mean

A pack is a folder of small files, and each kind has a folder of its own. The list shows only the kinds your design uses. The last column is what a Standard Overworld has.

| Name | What is in the files | Which step makes them | Example |
|---|---|---|---|
| **Dimensions** | The world itself: height, sea, list of regions, water, caves | [World settings](/iris/studio/31-wizard-world), [Water](/iris/studio/35-wizard-water) | 1 |
| **Regions** | Large areas and the biomes in them | [Regions](/iris/studio/33-wizard-regions-biomes) | 6 |
| **Biomes** | Kinds of landscape: blocks, plants, height. Beaches, seas and caves have their own | [Biomes](/iris/studio/33-wizard-regions-biomes), [Water](/iris/studio/35-wizard-water) | 47 |
| **Generators** | The rules for the shape of the land | [Geography](/iris/studio/32-wizard-geography) | 7 |
| **Caves** | The shape of caves | [Underground](/iris/studio/36-wizard-underground) | 30 |
| **Procedural** | Recipes for trees, rocks and buildings | [Vegetation](/iris/studio/37-wizard-vegetation), [Structures](/iris/studio/38-wizard-structures) | 70 |
| **Objects** | Finished models | [Vegetation](/iris/studio/37-wizard-vegetation), [Structures](/iris/studio/38-wizard-structures) | 66 |
| **Structures** | Villages, dungeons and landmarks | [Structures](/iris/studio/38-wizard-structures) | 53 |
| **Jigsaw pieces**, **Jigsaw pools** | The parts of a kit and the lists they are drawn from | [Structures](/iris/studio/38-wizard-structures), with a kit or a landmark | None |
| **Loot** | What chests and creatures give | [Structures](/iris/studio/38-wizard-structures) | 24 |
| **Entities**, **Spawners**, **Markers** | Creatures, when and where they appear, and marked spots inside buildings | [Structures](/iris/studio/38-wizard-structures) | 11, 4 and 4 |
| **Expressions** | Small formulas that other files use | The library regions | 1 |
| **Snippet** | Parts that several files share, such as a list of wall blocks | The library regions | 234 |

Most files come with the regions from the library. A design from **Blank** has only a handful. Many files are nothing to worry about: Iris reads the ones it needs.

![The list of file names after Review files](https://media.volmitsoftware.com/iris-assets/studio/wizard2/review-files.webp)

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

You do not have to wait for the last step to read a message. The two about the name and the identifier also stand below their fields in [Project](/iris/studio/30-wizard-project). All others also stand at the end of [World settings](/iris/studio/31-wizard-world), [Geography](/iris/studio/32-wizard-geography) and [Water](/iris/studio/35-wizard-water). Until you repair these, a small stock picture with the caption **Terrain sketch** stands in for your land in the preview.

| Message | Where to go | What to do |
|---|---|---|
| **Use at least two characters for the name.** | [Project](/iris/studio/30-wizard-project) | Fill in **Dimension name** |
| **Use 1–64 lowercase letters, digits, underscores or hyphens for the identifier.** | Project | Remove spaces and capital letters from **Identifier** |
| **Choose a floor from −2032 to 2016 in steps of 16.** | [World settings](/iris/studio/31-wizard-world) | Type a multiple of 16 in **Floor**, such as `-64` |
| **Choose a height of 16 to 4064 blocks in steps of 16.** | World settings | Correct **Ceiling**. The number of blocks from floor to ceiling has to be a multiple of 16 |
| **Sea level must be inside the world.** | World settings | Choose a height between floor and ceiling |
| **Iris sea level must be between Y 0 and 1024.** | World settings | Raise **Sea level** to 0 or more |
| **Keep terrain above the floor and below the ceiling.** | World settings, or [Geography](/iris/studio/32-wizard-geography) | Make the world taller, lower **High offset** or raise **Low offset** |
| **Leave room for islands above the terrain and below the ceiling.** | Geography, or World settings | Skylands needs 24 free blocks between the hills and the lowest island, and 24 more below the ceiling |
| **Use an island threshold from 0 to 1.** | Geography | Correct **Island threshold** |
| **Land chance must be between 0 and 1.** | Geography | Type a number such as `0.6` |
| **Terrain scale must be positive.**, **Terrain scale must be at most 85.** | Geography | Type a number such as `1` |
| **Choose distinct, valid region and biome keys.** | [Regions and Biomes](/iris/studio/33-wizard-regions-biomes) | Give every region and biome its own name in small letters |
| **Choose a land biome for** and the name of a region | Biomes | Turn on at least one land biome for that region |
| **Choose regions from the current foundation’s dimension pack.** | Regions | Overworld and Underworld regions do not mix. Take out the ones that do not belong |
| **Use a water density from 0 to 1.** | [Water](/iris/studio/35-wizard-water) | Correct **Density (0–1)** |
| **Use a rainfall multiplier from 0 to 16.** | Regions | Correct **Rainfall** |
| **Keep ocean depths between 1 and 2032, with shallow depth first.** | Water | Make **Deep depth** larger than **Shallow depth** |
| **Ocean floor Y … is below the build floor Y …. Reduce deep depth in Water or raise sea level.** | Water, or World settings | A sea cannot be deeper than the world |
| **Use a minimum shore width from 0 to 64 blocks.** | Water | Correct **Minimum shore width** |
| **Use at least one branch and a trunk height of two or more.** | [Vegetation](/iris/studio/37-wizard-vegetation) | Correct **Branches** or **Trunk height** |
| **Use structure spacing between 9 and 4096 chunks.** | [Structures](/iris/studio/38-wizard-structures) | Correct **Spacing in chunks** |
| **Check** and the name of a field | The step with that field | The field is empty, not a number or outside its limits |

## Change your mind later

Every decision of the twelve steps is a value in a file, and every value stays open. You do not come back to the wizard for it. The workspace has a view for each part:

![The workspace after Create project with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard2/after.webp)

<div class="studio-demo">
<p><strong>More water in a finished project</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard2/change-clip-editor.webm" aria-label="Opening the Hydrology view, looking at the region in 3D and setting the water density to 1" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Hydrology** on the left, or press `H`.
2. Click **3D** above the preview.
3. Type `1` in **Water density** and click **Set**, or press `Enter`. More streams and ponds appear, as in the [Water](/iris/studio/35-wizard-water) step.
4. Studio saves the change by itself. Press `Ctrl` + `Z` to take it back (`Command` + `Z` on a Mac).

| I want to change | View and key | File and field |
|---|---|---|
| The name of the dimension | [Geography](/iris/studio/52-geography) `9` | `dimensions/<identifier>.json`: `name` |
| Floor, ceiling and sea level | Geography, **World settings** | `dimensionHeight`, `fluidHeight` |
| How much is land, and how wide lands and seas are | Geography | `landChance`, `continentZoom` |
| Which regions there are and how large they are | Geography, and the [Regions](/iris/studio/50-maps) map `2` | `dimensions/<identifier>.json`: `regions`, `regionZoom` |
| Which biomes a region has | Geography, or the [Biomes](/iris/studio/50-maps) map `1` | `regions/<key>.json`: `landBiomes`, `seaBiomes`, `shoreBiomes`, `caveBiomes` |
| How high and how rough the hills are | [Noise](/iris/studio/58-noise) `N` for the shape, Geography for the height | `generators/<key>.json`, and `generators` in the biome |
| The blocks of ground, seabed and beach | [Palettes](/iris/studio/53-palettes) `P` | `biomes/<key>.json`: `layers` |
| The rock below | Palettes, with the dimension open | `dimensions/<identifier>.json`: `rockPalette` |
| Rivers, ponds, lakes, lava instead of water | [Hydrology](/iris/studio/60-hydrology) `H` | `dimensions/<identifier>.json`: `hydrology` |
| Water in one biome only | Hydrology, tab **Policy**, with the biome open | `biomes/<key>.json`: `hydrologyPolicy` |
| Shape, depth and pillars of the caves | [Cave explorer](/iris/studio/62-cave-explorer) `F1` | `caves/halls.json` |
| Trees and how many there are | [Procedural](/iris/studio/56-procedural) `T` | `procedural/trees/canopy.json`, and `proceduralObjects` in the biome |
| Flowers, grass and other ground plants | The biome, see [edit settings](/iris/studio/41-edit-settings) | `biomes/<key>.json`: `decorators` |
| Villages, dungeons and their distance | [Jigsaw replay](/iris/studio/63-jigsaw) `J` | `structures/<key>.json`, and `structures` in the dimension or region |
| Creatures and the contents of chests | [Entities and loot](/iris/studio/61-entities-loot) `E` | `spawners/`, `entities/`, `loot/` |
| Anything else | [Search everywhere](/iris/studio/43-search-history) | Type the word you remember from the wizard |

You can also start again without losing anything: open the start page, click **Create dimension** and make a second project. The first one stays in the list.

Before players see your dimension, look at it in [Iris checks](/iris/studio/66-iris-checks) and save it with [Export](/iris/studio/45-check-export).
