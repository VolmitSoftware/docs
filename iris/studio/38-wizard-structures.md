---
title: "Iris Studio: Structures"
description: "Add villages, dungeons, landmarks, loot and night creatures in the Structures step"
published: true
date: 2026-12-24T23:45:00.000Z
tags: "iris, iris-studio, wizard, structures, loot"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

**Structures** is step 11 of a new dimension. It adds things that somebody seems to have built: villages, dungeons, towers and ruins. It also fills chests and brings creatures at night. You can use every part of this step on its own, or none of them.

![The Structures step with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard2/structures.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Structure kit** | A building that connects itself from pieces |
| 2 | **Generated buildings, ruins and dungeons** | Keeps the towns, castles and ruins of the regions from the library |
| 3 | **Browse landmarks** | Finished models, such as a watchtower or a giant skull |
| 4 | **Import a fixed model** | A model of your own |
| 5 | **Spacing in chunks** | How far apart the kits and landmarks stand |
| 6 | **Distribution** | A map with the places where they can stand |

Scroll down for **Creatures and loot**.

The preview shows the land of your dimension until you choose something to build. With a kit, a landmark or a model of your own it has two tabs: **Model** shows the building up close, and **Distribution** shows where it can stand.

## Add a village or a dungeon

A structure kit is a small set of pieces, such as a square, a path and a cottage. Each piece has doorways. Iris starts with one piece and attaches others to its doorways, so every village has another plan.

<div class="studio-demo">
<p><strong>A village and its distance to the next one</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard2/kit-clip-editor.webm" aria-label="Choosing the Modular settlement kit, turning the model, opening Distribution and changing the spacing to 16 and 64 chunks" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Modular settlement**. The preview shows one village. For the two kits below ground it cuts off the ceiling, so that you can look in.
2. Hold the right mouse button on the picture and drag to turn it.
3. Click **Distribution**. The map shows a dot for every place where a village can stand.
4. Type `16` in **Spacing in chunks**. The dots move closer together. A chunk is a square of 16 by 16 blocks, so 16 chunks are 256 blocks.
5. Type `64`. Only a few dots are left, about 1,000 blocks apart.

| **Basic dungeon** | **Branching tunnels** | **Modular settlement** |
|---|---|---|
| ![Stone rooms in a row with a block of gold](https://media.volmitsoftware.com/iris-assets/studio/wizard2/kit-basic-dungeon.webp) | ![Dark tunnels with wooden beams and ore](https://media.volmitsoftware.com/iris-assets/studio/wizard2/kit-branching-tunnels.webp) | ![Wooden cottages around a well, joined by paths](https://media.volmitsoftware.com/iris-assets/studio/wizard2/kit-modular-settlement.webp) |
| Below ground. An entry hall, passages, turns and vaults with blocks of gold, in stone brick | Below ground. A shaft, narrow passages, junctions and rooms with raw copper, in deepslate | On the surface. A square with a well, paths with lanterns, and cottages with a crafting table |

A dungeon grows up to 3 pieces away from its first piece, a village up to 4. The dungeon and the tunnels lie between 10 blocks above the floor of the world and 16 blocks below sea level. The village stands on the ground.

You can have one kit in this step. More of them, and other pieces, come later under **Pack → [Structures](/iris/studio/63-jigsaw)**.

### How far apart

Iris divides the world into squares as wide as the spacing and tries one structure in each. Two of them are always at least 8 chunks apart.

| 9 chunks | 32 chunks | 64 chunks |
|---|---|---|
| ![A map full of dots in rows](https://media.volmitsoftware.com/iris-assets/studio/wizard2/spacing-9.webp) | ![A map with some dots](https://media.volmitsoftware.com/iris-assets/studio/wizard2/spacing-32.webp) | ![A map with a few dots](https://media.volmitsoftware.com/iris-assets/studio/wizard2/spacing-64.webp) |

The dots are candidates. The line below the map says so: **Pick a start or drag to count. Terrain, water and assembly checks can reject candidates.** A village that would stand in a lake is left out, so there are fewer in the world than on the map. Drag over a part of the map to count the dots in it. Click a dot, then **Review region**, to look at the land around it in the last step.

A spacing between 32 and 48 suits villages in a normal world. A smaller number helps while you test, because you find one sooner.

## Towns and castles of the library regions

Most regions from the library come with structures of their own. Iris plans these from rules, so no two are the same. They get their materials from the region: sandstone in Oasis country, spruce in Winter pines.

| A hamlet | A walled town |
|---|---|
| ![A hamlet of oak houses and a stone tower along winding roads](/iris-assets/procedural/town.png) | ![A town of spruce houses inside a stone wall with towers and a moat](/iris-assets/procedural/town-wall.png) |
| **A fort** | **Standing stones in four patterns** |
| ![A fort on a hillside with a battlemented wall and towers](/iris-assets/procedural/compound.png) | ![Four sites of standing stones around a shrine](/iris-assets/procedural/site-patterns.png) |

The switch **Generated buildings, ruins and dungeons** keeps them all or removes them all. The list below it names the kinds in each region.

| Kinds that share their places | Spacing |
|---|---|
| **Ruin** | 18 chunks |
| **Stone circle**, **Henge**, **Graveyard**, **Temple**, **Camp**, **Manor** | 26 chunks |
| **Hamlet** | 56 chunks |
| **Crypt**, **Chapel crypt** | 64 chunks |
| **Fort**, **Ruined fort**, **Stockade** | 66 chunks |
| **Walled town** | 68 chunks |
| **Castle**, **Worn castle**, **Great castle**, **Monastery** | 78 chunks |
| **Dungeon** | 80 chunks |
| **Ruined town**, **Ruined walled town** | 90 chunks |
| **Town** | 96 chunks |

Kinds in one row take turns: in every square of 26 by 26 chunks Iris picks a stone circle, a henge, a graveyard, a temple, a camp or a manor. No region has all of them. Magnetic badlands has only a dungeon.

These buildings do not appear in the 3D previews of the browser. The samples on the start page have them: click **Rolling hills** or **Continental** there and look for the walled town. To see one from your own dimension, open it under **Views → [Structures](/iris/studio/63-jigsaw)** after creating the project, or look at the land in the [desktop app](/iris/studio/73-desktop-app). [Generated structures](/iris/21c-generated-structures) explains the rules behind them.

## Add landmarks

A landmark is one finished model that stands alone in the landscape.

<div class="studio-demo">
<p><strong>Choose two landmarks</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard2/landmark-clip-editor.webm" aria-label="Opening Browse landmarks, adding Watchtowers and Temple ruins, using the selection and looking at the distribution" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Browse landmarks**.
2. **Watchtowers** is open. Click **Model 2** to see the second tower of the set.
3. Click **Add set**. A check mark appears beside the name.
4. Click **Temple ruins**, then **Add set**.
5. Click **Use selection**. Both sets appear in the list below the button.
6. Click **Distribution** to see where they can stand.

![The landmarks panel with five numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard2/landmarks.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Overworld**, **Underworld** | Two lists. You can mix them |
| 2 | A set | Click it to look at it |
| 3 | **Model 1**, **Model 2** | The models of the set. Iris picks one each time |
| 4 | **Add set**, **Remove set** | Puts the set into your choice, or takes it out |
| 5 | **Use selection** | Takes your choice back to the design. **Cancel** leaves everything as it was |

| **Watchtowers** | **Broken mill** | **Woodland homes** |
|---|---|---|
| ![A wooden watchtower](https://media.volmitsoftware.com/iris-assets/studio/wizard2/mark-watchtowers.webp) | ![An overgrown round mill without its sails](https://media.volmitsoftware.com/iris-assets/studio/wizard2/mark-broken-mill.webp) | ![A small house with a glass roof](https://media.volmitsoftware.com/iris-assets/studio/wizard2/mark-woodland-homes.webp) |
| **Temple ruins** | **Sandstone ruins** | **Lost outposts** |
| ![White broken columns on a platform](https://media.volmitsoftware.com/iris-assets/studio/wizard2/mark-temple-ruins.webp) | ![Low walls of sandstone](https://media.volmitsoftware.com/iris-assets/studio/wizard2/mark-sandstone-ruins.webp) | ![An overgrown stone building](https://media.volmitsoftware.com/iris-assets/studio/wizard2/mark-lost-outposts.webp) |
| **Fallen swords** | **Stone gates** | **Oak spindles** |
| ![A giant stone sword](https://media.volmitsoftware.com/iris-assets/studio/wizard2/mark-fallen-swords.webp) | ![A ruined portal with a broken frame](https://media.volmitsoftware.com/iris-assets/studio/wizard2/mark-stone-gates.webp) | ![A curved wooden hook](https://media.volmitsoftware.com/iris-assets/studio/wizard2/mark-oak-spindles.webp) |
| **Amethyst geodes** | **Marsh giants** | **Buried hands** |
| ![A dark ball with amethyst inside](https://media.volmitsoftware.com/iris-assets/studio/wizard2/mark-amethyst-geodes.webp) | ![A mossy arm rising from the ground](https://media.volmitsoftware.com/iris-assets/studio/wizard2/mark-marsh-giants.webp) | ![A giant hand of bone](https://media.volmitsoftware.com/iris-assets/studio/wizard2/mark-buried-hands.webp) |

The Underworld list has five more:

| **Titan skull** | **Magma spires** | **Soul crystals** |
|---|---|---|
| ![A giant skull](https://media.volmitsoftware.com/iris-assets/studio/wizard2/mark-titan-skull.webp) | ![A leaning black spire](https://media.volmitsoftware.com/iris-assets/studio/wizard2/mark-magma-spires.webp) | ![A large teal crystal](https://media.volmitsoftware.com/iris-assets/studio/wizard2/mark-soul-crystals.webp) |
| **Bone spires** | **Crimson spires** | |
| ![A small spire of bone and black stone](https://media.volmitsoftware.com/iris-assets/studio/wizard2/mark-bone-spires.webp) | ![A twisted red spire](https://media.volmitsoftware.com/iris-assets/studio/wizard2/mark-crimson-spires.webp) | |

All sets share one spacing. If you add three sets, Iris picks one of the three for each place, so a single set gets rarer with every set you add. **Clear landmarks** removes them all, and the cross beside a name removes one.

## Use a model of your own

Iris saves models as `.iob` files. You can build one from parts in the [recipe editor](/iris/studio/55-object-designer) and save it as an Iris object, or save a building from a Minecraft world with [Objects](/iris/19-objects).

1. Click **Import a fixed model** and choose the file.
2. A picture of the model appears. **Replace the fixed model** takes another file, and **Remove model** takes it out.
3. Decide how it appears. At the start each chunk of your own biomes gets it with a chance of 3 %, which is about one in every 33 chunks. That suits a rock or a dead tree.
4. For a building, turn on **Build a jigsaw structure**. The model then follows **Spacing in chunks**, like a kit.

![The step after importing a tower with three numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard2/import.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Replace the fixed model** | Chooses another file |
| 2 | **Remove model** | Takes the model out |
| 3 | **Build a jigsaw structure** | Places it by spacing, not by chance |

## Creatures and loot

![Two numbered switches for loot and night creatures](https://media.volmitsoftware.com/iris-assets/studio/wizard2/structures-more.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Overworld container loot**, or **Underworld container loot** | Fills chests and barrels that have no loot of their own |
| 2 | **Night spawner with zombie drops** | Zombies at night that drop iron nuggets |

For more creatures and your own loot tables, use [Creatures and loot](/iris/studio/61-entities-loot) after creating the project.

## Every setting of the step

| Name on screen | What it does | Start and limits | What changes in the world | File and field |
|---|---|---|---|---|
| **None**, **Basic dungeon**, **Branching tunnels**, **Modular settlement** | One kit, or none | None | Villages on the ground, or rooms below it | `structures/dungeon.json`, `tunnels.json` or `settlement.json`, with their pieces in `jigsaw-pieces/`, `jigsaw-pools/` and `objects/` |
| **Generated buildings, ruins and dungeons** | Structures of the library regions | True | False leaves these regions without buildings, and makes the pack much smaller | `regions/wild/*.json`: `structures`, and `structures/generated/` |
| **Browse landmarks** | Sets of finished models | None | One model per place, on the surface | `dimensions/<identifier>.json`: `structures`, and `structures/wild/` |
| **Import a fixed model** | Your own model | None | The model on your own biomes | `objects/landmark.iob`, and `objects` in `biomes/*.json` |
| **Build a jigsaw structure** | Spacing instead of chance | False | Fewer, evenly spread copies | `structures/landmark.json` |
| **Spacing in chunks** | Width of the squares that get one structure each | 32, from 9 to 4096. Shown with a kit, a landmark or a jigsaw model | Half the number gives four times as many. It does not change the towns of the library regions | `dimensions/<identifier>.json`: `structures[].spacing`. `separation` is always 8 |
| **World seed** | The world on the map. Shown in **Distribution** | 1337 | Other places on the map only | No file |
| **Overworld container loot** | Loot for containers without a table | True. Only with library regions | False leaves those containers empty | `dimensions/<identifier>.json`: `loot` |
| **Underworld biome spawners** | Creatures of the Underworld regions | True. Only with Underworld regions | False leaves these regions to the creatures of Minecraft | `spawners/`, `entities/` |
| **Night spawner with zombie drops** | Zombies from 20:00 to 5:00, at most 3 per chunk. Each drops 1 to 3 iron nuggets | False | More danger and some iron at night | `spawners/night.json`, `entities/stalker.json`, `loot/drops.json`, and `entitySpawners` in the dimension |

## What it affects in other steps

- **Sea level** and the floor in [World settings](/iris/studio/31-wizard-world) decide how much room dungeons and tunnels have.
- Steep land and water reject places. A mountain world with **Modular settlement** has fewer villages than the map shows.
- A cave from [Underground](/iris/studio/36-wizard-underground) can cut into a dungeon.

## Structures of Minecraft itself

Villages, strongholds and temples of Minecraft are not part of this step. The server creates them on its own if its setting for structures is on. [Native structures](/iris/22-native-structures-datapacks) shows how to stop them, move them or fit them to the land.

## Change it later

| I want | Where |
|---|---|
| Another spacing, or a structure in one biome only | **Pack → [Structures](/iris/studio/63-jigsaw#place-it-in-the-world)**, tab **Placement** |
| A structure that levels the ground, or follows it | The same tab |
| Other pieces in a kit | **Pack → [Building parts](/iris/studio/63-jigsaw#change-what-is-drawn)**, and [Jigsaw structures](/iris/21-jigsaw-structures) |
| Other houses in a town | **Pack → [Recipes](/iris/studio/56-procedural)**, and [Procedural buildings](/iris/17c-procedural-buildings) |
| Other things in the chests | **Pack → [Loot](/iris/studio/61-entities-loot)** |
