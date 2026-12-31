---
title: "Course 9: Creatures and Loot"
description: "Let foxes and sheep live on the coast, decide what they drop and fill the chest in the lookout"
published: true
date: 2026-12-26T00:00:00.000Z
tags: "iris, iris-studio, course, creatures, spawners, loot"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---
In this lesson foxes move into the pine forest, sheep graze in the meadow and the chest in the lookout gets something worth climbing for.

![The spawn group of the foxes, with its hours, its creature and its settings](https://media.volmitsoftware.com/iris-assets/studio/course2/spawner.webp)

## The words you need

- **Spawn**: to appear. Minecraft puts creatures into the world while people play.
- **Entity**: one kind of creature with its settings, for example a fox with a name.
- **Spawn group**: the rule that brings an entity into the world: where, when and how many. Iris calls it a **spawner**. It is not the cage block from Minecraft's dungeons.
- **Loot table**: a list of items and how likely each one is. Creatures and chests use it.

Minecraft also brings its own animals. The **Vanilla biome** of a biome decides which ones: `minecraft:taiga` in the pine forest brings foxes, wolves and rabbits by itself. A spawn group of your own adds to them. You use it for more of one creature, for special ones or for exact hours.

## Foxes in the forest

<div class="studio-demo">
<p><strong>A spawn group for the forest</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/foxes-editor.webm" aria-label="Creating the spawn group Woodland foxes for the pine forest" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the plus beside **Spawns** in the tree. The window **New spawn group** opens.
2. Type `Foxes` in **Name**.
3. Click the box beside **Start with** and choose **Woodland foxes**. It fills in the creature and the hours.
4. Click the box beside **Spawn in** and choose **Pine Forest**.
5. Click **Create** at the end of the window. In a low window you have to scroll down to it.

Studio makes two things that belong together, both named **Foxes**. The one under **Creatures** is the fox. The one under **Spawns** is the spawn group, which decides when it comes. It opens on its tab **Design**. The pine forest already points to it.

![The settings of the spawn group with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/course2/spawner-panel.webp)

| | Name | What it does | Starts with | Another value |
|---|---|---|---|---|
| 1 | **Day**, **Night**, **Any time** | The hours in which new foxes may appear. The blue strip under **Active hours** shows them. `6` is sunrise, `18` is sunset | **Night**, from `18` to `6` | **Any time** lets them come by day too. For your own hours, use **Start hour** and **End hour** |
| 2 | **Entity 1** | Which creature comes. **Min** and **Max** are the size of the group | `1` to `2` | `3` to `5` brings a pack |
| | **1 in** | Only matters with several entities in the list. The lower number comes more often | `1` | A second entity with `10` comes about once for every ten foxes |
| 3 | **Chunk limit** | How many animals a chunk may hold before no more come | `2` | Higher fills the forest. `1` keeps it quiet |
| 4 | **Light min**, **Light max** | How bright the place has to be, from `0` (dark) to `15` (sunlight) | `0` to `15`, so any light | `0` to `7` for creatures that hide from the light |
| 5 | **Add maximum rate** | How often it may happen in the whole world | No limit | Use it for rare visitors, for example one every ten minutes |
| 6 | **Assign spawn group** | Adds the same spawn group to one more biome or region. One that no biome uses does nothing | | |

**Weather** can wait for rain or thunder. **Group** (**Position** in the window of a new spawn group) says where in the land the creature appears: `NORMAL` on the ground, `CAVE` in caves, `UNDERWATER` in the sea and `BEACH` in shallow water at a shore.

## Sheep with their own drop

<div class="studio-demo">
<p><strong>What a creature leaves behind</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/sheep-editor.webm" aria-label="Creating grazing sheep with Replace vanilla drops and adding an item to their loot table" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the plus beside **Spawns** again. Type `Sheep` in **Name** and choose **Grazing sheep** beside **Start with**.
2. Choose **Meadow** beside **Spawn in**.
3. Set **Replace vanilla drops** to **True**. A row named **Drop item** appears. It is the first item of the table, so leave the white wool in it. Click **Create**. This time you get a third part, a loot table.
4. Click **Loot** in the tree and then **Sheep drops**. The table holds white wool, one to three pieces. The chest above it shows one example, and **Roll** makes another.
5. Click **Add item**, type `mutton` and choose it. Type `2` in **Maximum picks**, so that one sheep can drop both.

> **Replace vanilla drops** means replace. These sheep drop only what is in your table. Leave it on **False** if the usual drops are fine.
{.is-info}

Only the sheep of your own spawn group use the table. A sheep that Minecraft brings by itself drops what it always drops.

## Fill the chest in the lookout

The tower has a chest on its top floor. It is empty until you say what belongs in it.

<div class="studio-demo">
<p><strong>A loot table for every chest</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/chest-editor.webm" aria-label="Creating the loot table Lookout chest and adding it to the dimension" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the plus beside **Loot** in the tree. Type `Lookout chest` in **Name** and click **Create**.
2. The table is empty. Click **Add supplies** to get bread, torches and iron ingots.
3. Type `4` in **Maximum picks**, `2` in **Minimum picks** and `8` in **Attempts**, each followed by Enter. With `1` in **Maximum picks**, a chest would hold one kind of item.
4. Click **Roll** a few times. Each time the chest above the list shows what a player might find. The percentage at the end of a line says how many chests hold that item.

This is how the table decides what a chest holds:

![The loot table of the chest with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/course2/loot-table.webp)

| | Name | What it does | Starts with | Another value |
|---|---|---|---|---|
| 1 | **Add item** | Adds one item to the list | | |
| 2 | **Add supplies** | Adds bread, torches and iron at once | | |
| 3 | **Min**, **Max** | How many of the item you get when it is picked | `1` to `4` | `1` to `1` for a single precious thing |
| 4 | **1 in** | How rare the item is. `1` is always, `10` is one time in ten | `1` | Give good things a high number |
| 5 | **Minimum picks**, **Maximum picks** | How many entries of the list you get | `1` and `5` | `2` to `5` makes a well-filled chest |
| 6 | **Attempts** | How often Iris may roll until it has enough | `10` | Set it higher than **Maximum picks** when the list has rare items, since a failed roll uses up an attempt |

The table is ready, but no chest knows it yet. Tell the dimension to use it:

5. Click **Dimension** in the tree and then the tab **Settings**. Type `loot` in **Find a setting** and click **Add** in the row **loot**.
6. Click **Add** in the row **tables**. Studio fills in one table of your pack. If it is not **Lookout chest**, click it and choose **Lookout chest**.

This table now fills every chest that Iris places in Pine Coast. You can also give loot to one region or one biome. Their settings have the same row **loot**. **mode** says how the tables come together:

| **mode** | What happens |
|---|---|
| `ADD` | The tables of the dimension, the region and the biome are used together. This is the default |
| `REPLACE` | Uses these tables and none from the wider area |
| `CLEAR` | No loot from the wider area, and none from here |
| `FALLBACK` | Uses these tables only for chests that have no table of their own |

Chests in Minecraft's own shipwrecks and ruins keep the loot Minecraft gives them.

## Check your work

- In the tree, **Creatures** and **Spawns** each list **Foxes** and **Sheep**. **Loot** lists **Sheep drops** and **Lookout chest**, next to **Temple Offering**, which came with the stone circle.
- Open each spawn group and its tab **Uses**. **Used by** names the biome it belongs to.
- There is no **Project issues** sign at the top right.

Save a ZIP and rename it to `pine-coast-9.zip`.

Creatures and chests do nothing in the browser. You meet the foxes in the [last lesson](/iris/studio/21-course-play).

## Next

Everything is in place. Next you [check the pack, save it and keep versions](/iris/studio/20-course-check).
