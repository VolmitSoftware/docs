---
title: "Iris Studio: Regions and Biomes"
description: "Mix ready-made regions and biomes into your world, add your own, and set the rain"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, iris-studio, reference, design steps, regions, biomes"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A *biome* is one kind of landscape, such as a meadow or a cherry forest. A *region* is a large area that holds several biomes which fit together, with their coast and their caves. Your world is a mix of regions, and each region is a mix of its biomes. The [design steps](/iris/studio/30-wizard-project) **Regions** and **Biomes** decide what is in that mix.

## Regions

![The Regions step with seven numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard/regions.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Restore defaults** | Goes back to the regions of your foundation, with all their biomes |
| 2 | **Clear regions** | Takes all ready-made regions out. The starter region and your own regions stay, and [Geography](/iris/studio/32-wizard-geography#the-height-of-the-land) gets two fields for the height of the land |
| 3 | **Find a region or biome** | Shows only regions with that word in their name or in the name of one of their biomes |
| 4 | Chosen regions | Blue rows with a check mark are in your world. Click one to take it out |
| 5 | The other regions | Click one to put it into your world |
| 6 | The map | Every color is one region. The small square in a row has the same color |
| 7 | The shares | How much of the map each region covers |

The line above the list counts what you have chosen, for example **Overworld regions · 2 selected**. The biomes stand below each name. Hold the pointer over a row to see its sea and shore biomes too, and its cave biomes if caves are on.

### Choose regions

<div class="studio-demo">
<p><strong>Add regions, find one by its biome, take one out</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard/regions-clip-editor.webm" aria-label="Adding Alpine divide, finding Willow floodplain by searching for mangrove, removing Golden orchards and opening the 3D land" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Regions** with the foundation **Rolling hills**. The map has three colors: **Golden orchards**, **Redwood foothills** and **Starter**.
2. Click **Alpine divide**. It gets a check mark and a place on the map. The other regions move, and some of them grow or shrink.
3. Type `mangrove` in **Find a region or biome**. Only **Willow floodplain** is left, because it has a mangrove forest. Click it.
4. Type `orchards` and click **Golden orchards** to take it out.
5. Click **3D** to see the region in the middle of the map as land.

| 2 regions chosen | 5 regions chosen |
|---|---|
| ![A map shared by three regions](https://media.volmitsoftware.com/iris-assets/studio/wizard/regions-2.webp) | ![The same map shared by six regions](https://media.volmitsoftware.com/iris-assets/studio/wizard/regions-5.webp) |

Every region has the same chance. On a single map the shares can still be far apart. With more regions each one gets a smaller share on average, and you walk through more kinds of land on the same way. Three to six regions are a good start.

| What you change | What changes in the world | Where it is stored |
|---|---|---|
| A ready-made region | Its land, coast, caves, plants, animals and buildings appear in the world or disappear from it. Other steps change too: ores in [Materials](/iris/studio/34-wizard-materials), landmarks in [Underground](/iris/studio/36-wizard-underground) and buildings in [Structures](/iris/studio/38-wizard-structures) come with the regions | `regions` in `dimensions/<identifier>.json`. The region is copied to `regions/wild/`, together with every file it uses |

The copy belongs to you. Changing it later does not touch the original, and the original does not change your pack.

### The starter region

One region is always there: **starter**. It holds the starter biome, which is the landscape of your foundation, and all biomes you make yourself. You cannot take it out. If you want a world only from ready-made regions, remove `starter` from the list of regions in the [workspace](/iris/studio/52-geography) after **Create project**.

### The ready-made regions

Each picture shows 512 by 512 blocks as the browser draws them, with the same seed every time. The soft grass hills in some corners belong to the starter region.

| Region | | Land biomes | Sea and shore | Caves |
|---|---|---|---|---|
| **Golden orchards** | ![Golden orchards](https://media.volmitsoftware.com/iris-assets/studio/wizard/region-golden-orchards.webp =260x) | Golden Poplar Grove, Meadows, Temperate Flower Forest, Cherry Forest | Ocean Deep, Temperate Oak Beach | Chalk Gardens, Travertine Gardens |
| **Redwood foothills** | ![Redwood foothills](https://media.volmitsoftware.com/iris-assets/studio/wizard/region-redwood-foothills.webp =260x) | Tundra Redwood Forest, Amber Poplar Forest, Tundra Autumn, Tundra Taiga | Tundra Lake, Tundra Stone Beach | Moss Galleries, Dripstone Cavern |
| **Alpine divide** | ![Alpine divide](https://media.volmitsoftware.com/iris-assets/studio/wizard/region-alpine-divide.webp =260x) | Alpine Grove, Alpine Highlands, Mountain, Calcite Peaks | Dark depths, Tundra Beach | M cave, Calcite Cavern |
| **Willow floodplain** | ![Willow floodplain](https://media.volmitsoftware.com/iris-assets/studio/wizard/region-willow-floodplain.webp =260x) | Swamp Marsh, Swamp Willow Forest, Swamp Mangrove Forest, Stiltroot Shallows | Swampy Marsh, Swamp Beach | Swamp Cavern, Moss Galleries |
| **Oasis country** | ![Oasis country](https://media.volmitsoftware.com/iris-assets/studio/wizard/region-oasis-country.webp =260x) | Hot Desert Dunes, Hot Desert Dunes Red, Hot Oasis, Mesa Valley | Hot Ocean, Hot Beach | Sandstone Oasis Caverns, Sunken Oasis Hollows |
| **Painted mesas** | ![Painted mesas](https://media.volmitsoftware.com/iris-assets/studio/wizard/region-painted-mesas.webp =260x) | Mesa Red, Mesa Plateau, Mesa Valley, Mesa Yellow | Hot Ocean Cliffs, Hot Beach Grass | Red Sandstone Cavern, Sandstone Cavern |
| **Blue ice fields** | ![Blue ice fields](https://media.volmitsoftware.com/iris-assets/studio/wizard/region-blue-ice-fields.webp =260x) | Ice Spikes, Frozen Hills, Pale Pines, Winter Forest | Frozen Ocean, Frozen Beach | Ice Galleries |
| **Winter pines** | ![Winter pines](https://media.volmitsoftware.com/iris-assets/studio/wizard/region-winter-pines.webp =260x) | Frozen Pines, Frozen Pine Hills, Frozen Spruce Plains, Frosted Peaks | Frozen Ocean, Frozen Beach | Ice Galleries, Dripstone Cavern Child |
| **Cinder highlands** | ![Cinder highlands](https://media.volmitsoftware.com/iris-assets/studio/wizard/region-cinder-highlands.webp =260x) | Tropical Volcanoes, Tropical Volcanic Plains, Tropical Beach Charred, Tropical Mountain Middle | Tropical Submerged Volcanic, Tropical Beach Charred | Sulfur Galleries, Chimney Field |
| **Coral keys** | ![Coral keys](https://media.volmitsoftware.com/iris-assets/studio/wizard/region-coral-keys.webp =260x) | Tropical Rainforest Island, Tropical Island Beach, Tropical Plains, Rainforest Hills | Ocean Warm, Tropical Beach | Travertine Gardens, Moss Galleries |
| **Bamboo headwaters** | ![Bamboo headwaters](https://media.volmitsoftware.com/iris-assets/studio/wizard/region-bamboo-headwaters.webp =260x) | Tropical Rainforest, Tropical Bamboo Forest, Tropical Wilds, Rainforest Hills | Tropical Coral Ocean, Tropical Beach Bamboo | Jungle Cavern, Moss Galleries |
| **Bloomspire groves** | ![Bloomspire groves](https://media.volmitsoftware.com/iris-assets/studio/wizard/region-bloomspire-groves.webp =260x) | Bloomspire Orchard, Birchglass Heath, Bonsai Hollow, Candlewood Grove | Rich oceans, Temperate Beach | Amethyst Cavern, Crystalized Overgrown |
| **Windcut spires** | ![Windcut spires](https://media.volmitsoftware.com/iris-assets/studio/wizard/region-windcut-spires.webp =260x) | Skyreach Pines, Wilted Lollipops, Spindlewood, Baobab Grove | Ocean Deep, Temperate Beach | Flux Crystal Caverns, Magnetic Hollows |
| **Magnetic badlands** | ![Magnetic badlands](https://media.volmitsoftware.com/iris-assets/studio/wizard/region-magnetic-badlands.webp =260x) | Magnetics Glass, Magnetics Dunes, Magnetics Plains, Magnetics Mycelium | Ocean Deep, Ocean Beach | Polarity Grotto, Magnetic Hollows |
| **Giant mushroom beds** | ![Giant mushroom beds](https://media.volmitsoftware.com/iris-assets/studio/wizard/region-giant-mushroom-beds.webp =260x) | Mushroom Forest, Crimson Mushroom Swamp, Mushroom Warped Forest, Mushroom Plains | Mushroom Lake, Mushroom Beach | Mushroom Tunnels, Moss Galleries |
| **Amethyst terraces** | ![Amethyst terraces](https://media.volmitsoftware.com/iris-assets/studio/wizard/region-amethyst-terraces.webp =260x) | Amethyst Rainforest, Amethyst Canyon, Weeping Mire, Mistveil Swamp | Ocean Deep, Tundra Beach | Amethyst Cavern, Travertine Gardens |
| **The Fallen Lands** | ![The Fallen Lands](https://media.volmitsoftware.com/iris-assets/studio/wizard/region-the-fallen-lands.webp =260x) | Clutching Ridges, Finger Karst, Unmet Hills, Rib Glades | Sea of Sunken Hands, Fingertip Beach | Ossuary, Reaching Dark |

The foundation **Underworld** has a list of its own, with four regions for a world with lava and a roof:

| Region | | Land biomes | Sea and shore | Caves |
|---|---|---|---|---|
| **Emberbark wastes** | ![Emberbark wastes](https://media.volmitsoftware.com/iris-assets/studio/wizard/region-emberbark-wastes.webp =260x) | Emberbark Woods, Warpedcap Hyphae Grove, Hot Desert Dunes, Tropical Volcanic Plains | Hot Ocean, Hot Beach | Sunken Oasis Hollows, Red Sandstone Cavern |
| **Soul glass barrens** | ![Soul glass barrens](https://media.volmitsoftware.com/iris-assets/studio/wizard/region-soul-glass-barrens.webp =260x) | Ice Spikes, Frozen Plains, Frozen Pines, Pale Pines | Frozen Ocean, Frozen Beach | Frozen Falls, Rime Garden |
| **Warped canopy** | ![Warped canopy](https://media.volmitsoftware.com/iris-assets/studio/wizard/region-warped-canopy.webp =260x) | Mushroom Warped Forest, Candlewood Grove, Baobab Grove, Crimson Mushroom Swamp | Mushroom Lake, Mushroom Beach | Mushroom Tunnels, Deepdark Eroded Faults |
| **Basalt rift** | ![Basalt rift](https://media.volmitsoftware.com/iris-assets/studio/wizard/region-basalt-rift.webp =260x) | Mesa Red, Mesa Dark, Hot Mountain Plains, Tropical Beach Charred | Hot Ocean Cliffs, Hot Beach | Deepslate Cavern, Chimney Field |

The full names of these biomes start with "Underworld". The forests in them look different from the ones in the first list, even where the name is the same.

The foundation **End** also has a list of its own. Below each name stands where the region lies:

| Region | | Where it lies |
|---|---|---|
| **Galaxy** | | Main island |
| **Maelstrom** | | Main island |
| **The Last Hour** | | Main island |
| **Starfall Shore** | ![Bare end stone with craters and dark shards](https://media.volmitsoftware.com/iris-assets/biomes/end/small/shore-1.webp =260x) | Around the main island |
| **Helix Reach** | ![Tall spires twisted around each other](https://media.volmitsoftware.com/iris-assets/biomes/end/small/helix-1.webp =260x) | Outer islands |
| **Violet Groves** | ![Chorus trees and large coiled plants](https://media.volmitsoftware.com/iris-assets/biomes/end/small/groves-1.webp =260x) | Outer islands |
| **Shattered Hours** | ![A broken clock with its pieces floating around it](https://media.volmitsoftware.com/iris-assets/biomes/end/small/hours-1.webp =260x) | Outer islands |
| **White Sails** | ![Thin striped fins of pale stone on dark ground](https://media.volmitsoftware.com/iris-assets/biomes/end/small/sails-1.webp =260x) | Outer islands |
| **Amethyst Rift** | ![Cracked ground full of amethyst](https://media.volmitsoftware.com/iris-assets/biomes/end/small/rift-1.webp =260x) | Outer islands |
| **Stillfall** | ![Terraces with purple falls that hang still over the edge](https://media.volmitsoftware.com/iris-assets/biomes/end/small/falls-1.webp =260x) | Outer islands |
| **The Dimming** | ![Black curved thorns under a dark teal sky](https://media.volmitsoftware.com/iris-assets/biomes/end/small/dimming-1.webp =260x) | Outer islands |
| **The Orrery** | ![Toothed rings floating around a dark center](https://media.volmitsoftware.com/iris-assets/biomes/end/small/orrery-1.webp =260x) | Outer islands |
| **The Organ** | ![A field of stone pipes of different heights](https://media.volmitsoftware.com/iris-assets/biomes/end/small/organ-1.webp =260x) | Outer islands |
| **The Unmaking** | ![An island coming apart into floating cubes](https://media.volmitsoftware.com/iris-assets/biomes/end/small/unmaking-1.webp =260x) | Outer islands |

A **main island** lies at X 0, Z 0. It brings the six pillars with their end crystals and the three gateways of the dragon fight. If you choose more than one, the seed of the world picks which of them a world gets. Without one, starter islands take the middle. The outer islands begin about 1,000 blocks away. There every group of islands belongs to one of the other regions, and all of them have the same chance.

Each of these regions has one biome with the same name, and no coast and no caves. [Built-In End Pack](/iris/46b-end-pack) shows them up close, with the End cities, dungeons and landmarks they bring.

### Your own regions

Below the list you make regions of your own and set how wet the land is.

![Custom regions and climate with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard/custom-regions.webp =560x)

| | Name on screen | What it does | Starts with and limits | What changes in the world | Where it is stored |
|---|---|---|---|---|---|
| 1 | **Region name** | The name of the region you want to add, for example `Pine Coast` | Empty. **Starter** and the names of your other regions are taken | Nothing yet | `name` in the region. The file gets the same name in small letters, such as `regions/pine-coast.json` |
| 2 | **Add region** | Adds the region. The button waits until the name is new | | The map gets one more color, and the others share what is left | `regions` in the dimension |
| 3 | **Rainfall** | How much rain the starter region and your own regions get | 1, in **Desert** 0.12, in **Tropical** 1.56. From 0 to 16 | Raise it for more streams, rivers and ponds. At 0 none of them start there | `hydrologyPolicy.rainfall` and `hydrologyPolicy.pondDensity` in `regions/<name>.json` |
| 4 | The row **Starter** | The climate of the starter region | **Default** | See [Climates](#climates) | The same two fields |
| 5 | A row for each region of yours | The climate of that region | **Default** | See [Climates](#climates) | The same two fields |
| 6 | **Remove Pine Coast** | Takes the region out again. The button carries the name of your region | | Its color disappears from the map | |

In **End** the rows for the climate are missing, and each of your regions has only the button that removes it.

A region of your own needs biomes. It begins with one biome from your custom biomes, or with the starter biome if you have none, and in the step **Biomes** you choose its land. To rename a region, remove it and add it again.

### Climates

| Name | Rain | Ponds | Good for |
|---|---|---|---|
| **Default** | The value of **Rainfall** | The value of **Rainfall** | Most regions |
| **Temperate** | 1 | 1 | Forests and meadows |
| **Tropical** | 1.65 | 2.3 | Jungle with many rivers and ponds |
| **Polar** | 0.4 | 0.25 | Ice, with little open water |
| **Arid** | 0.11 | 0.16 | Desert with a rare stream |
| **Volcanic** | 0.05 | 0 | Bare rock without ponds |

The two numbers beside the name of the climate are the rain and the ponds. A climate replaces **Rainfall** in that region.

The maps below come from the step [Water](/iris/studio/35-wizard-water). They show only the water, on dark land. Streams are light blue, large rivers dark blue. The design is **Rolling hills** without its ready-made regions.

| Rainfall 0 | Rainfall 1 | Rainfall 4 |
|---|---|---|
| ![Dark land without any water](https://media.volmitsoftware.com/iris-assets/studio/wizard/rainfall-0.webp) | ![Dark land with a few rivers and thin streams](https://media.volmitsoftware.com/iris-assets/studio/wizard/rainfall-1.webp) | ![Dark land with wide rivers and many thin side streams](https://media.volmitsoftware.com/iris-assets/studio/wizard/rainfall-4.webp) |

The upper left stays nearly empty at every value, because a dry zone lies there. **Climate zones** in [Water](/iris/studio/35-wizard-water) turns these zones on and off.

> Rain only decides about rivers, ponds and lakes. It does not change the weather or the plants. It works only while **Rivers, ponds and lakes** is on in [Water](/iris/studio/35-wizard-water). The ready-made regions have a rainfall of their own, and **Rainfall** does not change it.
{.is-info}

## Biomes

![The Biomes step with nine numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard/biomes.webp)

| | Name | What it does |
|---|---|---|
| 1 | A region | One block for each ready-made region. Its sea and shore biomes stand below the name |
| 2 | The land biomes | Click one to take it out or to put it back. A check mark means that it is in |
| 3 | **Biome name** | The name for a biome of your own |
| 4 | The starting points | What your biome starts as |
| 5 | **Add biome** | Adds the biome |
| 6 | **Land** | A map as if the whole world were land |
| 7 | **Sea** | A map as if the whole world were under water |
| 8 | **Surface** | The map as it is: land, shores and sea |
| 9 | The shares | How much of the map each biome covers |

### Choose the land biomes of a region

<div class="studio-demo">
<p><strong>Leave a biome out and bring it back</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard/biomes-clip-editor.webm" aria-label="Taking Meadows out of Golden orchards, resetting the region, and comparing the maps Sea and Surface" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Biomes**. The map **Land** and the numbers below it show the share of each biome.
2. Click **Meadows** below **Golden orchards**. The check mark goes away, and the other three biomes fill the place.
3. Click the arrow beside **Golden orchards** (**Reset Golden orchards**). All four biomes are back.
4. Click **Sea**. This map shows which sea biome lies in which region. The starter region has no sea of its own here, so its land shows.
5. Click **Surface** to see land, shores and sea together.

| All four land biomes of Giant mushroom beds | Only Mushroom Warped Forest |
|---|---|
| ![Land in red, green and gray with giant mushrooms](https://media.volmitsoftware.com/iris-assets/studio/wizard/land-biomes-4.webp) | ![The same land covered with one green forest](https://media.volmitsoftware.com/iris-assets/studio/wizard/land-biomes-1.webp) |

The place in both pictures is the same. A region keeps its size when you take biomes out. The rest of its biomes share the space.

| Name on screen | What it does | Starts with | What it affects | Where it is stored |
|---|---|---|---|---|
| A land biome, for example **Meadows** | In or out of that region | All in | The landscape of the region. Its trees, animals and height go with it | `landBiomes` in `regions/wild/<name>.json` |
| **Reset** and the name of the region | Puts all land biomes back. It appears after your first change | | | |

Each region keeps at least one land biome. The last one cannot be clicked. Sea and shore biomes belong to the region and cannot be switched off here. The cave biomes come with the region when [caves are on](/iris/studio/36-wizard-underground). The regions of **End** have one biome each, so this list is not there.

### Your own biomes

<div class="studio-demo">
<p><strong>Add a snowy biome of your own</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard/custom-clip-editor.webm" aria-label="Typing the name Frost, choosing Frozen, adding the biome and finding it on the Surface map" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Type `Frost` in **Biome name**.
2. Click **Frozen** below it. Your biome starts with the ground, the plants and the heights of that foundation, 10 to 78 blocks above the sea.
3. Click **Add biome**. It joins the starter region.
4. Click **Surface** above the map. The list below it names **Frost** with a color of its own.

| Name on screen | What it does | Starts with and limits | What changes in the world | Where it is stored |
|---|---|---|---|---|
| **Biome name** | The name of the biome | Empty. **Starter** and the names of your other biomes are taken | Nothing yet | `name` in the biome. The file gets the same name in small letters, such as `biomes/frost.json` |
| **Blank** to **End** | The foundation your biome copies: ground, layers, plants, heights and the Minecraft biome behind it | **Rolling hills** | The look of the biome. The [table of foundations](/iris/studio/30-wizard-project#the-foundations) shows them | `layers`, `generators`, `derivative` and others in that file |
| **Add biome** | Adds the biome | | The starter region gets one more landscape | `landBiomes` in `regions/starter.json` |
| **Remove Frost** | Takes your biome out. The button carries its name | | | |

Studio fits the heights of your biomes to the starter biome, so that they do not stand beside it like a wall:

- A **Blank** biome has the same heights as the starter biome, and a ground of grass blocks.
- Every other biome keeps the heights of its foundation. If the starter biome lies higher, yours is lifted. In the foundation **Blank**, whose land lies 96 blocks above the sea, a **Desert** biome reaches from 96 to 134 blocks.

In the foundation **End** all your biomes lie on the starter islands. Their ground and their plants come from the foundation you pick, and their shape from [Starter islands](/iris/studio/32-wizard-geography#starter-islands-in-end).

You change the heights of a single biome later in [Geography](/iris/studio/52-geography).

### Share your biomes among your regions

With at least one biome of your own the group **Land biomes by region** appears below the buttons. It has a row for **Starter** and for each region you added.

- Click a biome in a row to put it into that region or to take it out.
- **Reset** and the name of the region goes back to the start: **Starter** gets all your biomes, each other region gets one of them.
- Your biomes can only go into your own regions here. To put one into a ready-made region, use [Geography](/iris/studio/52-geography) after **Create project**.

## Sizes and shares

These two steps decide what is in the world. In **Standard Overworld** a region is about 500 blocks wide and a land biome about 250. You change the sizes in the [workspace](/iris/studio/40-workspace), which you reach after **Create project**.

| You want | Where | Field |
|---|---|---|
| A region or biome that is rare | [Geography](/iris/studio/52-geography), **Rarity**. 1 is normal. A biome with 3 comes up a third as frequently | `rarity` in the region or biome |
| Larger or smaller regions | [Geography](/iris/studio/52-geography) of the dimension, **Region zoom** | `regionZoom` in the dimension. Studio starts with 8 |
| Larger or smaller biomes in one region | [Geography](/iris/studio/52-geography) of the region, **Land biome zoom**, **Sea biome zoom**, **Shore biome zoom** | `landBiomeZoom` and the others in the region. Your own regions start with 3 |
| Wider beaches | [Water](/iris/studio/35-wizard-water) for your own regions, **Shore width** in Geography for the others | `shoreMinimumWidth` in the region |
| Other plants, animals, ground or heights in a biome | [Change settings](/iris/studio/41-edit-settings) | The file of the biome |

[Regions](/iris/studio/settings/regions) and [Biomes](/iris/studio/settings/biomes) list every field of these files. The Iris guide goes deeper: [Regions](/iris/12-regions#rarity-and-list-order), [Biomes](/iris/13-biomes) and [the band between land and sea](/iris/12-regions#the-shore-band).
