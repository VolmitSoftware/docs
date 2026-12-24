---
title: "Iris Studio: Underground"
description: "Choose the caves of a dimension in the Underground step and look inside them"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris, iris-studio, wizard, caves"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

**Underground** is step 9 of a new dimension. You choose one cave layout for the whole dimension, look inside it, and switch single underground rooms on or off. Without caves the ground is solid rock with ores in it.

![The Underground step with four numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard2/underground.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Caverns with stone pillars** | Turns the caves on or off. The label follows the layout: with Magma tubes it says **Enable Magma tubes** |
| 2 | The layouts, from **Pillar halls** to **Noise network** | The shape of the caves. A click on one of them also turns the caves on |
| 3 | **Underground landmarks** | Special rooms that belong to the regions you picked |
| 4 | **Shape**, **Region caves**, **Terrain** | Three ways to look at the result |

## Give the dimension caves

<div class="studio-demo">
<p><strong>Choose a cave layout and look inside</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard2/caves-clip-editor.webm" aria-label="Choosing Pillar halls, Flooded chambers and Fungal caverns, then comparing all caves of a region with Winding passages" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Underground** in the list on the left.
2. Click **Pillar halls**. The preview shows a cube of rock with a cave in it. The roof is cut off, so that you can look in.
3. Hold the right mouse button on the picture and drag to turn it. Scroll to come closer.
4. Click **Flooded chambers** and **Fungal caverns** to compare them. The picture always shows the same place.
5. Click **Region caves**. This view takes the rock away and shows only the hollow space below 512 by 512 blocks.
6. Click **Winding passages**. The same rock holds a net of tunnels instead.

At the start, caves are on for every foundation except Blank, Rolling hills and Skylands. The layout is **Pillar halls**, **Magma tubes** for Volcanic and Underworld, and **Fungal caverns** for Cavernous.

## The eleven layouts

All pictures show the same place, from the same side.

| **Pillar halls** | **Flooded chambers** | **Dripstone hall** |
|---|---|---|
| ![A hall with thick pillars](https://media.volmitsoftware.com/iris-assets/studio/wizard2/cave-pillar-halls.webp) | ![A small round chamber beside a flooded tunnel](https://media.volmitsoftware.com/iris-assets/studio/wizard2/cave-flooded-chambers.webp) | ![A wide hall with many thin stone spikes](https://media.volmitsoftware.com/iris-assets/studio/wizard2/cave-dripstone-hall.webp) |
| **Terraced lake** | **Basalt gorge** | **Rock arches** |
| ![A wide hall with steps and water](https://media.volmitsoftware.com/iris-assets/studio/wizard2/cave-terraced-lake.webp) | ![A deep hall with steps, six-sided columns and lava at the bottom](https://media.volmitsoftware.com/iris-assets/studio/wizard2/cave-basalt-gorge.webp) | ![A wide hall with a stone arch and mushroom-shaped rocks](https://media.volmitsoftware.com/iris-assets/studio/wizard2/cave-rock-arches.webp) |
| **Winding passages** | **Magma tubes** | **Fungal caverns** |
| ![A narrow branching tunnel](https://media.volmitsoftware.com/iris-assets/studio/wizard2/cave-winding-passages.webp) | ![A round tunnel half full of lava](https://media.volmitsoftware.com/iris-assets/studio/wizard2/cave-magma-tubes.webp) | ![A hall with pillars like mushrooms](https://media.volmitsoftware.com/iris-assets/studio/wizard2/cave-fungal-caverns.webp) |
| **Crystal vaults** | **Noise network** | |
| ![A tall chamber with pointed pillars](https://media.volmitsoftware.com/iris-assets/studio/wizard2/cave-crystal-vaults.webp) | ![A cube of rock with holes on every side](https://media.volmitsoftware.com/iris-assets/studio/wizard2/cave-noise-network.webp) | |

Size and height are the usual measures of a room. Share is how much of the rock at that depth is hollow: 0.12 is little, 0.32 is much. Heights are the Y numbers of the world, where 63 is the usual sea level and -64 the floor.

| Layout | What you walk through | Size and height | Share | Depth | Fluid |
|---|---|---|---|---|---|
| **Pillar halls** | Large halls that stand apart. Pillars 5 to 8 blocks thick, about 23 blocks apart. At least 14 blocks of rock above | 80 wide, 38 high | 0.12 | Y -48 to 30 | None |
| **Flooded chambers** | Small rooms, joined by round tunnels 6 blocks wide | 52 wide, 30 high | 0.32 | Y -40 to 52 | Water up to Y 5 |
| **Dripstone hall** | Wide, rough halls full of stalagmites and stalactites, about 13 blocks apart | 88 wide, 34 high | 0.2 | Y -50 to 34 | None |
| **Terraced lake** | The widest halls. The floor goes down in 6-block steps, and part of it is under water | 110 wide, 30 high | 0.3 | Y -46 to 24 | Water up to Y -16 |
| **Basalt gorge** | Tall halls with 4-block steps, six-sided columns and broken pillars | 72 wide, 46 high | 0.18 | Y -56 to 26 | Lava up to Y -30 |
| **Rock arches** | Wide halls with arches, balanced rocks, thin walls and chimneys, about 34 blocks apart | 104 wide, 42 high | 0.24 | Y -44 to 40 | None |
| **Winding passages** | Only tunnels, 4 to 9 blocks wide and 8 high | No rooms | | Every depth | Lava up to Y -56 |
| **Magma tubes** | Only tunnels, 16 blocks wide and 11 high | No rooms | | Y -58 to 12 | Lava up to Y -24 |
| **Fungal caverns** | Rough halls with pillars like umbrellas and roots, joined by tunnels 8 blocks wide | 95 wide, 44 high | 0.23 | Y -52 to 36 | None |
| **Crystal vaults** | The tallest rooms, with pointed and twisted pillars | 67 wide, 54 high | 0.27 | Y -46 to 35 | None |
| **Noise network** | Irregular holes, tunnels and pockets without rooms or pillars | Irregular | | 6 to 120 blocks above the floor of the world | Lava up to Y -56 |

How often you meet a room follows from the share. With **Pillar halls** each hall stands alone, with solid rock on every side. With **Flooded chambers** there is a room almost everywhere.

> The depths fit a world from Y -64 to 319. If you raise the floor in [World settings](/iris/studio/31-wizard-world), part of the caves falls away. If you make the world deeper, the ground below Y -58 stays solid until you change the depth in the [Cave explorer](/iris/studio/62-cave-explorer).
{.is-info}

## Look at the caves

- **Shape** shows a cube of 64 blocks. The strips beside it are rulers. Drag the end of the **Y** ruler down to cut the cube lower and look at the floor of the cave. **X** and **Z** cut it from the sides.
- **Region caves** shows all hollow space below one region. The list below the picture names the colors: green is **Opening**, blue is **Water** and orange is **Lava**.
- **Terrain** shows the land with cuts along its sides, so you see how deep the caves lie.

| **Region caves** with **Pillar halls** | **Region caves** with **Winding passages** | **Region caves** with **Noise network** |
|---|---|---|
| ![Round halls with solid rock between them, crossed by one winding tunnel with water](https://media.volmitsoftware.com/iris-assets/studio/wizard2/caves-region-halls.webp) | ![A dense net of tunnels with one wider tunnel that holds water](https://media.volmitsoftware.com/iris-assets/studio/wizard2/caves-region-passages.webp) | ![A layer of rock full of holes](https://media.volmitsoftware.com/iris-assets/studio/wizard2/caves-region-noise.webp) |

All three pictures hold the same winding tunnel with blue water in it. It is a river that runs into the ground and ends in a hall far below. The rivers of the [Water](/iris/studio/35-wizard-water) step make such tunnels, whatever the cave layout is.

![The land of the Standard Overworld with openings in its cut sides](https://media.volmitsoftware.com/iris-assets/studio/wizard2/caves-terrain.webp)

## What grows in the caves

A cave has a biome too, which decides its blocks, plants and creatures. Regions from the library bring cave biomes with them. The same **Pillar halls** in a dimension with regions look like this:

| Only the starter region | With regions from the library |
|---|---|
| ![A hall of bare rock with grass on the floor](https://media.volmitsoftware.com/iris-assets/studio/wizard2/cave-pillar-halls.webp) | ![The same hall with vines, moss, small pools and pale stone](https://media.volmitsoftware.com/iris-assets/studio/wizard2/cave-dressed.webp) |

The list **Regional cave biomes** at the end of the step names the cave biomes of each region. It is there to read. To add or remove one, open the region in [Geography](/iris/studio/52-geography) after creating the project.

![The regions with the names of their cave biomes](https://media.volmitsoftware.com/iris-assets/studio/wizard2/underground-regions.webp)

In a dimension with the starter region only, the caves use the starter biome, so grass grows on their floors. Give the region a cave biome later to change that.

## Underground landmarks

Regions from the library also bring rooms of their own: large, finished places that are the same kind of sight every time you find one. The group **Underground landmarks** lists the rooms that fit your regions and your world. Click a room to take it out, and click again to bring it back. All of them are in at the start.

The line below each name shows between which heights the room lies and in which regions. A room needs space between the floor and the sea level. In a shallow world some rooms are missing from the list.

| Room | What it is | Comes with the region |
|---|---|---|
| **Travertine gardens** | Seven basins of water, one lower than the next, beside a raised path | Golden orchards, Coral keys, Amethyst terraces |
| **Travertine columns** | A domed chamber around one pool, with mineral pillars | Golden orchards, Coral keys, Amethyst terraces |
| **Crystal faults** | A long, tall and dry crack through the rock | Windcut spires |
| **Stillwater shelf** | A low crack that opens to still water, one or two blocks deep, around a single island | Willow floodplain |
| **Forest of ice** | A clearing between columns of packed ice | Blue ice fields, Winter pines |
| **Frozen wave** | A slab of packed ice that rises from the floor and curls back overhead | Blue ice fields, Winter pines |
| **Upside down garden** | A clay floor under moss and curtains of glow berries | Redwood foothills, Willow floodplain, Bamboo headwaters, Coral keys, Giant mushroom beds |
| **Fallen colossus** | A broken column of mossy stone that connects two banks. You can walk under it | Redwood foothills, Willow floodplain, Bamboo headwaters, Coral keys, Giant mushroom beds |
| **Closing jaws** | A low passage between dripstone teeth that opens into a high room | Redwood foothills |
| **Last oasis** | A low sandstone channel that opens to a pool with moss, roots and palms | Oasis country |
| **Under the gills** | Broad mushroom caps on tall stems, with glowing shroomlights at their feet | Giant mushroom beds. In the Underworld, Warped canopy |
| **Hollow geode** | A narrow breach into a large round shell with amethyst clusters | Amethyst terraces, Bloomspire groves |
| **Compass chamber** | Slanted basalt ridges that all point at a knot of obsidian | Magnetic badlands, Windcut spires |
| **Root arches** | Slanted mossy arches across a winding channel | Bamboo headwaters |
| **Basalt run** | A steep basalt gorge with water, or lava in the Underworld, and a dry path beside it | Cinder highlands. In the Underworld, Basalt rift |
| **Lava lamp tubes** | A long tube of basalt with lava | Warped canopy |
| **Ember vaults** | A domed room of blackstone | Emberbark wastes |
| **Ember arches** | Basalt arches with magma | Emberbark wastes |
| **Frost vaults** | A domed room of quartz | Soul glass barrens |
| **Sulfur colonnades** | A yellow hall of pillars around a pool of lava | Basalt rift |

The last five belong to the Underworld.

## Every setting of the step

| Name on screen | What it does | Start and limits | What changes in the world | File and field |
|---|---|---|---|---|
| **Caverns with stone pillars**, or **Enable** and the name of the layout | Caves on or off | On, except for Blank, Rolling hills and Skylands | Off leaves solid rock. **Underground landmarks**, the cave biomes and the pools of **Underground river** need caves | `dimensions/<identifier>.json`: `carvingEnabled`, `caves` |
| The eleven layouts | The shape of all caves | Pillar halls. Magma tubes for Volcanic and Underworld, Fungal caverns for Cavernous | See the table above | `caves/halls.json`. The file has this name for every layout |
| **Underground landmarks** | Rooms in or out | All in | A room you take out is never built. The others do not become more frequent | `dimensions/<identifier>.json`: `subterrainFeatures` |

Two foundations add something. Cavernous and Underworld have a second layer of rock as a roof, and the caves go through that as well (`upperDimensionCarving`). Frozen gets blue cracks in the ice when it has both rivers and caves (`hydrologyPolicy.crevasses`).

## What it affects in other steps

- **Underground river** in [Water](/iris/studio/35-wizard-water) fills the floors of these caves with pools and small streams. The other water caves dig their own space.
- **Basic dungeon** and **Branching tunnels** in [Structures](/iris/studio/38-wizard-structures) lie between the floor and the sea level, the same depth as most caves. A cave can cut into them.
- Creatures that need darkness appear in caves. A world with much hollow space has more of them below ground.

## Change it later

The [Cave explorer](/iris/studio/62-cave-explorer) (key `F1`) opens `caves/halls.json` after you create the project. Width, height, depth, the space between pillars, their forms, water and lava all have their own fields there, and you can add a second layout beside the first. [Caves and carving](/iris/15-caves-carving) explains every field, and [Underground rooms](/iris/15b-subterrain-features) explains the landmarks.
