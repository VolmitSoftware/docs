---
title: "Iris Studio: Creatures and loot"
description: "Add creatures to your dimension, decide when and where they appear, and choose what they drop and what chests hold"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, entities, spawners, loot, markers"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

The group **Life** in the tree on the left holds everything that lives in your dimension and everything a player can find there. You use it to make a night guard for one forest, to give him a sword, and to decide what lies in the chest behind him.

It has four lists: **Creatures**, **Spawns**, **Loot** and **Markers**. The arrow beside a list opens it, and the plus makes a new entry. The tab **Design** of an entry is its editor.

## Four things that work together

| Thing | The question it answers | Example |
|---|---|---|
| [Creature](/iris/studio/01-concepts#entity) | *Who is it?* One creature with its gear, name and behavior | A skeleton called Hill Guard with an iron helmet |
| [Spawn group](/iris/studio/01-concepts#spawner) | *When and how many?* The hours, the light, the size of a group | One or two guards between 20:00 and 5:00 |
| [Loot table](/iris/studio/01-concepts#loot-table) | *What is in it?* A list of items with chances | Bones often, iron sometimes |
| [Marker](/iris/studio/01-concepts#marker) | *On which block exactly?* A spot inside an object such as a ruin | On the chiseled stone in the middle of a shrine |

A spawn group works only when something carries it. The files of Iris call it a *spawner* and a creature an *entity*, and so do some names on this page. What carries it is the *dimension* (everywhere), a *region*, a *biome*, or a marker.

Iris adds its creatures to the ones Minecraft makes by itself. A biome keeps the normal animals and monsters of the Minecraft biome it is based on.

## Make a group of creatures

A new spawn group can bring its creature and its loot along, so that you make all of them in one step.

<div class="studio-demo">
<p><strong>A night guard for one forest</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/people-group-editor.webm" aria-label="Making a spawn group with Night patrol, a name, a biome and its own drops" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the plus beside **Spawns**.
2. Choose **Night patrol** under **Start with**. The fields below fill in.
3. Type `Hill guard` in **Name**.
4. Type `Hill Guard` in **Name tag**.
5. Click **Spawn in** and choose the biome.
6. Switch on **Replace vanilla drops** if the creature should drop something else than usual.
7. Click **Create**.

The spawn group opens, already connected to the creature, the loot table and the biome.

| Name on screen | What it does | What changes |
|---|---|---|
| **Blank** | An empty spawn group without a creature | The fields from **Creature** down appear with one of the others |
| **Grazing sheep** | Up to 4 sheep between 6 and 18 o'clock | It fills in the fields, and you can change every one of them. The same goes for the next four |
| **Woodland foxes** | Up to 2 foxes from 18 to 6 | |
| **Night patrol** | Up to 2 skeletons from 20 to 5 | |
| **Cave spiders** | Up to 3 cave spiders underground, at any hour | |
| **School of fish** | Up to 5 cod in water, at any hour | |
| **Name** | The name of everything you make here | |
| **Name tag** | The name over the head | Leave it empty for an ordinary animal |
| **Creature** | The kind of creature | |
| **Position** | On land, in caves, in water or at the beach | See [Where they appear](#where-they-appear) |
| **Surface** | The ground the creature needs | See [Surface](#creature) |
| **Spawn in** | The dimension, region or biome that carries the spawn group | A biome keeps the creature in one landscape. The dimension puts it everywhere the position fits |
| **Initial population** | Places the group once, when a piece of the world is made | Good for herds and villagers. The hours do not count then, and killed creatures do not come back |
| **Use object marker** | Ties the group to a block in an object | Replaces **Spawn in**. You [mark the block](#put-a-creature-on-a-certain-block) afterwards |
| **Replace vanilla drops** | Makes a loot table with one item | The **Drop item** appears below |

The colored strip shows the active hours, and the line under it counts the new files.

## Decide when they appear

<div class="studio-demo">
<p><strong>Hours, light and group size</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/people-spawner-editor.webm" aria-label="Setting the hours, the light limit, the chunk limit and the group size and adding a second creature" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open the arrow beside **Spawns** and click the group.
2. Click **Night**. The strip shows 18 to 6.
3. Type `7` in **Light max** and press `Enter`. The guards stay away from torches.
4. Type `3` in **Chunk limit** and press `Enter`.
5. Type `3` in **Max** next to the guard and press `Enter`. A group now has up to three.
6. Click the plus next to **Ongoing spawns** and choose a second creature.

![A spawn group with numbered places](https://media.volmitsoftware.com/iris-assets/studio/generators/spawner.webp)

| | Name | What it does |
|---|---|---|
| 1 | The list | All spawn groups of the pack |
| 2 | The hours | Colored hours are active |
| 3 | **Ongoing spawns** | Creatures that keep coming. The plus adds one |
| 4 | **Initial population** | Creatures that are placed once, when the land is made |
| 5 | **Group** | On land, in caves, in water or at the beach |
| 6 | **Chunk limit** | How many may be in one chunk |
| 7 | **Day**, **Night**, **Any time** | Fills in the hours |
| 8 | **Light min**, **Light max** | The light in which they appear |
| 9 | **Add maximum rate per chunk** | A pause between two groups |

### How Iris picks a creature

About twice a second Iris looks at some of the chunks near players. For each one it collects every spawn group of the dimension, the region and the biome, and drops those whose hour, weather, light, rate or limit does not fit. From the rest it picks *one* entry and places its group. Nothing appears while the game rule for mob spawning is off.

### The entries

| Name on screen | What it does | Default and limits | What changes |
|---|---|---|---|
| **Entity 1**, **Entity 2** … | The creature | | |
| **Min**, **Max** | The size of a group | 1 and 1, at least 1 | Iris tries that many places. A creature without a suitable place is left out, so a group can be smaller |
| **1 in** | How seldom this entry is picked | 1, at least 1 | 1 is the most common. An entry with 5 is picked a fifth as often as one with 1. Entries of all spawn groups in the area compete with each other |

### Where they appear

| **Group** | Where Iris looks for a place | If the dimension carries it |
|---|---|---|
| `NORMAL` | On top of the ground | Only in land biomes |
| `CAVE` | In caves, with enough room for the body | In all biomes |
| `UNDERWATER` | Between the sea floor and the surface | Only in sea biomes |
| `BEACH` | The same, for shallow water | Only in shore biomes |

A spawn group on a region or a biome skips the last column, because you already chose the place.

### The gates

| Name on screen | What it does | Default and limits | What changes |
|---|---|---|---|
| **Chunk limit** | How many creatures of the same kind group (monsters, animals, fish) may be in the chunk | 1 | Higher numbers fill the land faster and give a server more creatures to move. For groups of four sheep set it to at least 4, or the group is cut |
| **Weather** | In which weather they appear | `ANY` | `NONE` is dry weather, `DOWNFALL` is rain or snow, `DOWNFALL_WITH_THUNDER` is a storm |
| **Start hour**, **End hour** | The hours of the Minecraft day, from 0 to 24. The sun rises at 6 and sets at 18 | 0 and 0 | The same number twice means any time. A start later than the end runs across midnight. -1 in both means never |
| **Light min**, **Light max** | The light on the block, from sun or torches | 0 and 15 | 0 to 0 allows only complete darkness. 0 to 7 allows moonlight and keeps them away from lamps |
| **Add maximum rate** | A pause for the whole world | none, which means no pause | Starts with 1 group in 30 seconds. **amount** is the number of groups, **per** is the time |
| **Add maximum rate per chunk** | The same pause for each chunk alone | none | Keeps one place from filling again and again |

**Initial population** ignores hours, light, weather and rates. It still needs a suitable place.

### Connect a spawn group

The tab **Uses** shows what carries this spawn group, and which creatures it brings. Click a line to go there. If nothing carries it, its **Design** says **Not used**. Click **Assign spawn group** there and choose a dimension, a region or a biome.

## Dress and name a creature

<div class="studio-demo">
<p><strong>Give the guard a sword</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/people-entity-editor.webm" aria-label="Giving a creature an iron sword with a chance of one in three and making it glow" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open the arrow beside **Creatures** and click the creature.
2. Click **Main hand**, type `iron_sword` and click the item.
3. Type `3` in **1 in** and press `Enter`. One of three guards carries the sword.
4. Switch on **Glowing**. Players see the outline of the guard through walls.

A switch shows **True** when it is on and **False** when it is off.

![A creature with its equipment and its settings](https://media.volmitsoftware.com/iris-assets/studio/generators/entity.webp)

### Equipment

**Helmet**, **Chestplate**, **Leggings**, **Boots**, **Main hand** and **Off hand** each take one item. **1 in** is the chance that the slot is filled: 1 is always, 5 is every fifth creature. The cross empties the slot. **Edit Main hand** opens the full settings of the item, for example its enchantments. They are the same as for [an item in a chest](#item-details).

**Drop tables** is the loot the creature leaves when it dies. The items of these tables stand below it. As soon as one table is there, this creature leaves none of its usual drops. Creatures that Minecraft makes by itself keep theirs. Two creatures that appeared on the same block drop the same items. Different minimum and maximum amounts make up for that.

### Creature

| Name on screen | What it does | Default | What changes |
|---|---|---|---|
| **Type** | The kind of creature | | Also takes creatures from mods. Type the full name, such as `minecraft:skeleton` |
| **Surface** | The ground it needs | `LAND` | `LAND` is any solid block. `ANIMAL` is only grass, dirt, podzol, mycelium and snow. `WATER` and `LAVA` need that fluid around the body. `OVERWORLD` is solid ground or water |
| **Name tag** | The name over the head | none | Colors work with `&`, such as `&6Hill Guard` for gold |
| **Custom name visible** | Shows the name from far away | off | Off shows it only when a player looks at the creature |

### Behavior

| Name on screen | Default | What it does |
|---|---|---|
| **Ai** | on | Off freezes the creature completely |
| **Aware** | on | Off leaves it standing without noticing anything around it |
| **Gravity** | on | Off lets it float where it appeared |
| **Removable** | on | Off keeps it when players go away. Kept creatures add up, so use it for a few important ones |
| **Glowing** | off | Draws an outline that players see through walls |
| **Baby** | off | A young animal, if the kind has one |
| **Silent** | off | No sounds |
| **Pickup items** | off | Lets it take gear from the ground |
| **Invulnerable** | off | Only players in creative mode can hurt it |
| **Keep entity** | off | Saves it with the world, whatever the kind usually does |

### Riders, effects and commands

A creature has more settings than this page shows. The tab **Settings** has all of them as [a list](/iris/studio/41-edit-settings).

| Name in the list | What it does | Default |
|---|---|---|
| `passengers` | Creatures that ride on this one. A rider can have riders too | none |
| `leashHolder` | A second creature that holds this one on a lead, such as a trader with a llama | none |
| `attributes` | Changes health, speed, size or damage. Each entry has the attribute, a range of numbers, an operation (`ADD_NUMBER` adds, the others multiply) and a chance from 0 to 1 | none |
| `spawnEffect` | Particles, a sound or a potion effect at the moment it appears | none |
| `spawnEffectRiseOutOfGround` | The creature climbs out of the ground when a player is near. It cannot be hurt until it is out | off |
| `rawCommands` | Console commands that run after it appears. `{x}`, `{y}` and `{z}` become its position. `delay` waits that many ticks, and 20 ticks are one second. `repeat` runs it again every `repeatDelay` ticks and does not stop | none |
| `pandaMainGene`, `pandaHiddenGene` | The character of a panda | none |
| `specialType` | A creature from a plugin, written as `PluginName:MobName`. Set **Type** to `unknown` for it | none |
| `applySettingsToCustomMobAnyways` | Also uses your gear and switches on a plugin creature | off |
| `reason` | The reason other plugins see for this spawn | `NATURAL` |

[Entities on the Iris page](/iris/23b-entities-spawners#entities-irisentity) lists every field, also those of effects and commands.

## Fill a loot table

A loot table is a list of items and the rules for drawing from it.

<div class="studio-demo">
<p><strong>Add a rare find</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/people-loot-editor.webm" aria-label="Adding an emerald with a chance of one in eight and changing the number of picks and attempts" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open the arrow beside **Loot** and click the table. **Sample drops** under **Start with** makes a new one with an item in it.
2. Click **Add item**, type `emerald` and click it.
3. Type `8` in **1 in** next to the emerald and press `Enter`.
4. Type `3` in **Maximum picks** and `16` in **Attempts**, and press `Enter` after each.

![A loot table with two items](https://media.volmitsoftware.com/iris-assets/studio/generators/loot.webp)

### Look into a chest

<div class="studio-demo">
<p><strong>Roll some chests</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/people-chest-editor.webm" aria-label="Rolling the chest of a loot table four times and raising its picks, which puts more into the same chest" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

A chest with 27 slots stands above the items and shows what the table gives. **Roll** shows the next chest.

The chest follows every edit of the table. It stays the same chest, so you see what the edit changes in it. A chest that gets nothing is marked **Empty**.

Each item says in how many chests it is, for example `37.3% of chests`. Studio counts that in 1,000 chests. An item with `0% of chests` was in none of them, so it is very rare or never drawn.

Every item has its picture. Leather armor and shields have the color from their [details](#item-details). An item that Studio does not know, such as one of a server plugin, has a small white or black box instead. Point at a slot to read the name and the amount.

The small preview next to **Settings** has the same chest. The bar under each item there is as long as its share of chests. **Pop out Preview** puts it into a window of its own, and **Download** beside **Add item** saves the table as a picture.

The chest holds only this table. In a world, several tables can apply to a chest, see [Where the loot goes](#where-the-loot-goes).

### How a draw works

Iris first rolls how many items the chest gets, between **Minimum picks** and **Maximum picks**. It also rolls the **1 in** of each item, once for the whole chest. An item with 8 can be in one chest of eight, and the other seven never have it.

Then Iris draws. Each attempt takes one entry of the list by chance. If its roll failed, nothing comes out and the attempt is used up. Iris stops when it has enough items or no attempts are left.

So a table full of rare items often gives less than the minimum. Add an item with **1 in** 1 if every chest should have something. More **Attempts** help only when rare items use them up.

| Name on screen | What it does | Default and limits | What changes |
|---|---|---|---|
| **Name** | A name for you | | It changes nothing in the game |
| **Table rarity** | Multiplies the rarity of every item | 1, at least 1 | 3 makes everything in the table three times as rare |
| **Minimum picks** | The fewest items Iris aims for | 1, from 0 to 64 | 0 allows an empty chest |
| **Maximum picks** | The most items | 5, from 1 to 64 | The most one table can add to a chest |
| **Attempts** | How often Iris draws | 10, from 1 to 256 | More attempts reach the number of picks more often |
| **Rerollable** | Chests keep the name of the table, and Minecraft rolls the items when a player opens them. Plugins can then roll the table again or for each player | on | Off puts the items in once, when the land is loaded for the first time. See [Rerollable tables](/iris/23-loot#rerollable-tables) |
| **Min**, **Max** of an item | The size of the stack | 1 and 1, from 1 to 64 | |
| **1 in** of an item | The chance that a chest can have this item | 1, at least 1 | 1 is every chest, 8 is one chest in eight |
| **Roll** | Shows the next chest | | It changes nothing in the table |
| **Add supplies** | Adds bread, torches and iron ingots | | A quick start |

### Item details

The pencil next to an item opens all of its settings.

![The settings of one item](https://media.volmitsoftware.com/iris-assets/studio/generators/loot-item.webp)

| Name in the list | What it does | Default |
|---|---|---|
| `displayName` | The name of the item. Colors work with `&` | the usual name |
| `lore` | Lines of text under the name | none |
| `enchantments` | A list. Each has the enchantment, a lowest and a highest level, and a chance from 0 to 1 | none |
| `attributes` | Changes damage, speed or armor of whoever holds or wears it | none |
| `minDurability`, `maxDurability` | How much of the durability is left, from 0 (nearly broken) to 1 (whole) | 0 and 1, so anything is possible. Use 1 and 1 for whole items |
| `unbreakable` | The item never wears out | off |
| `leatherColor`, `dyeColor` | The color of leather armor, as `#RRGGBB`, and of a shield, as a name | none |
| `customModel` | The number a resource pack uses to show another picture | none |
| `itemFlags` | Hides parts of the description, such as the enchantments | none |
| `customNbt` | Raw item data for anything else | none |

### Where the loot goes

| Place | Setting | What it fills |
|---|---|---|
| Dimension, region or biome | `loot` | Every chest, barrel, dispenser and similar block that comes with the land there |
| An object in a biome | `loot` of the [placement](/iris/20-object-placement) | Only the chests of this object |
| A creature | **Drop tables** | What it leaves behind |
| Dimension, region or biome | `blockDrops` | What a broken block gives, for example gravel |

If several places give loot for the same chest, the `mode` of each decides:

| `mode` | What it does |
|---|---|
| `ADD` | Adds its tables to the others. This is the default |
| `REPLACE` | Throws the others out and uses its own |
| `CLEAR` | Throws the others out and adds nothing |
| `FALLBACK` | Counts only when no other table is there |

`multiplier` (1, from 0 to 16) sets how many of the tables are used: 0.5 leaves out about half of them, 2 uses each twice. A chest gets all of them only when each has **Rerollable** off, and one of them otherwise. The same place always gives the same items, because the world seed decides. [Loot on the Iris page](/iris/23-loot) has more examples.

## Put a creature on a certain block

A marker ties a spawn group to a block inside an [object](/iris/studio/01-concepts#object). The guards of a shrine then stand in the shrine and not somewhere in the forest.

<div class="studio-demo">
<p><strong>Mark a block in a shrine</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/people-marker-editor.webm" aria-label="Choosing an object placement and marking its chiseled stone bricks" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Make a [spawn group](#make-a-group-of-creatures) and switch on **Use object marker**. The new marker opens. For a spawn group you have already, click the plus beside **Markers** and add it under **Spawn groups**.
2. Click **Tag placement block**.
3. Choose the biome or region and the object placement. The object has to be placed there already.
4. Studio lists the blocks of the object and how many there are. Click the block you want. A block that occurs once is the best choice. **Browse other blocks** opens the list of all blocks.

![A marker with its spawn group and its settings](https://media.volmitsoftware.com/iris-assets/studio/generators/marker.webp)

| Name on screen | What it does | Default and limits | What changes |
|---|---|---|---|
| **Spawn groups** | The spawn groups of this spot. Iris picks one each time. Their creatures stand below | | |
| **Empty above** | Needs two free blocks above the marked block | on | A marker whose space is filled in is removed |
| **Remove on change** | A player who breaks the block ends the marker | on | Off keeps it working after the block is gone |
| **Exhaustion chance** | The chance that the marker is used up when it works | 0, from 0 to 1 | 0 brings creatures again and again, 0.25 about four times, 1 only once |

Studio marks one block for each object. To use more, open the placement and raise `maximumMarkers` (1 to 16). The names `cave_floor` and `cave_ceiling` belong to Iris and cannot be used.
