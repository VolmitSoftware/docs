---
title: "Iris Studio: Structures"
description: "Add villages, dungeons, landmarks, loot and night creatures in the Structures step"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, iris-studio, wizard, structures, loot"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

**Structures** is step 11 of a new dimension. It adds things that somebody seems to have built: villages, dungeons, towers and ruins. It also fills chests and brings creatures at night. You can use every part of this step on its own, or none of them.

![The Structures step with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard2/structures.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Structure template** | A stone circle, a hamlet, a fort, a crypt, vaults, a cloister or a keep that you can change later |
| 2 | **Generated buildings, ruins and dungeons** | Keeps the towns, castles and ruins of the regions from the library |
| 3 | **Browse landmarks** | Finished models, such as a watchtower or a giant skull |
| 4 | **Import a fixed model** | A model of your own |
| 5 | **Spacing in chunks** | How far apart the template and the landmarks stand |
| 6 | **Distribution** | A map with the places where they can stand |

Scroll down for **Creatures and loot**.

The preview shows the land of your dimension until you choose something to build. With a template, a landmark or a model of your own it has two tabs: **Model** shows the buildings up close, and **Distribution** shows where they can stand.

## Add a village, a fort, a crypt or another structure

A structure template is a set of rules with the buildings it needs. Iris follows the rules anew at every place, so every village has another plan.

<div class="studio-demo">
<p><strong>A village and its distance to the next one</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard2/template-clip-editor.webm" aria-label="Choosing the Hamlet template, turning its buildings, opening Distribution and changing the spacing to 16 and 64 chunks" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Hamlet**. The preview shows what a village is made of, side by side: a cottage, a tower, a well and a lamp.
2. Hold the right mouse button on the picture and drag to turn it.
3. Click **Distribution**. The map shows a dot for every place where a village can stand.
4. Type `16` in **Spacing in chunks**. The dots move closer together. A chunk is a square of 16 by 16 blocks, so 16 chunks are 256 blocks.
5. Type `64`. Only a few dots are left, about 1,000 blocks apart.

| **Stone circle** | **Hamlet** |
|---|---|
| ![A tall grey stone beside a low altar](https://media.volmitsoftware.com/iris-assets/studio/wizard2/template-stone-circle.webp) | ![A cottage, a round tower, a well and a lamp in a row](https://media.volmitsoftware.com/iris-assets/studio/wizard2/template-hamlet.webp) |
| 9 to 14 stones in a ring around an altar | 8 to 12 cottages and a tower along two or three roads, with a well, lamps and wheat fields |
| **Border fort** | **Crypt** |
| ![A round tower, a cottage of spruce and a well in a row](https://media.volmitsoftware.com/iris-assets/studio/wizard2/template-border-fort.webp) | ![A room of stone bricks, open to the front](https://media.volmitsoftware.com/iris-assets/studio/wizard2/template-crypt.webp) |
| A tower, three to five spruce houses and a well inside a stone wall | Stairs down to 6 to 8 rooms below the ground, with chests, and a skeleton spawner in the last room |

Three more templates join rooms door to door, so every place has other halls and corners:

| Template | What it makes |
|---|---|
| **Sunken vaults** | 9 to 13 halls, crossings, stairs and cells far below the ground, with one treasure room |
| **Cloister** | A gatehouse with covered walks, cells and a chapel on the surface |
| **Keep over crypts** | A house or a tower with vaults below its cellar |

[Assemblies](/iris/21c-generated-structures#assemblies) has pictures of all three. Their rooms are saved objects, and you can [change them in Minecraft](/iris/studio/63c-own-pieces).

The preview shows the buildings and not the finished plan. After creating the project, the [desktop app](/iris/studio/73-desktop-app) shows the whole place under **Views → [Structures](/iris/studio/63-structures#go-through-the-plan)**.

You can have one template in this step. Add more of them later with **New** in **Pack**, as [Generated structures](/iris/studio/63b-generated-structures#make-a-village) shows.

### How far apart

Iris divides the world into squares as wide as the spacing and builds one structure in each. Two of them are always at least 8 chunks apart.

| 9 chunks | 32 chunks | 64 chunks |
|---|---|---|
| ![A map full of dots in rows](https://media.volmitsoftware.com/iris-assets/studio/wizard2/spacing-9.webp) | ![A map with some dots](https://media.volmitsoftware.com/iris-assets/studio/wizard2/spacing-32.webp) | ![A map with a few dots](https://media.volmitsoftware.com/iris-assets/studio/wizard2/spacing-64.webp) |

The dots are candidates. The line below the map says so: **Pick a start or drag to count. Terrain, water and layout checks can reject candidates.** Iris looks for level, dry ground near each dot, and for another spot up to 10 chunks away where it finds none. Nearly every dot becomes a village, but not always right where the dot is. Drag over a part of the map to count the dots in it. Click a dot, then **Review region**, to look at the land around it in the last step.

A spacing between 32 and 48 suits villages in a normal world. A smaller number helps while you test, because you find one sooner. Stay above 10 with **Hamlet**, because it reaches up to 5 chunks from its middle.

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
| **Ruin**, **Pillars**, **Watchtower**, **Lost farm**, **Well**, **Mill**, **Cache**, **Cart**, **Cairn**, **Menhir**, **Gibbet**, **Bones** and other old things | 16 or 22 chunks, 51 in the estranged regions |
| **Stone circle**, **Henge**, **Graveyard**, **Temple**, **Camp**, **Manor**, **Farmstead**, **Broch**, **Lodge**, **Wayside** | 42 chunks |
| **Lost mine**, **Silent city** | 47 chunks |
| **Bog hut** | 52 chunks |
| **Well** in the hot regions | 64 chunks |
| **Proving halls** | 69 chunks |
| **Jungle pyramid** | 73 chunks |
| **Fossil** | 76 chunks |
| **Fortress** in the Nether regions | 77 chunks |
| **Snow house** | 80 chunks |
| **Shattered gate** | 81 or 98 chunks |
| **Black tower** | 84 chunks |
| **Hamlet** | 87 chunks |
| Fairs, webbed hamlets and other [odd places](/iris/46-overworld-structures#oddities), listed as **Town** and **Hamlet** | 96 chunks |
| **Bastion** in the Nether regions | 104 chunks |
| **Outpost** | 107 chunks |
| **Crypt**, **Chapel crypt** | 108 chunks |
| **Mansion** | 119 chunks |
| **Castle**, **Worn castle**, **Great castle**, **Monastery** | 135 chunks |
| **Fort**, **Ruined fort**, **Stockade** | 140 chunks |
| **Dungeon** | 141 chunks |
| **Buried street** | 158 or 160 chunks |
| **Walled town** | 168 chunks |
| **Ruined town**, **Ruined walled town** | 175 chunks |
| **Buried keep** | 192 chunks |
| **Town** | 240 chunks |

Kinds in one row take turns: in every square of 42 by 42 chunks Iris picks a stone circle, a henge, a graveyard, a temple, a camp or another kind of that row. Structures that look alike [keep apart](/iris/18-structures-overview#structures-that-look-alike). No region has all of them. Magnetic badlands has only a shattered gate and the places below the ground.

These buildings do not appear in the 3D previews of the browser. The samples on the start page have them: click **Rolling hills** or **Continental** there and look for the walled town. To see one from your own dimension, open it under **Views → [Structures](/iris/studio/63-structures)** after creating the project, or look at the land in the [desktop app](/iris/studio/73-desktop-app). [Generated structures](/iris/21c-generated-structures) explains the rules behind them.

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
| 1 | **Overworld**, **Underworld**, **End** | A list for each pack. You can mix them. **End** is there only in a design from that foundation |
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

The End list has four: **Corners of a cube**, **Hovering cubes**, **Turned frames** and **Sliced block**. [Built-In End Pack](/iris/46b-end-pack#small-places) describes them.

All sets share one spacing. If you add three sets, Iris picks one of the three for each place, so a single set gets rarer with every set you add. **Clear landmarks** removes them all, and the cross beside a name removes one.

## Use a model of your own

A model is a `.schem` file from WorldEdit, an `.nbt` file of a structure block or an `.iob` file from Iris. [Objects](/iris/studio/54-objects#import-your-own-object) says where they come from.

1. Click **Import a fixed model** and choose the file.
2. A picture of the model appears. **Replace the fixed model** takes another file, and **Remove model** takes it out.
3. Decide how it appears. At the start each chunk of your own biomes gets it with a chance of 3 %, which is about one in every 33 chunks. That suits a rock or a dead tree.
4. For a building, turn on **Place as a structure**. The model then follows **Spacing in chunks**, Iris looks for level ground for it, and the lowest layer of the model takes the place of the ground.

![The step after importing a tower with three numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard2/import.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Replace the fixed model** | Chooses another file |
| 2 | **Remove model** | Takes the model out |
| 3 | **Place as a structure** | Places it by spacing, not by chance |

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
| **None**, **Stone circle**, **Hamlet**, **Border fort**, **Crypt**, **Sunken vaults**, **Cloister**, **Keep over crypts** | One structure to start with, or none | None | Villages, forts or stone circles on the ground, or rooms below it | `structures/hamlet.json` and so on, with the buildings in a folder of the same name in `procedural/`. The last three have them in `objects/`, with their doors in `doors/` |
| **Generated buildings, ruins and dungeons** | Structures of the library regions | True | False leaves these regions without buildings, and makes the pack much smaller | `regions/wild/*.json`: `structures`, and `structures/generated/` |
| **Browse landmarks** | Sets of finished models | None | One model per place, on the surface | `dimensions/<identifier>.json`: `structures`, and `structures/wild/` |
| **Import a fixed model** | Your own model | None | The model on your own biomes | `objects/landmark.iob`, and `objects` in `biomes/*.json` |
| **Place as a structure** | Spacing instead of chance | False | Fewer, evenly spread copies | `structures/landmark.json` |
| **Spacing in chunks** | Width of the squares that get one structure each | 32, from 9 to 4096. Shown with a template, a landmark or a model that is placed as a structure | Half the number gives four times as many. It does not change the towns of the library regions | `dimensions/<identifier>.json`: `structures[].spacing`. `separation` is always 8 |
| **World seed** | The world on the map. Shown in **Distribution** | 1337 | Other places on the map only | No file |
| **Overworld container loot** | Loot for containers without a table | True. Only with library regions, and not in **End** | False leaves those containers empty | `dimensions/<identifier>.json`: `loot` |
| **Underworld biome spawners** | Creatures of the Underworld regions | True. Only with Underworld regions | False leaves these regions to the creatures of Minecraft | `spawners/`, `entities/` |
| **Night spawner with zombie drops** | Zombies from 20:00 to 5:00, at most 3 per chunk. Each drops 1 to 3 iron nuggets | False | More danger and some iron at night | `spawners/night.json`, `entities/stalker.json`, `loot/drops.json`, and `entitySpawners` in the dimension |

## What it affects in other steps

- The floor in [World settings](/iris/studio/31-wizard-world) decides how deep a crypt or a dungeon can go.
- Steep land and water reject places. A mountain world with **Hamlet** has fewer villages than the map shows.

## Structures of Minecraft itself

Villages, strongholds and temples of Minecraft are not part of this step. The server creates them on its own if its setting for structures is on. [Native structures](/iris/22-native-structures-datapacks) shows how to stop them, move them or fit them to the land.

## Change it later

| I want | Where |
|---|---|
| Another spacing, or a structure in one biome only | **Pack → Towns**, **Castles**, **Dungeons** or **Structures**, tab **[Placement](/iris/studio/63-structures#where-it-may-stand)** |
| Villages that keep off mountains | **Min height** and **Max height** on the same tab |
| Other buildings, more of them, or a wall | The same place, tab **[Structure](/iris/studio/63b-generated-structures#choose-what-stands-in-it)** |
| Another look for a house | **Pack → [Building parts](/iris/studio/63b-generated-structures#make-a-house)**, and [Procedural buildings](/iris/17c-procedural-buildings) |
| Other things in the chests | **Pack → [Loot](/iris/studio/61-entities-loot)** |
