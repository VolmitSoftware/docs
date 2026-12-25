---
title: "Iris Studio: Structures"
description: "Build villages, dungeons and tunnels from pieces, watch them being put together and find out why a piece does not fit"
published: true
date: 2026-12-24T23:45:00.000Z
tags: "iris, iris-studio, jigsaw, structures, villages, dungeons"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A jigsaw structure is a building that Iris puts together from pieces, such as a village, a dungeon or a mine. Every one is different, because Iris draws the pieces by chance. This page shows how to make one from a ready kit, how to watch it grow, and how to change the pieces and their connections.

Studio has two places for structures:

| Place | What you do there |
|---|---|
| **Views → Structures**, key `J` | Look at a structure, a piece or a pool, step through the construction, and see on a map where the structure may stand |
| **Pack → Structures**, **Castles**, **Towns**, **Dungeons** and **Building parts**, tab **Design** | Change the structure, its pools and its pieces. **Edit in Pack**, or `E`, leads there from the picture |

In **Views** a click selects and nothing changes. The list on the left has the structures first, then the pieces and pools they are made of.

## The words

| Word | What it means | In a village |
|---|---|---|
| *Piece* | An [object](/iris/studio/01-concepts#object) with connectors | A square, a path, a cottage |
| *Connector* | A door on the side of a piece. Another piece can be attached there | The end of a path |
| *Pool* | A bag of pieces. Each connector names the pool from which its neighbor is drawn | Paths and cottages |
| *Start pool* | The bag for the first piece | Only the square |
| *Fallback* | The pool that is used when nothing from the first one fits, or when the structure may not grow any farther | Only cottages |
| *Depth* | How many pieces lie between a piece and the start. The start piece has depth 0 | The square is 0, the first path is 1 |
| *Seed* | The number that decides what is drawn | Each village in the world has its own |

Iris takes a piece from the start pool. For each connector it draws a piece from the pool of that connector, turns it until a connector fits, and checks whether there is room. Then it goes on with the connectors of the added pieces, until the greatest depth is reached.

## Make a structure from a kit

<div class="studio-demo">
<p><strong>A village in a few clicks</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/jig-create-editor.webm" aria-label="Creating a village from the Modular settlement kit and looking at it from above and in blocks" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Pack**, then **New**, the plus beside **Search pack**, and then **Structure**.
2. Type `Village` in **Name**.
3. Click **Start with** and choose **Modular settlement**.
4. Click **Create**. The village opens on its tab **Design**. Nothing in the world uses it yet.
5. Click **Textured model** and turn the village with the right mouse button.
6. Click the tab **Placement** on the right, then **Add placement**, and choose your dimension. Now the village stands in the world.

The button **Structure templates** above the picture makes another structure from a kit. Choose the kit, type a **Name** and click **Create structure**. With **Place on the surface** switched on, Studio also adds it to your dimension. For the two kits below the ground the switch is called **Place below ground**, and Studio sets their heights. Use this way for a dungeon.

| **Basic dungeon** | **Branching tunnels** | **Modular settlement** |
|---|---|---|
| ![Stone rooms in a row](https://media.volmitsoftware.com/iris-assets/studio/generators/jig-dungeon.webp) | ![Dark stone corridors that branch](https://media.volmitsoftware.com/iris-assets/studio/generators/jig-tunnels.webp) | ![Cottages and paths around a square](https://media.volmitsoftware.com/iris-assets/studio/generators/jig-model.webp) |
| ![The same rooms without their roofs](https://media.volmitsoftware.com/iris-assets/studio/generators/jig-dungeon-cut.webp) | ![The same corridors without their roofs](https://media.volmitsoftware.com/iris-assets/studio/generators/jig-tunnels-cut.webp) | |
| An entry hall, passages, turns and a vault | A shaft with junctions and ore at the ends | A square, lantern walks, junctions and cottages |

A kit makes the structure and its parts. **Pack → Structures** has the village, and **Pack → Building parts** has its pools (**Entrance**, **Paths**, **Caps**), its pieces (**Village square**, **Lantern walk**, **Turn**, **Junction**, **Cottage**) and their blocks. All of them are yours to change. The buildings are plain on purpose. Draw your own as a [recipe](/iris/studio/55-object-designer) or [import them](/iris/studio/54-objects).

## Watch it being built

<div class="studio-demo">
<p><strong>Step through a village</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/jig-replay-editor.webm" aria-label="Going through the construction of a village piece by piece, stopping at a rejected piece and trying other seeds" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Press `J` and click **Village** in the list. Click **Start**. Only the first piece is there.
2. Click **Next piece** a few times. Each click adds the next piece that found its place.
3. Click **Next rejection**. The red box is a piece that Iris tried and could not use. The reason stands below.
4. Click **Final layout** for the finished village.
5. Click the plus next to **Assembly seed** for another village from the same pieces.

The same pieces with three seeds:

| 1338 | 1331 | 1333 |
|---|---|---|
| ![A village with long arms to the west and south](https://media.volmitsoftware.com/iris-assets/studio/generators/jig-base.webp) | ![A small village around the square](https://media.volmitsoftware.com/iris-assets/studio/generators/jig-seed-1.webp) | ![A wide village with a street in the south](https://media.volmitsoftware.com/iris-assets/studio/generators/jig-seed-2.webp) |

![The Design tab of a structure with numbered places](https://media.volmitsoftware.com/iris-assets/studio/generators/jig-replay.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Assemble** | Builds it again. With a [connected desktop app](/iris/studio/73-desktop-app) Iris itself does it, and the line below says **Iris** in place of **Sketch** |
| 2 | **Assembly seed** | The number for the dice. The plus adds 1 |
| 3 | **Structure templates** | The kits. Only in **Pack** |
| 4 | **Footprint**, **Textured model** | Boxes from above, or blocks. **Cutaway** takes the upper half off, so you see the rooms |
| 5 | The timeline | Drag it to any step. The arrows go one step back or forward |
| 6 | **Start**, **Next piece**, **Next rejection**, **Final layout** | Jump to the steps that matter |
| 7 | **Structure**, **Graph**, **Placement**, **Themes** | The settings. **Views** has **Structure** and **Placement**, for the two pictures |
| 8 | **Assembly limits** | How far it may grow |

In **Footprint** a blue box is the current piece, green boxes were there before, and a red box did not fit. The orange dot is the connector that is being tried. Click a box to jump to the step in which it was placed. The line under the buttons names the step, and a click on it opens the piece or the pool. The small arrow at the end of the buttons (**Save structure image**) saves the plan as a PNG file. To take the blocks out of Studio, choose **Textured model** and click **Download** at the bottom right of the picture. [Download blocks](/iris/studio/47-download-blocks) explains the two kinds of files.

| Step | What happens |
|---|---|
| **PLACE** | A piece found its place. The angle tells how far it was turned |
| **CONNECT** | Iris looks at a connector and searches for a partner |
| **REJECT** | A piece was tried and did not fit |
| **FALLBACK** | Nothing fitted, so Iris goes on with the fallback pool |
| **END** | This branch stops here |

### Why a piece did not fit

| What you read | What it means | What helps |
|---|---|---|
| **Collision**, or **Overlaps a placed piece** with Iris | Something already stands there | Normal in a dense village. Smaller pieces, or a corridor between two rooms, make more room |
| **Beyond structure range**, or **Outside structure radius** | The piece would lie too far from the start | Raise **Radius in chunks** |
| **No matching connector**, or **No connector named … on this channel** | No connector of the piece has the name this connector asks for | Compare **Target** here with **Name** on the other piece. They must be exactly the same |
| **No allowed rotation faces …** | The name fits, but the piece cannot be turned the right way | Switch on **Rotatable**, or give the piece a connector on that side |
| **Top direction does not align** | One of the two is upside down or tilted | Choose the same **Top**, or `ROLLABLE` as **Joint** |
| **Piece depth or count limit**, or **Disallowed depth** and **Placement limit reached** | The [rules](#rules-of-a-piece) of the piece forbid it here | Change the rules |
| **Missing piece or object** | A file is not in the pack | [Repair the reference](/iris/studio/45-check-export#repair-a-missing-file) |
| **Missed chance …** | The **Chance** of the entry decided against it | Raise the chance |
| **Theme mismatch** | The piece belongs to another theme | Add the theme to the piece |
| **Depth limit** | The greatest depth is reached | Raise **Maximum depth**, or accept it. Branches have to end somewhere |
| **No available candidate** | Neither the pool nor its fallback had anything that fits | Add a small end piece to the fallback pool |
| **Empty entry** | An empty end was drawn on purpose | Lower its weight |

The browser draws a sketch with its own dice. It uses your pieces, names, limits and weights. Themes, required numbers of a piece and caps are checked only by Iris itself. A village in the world therefore looks like the sketches, but it is not one of them.

## Set the limits

These are on the tab **Structure** in **Pack**. The four pictures show the same seed with one number changed. The drawing always fills the frame, so a larger village has smaller squares.

![The Structure tab](https://media.volmitsoftware.com/iris-assets/studio/generators/jig-structure.webp)

| **Maximum depth** 1 | 2 | 4 | 7 |
|---|---|---|---|
| ![A square with cottages around it](https://media.volmitsoftware.com/iris-assets/studio/generators/jig-depth-1.webp) | ![A small village](https://media.volmitsoftware.com/iris-assets/studio/generators/jig-depth-2.webp) | ![A village](https://media.volmitsoftware.com/iris-assets/studio/generators/jig-base.webp) | ![A wide village](https://media.volmitsoftware.com/iris-assets/studio/generators/jig-depth-7.webp) |

| Name on screen | What it does | Default and limits | What changes |
|---|---|---|---|
| **Start pool** | The pool for the first piece | | **Edit pool** below opens it |
| **Maximum depth** | How many pieces a branch may have after the first | 7, from 1 to 30. The kits use 3 or 4 | Each step more can double the size of the structure. Large ones take longer to build in the world |
| **Radius in chunks** | How far from the start a piece may lie | 8, from 1 to 32 | 1 is 16 blocks. Pieces beyond it are rejected |
| **Mode** | `SPATIAL_JIGSAW` builds in all directions, also up and down. `PLANAR_JIGSAW` puts pieces of equal width on a flat grid and checks all four neighbors | `SPATIAL_JIGSAW` | The grid gives closed streets without gaps, and every piece has to fit it |
| **Failed branch** | What happens if a connector finds no partner | `FAIL_ASSEMBLY` | `FAIL_ASSEMBLY` throws the whole structure away. `TERMINATE_BRANCH` leaves this one end open. The kits use the second |
| **Require caps** | Every open end needs a piece marked **Terminal** | off | No corridor ends in bare rock. The fallback pool needs a small end piece that fits everywhere |
| **Compatibility** | `VANILLA_PORTABLE` allows only what a Minecraft datapack can do | `IRIS_EXTENDED` | Needed only for [an export as datapack](/iris/21b-jigsaw-resources#vanilla-datapack-export). It allows a depth of 20 and a radius of 8 at most, and **Failed branch** has to be `TERMINATE_BRANCH` |
| **Place mode** | How each piece meets the ground | `STRUCTURE_PIECE` | The pieces keep their height and are placed as they are. The other modes are those of [objects](/iris/20-object-placement) |
| **Workcell** **X**, **Y**, **Z**, **Workcell label** | The size and the name of the space in which you build a piece inside Minecraft. With `PLANAR_JIGSAW`, **Planar workcells** sets one for each kind of piece | 15 | Changes nothing in the world |
| **Block replacements** | Swaps blocks in all pieces, for example oak for spruce | none | One set of pieces can serve several biomes |
| **Loot** | Loot tables for the chests in the pieces | none | See [Fill a loot table](/iris/studio/61-entities-loot#fill-a-loot-table) |

> Give the fallback pool one small piece with a single connector, for example a wall with a closed door. Then every branch can end cleanly.
{.is-success}

## Place it in the world

A structure stands in the world only when a dimension, a region or a biome places it.

<div class="studio-demo">
<p><strong>More villages, closer together</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/jig-place-editor.webm" aria-label="Opening the Placement tab and changing the spacing and the separation of a village" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open the structure in **Pack** and click the tab **Placement** on its tab **Design**. Each dot on the map is a place where a structure may start.
2. Type `16` in **Spacing in chunks** and press `Enter`. There are four times as many villages.
3. Type `4` in **Separation** and press `Enter`.

![The Placement tab with the map of start points](https://media.volmitsoftware.com/iris-assets/studio/generators/jig-placement.webp)

The map shows the world of the **World seed** above it. **Views → Structures** has the same map under **Placement**. The line below counts the dots: a *candidate chunk* is a place where the structure may start. Click a dot to read its chunk. Drag over a part of the map to count the dots in it. Scroll to see more or less of the world. **View in 3D** opens the [3D world](/iris/studio/51-world-3d) at the selected place. Some of these places stay empty in the finished world, because the ground, the water or the height rules out a structure there.

In the browser Studio works the dots out itself, so they show how many there are and how far apart they lie. In the [desktop app](/iris/studio/73-desktop-app), or in a browser linked to it, **Sample placements** asks Iris for them, and **Use sketch** goes back.

Click **Add placement** to add the structure to another dimension, region or biome. In a biome it stands only where the start lies in that biome.

| Name on screen | What it does | Default and limits | What changes |
|---|---|---|---|
| **Placement ID** | A name for this placement | from the kit | Two placements with the same name and the same numbers share their squares, so their villages keep their distance from each other |
| **Distribution** | How the start points are spread | `RANDOM_SPREAD` | `RANDOM_SPREAD` divides the world into squares with one start each. `DENSITY` rolls the dice for every chunk. `CONCENTRIC_RINGS` puts them in rings around the middle of the world, like strongholds |
| **Spacing in chunks** | The width of a square | 32, from 1 to 4096 | Half the number gives four times as many. 32 chunks are 512 blocks |
| **Separation** | The smallest distance between two starts, in chunks | 8 | Has to be smaller than the spacing. A high number makes the pattern regular |
| **Density** | The chance for each chunk | 0.02, from 0 to 1 | 0.02 is one in 50 chunks. Two can stand side by side |
| **Ring count**, **Ring distance**, **Ring spread** | How many there are in all, how many chunks lie between two rings, how many share a ring | 128, 32, 3 | |
| **Salt** | A number that shifts the squares | 165745296 | Give two structures with the same spacing different numbers, or they want the same places |
| **Anchor** | Where the structure stands | `LEGACY`. **Add placement** sets `SURFACE`, and a kit below the ground sets `HEIGHT_BAND` | `SURFACE` is on the ground. `HEIGHT_BAND` is anywhere between the two heights. `CAVE_FLOOR`, `CAVE_CEILING`, `CAVE_CENTER` and `CAVE_ANY` search for a cave. `LEGACY` follows the switch **Underground** |
| **Min height**, **Max height** | The allowed heights | -2032 and 2032 | On the surface, a start on lower or higher ground is skipped. Use it to keep villages off mountains |
| **Cave biomes** | Only in these cave biomes | all | Only with a cave anchor |
| **Search attempts** | How many spots of a chunk are tried | 8, from 1 to 64 | More attempts find a cave more often |
| **Vertical step** | The distance between two tries, up and down | 1, from 1 to 16 | |
| **Cave clearance** | How tall the cave must be | 3, from 1 to 64 | At least as tall as your start piece |
| **Terrain** | What happens to the ground around it | `SOURCE` | `SOURCE` and `PRESERVE` leave the ground alone. `BORE` clears the space of the structure first. `FORCE_CARVE` clears a larger space around it. Rooms below ground need one of the last two if their walls do not close |
| **Allow submerged starts** | The start may lie under water | off | |
| **Allow river crossings** | The structure may stand on rivers and ponds | off | Off skips a place when more than a tenth of it is river or pond. Switch it on for bridges and mills |
| **Remove from …** | Takes this placement away | | The structure file stays |

A change applies to land that does not exist yet. [Natural placement on the Iris page](/iris/21b-jigsaw-resources#natural-placement) explains every rule.

## Change what is drawn

A pool decides which pieces appear and how often.

<div class="studio-demo">
<p><strong>More cottages, fewer paths</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/jig-pool-editor.webm" aria-label="Opening the pool of a village, raising the weight of the cottage and looking at the result" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Village** in **Pack**, click **Design** and open the tab **Graph**. It lists every pool and every piece the structure can reach.
2. Click **Paths**. The pool opens.
3. Click the entry **Cottage**.
4. Type `12` in **Weight** and press `Enter`.
5. Click **Replay Village** at the top. More paths end in a cottage early, so the village is smaller.

![The Graph tab with the pools and pieces of a village](https://media.volmitsoftware.com/iris-assets/studio/generators/jig-graph.webp)

The Design tab of a pool:

![A pool with numbered places](https://media.volmitsoftware.com/iris-assets/studio/generators/jig-pool.webp)

| | Name | What it does | Default and limits | What changes |
|---|---|---|---|---|
| 1 | **Replay …** | Opens the structure this pool belongs to. **Used by** lists the pieces and structures that name it | | |
| 2 | **Add piece** | Puts another piece into the pool | | |
| 3 | **Empty end** | Adds an entry without a piece | | If it is drawn, the connector stays without a neighbor. Useful for a village that should fray out at its edge |
| 4 | An entry | A click selects it. The numbers at its end are weight and chance | | **Duplicate member** copies the selected entry, **Remove member** deletes it |
| 5 | **Fallback** | The pool for when nothing fits, and the only one at the greatest depth | none | Without it, ends stay open |
| | **Mandatory fallback** | This pool must close its ends with a **Terminal** piece | off | Like **Require caps**, for one pool only |
| 6 | **Weight** | How often this entry is drawn compared with the others | 1, at least 1 | 4 is drawn four times as often as 1 |
| | **Chance** | A roll before the draw | 1, from 0 to 1 | At 0.25 the piece takes part in one of four draws |

The fallback of a fallback is not used. A pool cannot be its own fallback, and a chain of fallbacks that leads back to its beginning shows as **Fallback loop at …** in the matches. It is fine when a pool leads to a piece that leads to the same pool again. This is how a corridor continues.

## Connect two pieces

Open **Pack → Building parts**, click a piece such as **Junction**, and then its tab **Design**.

![A piece with its connectors](https://media.volmitsoftware.com/iris-assets/studio/generators/jig-piece.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Connections**, **3D piece** | The plan from above, or the blocks. **Open model** opens the object |
| 2 | **Move on grid** | Click this, then a cell of the plan, to move the selected connector. Without it, a click on the plan selects a connector |
| 3 | The plan | North is at the top. Lighter cells are higher. An arrow is a connector, the orange one is selected |
| 4 | **Add connector** | Puts a connector on a side that has none |
| 5 | The connectors | Click one to select it. Its pool stands at the end of the line |
| 6 | **Connector**, **Matches**, **Piece**, **Rules** | The settings |

<div class="studio-demo">
<p><strong>Find out why a piece does not fit</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/jig-connect-editor.webm" aria-label="Reading the matches of a connector, finding a wrong name and correcting it" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click a connector, then **Matches**. Studio goes through the pool and its fallback and tells for each piece whether it can be attached.
2. Read the line under a piece. **Fits #1 at 90°** means that connector 1 of that piece fits after a quarter turn. **Target name mismatch** means that the names differ.
3. Click the piece. It opens with its connector.
4. Correct the **Name**. In the kits it is `iris:door`.
5. Go back and look at **Matches** again.

**Views → Structures** shows the matches of a piece as well, beside its plan.

![The matches of a connector, with the pool and its fallback](https://media.volmitsoftware.com/iris-assets/studio/generators/jig-matches.webp)

| Text in **Matches** | What it means |
|---|---|
| **Fits #… at …°** | The piece can be attached |
| **Different channel** | **Channel** is not the same on both sides |
| **Target name mismatch** | **Target** of this connector is not the **Name** of any connector there |
| **No opposing face** | The names match, but the piece cannot be turned so that both face each other |
| **Top direction mismatch** | Both face each other, but one is tilted |
| **No sockets** | The piece has no connector |
| **Ends branch** | An empty end |
| **Missing piece**, **Missing object**, **Missing pool …** | A file is not in the pack |
| **No pool entries** | The pool is empty |

A match here means that the connectors fit. In the finished structure, a collision or a limit can still keep the piece out.

### Connector

| Name on screen | What it does | Default | What changes |
|---|---|---|---|
| **Pool** | The bag from which the neighbor is drawn | | **Check matches** shows the result at once |
| **Direction** | The side the door faces | | The neighbor always faces the other way. `UP_POSITIVE_Y` and `DOWN_NEGATIVE_Y` connect floors |
| **Top** | Which way is up | | Matters for doors in floors and ceilings |
| **Joint** | `ALIGNED` keeps both tops the same way. `ROLLABLE` allows any | `ROLLABLE`. **Add connector** sets `ALIGNED` | |
| **X**, **Y**, **Z** | The block of the piece in which the door sits | the middle of a side | Two pieces touch at their doors. If the doors are at different heights, the floors do not meet |
| **Snap to face** | Moves the door to the middle of its side | | |
| **Name** | The name other pieces look for | `iris:door` from **Add connector** | |
| **Target** | The name this connector looks for | `iris:door` from **Add connector** | Different names keep things apart, for example `hills:road` for streets and `hills:room` for rooms |
| **Channel** | A second word that also has to match | empty | |
| **Final block** | The block that stands in the place of the door afterwards | air | `minecraft:structure_void` leaves whatever was there |
| **Selection priority** | The order of the connectors of this piece | 0 | Higher numbers are tried first. Give the main road a higher one, so it gets its room |
| **Placement priority** | The order in which attached pieces grow on | 0 | Higher numbers first |

### Piece

| Name on screen | What it does | Default | What changes |
|---|---|---|---|
| **Display name** | A name for you | | |
| **Fixed object** | The blocks | | **Import object** adds a file from your computer |
| **Rotatable** | Iris may turn the piece | on | Off only for pieces that have to face one way. They fit much less often |
| **Collidable** | The piece keeps its space for itself | on | Off lets others overlap it. Use it for helpers without blocks |

### Rules of a piece

![The Rules tab of a piece](https://media.volmitsoftware.com/iris-assets/studio/generators/jig-rules.webp)

| Name on screen | What it does | Default and limits | Example |
|---|---|---|---|
| **Terminal** | An end piece. Nothing is attached to it | off | A cottage, a closed wall |
| **Minimum depth**, **Maximum depth** | Where in the structure it may appear | 0 and 30 | Minimum 3 keeps a treasure room away from the entrance |
| **Minimum placements** | How many there have to be | 0, up to 512 | 1 guarantees a well. A structure without it is thrown away |
| **Maximum placements** | How many there may be | 0, which means any number | 1 for a single church |
| **Allowed themes** | Only in structures of these themes | all | |

### Themes

A theme makes a structure uniform. In the **Themes** tab of the structure you add names with a weight, for example `oak` with 3 and `stone` with 1. For each structure Iris draws one theme, and then uses only pieces that carry it or carry none.

## Structures with rules

A structure can also do without pieces and connectors. You name the buildings, and Iris arranges them by rules. Choose the kind with the row of buttons at the top of the **Structure** tab:

| Button | What Iris makes |
|---|---|
| **Start pool** | A structure from pieces and connectors, as on the rest of this page |
| **Site** | Objects in a ring, in a grid, along an avenue or scattered, for example a stone circle or a graveyard |
| **Town** | Buildings along roads around a square, with fields and gardens |
| **Compound** | Buildings inside a wall with towers and a gate |
| **Dungeon** | Rooms and corridors below the ground, on one or more floors |

> A click on another kind replaces the settings of the current one. A click on **Site**, for example, removes the start pool from the structure. **Undo** at the top right brings it back.
{.is-warning}

The tabs **Graph** and **Themes** belong to pieces, so they are not there for these kinds. In the browser you see the objects the structure names. With the [desktop app](/iris/studio/73-desktop-app) Iris plans the whole site, and you can go through the plan step by step. [Towns, castles and dungeons](/iris/studio/63b-generated-structures) shows how to make one, and [Generated structures](/iris/21c-generated-structures) explains every setting with examples.

To build pieces in Minecraft itself, see [Jigsaw structures](/iris/21-jigsaw-structures). [Jigsaw resources](/iris/21b-jigsaw-resources) has every field.
