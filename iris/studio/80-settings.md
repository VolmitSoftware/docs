---
title: "Iris Studio: All settings"
description: "Every setting of every file in a pack, and how to read the lists"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris, iris-studio, reference, settings"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Everything in a pack is a setting in some file. This part of the wiki lists all of them: what each setting does, which values it takes and what happens when you leave it out. You do not have to read it from start to end. Come here when you meet a name that you do not know.

Looking for one name? [Settings from A to Z](/iris/studio/settings/a-z) lists every setting with the page it is on.

## The files of a pack {#files}

Each kind of file has a folder of its own, and a page of its own here. If the words are unknown to you, read [the ideas behind a world](/iris/studio/01-concepts) first.

| Folder | What is in it | Settings | Where Studio edits it |
|---|---|---|---|
| [`biomes`](/iris/studio/settings/biomes) | One kind of landscape: ground, height, plants, objects | 133 | [Geography](/iris/studio/52-geography), [Palettes](/iris/studio/53-palettes), [Hydrology](/iris/studio/60-hydrology) |
| [`blocks`](/iris/studio/settings/blocks) | A block with a name of your own | 6 | [Blocks and mods](/iris/studio/57-blocks-mods) |
| [`caves`](/iris/studio/settings/caves) | A cave design: tunnels, caverns, or a cave made of noise | 96 | [Cave explorer](/iris/studio/62-cave-explorer) |
| [`dimensions`](/iris/studio/settings/dimensions) | The world itself: size, water level, regions, caves, rivers | 129 | [Geography](/iris/studio/52-geography), [Palettes](/iris/studio/53-palettes), [Hydrology](/iris/studio/60-hydrology) |
| [`entities`](/iris/studio/settings/entities) | A mob with its name, equipment and abilities | 32 | [Entities and loot](/iris/studio/61-entities-loot) |
| [`expressions`](/iris/studio/settings/expressions) | A formula that works like a noise style | 12 | [Noise](/iris/studio/58-noise) |
| [`generators`](/iris/studio/settings/generators) | The noise that makes hills, plains and sea floors | 32 | [Noise](/iris/studio/58-noise) |
| [`image-maps`](/iris/studio/settings/image-maps) | A picture that decides heights, biomes or regions | 56 | [Image maps](/iris/studio/59-image-maps) |
| [`jigsaw-pieces`](/iris/studio/settings/jigsaw-pieces) | One building block of a structure, with its connectors | 23 | [Jigsaw connections](/iris/studio/63-jigsaw) |
| [`jigsaw-pools`](/iris/studio/settings/jigsaw-pools) | A list of pieces to choose from while a structure is built | 7 | [Jigsaw connections](/iris/studio/63-jigsaw) |
| [`loot`](/iris/studio/settings/loot) | What chests and mobs hold | 41 | [Entities and loot](/iris/studio/61-entities-loot) |
| [`markers`](/iris/studio/settings/markers) | Spots inside objects where mobs can spawn | 4 | [Entities and loot](/iris/studio/61-entities-loot) |
| [`mods`](/iris/studio/settings/mods) | A list of changes to the rest of a pack | 30 | [Blocks and mods](/iris/studio/57-blocks-mods) |
| [`procedural`](/iris/studio/settings/procedural) | A recipe that grows trees, rocks and ruins in many versions | 15 | [Procedural](/iris/studio/56-procedural), [Compare objects](/iris/studio/55-object-designer), [Object designer](/iris/studio/55-object-designer) |
| [`regions`](/iris/studio/settings/regions) | A part of the world with its own set of biomes | 29 | [Geography](/iris/studio/52-geography), [Hydrology](/iris/studio/60-hydrology) |
| [`spawners`](/iris/studio/settings/spawners) | Where, when and how often mobs appear | 13 | [Entities and loot](/iris/studio/61-entities-loot) |
| [`structures`](/iris/studio/settings/structures) | A building or village made of many pieces | 24 | [Procedural](/iris/studio/56-procedural), [Jigsaw replay](/iris/studio/63-jigsaw), [Jigsaw connections](/iris/studio/63-jigsaw) |

## Parts that many files share {#shared}

Some groups of settings appear in many files. A palette of blocks looks the same in a biome and in a river. These groups are explained once, and the pages above link to them.

| Page | What is in it | Settings |
|---|---|---|
| [Numbers, ranges and positions](/iris/studio/settings/values) | Small values that many files share | 19 |
| [Noise and blending](/iris/studio/settings/noise) | Noise styles, ranges with noise, and how heights are blended | 19 |
| [Ground, plants and ores](/iris/studio/settings/surface) | Palettes, plants, slopes and ores | 59 |
| [Placing objects](/iris/studio/settings/object-placement) | Where trees, rocks and houses stand, and how they meet the ground | 113 |
| [Placing structures](/iris/studio/settings/structure-placement) | Where structures stand, and which ones Minecraft builds itself | 77 |
| [Generated structures](/iris/studio/settings/structure-layouts) | Towns, castles, stone circles and dungeons made from rules | 170 |
| [Parts of a recipe](/iris/studio/settings/procedural-parts) | Stems, branches, blobs, materials and the other parts of a recipe | 181 |
| [Buildings in a recipe](/iris/studio/settings/procedural-buildings) | Walls, roofs, rooms and furniture of a recipe | 113 |
| [Rivers, ponds and lakes](/iris/studio/settings/water) | Rivers, ponds and lakes of a dimension | 147 |
| [Water below ground and at the coast](/iris/studio/settings/water-underground) | Cave pools, springs, sinking rivers, sea inlets and sea caves | 56 |
| [Water of a biome or region](/iris/studio/settings/water-policy) | How wet an area is, and which water it may have | 42 |
| [Underground features](/iris/studio/settings/subterrain) | Galleries, geodes, lava tubes and sinkholes | 24 |
| [Effects and commands](/iris/studio/settings/effects) | Sounds, particles, potion effects and commands | 40 |

## How to read the tables {#tables}

| Column | What it says |
|---|---|
| **Setting** | The name in words, as the **Design** section shows it, and below it the name in the file, as the **Settings** list shows it |
| **What it does** | The effect in the world. A setting that it names is a link when it is on the same page |
| **Value** | What you can enter, with the smallest and the largest number. A link leads to the settings or the list behind it |
| **When left out** | What Iris uses when the file does not mention the setting |

Words in the column **Value**:

| Value | What you enter |
|---|---|
| Whole number | A number without a decimal point, such as `4` |
| Number | A number that can have a decimal point, such as `0.25` |
| [Number, range or curve](/iris/studio/settings/values#numbers) | A fixed number, or one that is different each time |
| `true` or `false` | On or off. Studio shows a switch |
| Text | Any words |
| Name of a file in … | The path of the file inside that folder, without its ending: `temperate/meadows` for `biomes/temperate/meadows.json` |
| List | Several values, and what each one is. In the text of the file they stand between `[` and `]` |
| Pairs of … | Names, each with a value of its own |

## Settings that are not in the file {#defaults}

A file only has to mention what you want to change. For everything else Iris uses the value in the column **When left out**:

| What stands there | What it means |
|---|---|
| A value, such as `0.5` | Iris uses this value |
| Not set, Empty | The setting does nothing until you fill it in |
| As … | Iris takes the value of the setting that is named there |
| The defaults of … | A group of settings, each with the default from its own table |
| **Required** | The file is not complete without it. Studio reports it when it is missing |
| **Required.** Starts as … | You have to have it, and Studio fills in this value when it makes the file |

To go back to a default, take the setting out of the file with the cross behind its value. [Change settings](/iris/studio/41-edit-settings#defaults) shows how.

## Find a setting in Studio {#find}

1. Open the file and select **Settings**.
2. Type a part of the name into **Find a setting**. The list shows the settings that the file has and those that you can add.
3. A setting can sit inside another one, such as `zoom` inside `style`. Click **Search nested** to look through all levels.

To find a setting anywhere in the pack, use [Search everywhere](/iris/studio/43-search-history#search-everywhere). Hold the pointer over the name of a setting to read what it does without leaving Studio.

## Names from Minecraft {#minecraft}

Some settings take a name from Minecraft, such as a block or a mob. The lists are too long for a page, so Studio shows them when you click the value. You can search there, and blocks have pictures. The counts here are those of Minecraft 26.4.1. When Studio is [connected to a server](/iris/studio/70-connect-server), it shows the names that the server knows, also those of its mods and plugins.

| List | Names | What it is for |
|---|---|---|
| **Block**{#block} | 1311 | Every place that takes a block. A block can have states, such as `minecraft:oak_log[axis=x]`. The block list in Studio shows a picture of each one, see [Blocks and references](/iris/studio/42-blocks-references). |
| **Attribute**{#attribute} | 40 | Values of mobs and items, such as `minecraft:max_health`. |
| **Dimension type**{#dimension-type} | 4 | The kinds of dimensions of Minecraft: overworld, caves, nether and end. |
| **Enchantment**{#enchantment} | 43 | Enchantments of items in loot tables. |
| **Entity type**{#entity-type} | 163 | Mobs and other things that can spawn. |
| **Item**{#item} | 1686 | Items in loot tables. |
| **Loot table**{#loot-table} | 1473 | Loot tables of Minecraft, such as `minecraft:chests/simple_dungeon`. |
| **Potion effect**{#mob-effect} | 41 | Potion effects. |
| **Particle type**{#particle-type} | 128 | Particles for effects and for the air of a biome. |
| **Sound event**{#sound-event} | 2049 | Sounds for effects. |
| **Tag of Minecraft biomes**{#tags-worldgen-biome} | 89 | Groups of biomes, written with `#`, such as `#minecraft:is_forest`. |
| **Minecraft biome**{#worldgen-biome} | 68 | Biomes of Minecraft, such as `minecraft:plains`. |
| **Minecraft feature**{#worldgen-placed-feature} | 299 | Ores, trees, plants and springs of Minecraft. |
| **Minecraft structure**{#worldgen-structure} | 52 | Structures of Minecraft, such as `minecraft:village_plains`. |
| **Minecraft structure set**{#worldgen-structure-set} | 21 | Groups of structures that share their places. |
| **Minecraft template pool**{#worldgen-template-pool} | 245 | Pools of structure pieces of Minecraft. |
