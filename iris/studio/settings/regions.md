---
title: "Settings: Regions"
description: "A part of the world with its own set of biomes"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, regions"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A region is a large part of the world with its own list of biomes, such as a stretch of hills or a coast. You touch it when a biome should appear, become rarer, or move to another part of the world.

Studio edits it in [Geography](/iris/studio/52-geography) and [Hydrology](/iris/studio/60-hydrology). Every setting is also in the [Settings](/iris/studio/41-edit-settings) tab. How it works in the world is on [Regions](/iris/12-regions).

## Example {#example}

The file `regions/hills.json`:

```json
{
  "name": "Hills",
  "rarity": 1,
  "landBiomes": [{"biome": "meadow", "weight": 2}, "birch-grove"],
  "seaBiomes": ["sea"],
  "shoreBiomes": ["beach"],
  "shoreHeightMax": 4,
  "structures": [{"structures": ["hamlet"], "spacing": 24, "separation": 8}]
}
```

| Line | What it says |
|---|---|
| [`name`](#regions-name) | The name that people see. |
| [`rarity`](#rarity) | It is as common as it gets. |
| [`landBiomes`](#landBiomes) | The biomes on land. The meadow is picked twice as often as the birch grove. |
| [`seaBiomes`](#seaBiomes) | The biome of the sea. |
| [`shoreBiomes`](#shoreBiomes) | The biome between land and sea. |
| [`shoreHeightMax`](#shoreHeightMax) | The shore ends at most 4 blocks above the water. |
| [`structures`](#structures) | The village of this pack. Each square of 24 by 24 chunks has one at most. |

## Settings {#settings}

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Name**<br>`name`{#regions-name} | The name people see for this region. | Text | **Required.** Starts as `A Region` |
| **Land biomes**<br>`landBiomes`{#landBiomes} | The land biomes of this region, as names or as a biome with a weight. Leave out biomes that are already children of another one. | List. Each entry: name of a file in [`biomes`](/iris/studio/settings/biomes) or [biome with a weight](/iris/studio/settings/biomes#biomeentry) | **Required** |
| **Effects**<br>`effects`{#effects} | Potion effects, sounds and particles around each player in this area. Every player gets their own, and one that has started can carry on for a moment after the player has left the area. | List. Each entry: [effect](/iris/studio/settings/effects#effect) | Empty |
| **Entity spawners**<br>`entitySpawners`{#entitySpawners} | The spawners that keep mobs appearing in this region. | List. Each entry: name of a file in [`spawners`](/iris/studio/settings/spawners) | Empty |
| **Rarity**<br>`rarity`{#rarity} | How rare the region is among the others in the dimension. 1 is the most common, and a higher number makes it rarer. | Whole number, 1 to 128 | `1` |
| **Block drops**<br>`blockDrops`{#blockDrops} | Items that blocks drop when they are broken in this region. | List. Each entry: [block drops](/iris/studio/settings/loot#blockdrops) | Empty |
| **Objects**<br>`objects`{#objects} | The objects that Iris places everywhere in this region, such as rocks, with how often and where. | List. Each entry: [object placement](/iris/studio/settings/object-placement#objectplacement) | Empty |
| **Procedural objects**<br>`proceduralObjects`{#proceduralObjects} | Recipes from the procedural folder that Iris scatters across this region, after the objects list. | [Scattered recipes](/iris/studio/settings/object-placement#proceduralobjects) | The defaults of [Scattered recipes](/iris/studio/settings/object-placement#proceduralobjects) |
| **Structures**<br>`structures`{#structures} | Structures that Iris places in this region, from your pack or from Minecraft and its datapacks. | List. Each entry: [structure placement](/iris/studio/settings/structure-placement#structureplacement) | Empty |
| **Shore height min**<br>`shoreHeightMin`{#shoreHeightMin} | The lowest that the shore reaches above the water, in blocks. | Number, 0 or more | `1.2` |
| **Loot**<br>`loot`{#loot} | The loot tables that chests and other containers in this area use. | [Loot tables of an area](/iris/studio/settings/loot#lootreference) | The defaults of [Loot tables of an area](/iris/studio/settings/loot#lootreference) |
| **Shore height max**<br>`shoreHeightMax`{#shoreHeightMax} | The highest that the shore reaches above the water, in blocks. | Number, 0 or more | `3.2` |
| **Shore height zoom**<br>`shoreHeightZoom`{#shoreHeightZoom} | How slowly the height of the shore changes along the coast. A higher number makes longer stretches of the same height. | Number, 0.0001 or more | `3.14` |
| **Shore minimum width**<br>`shoreMinimumWidth`{#shoreMinimumWidth} | How many blocks wide the shore is at least. Without it a steep coast has almost no beach. | Number, 0 to 64 | `0` |
| **Land biome zoom**<br>`landBiomeZoom`{#landBiomeZoom} | The size of the land biomes in this region, on top of the zoom of the dimension. | Number, 0.0001 or more | `1` |
| **Shore biome zoom**<br>`shoreBiomeZoom`{#shoreBiomeZoom} | The size of the shore biomes in this region, on top of the zoom of the dimension. | Number, 0.0001 or more | `1` |
| **Sea biome zoom**<br>`seaBiomeZoom`{#seaBiomeZoom} | The size of the sea biomes in this region, on top of the zoom of the dimension. | Number, 0.0001 or more | `1` |
| **Cave biome zoom**<br>`caveBiomeZoom`{#caveBiomeZoom} | The size of the cave biomes in this region, on top of the zoom of the dimension. | Number, 0.0001 or more | `1` |
| **Caves**<br>`caves`{#caves} | Names of files in the caves folder. Pick at most one noise profile and any number of tunnel or cavern designs. | List. Each entry: name of a file in [`caves`](/iris/studio/settings/caves) | Empty |
| **Cave mode**<br>`caveMode`{#caveMode} | How the list in caves works together with the one from the level above. `ADD` keeps those shapes and adds yours, `REPLACE` uses only yours, and `DISABLE` leaves shaped caves out here. | `ADD`, `REPLACE` or `DISABLE`, see [what they do](/iris/studio/settings/caves#values-mode) | `ADD` |
| **Cave profile**<br>`caveProfile`{#caveProfile} | Settings of a noise cave written right here. Leave it off when caves names a noise profile. | [Noise cave](/iris/studio/settings/caves#caveprofile) | The defaults of [Noise cave](/iris/studio/settings/caves#caveprofile) |
| **Hydrology policy**<br>`hydrologyPolicy`{#hydrologyPolicy} | Water settings for this region: rainfall, pond density, where streams and ponds may form, and the fluid that fills them. A value left unset comes from the dimension. | [Water of an area](/iris/studio/settings/water-policy#hydrologypolicy) | Not set |
| **Sea biomes**<br>`seaBiomes`{#seaBiomes} | The sea biomes of this region, as names or as a biome with a weight. Leave the list empty in a world without a sea. | List. Each entry: name of a file in [`biomes`](/iris/studio/settings/biomes) or [biome with a weight](/iris/studio/settings/biomes#biomeentry) | Empty |
| **Shore biomes**<br>`shoreBiomes`{#shoreBiomes} | The biomes between land and sea, as names or as a biome with a weight. Leave the list empty in a world without a sea. | List. Each entry: name of a file in [`biomes`](/iris/studio/settings/biomes) or [biome with a weight](/iris/studio/settings/biomes#biomeentry) | Empty |
| **Cave biomes**<br>`caveBiomes`{#caveBiomes} | The biomes of the caves below this region, as names or as a biome with a weight. | List. Each entry: name of a file in [`biomes`](/iris/studio/settings/biomes) or [biome with a weight](/iris/studio/settings/biomes#biomeentry) | Empty |
| **Deposits**<br>`deposits`{#deposits} | Ores and other pockets of blocks under this region, in addition to those of the dimension. | List. Each entry: [deposit](/iris/studio/settings/surface#depositgenerator) | Empty |
| **Deposit variants**<br>`depositVariants`{#depositVariants} | Swaps ores between two heights in this region. The rules of the biome come before these and the rules of the dimension after them, and the first rule that fits wins. | List. Each entry: [swapped ores](/iris/studio/settings/surface#depositvariant) | Empty |
| **Color**<br>`color`{#color} | The color of this region on maps, such as `#4f8f3a`. It has no effect in the world. | Color, such as `#d08c3a` | Not set |
| **Ores**<br>`ores`{#ores} | Generators that scatter single ore blocks through the rock. | List. Each entry: [scattered ore](/iris/studio/settings/surface#oregenerator) | Empty |
