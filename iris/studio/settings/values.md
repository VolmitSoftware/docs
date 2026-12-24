---
title: "Settings: Numbers, ranges and positions"
description: "Small values that many files share"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, values"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

These are the small building blocks of other settings: a number, a range from low to high, a position, a stretch of time. You meet them in many files, and they look the same everywhere.


## Number, range or curve {#numbers}

The settings of [recipes](/iris/studio/settings/procedural) and [generated structures](/iris/studio/settings/structure-layouts) take more than plain numbers. Wherever a table says "number, range or curve", you can choose one of these forms. In Studio you pick the form in the menu next to the value.

| Name in Studio | What it does | Written as |
|---|---|---|
| **Constant** | Always the same number. | `5` |
| **Range** | A random number between two ends, drawn anew each time. | `[0,1]` |
| **Keyframes** | Numbers for points along the part, with straight lines between them. 0 is the start and 1 the end. | `[[0,0],[1,1]]` |
| **Min and max** | The same as a range, written with names. | `{"min":0,"max":1}` |
| **Param** | The value of a [param](/iris/studio/settings/procedural-parts#proceduralparam), multiplied by `times` and with `plus` added. | `{"param":"size","times":1,"plus":0}` |
| **Curve** | A line with a shape, from one end of the part to the other. | `{"shape":"linear","from":0,"to":1}` |

A **Curve** has one of these shapes. `from` is its value at the start and `to` the one at the end.

| Shape | What it does | Its own numbers |
|---|---|---|
| `linear` | A straight line from `from` to `to`. | None |
| `smooth` | Starts and ends gently. | None |
| `power` | Starts slowly and ends fast. With an `exponent` below 1 it is the other way around. | `exponent` (`2`) |
| `sigmoid` | Stays near `from`, changes around `mid`, and stays near `to`. A higher `steepness` makes the change quicker. | `steepness` (`10`), `mid` (`0.5`) |
| `bell` | Rises to `to` at `mid` and falls back to `from`. `width` sets how wide the peak is. | `mid` (`0.5`), `width` (`0.15`) |
| `periodic` | Rises to `to` in separate peaks, as many as `periods`. A higher `sharpness` makes them narrower. | `periods` (`4`), `sharpness` (`8`) |
| `sine` | Swings between `from` and `to` like a wave, as many times as `periods`. It starts in the middle. | `periods` (`1`) |

## Position {#position}

A point or a shift in blocks.

Used by [Structures: Cell size](/iris/studio/settings/structures#cellSize), [Connector: Position](/iris/studio/settings/jigsaw-pieces#jigsawconnector-position), [Object at a fixed place: Position](/iris/studio/settings/object-placement#staticobject-position).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **X**<br>`x`{#position-x} | East and west. | Whole number | `0` |
| **Y**<br>`y`{#position-y} | Up and down. | Whole number | `0` |
| **Z**<br>`z`{#position-z} | North and south. | Whole number | `0` |

## Range {#range}

A lowest and a highest number.

Used on the pages [Dimensions](/iris/studio/settings/dimensions), [Spawners](/iris/studio/settings/spawners), [Caves](/iris/studio/settings/caves), [Ground, plants and ores](/iris/studio/settings/surface), [Underground features](/iris/studio/settings/subterrain).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Min**<br>`min`{#range-min} | The lowest value. | Number | `16` |
| **Max**<br>`max`{#range-max} | The highest value. | Number | `32` |

## Rate {#rate}

How many in a stretch of time.

Used by [Spawners: Maximum rate](/iris/studio/settings/spawners#maximumRate), [Spawners: Maximum rate per chunk](/iris/studio/settings/spawners#maximumRatePerChunk).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Amount**<br>`amount`{#rate-amount} | How many in each stretch of time. 0 sets no limit. | Whole number | `0` |
| **Per**<br>`per`{#rate-per} | The stretch of time. Left empty, there is no limit. | [Stretch of time](#duration) | The defaults of [Stretch of time](#duration) |

## Stretch of time {#duration}

All fields are added up.

Used by [Rate: Per](#rate-per).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Milliseconds**<br>`milliseconds`{#duration-milliseconds} | Milliseconds. 1000 are one second. | Whole number | `0` |
| **Minecraft ticks**<br>`minecraftTicks`{#duration-minecraftTicks} | Ticks of the game. 20 are one second. | Whole number | `0` |
| **Seconds**<br>`seconds`{#duration-seconds} | Seconds. | Whole number | `0` |
| **Minutes**<br>`minutes`{#duration-minutes} | Minutes. | Whole number | `0` |
| **Minecraft hours**<br>`minecraftHours`{#duration-minecraftHours} | Hours of the game. One is 50 real seconds. | Whole number | `0` |
| **Hours**<br>`hours`{#duration-hours} | Real hours. | Whole number | `0` |
| **Minecraft days**<br>`minecraftDays`{#duration-minecraftDays} | Days of the game. One is 20 real minutes. | Whole number | `0` |
| **Minecraft weeks**<br>`minecraftWeeks`{#duration-minecraftWeeks} | Weeks of the game. One is 2 hours and 20 minutes of real time. | Whole number | `0` |
| **Minecraft lunar cycles**<br>`minecraftLunarCycles`{#duration-minecraftLunarCycles} | Full rounds of the moon. One is 8 days of the game, or 2 hours and 40 minutes of real time. | Whole number | `0` |
| **Days**<br>`days`{#duration-days} | Real days. | Whole number | `0` |

## Hours of the day {#timeblock}

A stretch of the day in hours, from 0 to 24.

Used by [Spawners: Time block](/iris/studio/settings/spawners#timeBlock), [Command: Time block](/iris/studio/settings/effects#command-timeBlock).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Start hour**<br>`startHour`{#timeblock-startHour} | The hour at which it starts, from 0 to 24. The same number in both fields means all day, and -1 in both means never. | Number | `0` |
| **End hour**<br>`endHour`{#timeblock-endHour} | The hour at which it ends, from 0 to 24. The same number in both fields means all day, and -1 in both means never. | Number | `0` |

## Values to choose from {#choices}

### Connector, Direction {#values-direction}

Used by [Connector: Direction](/iris/studio/settings/jigsaw-pieces#jigsawconnector-direction), [Connector: Top](/iris/studio/settings/jigsaw-pieces#jigsawconnector-top).

| Value | What it does |
|---|---|
| `UP_POSITIVE_Y` | Up. |
| `DOWN_NEGATIVE_Y` | Down. |
| `NORTH_NEGATIVE_Z` | North. |
| `SOUTH_POSITIVE_Z` | South. |
| `EAST_POSITIVE_X` | East. |
| `WEST_NEGATIVE_X` | West. |

### Floating island, Top object mode {#values-overridemode}

Used by [Floating island: Top object mode](/iris/studio/settings/biomes#floatingchildbiomes-topObjectMode), [Floating island: Bottom object mode](/iris/studio/settings/biomes#floatingchildbiomes-bottomObjectMode).

| Value | What it does |
|---|---|
| `INHERIT_ONLY` | Only the objects of the biome are used, as `inheritObjects` allows. The list here does not count. |
| `MERGE` | The objects of the biome and the ones from this list. |
| `REPLACE` | Only the objects from this list. |
