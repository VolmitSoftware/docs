---
title: "Settings: Underground features"
description: "Galleries, geodes, lava tubes and sinkholes"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, subterrain"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Underground features are special rooms below the ground that you set up one by one: galleries, geodes, lava tubes, faults and sinkholes. The dimension lists them.

How it works in the world is on [Authored Subterrain Features](/iris/15b-subterrain-features).

## Underground feature {#subterrainfeature}

A room or passage under the ground with its own water and rock formations.

Used by [Dimensions: Subterrain features](/iris/studio/settings/dimensions#subterrainFeatures).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Id**<br>`id`{#subterrainfeature-id} | A name for this feature that no other one has. Together with the seed of the world it decides the places. | Text | Empty |
| **Enabled**<br>`enabled`{#subterrainfeature-enabled} | Whether the feature is generated. | `true` or `false` | `true` |
| **Family**<br>`family`{#subterrainfeature-family} | What kind of cave it is. | `TECTONIC_FAULT`, `CENOTE`, `LAVA_TUBE`, `TRAVERTINE_TERRACES` or `GALLERY`, see [what they do](#values-subterrainfamily) | `CENOTE` |
| **Layout**<br>`layout`{#subterrainfeature-layout} | How the inside of a `GALLERY` looks. | One of [30 values](#values-gallerylayout) | `OPEN` |
| **Child biome**<br>`childBiome`{#subterrainfeature-childBiome} | Another biome for the side passages and pockets of a gallery. | Name of a file in [`biomes`](/iris/studio/settings/biomes) | Empty |
| **Accent**<br>`accent`{#subterrainfeature-accent} | A full, dry block for the highlights and veins of a gallery. | [Block](/iris/studio/80-settings#block) | Empty |
| **Crystals**<br>`crystals`{#subterrainfeature-crystals} | Whether amethyst clusters grow inward from the shell of a `GEODE`. | `true` or `false` | `false` |
| **Biome**<br>`biome`{#subterrainfeature-biome} | The biome of the space inside the feature. The rock around it keeps its own. | Name of a file in [`biomes`](/iris/studio/settings/biomes) | Empty |
| **Allowed regions**<br>`allowedRegions`{#subterrainfeature-allowedRegions} | The regions in which the center of the feature can lie. With an empty list it can lie in all of them. | List. Each entry: name of a file in [`regions`](/iris/studio/settings/regions) | Empty |
| **World Y range**<br>`worldYRange`{#subterrainfeature-worldYRange} | The lowest and the highest height in the world. The whole feature with its walls has to fit between them. | [Range](/iris/studio/settings/values#range) | `{"min": -48, "max": 48}` |
| **Spacing**<br>`spacing`{#subterrainfeature-spacing} | How large the squares of the grid are, in blocks. Each square has one feature at most. | Whole number, 32 to 8192 | `512` |
| **Probability**<br>`probability`{#subterrainfeature-probability} | How likely a square of the grid is to have the feature. 1 is always. | Number, 0 to 1 | `0.35` |
| **Length**<br>`length`{#subterrainfeature-length} | How long the passage is, in blocks. A `TECTONIC_FAULT` needs at least 200. | Whole number, 16 to 2048 | `256` |
| **Radius**<br>`radius`{#subterrainfeature-radius} | The radius of a `CENOTE`, or half the width of the other kinds, in blocks. | Whole number, 6 to 256 | `32` |
| **Height**<br>`height`{#subterrainfeature-height} | How high the main room is, in blocks. | Whole number, 8 to 192 | `32` |
| **Shape warp**<br>`shapeWarp`{#subterrainfeature-shapeWarp} | How far the walls and banks move away from a regular shape. | Number, 0 to 1 | `0` |
| **Fluid**<br>`fluid`{#subterrainfeature-fluid} | What fills the basin. When it is left out, a `LAVA_TUBE` has lava, a `CENOTE` and `TRAVERTINE_TERRACES` have water. A `TECTONIC_FAULT` stays dry. | `WATER` or `LAVA`, see [what they do](#values-subterrainfluid) | Not set |
| **Fluid depth**<br>`fluidDepth`{#subterrainfeature-fluidDepth} | How deep the water or lava is, in blocks. A `TECTONIC_FAULT` stays dry. | Whole number, 0 to 32 | `4` |
| **Chimney height**<br>`chimneyHeight`{#subterrainfeature-chimneyHeight} | How far the two chimneys of a `LAVA_TUBE` rise above its roof, in blocks. | Whole number, 0 to 96 | `16` |
| **Terrace count**<br>`terraceCount`{#subterrainfeature-terraceCount} | How many basins `TRAVERTINE_TERRACES` have. | Whole number, 2 to 16 | `6` |
| **Pillar spacing**<br>`pillarSpacing`{#subterrainfeature-pillarSpacing} | How many blocks lie between the pillars that reach from floor to ceiling. 0 leaves them out. | Whole number, 0 to 128 | `24` |
| **Formation fraction**<br>`formationFraction`{#subterrainfeature-formationFraction} | How much of the height each stalactite and stalagmite takes. 0 leaves them out. | Number, 0 to 0.4 | `0.15` |
| **Solid**<br>`solid`{#subterrainfeature-solid} | The block for the walls, pillars, rims and paths of the feature. | [Block](/iris/studio/80-settings#block) | `minecraft:stone` |
| **Priority**<br>`priority`{#subterrainfeature-priority} | Which feature wins when two of them want the same place. The higher number does. | Whole number | `0` |

## Values to choose from {#choices}

### Underground feature, Layout {#values-gallerylayout}

Used by [Underground feature: Layout](#subterrainfeature-layout).

| Value | What it does |
|---|---|
| `OPEN` | A vaulted passage with the pillars and formations set on the feature. |
| `STILLWATER` | A low flooded chamber with a dry bank and one small island. |
| `ICE_FOREST` | Flared trunks around a clearing. In the child biome the trunks break in the middle. |
| `SPLIT_BEDS` | Folded passages stacked above one another and linked by slanting cuts. |
| `HANGING_GARDEN` | Ribbons that hang from the ceiling, denser and lower in the child biome. |
| `BROKEN_STAIR` | Ledges that project from alternating walls above a deep floor, with gaps along the wall. |
| `FALLEN_COLUMN` | A broken column that bridges two raised banks. |
| `OASIS` | A low channel that opens into a round domed basin. |
| `GILLS` | Flared stems under broad caps, with curved ribs between them in the child biome. |
| `GEODE` | A spherical shell with a narrow entrance and a smaller shell at its side. |
| `RIMSTONE` | Sealed bowls in steps beside a dry bank. `terraceCount` sets how many. |
| `WAVE` | A curved slab that rises from the floor and curls back overhead. |
| `JAWS` | Opposing teeth in a low passage that opens into a high chamber. |
| `COMPASS` | Slanted ridges that point at a knot in the middle of the room. |
| `WINDOWS` | A wall with high openings between a dry walk and the rest of the room. |
| `SPIRES` | Spires that rise from the floor. The child biome adds teeth from the ceiling. |
| `SEDIMENT` | Folded beds stacked above one another. The child biome adds narrow ribs. |
| `FLUTES` | Vertical tubes with ring openings at regular heights. |
| `SLABS` | Stepped slabs on both sides of a diagonal cut. |
| `ARCHES` | A row of arches along the floor. With fluid, spans cross a winding channel. |
| `CROSSINGS` | Thin bridges that cross the room at staggered heights. |
| `FOLDS` | Wavy walls, with small rounded pockets in the child biome. |
| `CHUTES` | Channels that slope into a central bowl with thin fins. |
| `VAULTS` | Tall rounded vaults with raised side pockets. |
| `VEINS` | Narrow branching fissures with vents above the forks. |
| `PETALS` | Overlapping domes joined at low waists, with side alcoves in the child biome. |
| `ORGAN` | Pipes that rise on one side and pendants that hang on the other. |
| `GORGE` | A steep winding gorge with small bays. With fluid, a dry bank follows the channel. |
| `WELLS` | Shafts that rise above a chain of low connected rooms. |
| `HONEYCOMB` | Domed courts beside a wall of small chambers. |

### Underground feature, Family {#values-subterrainfamily}

Used by [Underground feature: Family](#subterrainfeature-family).

| Value | What it does |
|---|---|
| `TECTONIC_FAULT` | A long, dry, bending passage with tapered walls and stepped side shelves. Needs a length of at least 200. |
| `CENOTE` | A round chamber with a domed ceiling, a basin and a sloping dry bank. Holds water by default. |
| `LAVA_TUBE` | An arched tube with raised side walkways and two hornito shafts. Holds lava by default. |
| `TRAVERTINE_TERRACES` | Stepped basins with curved rims in a vaulted chamber. Holds water by default. |
| `GALLERY` | A room with the interior selected by layout. Holds water by default. |

### Underground feature, Fluid {#values-subterrainfluid}

Used by [Underground feature: Fluid](#subterrainfeature-fluid).

| Value | What it does |
|---|---|
| `WATER` | Fill the basin with water. |
| `LAVA` | Fill the basin with lava. |
