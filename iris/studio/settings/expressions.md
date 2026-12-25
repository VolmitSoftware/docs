---
title: "Settings: Expressions"
description: "A formula that works like a noise style"
published: true
date: 2026-12-25T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, expressions"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

An expression is a formula that gives a number for every place in the world. You need it when no noise style does what you want, for example to mix two of them. Studio calls it a [noise design](/iris/studio/69-noise-designer). You find it under **Pack → Noise designs**.

Studio shows it in [Noise atlas](/iris/studio/68-noise-atlas) and edits it in the [Settings](/iris/studio/41-edit-settings) tab. How it works in the world is on [Generators, noise and expressions](/iris/14-generators-noise).

## Example {#example}

The file `expressions/soft-hills.json`:

```json
{
  "variables": [
    {"name": "hills", "styleValue": {"style": "SIMPLEX", "zoom": 2}},
    {"name": "share", "staticValue": 0.7}
  ],
  "expression": "hills * share + 0.15"
}
```

| Line | What it says |
|---|---|
| [`variables`](#variables) | `hills` stands for a noise style and `share` for a fixed number. |
| [`expression`](#expression) | A mix of the noise and a fixed value. |

## Settings {#settings}

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Expression**<br>`expression`{#expression} | The formula. It can use x, y and z for the position, and the names of your variables and functions. | Text | **Required** |
| **Variables**<br>`variables`{#variables} | Names for numbers or noise that the expression can use. | List. Each entry: [variable](#expressionload) | Empty |
| **Functions**<br>`functions`{#functions} | Names for noise that the expression can call with its own coordinates. | List. Each entry: [function](#expressionfunction) | Empty |

## Variable {#expressionload}

A name for a number or noise that an expression can use.

Used by [Variables](#variables).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Name**<br>`name`{#expressionload-name} | The name of the variable in the expression. It cannot be x, y or z. | Text | **Required** |
| **Static value**<br>`staticValue`{#expressionload-staticValue} | A fixed number, when the variable has no noise. | Number | `-1` |
| **Style value**<br>`styleValue`{#expressionload-styleValue} | The noise that the function returns. | [Noise style](/iris/studio/settings/noise#generatorstyle) | Not set |
| **Engine stream value**<br>`engineStreamValue`{#expressionload-engineStreamValue} | A value of the world that the function returns, such as its height. | One of [9 values](#values-enginestreamtype) | Not set |
| **Engine value**<br>`engineValue`{#expressionload-engineValue} | A fixed value of the world, such as the water level. | `ENGINE_HEIGHT`, `ENGINE_MIN_HEIGHT`, `ENGINE_MAX_HEIGHT` or `FLUID_HEIGHT`, see [what they do](#values-enginevaluetype) | Not set |

## Function {#expressionfunction}

A name for noise that an expression can call with its own coordinates.

Used by [Functions](#functions).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Name**<br>`name`{#expressionfunction-name} | The name of the function in the expression. It cannot be x, y or z. | Text | **Required** |
| **Style value**<br>`styleValue`{#expressionfunction-styleValue} | The noise that the function returns. | [Noise style](/iris/studio/settings/noise#generatorstyle) | Not set |
| **Engine stream value**<br>`engineStreamValue`{#expressionfunction-engineStreamValue} | A value of the world that the function returns, such as its height. | One of [9 values](#values-enginestreamtype) | Not set |
| **Args**<br>`args`{#expressionfunction-args} | How many numbers the function takes. | Whole number, 2 or more | `2` |

## Values to choose from {#choices}

### Function, Engine stream value {#values-enginestreamtype}

Used by [Function: Engine stream value](#expressionfunction-engineStreamValue), [Variable: Engine stream value](#expressionload-engineStreamValue).

| Value | What it does |
|---|---|
| `SLOPE` | How steep the ground is. |
| `NATURAL_HEIGHT` | The height of the ground before rivers cut into it. |
| `HEIGHT` | The height of the ground without caves. |
| `HEIGHT_OR_FLUID` | The height of the ground, or of the water level where the ground is lower. |
| `OVERLAY_NOISE` | The sum of the `overlayNoise` of the dimension. |
| `REGION_STYLE` | The noise that decides where regions are. |
| `REGION_IDENTITY` | A very large number of its own for each region. |
| `WATER_HEAD` | The height of the water surface: of the river, stream or pond where there is one, and of the sea everywhere else. |
| `WATER_ROLE` | What water does at the spot, as a number: 0 dry, 1 channel, 2 bank, 3 shore, 4 pond, 5 pond shore, 6 dam, 7 river mouth, 8 cascade, 9 waterfall, 10 sea inlet, 11 sill. |

### Variable, Engine value {#values-enginevaluetype}

Used by [Variable: Engine value](#expressionload-engineValue).

| Value | What it does |
|---|---|
| `ENGINE_HEIGHT` | How many blocks high the dimension is. |
| `ENGINE_MIN_HEIGHT` | The lowest block of the dimension. |
| `ENGINE_MAX_HEIGHT` | The highest block of the dimension. |
| `FLUID_HEIGHT` | The water level of the dimension. |
