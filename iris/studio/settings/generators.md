---
title: "Settings: Generators"
description: "The noise that makes hills, plains and sea floors"
published: true
date: 2026-12-25T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, generators"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A generator is noise that makes the ground go up and down. Biomes use it by name and decide how high it reaches, so one generator can serve a flat biome and a mountain. Studio calls it a [terrain shape](/iris/studio/58-noise). You find it under **Pack → Terrain shapes**.

Studio shows it in [Noise atlas](/iris/studio/68-noise-atlas) and edits it in the [Settings](/iris/studio/41-edit-settings) tab. How it works in the world is on [Generators, noise and expressions](/iris/14-generators-noise).

## Example {#example}

The file `generators/rolling.json`:

```json
{
  "seed": 7,
  "zoom": 2,
  "interpolator": {"function": "ROUND", "horizontalScale": 12},
  "composite": [
    {"style": {"style": "SIMPLEX"}, "opacity": 1, "zoom": 1.5},
    {"style": {"style": "SIMPLEX"}, "opacity": 0.25, "zoom": 0.3, "seed": 3}
  ]
}
```

| Line | What it says |
|---|---|
| [`seed`](#seed) | Another number gives other hills. |
| [`zoom`](#zoom) | The hills are twice as wide as usual. |
| [`interpolator`](#interpolator) | Heights are blended over 12 blocks where biomes meet. |
| [`composite`](#composite) | Two layers: large round hills, and small bumps with a quarter of their strength. |

## Settings {#settings}

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Seed**<br>`seed`{#seed} | A number that makes this generator different from others with the same settings. | Whole number | **Required.** Starts as `1` |
| **Interpolator**<br>`interpolator`{#interpolator} | How far and how smoothly the height range of this generator fades into biomes that give it another range or do not use it. Every generator keeps its own range and noise, whatever interpolator the others use. | [Blending](/iris/studio/settings/noise#interpolator) | **Required.** Starts as `{"function": "BILINEAR_STARCAST_6", "horizontalScale": 7}` |
| **Zoom**<br>`zoom`{#zoom} | How wide the hills are. A higher number stretches everything. | Number, 0.001 or more | `1` |
| **Opacity**<br>`opacity`{#opacity} | A number that the result is multiplied by. 0.5 makes everything half as high. | Number, 0 or more | `1` |
| **Surface detail**<br>`surfaceDetail`{#surfaceDetail} | How much fine detail stays. 1 keeps all of it, 0 smooths everything between points that are 6 blocks apart. The large shapes stay the same. | Number, 0 to 1 | `1` |
| **Multiplicitive**<br>`multiplicitive`{#multiplicitive} | Multiplies the noise layers with each other instead of adding them up. | `true` or `false` | `false` |
| **Exponent**<br>`exponent`{#exponent} | Bends the result of all layers together. Above 1 the low ground gets flatter and the peaks sharper, below 1 the other way around. | Number, 0.001 or more | `1` |
| **Cell fracture zoom**<br>`cellFractureZoom`{#cellFractureZoom} | How wide the cells are. | Number, 0.001 or more | `1` |
| **Cell fracture shuffle**<br>`cellFractureShuffle`{#cellFractureShuffle} | How irregular the cells are. 0 gives straight edges. | Number, 0 or more | `12` |
| **Cell fracture height**<br>`cellFractureHeight`{#cellFractureHeight} | What the middle of a cell is multiplied by. The bands between the cells keep their height. Below 1 the middles sink, above 1 they rise, and 0 turns the cells off. | Number | `0` |
| **Cell percent size**<br>`cellPercentSize`{#cellPercentSize} | Where the middle of a cell begins. A lower value makes the middles larger and the bands between them narrower. | Number, 0 to 1 | `0.75` |
| **Offset X**<br>`offsetX`{#offsetX} | Moves the noise this many blocks east or west. | Number | `0` |
| **Offset Z**<br>`offsetZ`{#offsetZ} | Moves the noise this many blocks north or south. | Number | `0` |
| **Cliff height max**<br>`cliffHeightMax`{#cliffHeightMax} | The highest step when the ground is cut into terraces. Leave it at 0 for no terraces. | Number, 0 to 8192 | `0` |
| **Cliff height min**<br>`cliffHeightMin`{#cliffHeightMin} | The lowest step when the ground is cut into terraces. Leave it at 0 for no terraces. | Number, 0 to 8192 | `0` |
| **Composite**<br>`composite`{#composite} | The noise layers that are added up to make the ground. | List. Each entry: [noise layer](#noisegenerator) | Empty |
| **Cliff height generator**<br>`cliffHeightGenerator`{#cliffHeightGenerator} | The noise that varies the height of the steps between [`cliffHeightMin`](#cliffHeightMin) and [`cliffHeightMax`](#cliffHeightMax). | [Noise layer](#noisegenerator) | `{"seed": 0, "style": {"style": "IRIS"}}` |

## Noise layer {#noisegenerator}

One layer of a generator.

Used by [Composite](#composite), [Cliff height generator](#cliffHeightGenerator), [Noise layer: Fracture](#noisegenerator-fracture), [Object placement: Heightmap](/iris/studio/settings/object-placement#objectplacement-heightmap).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Seed**<br>`seed`{#noisegenerator-seed} | A number that makes this layer different from others with the same settings. | Whole number | **Required.** Starts as `0` |
| **Style**<br>`style`{#noisegenerator-style} | The kind of noise. | [Noise style](/iris/studio/settings/noise#generatorstyle) | **Required.** Starts as `{"style": "IRIS"}` |
| **Zoom**<br>`zoom`{#noisegenerator-zoom} | How wide the shapes are. A higher number stretches them. | Number, 0.0001 or more | `1` |
| **Negative**<br>`negative`{#noisegenerator-negative} | Turns hills into valleys and valleys into hills. | `true` or `false` | `false` |
| **Opacity**<br>`opacity`{#noisegenerator-opacity} | How strongly this layer counts. | Number, 0 to 1 | `1` |
| **Offset X**<br>`offsetX`{#noisegenerator-offsetX} | Moves this layer east or west, in steps of its own zoom. | Number | `0` |
| **Offset Y**<br>`offsetY`{#noisegenerator-offsetY} | A number that is added to the result. Keep it at 0 for the height of the ground. | Number | `0` |
| **Offset Z**<br>`offsetZ`{#noisegenerator-offsetZ} | Moves this layer north or south, in steps of its own zoom. | Number | `0` |
| **Parametric**<br>`parametric`{#noisegenerator-parametric} | Eases the values, so that high and low ground gets flatter and the slope between them steeper. | `true` or `false` | `false` |
| **Bezier**<br>`bezier`{#noisegenerator-bezier} | Eases the values along a Bezier curve, which is softer than parametric. | `true` or `false` | `false` |
| **Sin centered**<br>`sinCentered`{#noisegenerator-sinCentered} | Makes the middle values the highest: 0 and 1 turn to 0, and 0.5 turns to 1. | `true` or `false` | `false` |
| **Exponent**<br>`exponent`{#noisegenerator-exponent} | Bends the values. Above 1 low ground gets flatter and peaks sharper, below 1 the other way around. | Number | `1` |
| **Enabled**<br>`enabled`{#noisegenerator-enabled} | Turns this layer on. | `true` or `false` | `true` |
| **Octaves**<br>`octaves`{#noisegenerator-octaves} | How much finer detail is added on top, up to 16 times. | Whole number, 1 to 16 | `1` |
| **Fracture**<br>`fracture`{#noisegenerator-fracture} | Layers that bend this one before it is read, for swirls and rough edges. | List. Each entry: [noise layer](#noisegenerator) | Empty |
