---
title: "Procedural Content"
description: "Make your own trees, rocks, houses, villages, castles and dungeons that come out different every time"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-12-27T00:00:00.000Z
---

A procedural object describes a thing by its parts and leaves the exact numbers open: a trunk between 6 and 9 blocks tall, limbs that grow into a round crown, a clump of leaves at every tip. Iris grows as many variants from it as you ask for. Whole places work the same way. You name the houses, the roads and a few rules, and Iris lays out a village on the land it finds.

![Two oaks from one procedural object, a walled village, a wooden house with a copper roof and a dungeon with its ceiling taken off](https://media.volmitsoftware.com/iris-assets/procedural/guide/overview.webp)

## Pick a guide

Every guide builds one thing from an empty file, with a picture of each step, and ends with the whole file to copy. Start with the first procedural object if you have never written one.

| You want | Guide |
|----------|-------|
| To see how a procedural object works | [Your first procedural object](/iris/procedural/01-first-object) |
| Oaks, firs, willows, dead trees | [Make a tree](/iris/procedural/02-trees) |
| Boulders, giant mushrooms, fallen logs | [Make rocks, mushrooms and logs](/iris/procedural/03-rocks-and-plants) |
| Giant hands, claws out of the ground, arms that carry something | [Make hands and arms](/iris/procedural/10-hands-and-arms) |
| A house with rooms and furniture, or its ruin | [Make a house](/iris/procedural/04-houses) |
| Roads, houses, fields and a wall around them | [Make a village](/iris/procedural/05-villages) |
| A camp, a graveyard, a castle | [Make a castle or a camp](/iris/procedural/06-castles-and-sites) |
| Rooms and corridors under the ground | [Make a dungeon](/iris/procedural/07-dungeons) |
| A dungeon out of rooms you built by hand | [Dungeons from your own rooms](/iris/procedural/08-own-rooms) |
| Any of these in your world | [Place it in the world](/iris/procedural/09-place-in-the-world) |

## Which file does what

```none
procedural/trees/old-oak.json     a recipe: one thing in many variants
snippet/procedural-theme/...      materials that several recipes share
structures/village.json           a layout: a place made of many recipes
biomes/meadow.json                where the trees and rocks stand
regions/lowlands.json             where the village may stand
```

- A **procedural object** makes one object: a tree, a rock, a house, a well. A biome places it the way it places a saved object.
- A **layout** is a structure that arranges procedural objects and saved objects: a camp, a village, a castle, a dungeon. A biome, a region or the dimension places it.

You can edit all of them in [Iris Studio](/iris/studio), which shows the result next to the settings, or in a text editor. Both work on the same files.

## Every field

The guides use the settings you need most. These pages list the rest.

- [Procedural Objects *Parts, numbers, materials, decorations and snippets*](/iris/17-procedural-objects)
- [Procedural Trees *Crowns, roots, leaf decay and felling*](/iris/17b-procedural-trees)
- [Procedural Buildings *Walls, roofs, rooms, themes and decay*](/iris/17c-procedural-buildings)
- [Generated Structures *Sites, towns, compounds, dungeons and assemblies*](/iris/21c-generated-structures)
- [Procedural objects in Iris Studio *Every part, with pictures of what each setting changes*](/iris/studio/56-procedural)
- [Structures in Iris Studio *Houses, villages, castles and dungeons*](/iris/studio/63b-generated-structures)
{.links-list}
