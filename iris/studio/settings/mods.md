---
title: "Settings: Mods"
description: "A list of changes to the rest of a pack"
published: true
date: 2026-12-25T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, mods"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A mod file lists changes to a pack in one place: biomes to add or swap, objects to take out, another water level. Studio can write and check these files. You find them under **Pack → Mods**, see [Blocks and mods](/iris/studio/57-blocks-mods).

> Iris reads the files in `mods`, but it does not apply them when it generates a world. Change the biomes, regions and dimensions themselves when you want to see a result.
{.is-warning}

Studio edits it in the [Settings](/iris/studio/41-edit-settings) tab. How it works in the world is on [Concepts and pack layout](/iris/05-concepts-pack-layout).

## Example {#example}

The file `mods/calm-water.json`:

```json
{
  "name": "Calm water",
  "forDimension": "amber-hills",
  "overrideFluidHeight": 58,
  "biomeReplacers": [{"find": ["meadow"], "replace": "birch-grove"}]
}
```

| Line | What it says |
|---|---|
| [`name`](#mods-name) | The name that people see. |
| [`forDimension`](#forDimension) | It is meant for this dimension. |
| [`overrideFluidHeight`](#overrideFluidHeight) | The water would stand at Y 58. |
| [`biomeReplacers`](#biomeReplacers) | The birch grove would take the place of the meadow. |

## Settings {#settings}

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Name**<br>`name`{#mods-name} | The name people see for this mod file. | Text | **Required.** Starts as `A Pack Modification` |
| **For dimension**<br>`forDimension`{#forDimension} | The dimension that this file is meant for. Empty means every dimension. | Name of a file in [`dimensions`](/iris/studio/settings/dimensions) | Empty |
| **Override fluid height**<br>`overrideFluidHeight`{#overrideFluidHeight} | Another water level for the dimension. -1 leaves it as it is. | Whole number, -1 to 512 | `-1` |
| **Remove biomes**<br>`removeBiomes`{#removeBiomes} | Biomes to take out of the pack. | List. Each entry: name of a file in [`biomes`](/iris/studio/settings/biomes) | Empty |
| **Remove objects**<br>`removeObjects`{#removeObjects} | Objects to take out of the pack. | List. Each entry: name of an object in `objects`, or of a [recipe](/iris/studio/settings/procedural) with `procedural/` before it | Empty |
| **Remove regions**<br>`removeRegions`{#removeRegions} | Regions to take out of the dimension. | List. Each entry: name of a file in [`regions`](/iris/studio/settings/regions) | Empty |
| **Inject regions**<br>`injectRegions`{#injectRegions} | Regions to add to the dimension. | List. Each entry: name of a file in [`regions`](/iris/studio/settings/regions) | Empty |
| **Biome injectors**<br>`biomeInjectors`{#biomeInjectors} | Adds biomes to regions that exist. | List. Each entry: [biomes to add](#modbiomeinjector) | Empty |
| **Biome replacers**<br>`biomeReplacers`{#biomeReplacers} | Swaps biomes for others. | List. Each entry: [biomes to swap](#modbiomereplacer) | Empty |
| **Object replacers**<br>`objectReplacers`{#objectReplacers} | Swaps objects for others. | List. Each entry: [objects to swap](#modobjectreplacer) | Empty |
| **Biome object placement injectors**<br>`biomeObjectPlacementInjectors`{#biomeObjectPlacementInjectors} | Adds objects to biomes that exist. | List. Each entry: [objects to add to a biome](#modobjectplacementbiomeinjector) | Empty |
| **Region object placement injectors**<br>`regionObjectPlacementInjectors`{#regionObjectPlacementInjectors} | Adds objects to regions that exist. | List. Each entry: [objects to add to a region](#modobjectplacementregioninjector) | Empty |
| **Region replacers**<br>`regionReplacers`{#regionReplacers} | Swaps regions for others. | List. Each entry: [regions to swap](#modregionreplacer) | Empty |
| **Block replacers**<br>`blockReplacers`{#blockReplacers} | Swaps blocks for others wherever the pack places them. | List. Each entry: [swapped blocks](/iris/studio/settings/object-placement#objectreplace) | Empty |
| **Style replacers**<br>`styleReplacers`{#styleReplacers} | Swaps noise styles for others. | List. Each entry: [noise styles to swap](#modnoisestylereplacer) | Empty |

## Biomes to add {#modbiomeinjector}

Biomes that a mod file adds to regions.

Used by [Biome injectors](#biomeInjectors).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Region**<br>`region`{#modbiomeinjector-region} | The region that gets them. | Name of a file in [`regions`](/iris/studio/settings/regions) | **Required** |
| **Inject**<br>`inject`{#modbiomeinjector-inject} | The biomes to add. | List. Each entry: name of a file in [`biomes`](/iris/studio/settings/biomes) | **Required** |

## Biomes to swap {#modbiomereplacer}

Biomes that a mod file swaps for another one.

Used by [Biome replacers](#biomeReplacers).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Find**<br>`find`{#modbiomereplacer-find} | The biomes to take out. | List. Each entry: name of a file in [`biomes`](/iris/studio/settings/biomes) | **Required** |
| **Replace**<br>`replace`{#modbiomereplacer-replace} | The biome that takes their place. | Name of a file in [`biomes`](/iris/studio/settings/biomes) | **Required** |

## Objects to swap {#modobjectreplacer}

Objects that a mod file swaps for another one.

Used by [Object replacers](#objectReplacers).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Find**<br>`find`{#modobjectreplacer-find} | The objects to take out. | List. Each entry: name of an object in `objects`, or of a [recipe](/iris/studio/settings/procedural) with `procedural/` before it | **Required** |
| **Replace**<br>`replace`{#modobjectreplacer-replace} | The object that takes their place. | Name of an object in `objects`, or of a [recipe](/iris/studio/settings/procedural) with `procedural/` before it | **Required** |

## Objects to add to a biome {#modobjectplacementbiomeinjector}

Objects that a mod file adds to a biome.

Used by [Biome object placement injectors](#biomeObjectPlacementInjectors).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Biome**<br>`biome`{#modobjectplacementbiomeinjector-biome} | The biome that gets the objects. | Name of a file in [`biomes`](/iris/studio/settings/biomes) | **Required** |
| **Place**<br>`place`{#modobjectplacementbiomeinjector-place} | The objects to add, with how often and where. | List. Each entry: [object placement](/iris/studio/settings/object-placement#objectplacement) | **Required** |

## Objects to add to a region {#modobjectplacementregioninjector}

Objects that a mod file adds to a region.

Used by [Region object placement injectors](#regionObjectPlacementInjectors).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Biome**<br>`biome`{#modobjectplacementregioninjector-biome} | The region that gets them. | Name of a file in [`regions`](/iris/studio/settings/regions) | **Required** |
| **Place**<br>`place`{#modobjectplacementregioninjector-place} | The objects to add, with how often and where. | List. Each entry: [object placement](/iris/studio/settings/object-placement#objectplacement) | **Required** |

## Regions to swap {#modregionreplacer}

Regions that a mod file swaps for another one.

Used by [Region replacers](#regionReplacers).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Find**<br>`find`{#modregionreplacer-find} | The regions to take out. | List. Each entry: name of a file in [`regions`](/iris/studio/settings/regions) | **Required** |
| **Replace**<br>`replace`{#modregionreplacer-replace} | The region that takes their place. | Name of a file in [`regions`](/iris/studio/settings/regions) | **Required** |

## Noise styles to swap {#modnoisestylereplacer}

Noise styles that a mod file swaps for another one.

Used by [Style replacers](#styleReplacers).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Find**<br>`find`{#modnoisestylereplacer-find} | The noise style to look for. | [Noise style](/iris/studio/settings/noise#values-noisestyle) | **Required.** Starts as `IRIS` |
| **Replace type only**<br>`replaceTypeOnly`{#modnoisestylereplacer-replaceTypeOnly} | When true, only the kind of noise is swapped, and zoom and the other settings stay. When false, the whole style is swapped. | `true` or `false` | **Required.** Starts as `false` |
| **Replace**<br>`replace`{#modnoisestylereplacer-replace} | The noise that takes its place. | [Noise style](/iris/studio/settings/noise#generatorstyle) | **Required.** Starts as The defaults of [Noise style](/iris/studio/settings/noise#generatorstyle) |
