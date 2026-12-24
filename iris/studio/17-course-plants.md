---
title: "Course 7: Plants and Trees"
description: "Fill the bare land with grass, flowers, pines, boulders and sea plants"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris, iris-studio, course, plants, trees, decorators"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---
Pine Coast has land, water and caves, but nothing grows on it. In this lesson you add grass and ferns, patches of flowers, a pine of your own, boulders and plants on the sea floor. At the end the coast looks like this:

![Finished land: pine forest, meadow and mountains around the sea](https://media.volmitsoftware.com/iris-assets/studio/course2/plants-done.webp)

## The words you need

- **Ground cover**: small plants that take up one or two blocks, such as grass, ferns and flowers. Iris calls one set of them a **decorator**.
- **Object**: something made of many blocks, such as a tree or a boulder. Iris puts copies of it into the land.
- **Procedural object**: an object that Studio builds from a recipe. One recipe gives several trees that look alike but are not the same.
- **Chunk**: a piece of land 16 by 16 blocks. Iris decides chunk by chunk how many objects it plants.
- **Chance**: how often something happens, from `0` to `1`. `0.1` is one time in ten, `1` is always.

Plants and objects belong to a biome. A fern you add to the pine forest does not grow in the meadow.

## Cover the forest floor

<div class="studio-demo">
<p><strong>Add ferns to the pine forest</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/ferns-editor.webm" aria-label="Opening the pine forest in Geography, adding Forest ferns, raising the chance and walking through the result" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Geography** in **Views**, or press `9`. Click `biomes/pine-forest` in the list.
2. On the right, under **Vegetation and objects**, click **Add ground cover**. Choose **Forest ferns**.
3. The set opens with its settings. Type `0.4` in **Chance** and press Enter.
4. Click **Walk around** (the footprints under the picture). Move with `W`, `A`, `S` and `D` and hold the mouse button to look around. Press Escape to leave.

![The settings of one set of plants, with numbers](https://media.volmitsoftware.com/iris-assets/studio/course2/cover-panel.webp)

| | Name | What it does | Starts with | Another value |
|---|---|---|---|---|
| 1 | **Add ground cover** | Adds one more set of plants to this biome | | |
| 2 | **Place** | Where the plants stand. `NONE` is the normal ground | `NONE` | `SEA_FLOOR` puts them under water, `SHORE_LINE` along the water's edge, `SEA_SURFACE` on top of the water, `CEILING` on cave roofs |
| 3 | **Chance** | How much of the ground gets a plant | `0.24` for ferns | Higher gives a thicker carpet. Above `0.6` you hardly see the ground. `0.01` is one block in a hundred, and you hardly see the plants |
| 4 | **Blocks** | The plants in the set. The number behind **×** is the share of each one | Each `1` | Fern `3` and grass `1` gives three ferns for every tuft of grass |
| 5 | **Stack** | How many blocks high a plant grows, from **Min** to **Max** | `1` and `1` | Only for plants that grow upwards, such as kelp or sugar cane |
| 6 | The picture with a name | How the plants spread over the land | `STATIC` | `STATIC` spreads them evenly. A style such as `SIMPLEX` makes patches |
| 7 | **Remove** (the X) | Takes the set away | | |

The same place with two chances:

| `0.05` | `0.6` |
|---|---|
| ![A few single ferns on the forest floor](https://media.volmitsoftware.com/iris-assets/studio/course2/ferns-few.webp) | ![Ferns and grass cover the forest floor](https://media.volmitsoftware.com/iris-assets/studio/course2/ferns-many.webp) |

Each biome can have as many sets as you like, and they share the ground. Where two sets want the same block, Iris picks one of them.

## Flowers in patches

<div class="studio-demo">
<p><strong>A meadow with patches of flowers</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/flowers-editor.webm" aria-label="Adding Meadow grass and Wildflowers to the meadow and changing the style, the chance and the spread zoom of the flowers" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click `biomes/meadow` in the list. Turn the mouse wheel over the picture until the meadow fills it.
2. Click **Add ground cover** and choose **Meadow grass**. Do it again and choose **Wildflowers**.
3. The flowers are spread evenly, like sprinkles on a cake. Click the picture named **STATIC**, type `SIMPLEX` and click the entry **SIMPLEX**. The flowers disappear, because the chance is too low for this pattern.
4. Type `0.3` in **Chance** and press Enter. The flowers are back, and they grow in patches.
5. Type `0.7` in **Spread zoom**, the field that appeared below **SIMPLEX**, and press Enter. The patches get smaller, and there are more of them.

One piece of meadow in the finished land, with both styles:

| `STATIC`, **Chance** `0.15` | `SIMPLEX`, **Spread zoom** `0.7`, **Chance** `0.3` |
|---|---|
| ![Finished land: single flowers all over the meadow](https://media.volmitsoftware.com/iris-assets/studio/course2/flowers-even.webp) | ![Finished land: patches of flowers with plain grass between them](https://media.volmitsoftware.com/iris-assets/studio/course2/flowers-patches.webp) |

Why does the chance have to change? The style gives every block a number from `0` to `1`, and a plant grows where that number is not above the chance. `STATIC` hands out all numbers equally often, so `0.15` means 15 of 100 blocks. In `SIMPLEX` low numbers are rare, and they lie together. With `0.15` not one flower grows. With `0.3` you get about as many flowers as before, but in patches. For another pattern, start at `0.25` and raise the chance in steps of `0.05` until the picture shows enough.

| **Spread zoom** | What you get with `SIMPLEX` |
|---|---|
| `0.4` | Many small tufts, about 4 blocks wide |
| `0.7` | Patches of about 10 blocks |
| `1` | Patches of about 25 blocks |
| `3` | Areas larger than most meadows. Some meadows are full of flowers and others have none, so the piece in the picture may be empty |

> The picture in **Geography** shows the size and the number of the patches. In Minecraft they lie in other places.
{.is-info}

## Build a pine

Trees are objects. You can take a ready-made one or let Studio build one from a recipe. Start with a recipe, because one recipe gives you six different pines.

<div class="studio-demo">
<p><strong>A pine from a recipe</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/pine-editor.webm" aria-label="Opening Procedural, choosing Tall spruce, naming it trees/pine and removing the branches" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Procedural** in **Views**, or press `T`. Click **New template** and choose **Tall spruce**.
2. Type `trees/pine` in **Resource key**. A resource key is the name of a file in the pack. The part before the `/` is a folder, which keeps all your trees together.
3. Click **Create procedural object**. The tree appears with its parts listed under **Hierarchy**: a stem, branches with a crown on each, and one big crown. In a wide window this list stands left of the tree, in a narrow one at the top right as in the picture below.
4. A pine on a windy coast is slim. Click **1 Branches** and then the bin (**Remove part**).
5. Click the small pictures under **Sketch · 6 variants** to see the six trees this recipe makes.

![The designer with a slim pine and four numbered places](https://media.volmitsoftware.com/iris-assets/studio/course2/pine-designer.webp)

| | Name | What it does |
|---|---|---|
| 1 | **New template** | Starts another recipe: other trees, bushes, boulders, arches, mushrooms |
| 2 | **Hierarchy** | The parts the tree is made of |
| 3 | **Sketch · 6 variants** | The different trees. Iris picks one of them for every place |
| 4 | **Placement** | Puts the tree into a biome |

[Procedural objects](/iris/studio/56-procedural) explains every part. For now, this pine is good enough to plant. A recipe grows nowhere until a biome places it, and that is the next step.

## Plant a forest

<div class="studio-demo">
<p><strong>From one tree to a forest</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/forest-editor.webm" aria-label="Placing the pine in the pine forest with a chance of 1 and a density of 3" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Placement**, the last tab on the right. In a narrow window its name may be cut off. Then click **Place object**.
2. Choose `biomes/pine-forest.json`. **Object placement** opens and shows a piece of the forest with the trees in it. The picture follows every number you type.
3. Type `1` in **Chance per chunk** and press Enter. Every chunk gets trees now.
4. Type `3` in **Density per chunk** and press Enter.
5. Click **Add placement**. The window closes and Studio opens the tab **Pack** with `biomes/pine-forest.json`, the file that holds the placement.

![Object placement with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/course2/placement-panel.webp)

| | Name | What it does | Starts with | Another value |
|---|---|---|---|---|
| 1 | **Chance per chunk** | How many chunks get this object | `0.1` | `0.1` is one chunk in ten: good for boulders. `1` is every chunk: good for a forest. `0.02` is one in fifty: good for something special |
| 2 | **Spacing** | The smallest distance between two of them, in blocks | `0` | Above `0`, each chunk gets one at most and **Density per chunk** goes away. Use it for big trees that must not touch |
| 3 | **Density per chunk** | How many Iris tries to put in a chunk | `1` | Higher is thicker. You can walk through a forest with `3`, and `6` is a wall of trees. Some tries fail on water or steep ground, so you get a few less than the number |
| 4 | **Surface** | What the object stands on | **Ground** | **On water**, **Underwater** or **In caves** |
| 5 | **Placement mode** | How the object meets a slope | `CENTER_HEIGHT` | `CENTER_HEIGHT` fits trees. For wide objects on slopes, `STILT` fills the gap below with blocks and `VACUUM` shapes the ground to fit |
| 6 | **Add placement** | Writes it into the biome | | |

| Density `1` | Density `6` | Spacing `24` |
|---|---|---|
| ![A few single pines](https://media.volmitsoftware.com/iris-assets/studio/course2/forest-thin.webp) | ![A thick pine forest](https://media.volmitsoftware.com/iris-assets/studio/course2/forest-thick.webp) | ![Pines with room around each of them](https://media.volmitsoftware.com/iris-assets/studio/course2/forest-spaced.webp) |

The same pine may grow in several biomes. Give it to the highlands too, and the forest thins out towards the peaks instead of stopping at a line:

1. Click **Views** and **Procedural**, then `trees/pine` in the list.
2. Click **Placement** and **Place object** and choose `biomes/highlands.json`.
3. Type `0.3` in **Chance per chunk** and leave **Density per chunk** at `1`. Click **Add placement**.

## Add boulders from the library

You do not have to build everything. Studio brings the objects of the big Iris worlds with it.

<div class="studio-demo">
<p><strong>Ready-made boulders for the highlands</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/rocks-editor.webm" aria-label="Finding a boulder in the Iris templates and adding it to the highlands" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Overview** in the top bar, then **My templates** and **Browse Iris templates**.
2. Click **Objects** and type `boulder` in **Find an Iris template**. Click **Boulder1**.
3. Click **Leave unassigned** beside **Place in** and choose `biomes/highlands.json`.
4. Click **Add to project**. Studio copies the boulder into your pack, adds a placement with a chance of `0.1` and opens the file in the tab **Pack**.

A copy belongs to you. Changing it does not change the library, and the pack works on every server without anything else.

## Plants under water

The sea floor is a biome like any other. Only the **Place** of the plants is different.

<div class="studio-demo">
<p><strong>Kelp on the sea floor</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/kelp-editor.webm" aria-label="Adding a set to the sea, choosing SEA_FLOOR, changing the block to kelp_plant and making it 3 to 12 blocks high" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Views** and **Geography**, then `biomes/sea` in the list. Click **Add ground cover** and choose **Meadow grass**. It is only a set to start from.
2. Click the box beside **Place** and choose `SEA_FLOOR`.
3. Click the picture of the grass. The block list opens. Type `kelp` in **Find a block**, click **kelp plant** and then **Use block**. Do not take **kelp**, which is only the tip of the plant.
4. Type `3` and `12` in **Stack**. Each kelp grows between 3 and 12 blocks high. A group named **Tip** appears below. Leave it empty, and the top uses the same block as the rest.
5. Type `0.1` in **Chance** and press Enter.

The sketch in **Geography** draws the sea without the plants on its floor. You meet them when you dive in Minecraft.

Add a second set in the same way for the ground between the kelp: `SEA_FLOOR`, the block `seagrass`, **Stack** `1` and `1`, **Chance** `0.3`.

> Only plants that live under water survive there: `seagrass`, `kelp_plant`, `sea_pickle` and living coral. Grass or a fern on the sea floor takes the place of the water and leaves a dry hole.
{.is-warning}

An object can stand under water too. Choose **Underwater** under **Surface** in **Object placement**. A boulder on the sea floor is a nice find for a diver.

## Take something away again

You will add things that do not fit. Nothing is lost: every change can go back.

<div class="studio-demo">
<p><strong>Remove a set and bring it back</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/remove-editor.webm" aria-label="Removing the mushrooms from the meadow, undoing the change and repeating it" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

| You want to remove | Do this |
|---|---|
| A set of plants | Open the biome in **Geography** and click the X (**Remove cover 2**) at the end of its line |
| A tree or a boulder from one biome | The same place. Objects stand above the plants under **Vegetation and objects**, each with its own X |
| The tree itself, everywhere | Remove it from the biomes first. Then open it in **Procedural** or **Objects** and choose **Manage resource**, **Delete**, **Delete resource** |
| Your last step | **Undo** in the top bar, or `Ctrl` + `Z` (`Command` + `Z` on a Mac) |

The X takes the plant out of the biome and leaves its file in the pack. You can place it again at any time.

## Check your work

- **Geography** shows two sets of plants in `biomes/meadow`, one in `biomes/pine-forest` and two in `biomes/sea`.
- `biomes/pine-forest` lists **pine** under **Vegetation and objects**. `biomes/highlands` lists **pine** and **boulder1**.
- Click **Views** and **3D world**. At the bottom right, click the arrow beside the footprints and then a piece of open ground between the pines. You stand there and see pines, ferns between them and the ground here and there. Escape ends the walk.
- Click **Overview** in the top bar. Before this lesson it had three **Design observations**, one for each land biome without vegetation. They are gone.

Save a ZIP and rename it to `pine-coast-7.zip`.

## Next

The coast is green. Next it gets something to find: [buildings and structures](/iris/studio/18-course-structures).
