---
title: "Iris Studio: Vegetation"
description: "Choose the trees, flowers and ground plants of a dimension in the Vegetation step"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, wizard, plants, trees"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

**Vegetation** is step 10 of a new dimension, and step 8 with the foundation **End**. You decide whether the regions from the library keep their own plants, and you design one tree and one flower for your own biomes. Everything else about plants comes later, in the workspace.

![The Vegetation step with eight numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard2/vegetation.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Regional vegetation and objects** | Keeps or removes the plants of the regions from the library |
| 2 | **Procedural trees** | Puts a tree of your own design on your own biomes |
| 3 | **Trunk height** | Height of the trunk in blocks |
| 4 | **Branches** | Number of branches |
| 5 | **Trunk · oak log** | The block of trunk and branches |
| 6 | **Canopy · oak leaves** | The block of the leaves |
| 7 | **Poppies** | Red flowers on the ground |
| 8 | **Region**, **Tree** | The whole region, or one tree up close |

Your own biomes are the starter biome and every biome you added in [Biomes](/iris/studio/33-wizard-regions-biomes). The settings under **Starter and custom biomes** are about these only.

## Plants of the library regions

Each region from the library brings its own trees, grass, flowers, rocks and fallen logs. The switch **Regional vegetation and objects** keeps them all or removes them all.

| True | False |
|---|---|
| ![Hills with rivers and an orange forest with some tall dark redwoods](https://media.volmitsoftware.com/iris-assets/studio/wizard2/plants-on.webp) | ![The same hills with bare green and brown ground](https://media.volmitsoftware.com/iris-assets/studio/wizard2/plants-off.webp) |

Leave it on for a finished landscape. Turn it off when you like the shape and the colors of the regions and want to plant them yourself. The files of the regions stay as they are, without the lists `objects`, `proceduralObjects` and `decorators` in their biomes.

The switch is missing when the design has no regions from the library, for example with **Blank**.

## Design a tree

A procedural tree is a set of rules. Iris grows each tree from it, with small differences, so a forest does not look like copies of one tree. This one has six variants.

<div class="studio-demo">
<p><strong>From bare hills to a forest</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard2/trees-clip-editor.webm" aria-label="Turning on procedural trees, making the trunk 20 blocks high with 12 branches, choosing cherry leaves and looking at the forest" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Turn on **Procedural trees**. Trees appear on the hills.
2. Click **Tree** above the preview to see one of them up close. Turn it with the right mouse button.
3. Type `20` in **Trunk height**.
4. Type `12` in **Branches**. The gaps between the leaves close.
5. Click **Canopy · oak leaves**. The block list opens.
6. Type `cherry leaves` in **Find a block**, click the block and click **Use block**.
7. Click **Region** to see the forest.

| Without trees | **Trunk height** 8 | **Trunk height** 24 |
|---|---|---|
| ![Bare green hills](https://media.volmitsoftware.com/iris-assets/studio/wizard2/trees-off.webp) | ![Hills with small round trees](https://media.volmitsoftware.com/iris-assets/studio/wizard2/trees-on.webp) | ![The same hills with tall trees](https://media.volmitsoftware.com/iris-assets/studio/wizard2/trees-tall.webp) |

### Height of the trunk

The branches start halfway up and spread to the top. Each one ends in a ball of leaves. The balls keep their size, so a short tree is one round crown and a tall tree shows its separate balls. Studio fits every tree into the picture. Compare the shapes here, and use the pictures above to compare the size.

| 4 | 8 | 20 | 40 |
|---|---|---|---|
| ![A low bush-like tree](https://media.volmitsoftware.com/iris-assets/studio/wizard2/tree-height-4.webp) | ![A round tree](https://media.volmitsoftware.com/iris-assets/studio/wizard2/tree-height-8.webp) | ![A tall tree with separate balls of leaves](https://media.volmitsoftware.com/iris-assets/studio/wizard2/tree-height-20.webp) | ![A very tall thin tree with small balls of leaves far apart](https://media.volmitsoftware.com/iris-assets/studio/wizard2/tree-height-40.webp) |

### Number of branches

| 1 | 5 | 12 | 30 |
|---|---|---|---|
| ![A tree with one ball of leaves](https://media.volmitsoftware.com/iris-assets/studio/wizard2/tree-branches-1.webp) | ![A tree with a loose crown](https://media.volmitsoftware.com/iris-assets/studio/wizard2/tree-branches-5.webp) | ![A tree with a closed crown](https://media.volmitsoftware.com/iris-assets/studio/wizard2/tree-branches-12.webp) | ![A tree with a thick crown](https://media.volmitsoftware.com/iris-assets/studio/wizard2/tree-branches-30.webp) |

On a trunk of 8 blocks, 30 branches look much like 12, because the leaves already touch. A taller trunk has more room and needs more branches for a full crown.

### Trunk and canopy

Any block works, also ones that do not grow on trees.

| Oak log, oak leaves | Cherry log, cherry leaves | Mushroom stem, red mushroom block |
|---|---|---|
| ![An oak](https://media.volmitsoftware.com/iris-assets/studio/wizard2/tree-height-8.webp) | ![A pink cherry tree](https://media.volmitsoftware.com/iris-assets/studio/wizard2/tree-cherry.webp) | ![A red and white mushroom tree](https://media.volmitsoftware.com/iris-assets/studio/wizard2/tree-mushroom.webp) |

## Flowers

**Poppies** puts poppies on 15 of 100 blocks of ground. From far away they color the hills red.

| **Poppies** off | **Poppies** on |
|---|---|
| ![Green ground between the trees](https://media.volmitsoftware.com/iris-assets/studio/wizard2/trees-on.webp) | ![Red-brown ground between the trees](https://media.volmitsoftware.com/iris-assets/studio/wizard2/poppies-on.webp) |

Some foundations bring a ground plant without asking: short grass with Standard Overworld, ferns and jungle saplings with Tropical, alliums with Fantasy, crimson roots with Underworld and red mushrooms with Cavernous. A biome you add to your design brings the plants of its own style in the same way.

## Every setting of the step

| Name on screen | What it does | Start and limits | What changes in the world | File and field |
|---|---|---|---|---|
| **Regional vegetation and objects** | Plants, rocks and logs of the library regions | True | False gives bare ground in these regions. Their buildings and ruins stay, see [Structures](/iris/studio/38-wizard-structures) | `biomes/wild/…`: `objects`, `proceduralObjects`, `decorators` |
| **Procedural trees** | Your own tree on your own biomes | On for Standard Overworld, Tropical and Fantasy | In 4 of 10 chunks Iris tries to place two trees. A tree is left out where it finds no room | `procedural/trees/canopy.json`, and `proceduralObjects` in `biomes/*.json` |
| **Trunk height** | Blocks from the ground to the top of the trunk | 8, 16 for Tropical, 12 for Fantasy. From 2 to 128 | Taller trees, up to 2 blocks more than the number. The leaves spread over the upper half | `canopy.json`: `parts[0].stem.length` |
| **Branches** | Branches on each trunk | 5, from 1 to 64 | A thicker crown and more shade below | `canopy.json`: `branches.count` |
| **Trunk** | Block of trunk and branches | Oak log, jungle log for Tropical, cherry log for Fantasy | Color, and the wood players get | `canopy.json`: `materials`, role `wood` |
| **Canopy** | Block of the leaves | Oak leaves, jungle leaves for Tropical, cherry leaves for Fantasy | Color | `canopy.json`: `materials`, role `crown` |
| **Poppies** | Flowers on 15 % of the ground | False | Red color, and dye for players | `biomes/*.json`: `decorators` |

## What it affects in other steps

- These trees do not grow under water. The more water you choose in [Water](/iris/studio/35-wizard-water), the fewer of them find a place.
- Plants of the library regions belong to their biomes. If you take a region out in [Regions](/iris/studio/33-wizard-regions-biomes), its plants go with it.
- **Regional vegetation and objects** also adds many files. [Review](/iris/studio/39-wizard-review) counts them under **Trees**, **Plants and rocks** and **Objects**.

## Everything this step leaves for later

The wizard makes one tree and one flower. After **Create project** you can change every plant:

| I want | Where |
|---|---|
| More or fewer trees | **Biomes** in the tree, then the biome, **Design** and [Geography](/iris/studio/52-geography): the numbers **Chance** and **Density** of the tree under **Vegetation and objects** |
| Another kind of tree in one biome | The plus beside **Trees** in the tree makes a [procedural tree](/iris/studio/56-procedural). **Place** over its picture adds it to the biome |
| Roots, curved trunks, fruit, hanging leaves | **Trees** in the tree, then the tree, **Design** and [Parts](/iris/studio/56-procedural) |
| Grass, ferns, mixed flowers, sugar cane, plants under water | **Add ground cover** in the [Geography](/iris/studio/52-geography) of the biome. [Surfaces and decorators](/iris/16-surfaces-decorators-deposits) explains every setting |
| Kelp, seagrass and lily pads in rivers and ponds | **[Water](/iris/studio/60-hydrology)** in the tree, button **Add water plant** on the tabs **Channels** and **Ponds** |
| Boulders, fallen logs and other models | **Plants and rocks** and **Objects** in the tree, see [Objects](/iris/studio/54-objects) |
