---
title: "Settings: Loot"
description: "What chests and mobs hold"
published: true
date: 2026-12-25T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, loot"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A loot table lists items with how rare they are and how many of them there can be. Biomes, objects and mobs name the tables that they use. In Studio you change it under **Pack → Loot**, see [Creatures and loot](/iris/studio/61-entities-loot).

Studio edits it in the [Settings](/iris/studio/41-edit-settings) tab. How it works in the world is on [Loot](/iris/23-loot).

## Example {#example}

The file `loot/camp.json`:

```json
{
  "name": "Camp",
  "minPicked": 2,
  "maxPicked": 5,
  "loot": [
    {"type": "minecraft:bread", "minAmount": 1, "maxAmount": 3},
    {
      "type": "minecraft:iron_axe",
      "rarity": 6,
      "minDurability": 0.2,
      "maxDurability": 0.7
    }
  ]
}
```

| Line | What it says |
|---|---|
| [`name`](#loot-name) | The name that people see. |
| [`minPicked`](#minPicked) | At least 2 items in each chest. |
| [`maxPicked`](#maxPicked) | At most 5 of them. |
| [`loot`](#loot) | Bread is common, a worn iron axe comes up 1 in 6 times. |

## Settings {#settings}

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Name**<br>`name`{#loot-name} | The name people see for this table. | Text | **Required** |
| **Rarity**<br>`rarity`{#rarity} | How rare it is that this table is used: 1 in this many times. | Whole number, 1 or more | `1` |
| **Max picked**<br>`maxPicked`{#maxPicked} | The most items that one container gets from this table. | Whole number, 1 to 64 | `5` |
| **Min picked**<br>`minPicked`{#minPicked} | The fewest items that one container gets from this table. | Whole number, 0 to 64 | `1` |
| **Max tries**<br>`maxTries`{#maxTries} | How often Iris tries to draw an item before it stops. | Whole number, 1 to 256 | `10` |
| **Loot**<br>`loot`{#loot} | The items in this table. | List. Each entry: [item](#loot-entry) | Empty |

## Item {#loot-entry}

An item in a loot table, with how many and how rare.

Used on the pages [Entities](/iris/studio/settings/entities), [Loot](/iris/studio/settings/loot).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Type**<br>`type`{#loot-entry-type} | The item, such as `minecraft:diamond_sword`. | [Item](/iris/studio/80-settings#item) | **Required** |
| **Slot types**<br>`slotTypes`{#loot-entry-slotTypes} | The kind of slot that gets the item. Iris only fills `STORAGE` when it generates the world. | `STORAGE`, `FUEL`, `FURNACE`, `BLAST_FURNACE` or `SMOKER`, see [what they do](#values-inventoryslottype) | `STORAGE` |
| **Rarity**<br>`rarity`{#loot-entry-rarity} | How rare the item is within its table: 1 in this many times. | Whole number, 1 or more | `1` |
| **Min amount**<br>`minAmount`{#loot-entry-minAmount} | The fewest of this item. | Whole number, 1 to 64 | `1` |
| **Max amount**<br>`maxAmount`{#loot-entry-maxAmount} | The most of this item. | Whole number, 1 to 64 | `1` |
| **Display name**<br>`displayName`{#loot-entry-displayName} | The name of the item. | Text | Not set |
| **Min durability**<br>`minDurability`{#loot-entry-minDurability} | The least that is left of a tool, as a share from 0 to 1. | Number, 0 to 1 | `0` |
| **Max durability**<br>`maxDurability`{#loot-entry-maxDurability} | The most that is left of a tool, as a share from 0 to 1. | Number, 0 to 1 | `1` |
| **Custom model**<br>`customModel`{#loot-entry-customModel} | The custom model number that a resource pack uses. | Whole number | Not set |
| **Unbreakable**<br>`unbreakable`{#loot-entry-unbreakable} | The item never breaks. | `true` or `false` | `false` |
| **Item flags**<br>`itemFlags`{#loot-entry-itemFlags} | Details of the item to hide from players, such as its enchantments. | List. Each entry: `HIDE_ENCHANTS`, `HIDE_ATTRIBUTES`, `HIDE_UNBREAKABLE`, `HIDE_DESTROYS`, `HIDE_PLACED_ON`, `HIDE_ADDITIONAL_TOOLTIP`, `HIDE_DYE`, `HIDE_ARMOR_TRIM` or `HIDE_STORED_ENCHANTS`, or another name | Empty |
| **Enchantments**<br>`enchantments`{#loot-entry-enchantments} | The enchantments of the item. | List. Each entry: [enchantment](#enchantment) | Empty |
| **Attributes**<br>`attributes`{#loot-entry-attributes} | Changes to speed, damage and other values while the item is held or worn. | List. Each entry: [changed value](#attributemodifier) | Empty |
| **Lore**<br>`lore`{#loot-entry-lore} | The lines of text below the name of the item. | List of texts | Empty |
| **Dye color**<br>`dyeColor`{#loot-entry-dyeColor} | The color of a shield. | `WHITE`, `ORANGE`, `MAGENTA`, `LIGHT_BLUE`, `YELLOW`, `LIME`, `PINK`, `GRAY`, `LIGHT_GRAY`, `CYAN`, `PURPLE`, `BLUE`, `BROWN`, `GREEN`, `RED` or `BLACK` | Not set |
| **Leather color**<br>`leatherColor`{#loot-entry-leatherColor} | The color of leather armor. | Color, such as `#d08c3a` | Not set |
| **Custom nbt**<br>`customNbt`{#loot-entry-customNbt} | Any other data of the item, as Minecraft writes it. | Pairs of a name and any value | Not set |

## Enchantment {#enchantment}

An enchantment with its level.

Used by [Item: Enchantments](#loot-entry-enchantments).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enchantment**<br>`enchantment`{#enchantment-enchantment} | The enchantment. | [Enchantment](/iris/studio/80-settings#enchantment) | **Required** |
| **Min level**<br>`minLevel`{#enchantment-minLevel} | The lowest level. | Whole number, 1 or more | `1` |
| **Max level**<br>`maxLevel`{#enchantment-maxLevel} | The highest level. | Whole number, 1 or more | `1` |
| **Chance**<br>`chance`{#enchantment-chance} | The chance that the item has this enchantment, from 0 to 1. | Number, 0 to 1 | `1` |

## Changed value {#attributemodifier}

Changes a value of a mob or an item, such as its health or its damage.

Used by [Entities: Attributes](/iris/studio/settings/entities#attributes), [Item: Attributes](#loot-entry-attributes).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Attribute**<br>`attribute`{#attributemodifier-attribute} | The value to change, such as `minecraft:max_health`. On an item it counts while the item is held or worn. | [Attribute](/iris/studio/80-settings#attribute) | **Required** |
| **Name**<br>`name`{#attributemodifier-name} | A name of your own that no other modifier on the same item or mob has. Players do not see it. | Text | **Required** |
| **Operation**<br>`operation`{#attributemodifier-operation} | How the number is used. `ADD_NUMBER` adds it, `ADD_SCALAR` adds that share of the base value, and `MULTIPLY_SCALAR_1` adds that share of the result, so 0.5 turns 20 into 30. | `ADD_NUMBER`, `ADD_SCALAR` or `MULTIPLY_SCALAR_1` | `ADD_NUMBER` |
| **Min amount**<br>`minAmount`{#attributemodifier-minAmount} | The smallest number that can be drawn. | Number | `1` |
| **Max amount**<br>`maxAmount`{#attributemodifier-maxAmount} | The largest number that can be drawn. | Number | `1` |
| **Chance**<br>`chance`{#attributemodifier-chance} | The chance that the change applies, from 0 to 1. | Number, 0 to 1 | `1` |

## Block drops {#blockdrops}

What blocks drop when a player breaks them.

Used by [Biomes: Block drops](/iris/studio/settings/biomes#blockDrops), [Dimensions: Block drops](/iris/studio/settings/dimensions#blockDrops), [Regions: Block drops](/iris/studio/settings/regions#blockDrops).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Blocks**<br>`blocks`{#blockdrops-blocks} | The blocks that drop these items. | List. Each entry: [block](/iris/studio/settings/blocks) | **Required** |
| **Exact blocks**<br>`exactBlocks`{#blockdrops-exactBlocks} | Compares the states of the block too. With true, `minecraft:barrel[axis=x]` only means barrels that lie that way. | `true` or `false` | `false` |
| **Drops**<br>`drops`{#blockdrops-drops} | The items. | List. Each entry: [item](#loot-entry) | Empty |
| **Skip parents**<br>`skipParents`{#blockdrops-skipParents} | Ignores what the region and the dimension say about these blocks. Otherwise all of them drop their items. | `true` or `false` | `false` |
| **Replace vanilla drops**<br>`replaceVanillaDrops`{#blockdrops-replaceVanillaDrops} | Leaves out what the block drops in Minecraft. | `true` or `false` | `false` |

## Loot tables of an area {#lootreference}

The loot tables that an area uses.

Used by [Biomes: Loot](/iris/studio/settings/biomes#loot), [Dimensions: Loot](/iris/studio/settings/dimensions#loot), [Entities: Loot](/iris/studio/settings/entities#loot), [Regions: Loot](/iris/studio/settings/regions#loot).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Mode**<br>`mode`{#lootreference-mode} | How these tables work with those of the level above. `ADD` adds them, `REPLACE` uses only these, `CLEAR` leaves the area without loot, and `FALLBACK` uses these only where nothing else is set. | `ADD`, `CLEAR`, `REPLACE` or `FALLBACK`, see [what they do](#values-lootmode) | `ADD` |
| **Tables**<br>`tables`{#lootreference-tables} | The loot tables, by their file names. | List. Each entry: name of a file in [`loot`](#settings) | Empty |
| **Multiplier**<br>`multiplier`{#lootreference-multiplier} | How much loot there is, from 0 to 16 times the usual amount. | Number, 0 to 16 | `1` |

## Values to choose from {#choices}

### Item, Slot types {#values-inventoryslottype}

Used by [Item: Slot types](#loot-entry-slotTypes).

| Value | What it does |
|---|---|
| `STORAGE` | The usual slots of a chest or another container. |
| `FUEL` | The fuel slot of furnaces, blast furnaces and smokers. |
| `FURNACE` | The upper slot of a furnace. |
| `BLAST_FURNACE` | The upper slot of a blast furnace. |
| `SMOKER` | The upper slot of a smoker. |

### Loot tables of an area, Mode {#values-lootmode}

Used by [Loot tables of an area: Mode](#lootreference-mode).

| Value | What it does |
|---|---|
| `ADD` | Adds these tables to those of the levels above. |
| `CLEAR` | Uses no tables at all, and ignores the ones listed here. |
| `REPLACE` | Uses only these tables. |
| `FALLBACK` | Uses these tables only where an object has none of its own. |
