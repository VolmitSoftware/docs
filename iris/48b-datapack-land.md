---
title: "Datapack Land"
description: "Give a region of an Iris world the land of Minecraft, a datapack or a mod"
published: true
date: 2026-12-25T20:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-12-25T00:00:00.000Z
---
A region can take its land from another dimension of your server: plain Minecraft, a datapack such as Terralith, or the dimension of a mod. Inside that region you get the hills, caves, water, biomes, trees, ores, mobs and villages of that dimension. The regions around it stay Iris.

## Give a region the land

Write a region file with a name and the dimension, and add the region to the `regions` list of your dimension like any other:

```json
{
  "name": "Old World",
  "land": { "dimension": "minecraft:overworld" }
}
```

`minecraft:overworld` means the overworld as your server has it. With Terralith installed, this region is Terralith. `minecraft:the_nether`, `minecraft:the_end` and the dimensions of datapacks and mods work the same way.

In Iris Studio, click **Regions** in the tree and then the region. Open **Design → Geography** and choose the dimension in the field [Land](/iris/studio/52-geography#land-from-another-dimension).

| Field | Default | Range | What it does |
|---|---|---|---|
| `dimension` | required | | The dimension the land comes from |
| `bend` | `0.5` | `0` to `1` | How much of the height difference at the border this land takes. `0` bends only the Iris side, `1` only this land |
| `border` | `96` | `16` to `512` | How many blocks from the border each side bends |

The region cannot have biomes of its own, so these fields have to go: `landBiomes`, `seaBiomes`, `shoreBiomes`, `caveBiomes`, `caves`, `caveProfile` and `hydrologyPolicy`. The pack check names the field that is left over.

How often the region appears, and where, works as for every region: by `rarity` or the weight in the dimension's list, by `regionStyle` and `regionZoom`, by a painted [image map](/iris/37-image-maps) or by `focusRegion`. Several regions can name the same dimension. They then share one land, and there is no border where two of them touch.

## Where you are in that land

A region shows the same place as a normal world with the same seed. At X 2000 and Z 500 stands what a normal world has at X 2000 and Z 500, so a seed map helps you find a village or a stronghold.

Heights are different. Iris moves the whole land up or down until its sea lies at the `fluidHeight` of your dimension. Minecraft's sea is at 62. In a pack with the sea at 50 everything in that land lies 12 blocks lower than in a normal world, diamonds too. Land without a sea, such as the End, keeps its heights.

The land has to fit below the top of your dimension. Plain Minecraft land fits into the default heights of -64 to 320. If up to 15 blocks at the top are missing, Iris cuts them off. If more are missing, it stops with a line like this:

```text
The land of minecraft:overworld reaches up to Y 378, but the dimension frost ends at 320. Raise dimensionHeight.max to at least 384.
```

The height of a dimension grows in steps of 16 blocks, so the line names the next step.

If the bottom of your dimension is lower than that of the land, Iris fills the space with the deepest rock of the land.

## The border

Both sides bend toward each other until their heights meet. `bend` decides who gives way. Take `0` when the datapack's mountains must keep their exact shape, `1` when your Iris land must. A wider `border` makes the slope gentler.

![Overworld land and Iris land meeting on a slope](https://media.volmitsoftware.com/iris-assets/studio/world/land-border-3d.webp)

The sea and mountain lakes of the land never move, and dry ground never sinks below the sea.

What you will still see at a border:

- The ground cover changes in a line. Snow stops and the grass of the next biome begins.
- High mountains get steep or lose height.
- A river of the datapack ends in a small bay. Iris rivers go around the region.
- Caves end at a wall of rock.
- Where a thin strip of Iris ground lies between two very different lands, such as the Overworld and the Nether, a steep step can remain.
- Villages and outposts on a slope at the border get ground under their houses. Pyramids, mansions and other single buildings do not, so one side can stand free.

## What grows and stands there

| | In this land |
|---|---|
| Terrain, caves, water, ore veins, biomes | From the dimension you named |
| Trees, plants, ores, mobs, villages and other structures | From that dimension, with the settings of the server |
| Deposits, ores, objects, structures, spawners, loot and effects of your Iris dimension and of the region | Added on top |
| Iris caves, rivers, ponds and plants | Do not appear |
| `importedFeatures` and `importedStructures` | Count for Iris ground only |

Two things follow from this. Ores come twice, once from Minecraft and once from your dimension. And an object that your pack places by biome does not appear, because the biomes here are not those of the pack. Put it in the lists of the region instead.

## What your server needs

Iris reads the dimension from the running server with all its datapacks and mods, so the server needs the same ones that you built the pack for. [Add Datapacks](/iris/48a-add-datapacks) shows how a datapack gets there. Without them, no chunk of that world generates, and Iris says what is missing:

```text
The land of minecraft:overworld needs terralith (95 biomes, such as terralith:alpine_grove). Put it back and start the server again.
```

The world keeps the terrain files that it started with. An update of the datapack changes its trees and structures in new chunks, but not the shape of the land.

- A server has one overworld. If Terralith changes it, there is no plain overworld beside it. The overworld, the Nether, the End and the dimensions of mods can stand side by side in one Iris world.
- The dimension has to use Minecraft's generator `minecraft:noise`. Iris refuses superflat worlds and generators of a mod and names the type.
- Some mods write a part of their land in code, which Iris cannot read. Iris then refuses the dimension and lists those parts. Iris Studio marks it as **Incomplete**.
- Iris makes the land by the rules of Minecraft 26.4 on every server version. On older servers a few blocks can differ from a normal world.
- A dimension with such a region cannot use `terrainTransform`, `dimensionStack` or `upperDimension`, and no other dimension can stack it.

## Related

- [12 - Regions](/iris/12-regions)
- [48 - Mod Worldgen](/iris/48-mod-worldgen) for single biomes, ores and plants of mods on Iris terrain
- [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks) for datapack structures on Iris terrain
