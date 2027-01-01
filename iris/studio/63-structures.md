---
title: "Iris Studio: Structures"
description: "Look at a town, a castle or a dungeon, go through its plan step by step, and choose where in the world it may stand"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, structures, villages, dungeons, placement"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A structure is a place that Iris puts together from several buildings or rooms: a village with its roads, a castle inside its wall, a crypt under the ground. Its file holds rules, and Iris makes a plan from them for every spot in the world. This page shows how to look at such a plan and how to set where structures stand. [Generated structures](/iris/studio/63b-generated-structures) shows how to make one and change it, and [Your own pieces](/iris/studio/63c-own-pieces) how to build its rooms by hand.

The tree on the left has four lists for them under **Builds**: **Towns**, **Castles**, **Dungeons** and **Structures**. The key `J` opens **Structures**. The tab **Design** of a structure has its picture, and beside it the tabs **Structure** and **Placement** with the settings.

## Look at a structure

![The page of a hamlet with eight numbered places](https://media.volmitsoftware.com/iris-assets/studio/structures/view.webp)

| | Name | What it does |
|---|---|---|
| 1 | The list | The towns of the pack. The picture beside a name has the theme, the wear and the wall of the structure. Click one to open it |
| 2 | **Structure**, **Placement** | The settings of the structure, or [the map with its places](#where-it-may-stand) |
| 3 | **Assembly seed** | The number that decides which buildings you see. The plus, **Next seed**, tries the next one |
| 4 | **Decay** | Shows everything older. This changes only the picture. **Reset decay** goes back to the value in the file |
| 5 | **Footprint**, **Textured model**, **Cutaway** | The plan from above, the blocks, and the blocks without their upper half |
| 6 | The picture | Hold the right mouse button and drag to turn it |
| 7 | The timeline | The buildings one after another. **Start** goes to the first one, **Final layout** shows all |
| 8 | The building of this step | Click it to open its file |

Below that, **Objects** has a picture of every building. Click one to open it. **Missing** in place of a picture means that the pack does not have this file. The walls, rooms and corridors that Iris builds itself are under **Built by the layout**.

In the browser Studio puts the buildings side by side, with the theme and the wear of the structure. The pieces of an [assembly](/iris/studio/63b-generated-structures#assemblies) are joined together. A dungeon has only pictures of its rooms. **Sketch** and the number of objects above the picture tell you that you see this. For the whole place with its roads and its ground you need the [desktop app](/iris/studio/73-desktop-app), or a [browser linked to it](/iris/studio/73-desktop-app#share-the-preview-with-the-browser). There Iris makes the plan, as it does in the world.

## Go through the plan

<div class="studio-demo">
<p><strong>A hamlet, a crypt and vaults in the desktop app</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/server/plan-editor.webm" aria-label="Opening a hamlet in the desktop app, switching to the footprint, going through the plan step by step, trying another seed, looking into a crypt and seeing vaults on several levels from the side" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. In the desktop app, open a structure in the tree. Iris plans it on level ground, and the picture shows it in blocks. Hold the right mouse button and drag to turn it.
2. Click **Footprint** to see it from above, or **Side** to see it from the south.
3. Click **Start**. Only the first building is there. Click **Next** a few times, and each click adds the next one.
4. Click **Final layout** to see everything again.
5. Click the plus beside **Assembly seed**, **Next seed**. Iris makes another plan from the same rules.

![The plan of a hamlet in the desktop app with eight numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/plan-view.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Assemble** | Plans it again. Studio does this by itself when you open a structure or change a setting |
| 2 | **Assembly seed** | The number that decides about this plan. The plus adds 1. Every place in the world has a number of its own |
| 3 | The result | **COMPLETE** and the number of objects in the plan, lamps and wells included, or the reason why there is no plan |
| 4 | **Decay** | How old the plan looks |
| 5 | **Textured model**, **Footprint**, **Side** | The blocks, the plan from above, or the plan from the south with its heights. **Side** is there when pieces lie at different heights |
| 6 | **Cutaway** | Takes the upper half off, so that you see the ground floors |
| 7 | **Assembly timeline** | Drag it to any step. **Previous** and **Next** go one step |
| 8 | **Start**, **Final layout** | The first step and the last one |

The line below the buttons names the building of the present step. Click it to open its file. Rooms, corridors and walls that Iris builds itself have no file. A crypt of such rooms is a single step, and the timeline is not there.

| **Footprint** | **Side** | **Textured model** |
|---|---|---|
| ![The hamlet from above: boxes with numbers along grey roads](https://media.volmitsoftware.com/iris-assets/studio/server/plan-footprint.webp) | ![Vaults on several levels from the south: boxes with numbers below a grey line](https://media.volmitsoftware.com/iris-assets/studio/server/plan-side.webp) | ![The same hamlet in blocks](https://media.volmitsoftware.com/iris-assets/studio/server/plan-model.webp) |
| The building of the present step is blue, the ones before it are green and carry their number. Roads, walls and ground are grey. North is at the top. Click a box to go to its step | East is on the right and the land is grey. The colors are those of the footprint. Click a box to go to its step | The blocks as Iris places them. **Download** at the bottom right [saves them as a file](/iris/studio/47-download-blocks) |

Where pieces lie above one another, every further click takes the next one below.

With **Footprint** and **Side**, **Save structure image**, the arrow beside **Assembly seed**, saves the plan you see as a PNG file.

### Look into a dungeon

A structure with floors below the ground has the buttons **Outside**, **Level 1**, **Level 2** and so on. It opens on **Level 1**: Studio cuts the ground open three blocks above that floor, and you look into the rooms. **Outside** shows only what stands above the ground, such as the way in.

| **Outside** | **Level 1** |
|---|---|
| ![The entrance of a crypt on level ground](https://media.volmitsoftware.com/iris-assets/studio/server/plan-crypt-outside.webp) | ![The rooms and corridors of the crypt from above](https://media.volmitsoftware.com/iris-assets/studio/server/plan-crypt.webp) |

### What did not fit

For an assembly, and for a dungeon with **Passages**, Iris tries pieces at every door. The app lists those it could not join.

| List | When it is there | What it shows |
|---|---|---|
| **Refused here** | On a step before the last one | The pieces that did not fit at this step, each with the reason. Click one: a red box in the picture shows where it would have been, with its door in yellow |
| **Refused** | On the last step | All reasons, each with the number of times |

| Reason | What helps |
|---|---|
| **No door of this kind and size** | Give both [doors](/iris/studio/54b-doors#which-doors-join) the same width and height, and add the kind under **Leads to** |
| **Its maximum is reached** | Nothing, or raise **Max** |
| **Outside its zone** | Widen **Zone** if the piece never appears |
| **Has no other door to go on from** | More pieces with two or more doors |
| **Overlaps another piece** | Smaller pieces, or more bends and stairs |
| **Out of reach** | Raise **Radius in chunks** |
| **Too little rock above** | Raise **Depth**, or lower **Cover** |
| **Too close to lava or bedrock** | Lower **Depth**, or fewer stairs that lead down |
| **The land lies at another height** | Switch **Level land** off, or **Follow ground** on for streets |

Some reasons depend on the land. You see them in a world and not in Studio, which plans on dry, level ground without caves:

- **Opens into a cave**, **Too few of its lowest corners lie in a cave** and **Too many of its lowest corners lie in a cave**
- **Stands in water** and **Outside the biome**
- **The ground under it is hollow**

A long list is normal, because Iris tries many pieces at every door. It matters when a piece you want is never there.

### When there is no plan

| What you read | What it means | What helps |
|---|---|---|
| **NO OBJECTS** | The structure names no building that is in the pack | Choose one under **Place**, see [Choose what stands in it](/iris/studio/63b-generated-structures#choose-what-stands-in-it) |
| **NO ROOM** | The buildings do not fit into its radius | Raise **Radius in chunks**, or lower **Count**. For an assembly, look at [what did not fit](#what-did-not-fit) |
| **Needs Iris** in the browser | The structure names no building, room or wall that Studio could draw | Open it in the desktop app |

Hills, water and trees are not part of this plan. In the world Iris arranges the buildings to fit the land, so a hamlet among hills looks different from the one in the picture.

## Where it may stand

A structure appears in the world when a dimension, a region or a biome places it. The tab **Placement** shows the map of these places and their settings. [Place it in the world](/iris/studio/63b-generated-structures#place-it-in-the-world) adds the first one.

![The Placement tab of a structure with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/structures/placement.webp)

| | Name | What it does |
|---|---|---|
| 1 | **World seed** | The world on the map |
| 2 | The map | Your biomes from above. Each dot is a *candidate chunk*, a place where Iris tries to build. Scroll to see more or less of the world |
| 3 | **View in 3D** | Opens the land around the chosen dot in the [3D world](/iris/studio/51-world-3d) |
| 4 | **Add placement** | Places the structure in one more dimension, region or biome. In a biome that lies only in caves it starts underground, with **Anchor** at `HEIGHT_BAND` |
| 5 | **Spacing in chunks** | How far apart the places lie |
| 6 | **Remove from …** | Takes this placement away. The structure stays in the pack |

Click a dot to read its chunk. Drag over a part of the map to count the dots in it. Not every dot becomes a building right there: Iris looks for level, dry ground near it, then at other spots of its square, up to 10 chunks or a quarter of the spacing away.

In the browser Studio works out the dots itself. They show how many there are and how far apart they lie, and Iris picks other spots. In the desktop app, or in a browser linked to it, **Sample placements** asks Iris for the real ones, and **Use sketch** goes back.

### Settings of a placement

The pencil beside the name of the dimension, region or biome opens the placement in the file it belongs to.

| Name on screen | What it does | Default and limits | What changes |
|---|---|---|---|
| **Placement ID** | A name for this placement | The name of the structure | Biomes and regions that use the same name, spacing and salt share one grid, so their structures keep their distance across the border |
| **Distribution** | How the places are spread | `RANDOM_SPREAD` | `RANDOM_SPREAD` divides the world into squares with one structure in each. `DENSITY` rolls the dice for every chunk. `CONCENTRIC_RINGS` puts them in rings around the middle of the world, like strongholds |
| **Spacing in chunks** | The width of a square | 32, from 1 to 4096 | Half the number gives four times as many. 32 chunks are 512 blocks |
| **Separation** | The smallest distance between two of them, in chunks | 8 | It has to be smaller than the spacing. A number close to the spacing gives an even grid |
| **Density** | With `DENSITY`: the chance for each chunk | 0.02, from 0 to 1 | 0.02 is one in 50 chunks. Two can stand side by side |
| **Ring count**, **Ring distance**, **Ring spread** | With `CONCENTRIC_RINGS`: how many there are in all, how many chunks lie between two rings, how many share a ring | 128, 32, 3 | |
| **Salt** | A number that shifts the squares | 165745296 | Give two structures with the same spacing different numbers, or they want the same places |
| **Anchor** | Where the structure starts | `SURFACE` | `SURFACE` starts on the ground. A dungeon digs down from there. `HEIGHT_BAND` starts at any height between the two numbers below. A biome that lies only in caves needs `HEIGHT_BAND` |
| **Min height**, **Max height** | The allowed heights | -2032 and 2032 | With `SURFACE`, places on lower or higher ground stay empty. Use it to keep villages off mountains |
| **Terrain** | An extra change to the ground around it | `SOURCE` | `SOURCE` and `PRESERVE` add nothing, because a structure levels the ground it needs by itself. `BORE` clears the space around it. `FORCE_CARVE` carves a cavern around it |
| **Allow submerged starts** | It may start under water | off | |
| **Allow river crossings** | Its buildings may stand in rivers, ponds and lakes | off | Off keeps them out of the water. Switch it on for a bridge or a mill |

Keep the spacing well above twice the **Radius in chunks** of the structure. When two structures want the same ground, the one with the larger radius stands and the other one moves to another spot of its square.

A change applies to land that does not exist yet. [Natural placement](/iris/18-structures-overview#natural-placement) has the rules behind these settings, and [Placing structures](/iris/studio/settings/structure-placement) lists the ones without a field here, such as supports below a structure.

Villages, strongholds and other structures of Minecraft are not in these lists. [Native structures](/iris/22-native-structures-datapacks) shows how to place them, move them or leave them out. An eye of ender or a map can lead to a structure of your pack instead: click **Stands in for** at the end of its **Structure** tab.
