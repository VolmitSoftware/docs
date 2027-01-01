---
title: "Settings: Entities"
description: "A mob with its name, equipment and abilities"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, entities"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

An entity file describes a mob: what kind it is, what it is called, what it wears, and what it drops. Spawners then say where and when it appears. Studio calls it a [creature](/iris/studio/61-entities-loot). You find it under **Creatures**.

The [Settings](/iris/studio/41-edit-settings) tab of its page in Studio lists all of them. How it works in the world is on [Entities and spawners](/iris/23b-entities-spawners).

## Example {#example}

The file `entities/fox.json`:

```json
{
  "type": "minecraft:fox",
  "customName": "Amber",
  "customNameVisible": false,
  "baby": true
}
```

| Line | What it says |
|---|---|
| [`type`](#entities-type) | It is a fox. |
| [`customName`](#customName) | The name above its head. |
| [`customNameVisible`](#customNameVisible) | The name only shows when a player looks at it. |
| [`baby`](#baby) | It is a young fox. |

## Settings {#settings}

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Type**<br>`type`{#entities-type} | The kind of mob, such as `minecraft:zombie`. For a mob of another plugin write `unknown` here and name the mob in [`specialType`](#specialType). | [Entity type](/iris/studio/80-settings#entity-type) | **Required** |
| **Reason**<br>`reason`{#reason} | The spawn reason that other plugins see, such as `NATURAL` or `COMMAND`. | `NATURAL`, `JOCKEY`, `CHUNK_GEN`, `SPAWNER`, `TRIAL_SPAWNER`, `EGG`, `SPAWNER_EGG`, `LIGHTNING`, `BUILD_SNOWMAN`, `BUILD_IRONGOLEM`, `BUILD_COPPERGOLEM`, `BUILD_WITHER`, `VILLAGE_DEFENSE`, `VILLAGE_INVASION`, `BREEDING`, `SLIME_SPLIT`, `REINFORCEMENTS`, `NETHER_PORTAL`, `DISPENSE_EGG`, `INFECTION`, `CURED`, `OCELOT_BABY`, `SILVERFISH_BLOCK`, `MOUNT`, `TRAP`, `ENDER_PEARL`, `SHOULDER_ENTITY`, `DROWNED`, `SHEARED`, `EXPLOSION`, `RAID`, `PATROL`, `BEEHIVE`, `PIGLIN_ZOMBIFIED`, `SPELL`, `FROZEN`, `METAMORPHOSIS`, `DUPLICATION`, `COMMAND`, `ENCHANTMENT`, `OMINOUS_ITEM_SPAWNER`, `BUCKET`, `POTION_EFFECT`, `REANIMATE`, `REHYDRATION`, `CUSTOM` or `DEFAULT` | Not set |
| **Custom name**<br>`customName`{#customName} | The name above the mob. | Text | Empty |
| **Custom name visible**<br>`customNameVisible`{#customNameVisible} | Shows the name even when nobody looks at the mob. | `true` or `false` | `false` |
| **Aware**<br>`aware`{#aware} | Whether the mob notices what happens around it and reacts. | `true` or `false` | `true` |
| **Ai**<br>`ai`{#ai} | Whether the mob moves and acts on its own. | `true` or `false` | `true` |
| **Glowing**<br>`glowing`{#glowing} | Gives the mob a glowing outline. | `true` or `false` | `false` |
| **Gravity**<br>`gravity`{#gravity} | Whether the mob falls down. | `true` or `false` | `true` |
| **Invulnerable**<br>`invulnerable`{#invulnerable} | When true, only players in creative mode can hurt the mob. | `true` or `false` | `false` |
| **Fireproof**<br>`fireproof`{#fireproof} | Fire and lava do not hurt this entity. | `true` or `false` | `false` |
| **Silent**<br>`silent`{#silent} | When true, the mob makes no sounds. | `true` or `false` | `false` |
| **Pickup items**<br>`pickupItems`{#pickupItems} | Whether the mob can pick up items. | `true` or `false` | `false` |
| **Removable**<br>`removable`{#removable} | Whether the mob disappears when no player is near, as Minecraft does with most mobs. [`keepEntity`](#keepEntity) overrides it. | `true` or `false` | `true` |
| **Helmet**<br>`helmet`{#helmet} | What the mob can wear on its head. | [Item](/iris/studio/settings/loot#loot-entry) | Not set |
| **Chestplate**<br>`chestplate`{#chestplate} | What the mob can wear on its chest. | [Item](/iris/studio/settings/loot#loot-entry) | Not set |
| **Boots**<br>`boots`{#boots} | What the mob can wear on its feet. | [Item](/iris/studio/settings/loot#loot-entry) | Not set |
| **Leggings**<br>`leggings`{#leggings} | What the mob can wear on its legs. | [Item](/iris/studio/settings/loot#loot-entry) | Not set |
| **Main hand**<br>`mainHand`{#mainHand} | What the mob can hold in its main hand. | [Item](/iris/studio/settings/loot#loot-entry) | Not set |
| **Off hand**<br>`offHand`{#offHand} | What the mob can hold in its off hand. | [Item](/iris/studio/settings/loot#loot-entry) | Not set |
| **Passengers**<br>`passengers`{#passengers} | Mobs that ride on this one. | List. Each entry: [entities](#settings) | Empty |
| **Attributes**<br>`attributes`{#attributes} | Changes to health, speed and other values of the mob. | List. Each entry: [changed value](/iris/studio/settings/loot#attributemodifier) | Empty |
| **Loot**<br>`loot`{#loot} | What the mob drops when it dies. These tables take the place of Minecraft's own drops. Only the list of tables counts here, mode and multiplier do nothing. | [Loot tables of an area](/iris/studio/settings/loot#lootreference) | The defaults of [Loot tables of an area](/iris/studio/settings/loot#lootreference) |
| **Leash holder**<br>`leashHolder`{#leashHolder} | A mob that holds this one on a leash. It does not work for the ender dragon, the wither, players and bats. | [Entities](#settings) | Not set |
| **Spawn effect**<br>`spawnEffect`{#spawnEffect} | An effect that plays when the mob appears. | [Effect](/iris/studio/settings/effects#effect) | Not set |
| **Spawn effect rise out of ground**<br>`spawnEffectRiseOutOfGround`{#spawnEffectRiseOutOfGround} | Lets the mob rise slowly out of the ground when it appears. | `true` or `false` | `false` |
| **Panda main gene**<br>`pandaMainGene`{#pandaMainGene} | The main gene of a panda. | `NORMAL`, `LAZY`, `WORRIED`, `PLAYFUL`, `BROWN`, `WEAK` or `AGGRESSIVE` | Not set |
| **Panda hidden gene**<br>`pandaHiddenGene`{#pandaHiddenGene} | The hidden gene of a panda. | `NORMAL`, `LAZY`, `WORRIED`, `PLAYFUL`, `BROWN`, `WEAK` or `AGGRESSIVE` | Not set |
| **Color**<br>`color`{#color} | The color of a cushion, a sheep or a shulker, or of the collar of a cat or a wolf. `SURFACE` takes it from the block it stands on: on a red carpet a cushion is red. | `SURFACE`, `WHITE`, `ORANGE`, `MAGENTA`, `LIGHT_BLUE`, `YELLOW`, `LIME`, `PINK`, `GRAY`, `LIGHT_GRAY`, `CYAN`, `PURPLE`, `BLUE`, `BROWN`, `GREEN`, `RED` or `BLACK` | Not set |
| **Baby**<br>`baby`{#baby} | Makes the mob a baby, if its kind has babies. | `true` or `false` | `false` |
| **Keep entity**<br>`keepEntity`{#keepEntity} | Keeps the mob in the world even when no player is near. | `true` or `false` | `false` |
| **Surface**<br>`surface`{#surface} | What the mob has to stand on or be in to spawn. | `LAND`, `ANIMAL`, `WATER`, `OVERWORLD` or `LAVA`, see [what they do](/iris/studio/settings/surface#values-surface) | `LAND` |
| **Special type**<br>`specialType`{#specialType} | The mob of another plugin, as the name of the plugin and of the mob: `PluginName:MobName`. | An id that a plugin on the server offers | Empty |
| **Apply settings to custom mob anyways**<br>`applySettingsToCustomMobAnyways`{#applySettingsToCustomMobAnyways} | Applies the settings of this file to a mob of another plugin too. Otherwise the plugin decides how its mob looks. | `true` or `false` | `false` |
| **Raw commands**<br>`rawCommands`{#rawCommands} | Commands that run when the mob spawns. `{x}`, `{y}` and `{z}` stand for its position. | List. Each entry: [command](/iris/studio/settings/effects#command) | Empty |
