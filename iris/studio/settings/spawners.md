---
title: "Settings: Spawners"
description: "Where, when and how often mobs appear"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, spawners"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A spawner lists mobs and says when they appear, how many of them, and in which weather. Biomes, regions, dimensions and markers name the spawners that work there. Studio calls it a [spawn group](/iris/studio/61-entities-loot). You find it under **Spawns**.

The [Settings](/iris/studio/41-edit-settings) tab of its page in Studio lists all of them. How it works in the world is on [Entities and spawners](/iris/23b-entities-spawners).

## Example {#example}

The file `spawners/foxes.json`:

```json
{
  "spawns": [{"entity": "fox", "minSpawns": 1, "maxSpawns": 2}],
  "timeBlock": {"startHour": 19, "endHour": 5},
  "maxEntitiesPerChunk": 2,
  "group": "NORMAL"
}
```

| Line | What it says |
|---|---|
| [`spawns`](#spawns) | One or two foxes at a time. |
| [`timeBlock`](#timeBlock) | Only at night, from 19 to 5 o'clock. |
| [`maxEntitiesPerChunk`](#maxEntitiesPerChunk) | No more than 2 animals in one chunk. |
| [`group`](#group) | On the ground. |

## Settings {#settings}

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Spawns**<br>`spawns`{#spawns} | The mobs that keep appearing. | List. Each entry: [mob to spawn](#entityspawn) | Empty |
| **Initial spawns**<br>`initialSpawns`{#initialSpawns} | The mobs that are there from the start, once for each chunk or marker. Time, weather and light do not matter for them. | List. Each entry: [mob to spawn](#entityspawn) | Empty |
| **Max entities per chunk**<br>`maxEntitiesPerChunk`{#maxEntitiesPerChunk} | The most mobs of the same kind of spawn group in one chunk. | Whole number | `1` |
| **Time block**<br>`timeBlock`{#timeBlock} | The hours of the day in which mobs keep appearing. | [Hours of the day](/iris/studio/settings/values#timeblock) | The defaults of [Hours of the day](/iris/studio/settings/values#timeblock) |
| **Weather**<br>`weather`{#weather} | The weather in which mobs keep appearing. | `NONE`, `DOWNFALL`, `DOWNFALL_WITH_THUNDER` or `ANY`, see [what they do](#values-weather) | `ANY` |
| **Maximum rate**<br>`maximumRate`{#maximumRate} | How often this spawner may spawn mobs in the whole world. | [Rate](/iris/studio/settings/values#rate) | The defaults of [Rate](/iris/studio/settings/values#rate) |
| **Maximum rate per chunk**<br>`maximumRatePerChunk`{#maximumRatePerChunk} | How often this spawner may spawn mobs in one chunk. | [Rate](/iris/studio/settings/values#rate) | The defaults of [Rate](/iris/studio/settings/values#rate) |
| **Allowed light levels**<br>`allowedLightLevels`{#allowedLightLevels} | How bright a spot can be for these mobs, from 0 (dark) to 15 (daylight). The first inhabitants ignore it. | [Range](/iris/studio/settings/values#range) | `{"min": 0, "max": 15}` |
| **Group**<br>`group`{#group} | Where the mobs appear: on the ground, in caves, under water or on beaches. | `NORMAL`, `CAVE`, `UNDERWATER` or `BEACH`, see [what they do](#values-spawngroup) | `NORMAL` |

## Mob to spawn {#entityspawn}

A mob that a spawner can place, and how many of it.

Used by [Spawns](#spawns), [Initial spawns](#initialSpawns).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Entity**<br>`entity`{#entityspawn-entity} | The mob, by its file in the entities folder. | Name of a file in [`entities`](/iris/studio/settings/entities) | **Required** |
| **Rarity**<br>`rarity`{#entityspawn-rarity} | How rare this mob is compared with the others: 1 is the most common. | Whole number, 1 or more | `1` |
| **Min spawns**<br>`minSpawns`{#entityspawn-minSpawns} | The smallest group. | Whole number, 1 or more | `1` |
| **Max spawns**<br>`maxSpawns`{#entityspawn-maxSpawns} | The largest group. | Whole number, 1 or more | `1` |

## Values to choose from {#choices}

### Group {#values-spawngroup}

Used by [Group](#group).

| Value | What it does |
|---|---|
| `NORMAL` | On the ground. |
| `CAVE` | In dark caves. |
| `UNDERWATER` | Under water. |
| `BEACH` | On beaches. |

### Weather {#values-weather}

Used by [Weather](#weather), [Command: Weather](/iris/studio/settings/effects#command-weather).

| Value | What it does |
|---|---|
| `NONE` | Dry weather. |
| `DOWNFALL` | Rain or snow. |
| `DOWNFALL_WITH_THUNDER` | Rain or snow with a thunderstorm. |
| `ANY` | Any weather. |
