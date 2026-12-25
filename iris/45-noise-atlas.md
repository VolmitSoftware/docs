---
title: "Noise Atlas"
description: "Every Iris noise style with a description, a picture, its size and what it is good for"
published: true
date: 2026-12-25T03:00:00.000Z
tags: "iris, noise, generators"
editor: markdown
dateCreated: 2026-09-05T22:50:17.493Z
---
This atlas shows all 67 built-in noise styles sampled directly from Iris. Each diagram uses the same seed and coordinate window. The first part describes the styles and what they are good for. The second part has the pictures.

[Download the complete noise atlas (PDF)](/iris-assets/noise/iris-noise-atlas.pdf). The PDF contains every style in 2D and 3D, plus fifteen pattern comparisons. Style names are searchable.

To see the styles live with your own zoom, octaves and seed, open the [noise atlas of Iris Studio](/iris/studio/68-noise-atlas). For configuration fields and complete generator examples, see [Generators, Noise & Expressions](/iris/14-generators-noise).

## Choose a style

Decide first what the noise is for:

- **Ground height.** Take a [land style](#land-styles) when you want a certain landform, and `SIMPLEX` or `CLOUDS` for plain hills. The styles in the other tables have no level ground or have edges as steep as a wall.
- **Which region, biome or block goes where.** Take a style from [Cells and nets](#cells-and-nets) for areas with borders, `SIMPLEX` for soft patches and `STATIC` for single blocks.
- **Bending another noise.** Take `SIMPLEX` or `NOWHERE` as the `fracture`.

Then set three numbers:

- `zoom` sets the size. The sizes in the tables are blocks at `zoom: 1`, so a shelf of 90 blocks becomes 270 blocks wide at `zoom: 3`. Large zooms make calm land, small zooms make busy land.
- `octaves` sets the detail. Every octave adds the same noise at half the size and half the strength. Start with 1. Go to 2 or 3 when large slopes look too smooth.
- `exponent` sets how much of the area is high. Above 1 most of the land is low and few peaks remain. Below 1 most of it is high.

## Soft and flowing

These have no level ground. Use them for hills, for bending another noise, and for patches with soft edges.

| Style | Look | Good for |
|---|---|---|
| `SIMPLEX` | Smooth, round hills and hollows of one size | Hills, patches, bending another noise. The cheapest smooth noise |
| `CLOUDS` | `SIMPLEX` with 4 octaves: soft shapes with finer and finer detail on top | Natural hills, large cloud-like patches |
| `IRIS` | `SIMPLEX` pulled into wisps and folds. The signature noise of Iris | Patches with ragged edges |
| `NOWHERE` | Broad flowing folds, calmer and wider than `IRIS` | Swirls, bending another noise |
| `CLOVER` | Flat patches of random height that melt into each other | Biome patches, soft steps |
| `FRACTAL_WATER` | Long flowing lines, like ripples on water | Stripes in a palette |
| `FRACTAL_SMOKE` | Dense curls and swirls, like smoke | Palettes. As ground it is rough everywhere |
| `SIMPLEX_VASCULAR` | Bundles of curved streaks that turn around cell borders | Streaks, warped objects |
| `SIMPLEX_CELLS` | `SIMPLEX` broken along cell borders, like shifted glass | Hills with ragged sides |

## Billows and ridges

| Style | Look | Good for |
|---|---|---|
| `FRACTAL_BILLOW_SIMPLEX` | Rounded pillows with narrow creases between them | Rounded or spiky hills |
| `BILLOWS` | `FRACTAL_BILLOW_SIMPLEX` with 4 octaves: puffed bumps with sharp creases | Rough rock |
| `FRACTAL_BILLOW_IRIS` | `FRACTAL_BILLOW_SIMPLEX` with creases bent like `IRIS` | Twisted cracks |
| `FRACTAL_RM_SIMPLEX` | Narrow connected ridges around rounded hollows | Ridges, webs of another block |
| `NOWHERE_SUPERFRACTAL` | Ridge lines drawn out into long flowing curves | Long curved lines |

## Cells and nets

Cell styles divide the plane into areas. Use them to choose regions and biomes and to place areas of one block.

| Style | Look | Good for |
|---|---|---|
| `CELLULAR` | Straight-edged cells, each with its own level height | Regions and biomes with clear borders |
| `CELLULAR_IRIS` | Level cells with ragged, wavy borders | Regions and biomes with natural borders |
| `NOWHERE_CELLULAR` | Level cells melted into long curved patches, like camouflage | Land, sea and biome maps |
| `CELLULAR_HEIGHT` | A peak in the middle of every cell that falls to 0 at its border | Cones, bumps |
| `CELLULAR_HEIGHT_IRIS` | Cell peaks with folded, wavy slopes | Ragged cones |
| `VASCULAR` | A net of ridges along the cell borders, with a hollow in every cell | Cracks, paths, cave walls |
| `VASCULAR_IRIS` | The net of `VASCULAR` with folded, wavy lines | Natural cracks |
| `NOWHERE_VASCULAR` | The net of `VASCULAR` drawn out into long flowing curves | Long winding lines |
| `SHARDS` | Large overlapping blocks like tinted glass, with straight edges in every direction | Crystal and rubble patterns |
| `GLOB` | Round pits that press against each other, with walls between them | Pits, bubbles |

## Tiles

| Style | Look | Good for |
|---|---|---|
| `HEXAGON` | Regular hexagons, each with one level height. Neighbors are close in height | Tiled ground, floors |
| `HEX_RANDOM_SIZE` | Large whole hexagons next to hexagons divided into many small ones | Mixed tiles |
| `HEX_JAMES` | Hexagons filled with smaller hexagons, over and over, on a soft height field | Fine tile patterns |
| `SIERPINSKI_TRIANGLE` | Triangles made of smaller triangles, in rows | Ornaments |

## Constant and random

| Style | Look | Good for |
|---|---|---|
| `FLAT` | Always 1 | Level ground at the `max` of a height range, and switching a style off |
| `STATIC` | A new random value for every block, like TV static | Mixing blocks of a palette. Never for ground |

## Land styles

Each of these styles draws one landform. Most of them keep a large part of the area level, so you can build there.

"Where the land lies" tells how a height range is used. At `min`, rises means that most of the land lies at the bottom of the range and the shapes stand on it. At `max`, cuts down means that most of the land lies at the top and the shapes are cut into it.

| Style | Look | Size in blocks at zoom 1 | Zoom for ground | Where the land lies |
|---|---|---|---|---|
| `PLATEAU` | Broad level shelves at six heights, joined by gentle ramps | shelf 90, ramp 10 to 40 | 2 to 4 | All six heights cover about the same area |
| `TERRACE` | Mesa steps: level treads with steep risers and ragged outlines | tread 8 to 25 | 3 to 5 | Spread over all steps |
| `LEDGES` | Stacked slabs with cut-out edges: level tops and sudden drops. Overhanging shelves in 3D | slab 40 | 2 to 4 | Mostly high |
| `FAULTS` | Level blocks shifted up and down along long straight breaks | block 100 to 200 | 1 to 3 | Middle heights |
| `COLUMNS` | Six-sided basalt columns whose flat tops climb in steps along a slow slope | column 8 | 1 to 3 | Spread over all steps |
| `BASIN` | Wide bowls with level floors at different heights and broad soft rims | bowl 90 | 2 to 4 | Mostly low to middle |
| `SINKHOLES` | Level ground broken by round pits with steep walls. The opposite of `KARST` | pit 10 to 45 | 1 to 2 | At `max`, cuts down |
| `RAVINE` | A level top cut by winding channels that branch into shallower side channels | channels 90 apart, 10 to 20 wide | 1.5 to 3 | At `max`, cuts down |
| `BRAIDED` | A level plain with shallow channels that split and join again around islands | channel 10, island 30 to 60 | 1.5 to 3 | At `max`, cuts down |
| `POLYGONS` | Level cells walled in by low rims, like dried mud or salt pans | cell 40 | 2 to 4 | Cells low, rims at `max` |
| `KARST` | Groups of steep towers and cones with open level ground between them | tower 20 to 40 | 1 to 2 | At `min`, rises |
| `MOUNDS` | Soft, rounded domes of mixed size with level gaps | dome 12 to 70 | 1 to 2.5 | At `min`, rises |
| `DRUMLINS` | Low stretched hills lined up like a school of fish, with level ground between them | hill 25 by 60 | 1.5 to 3 | At `min`, rises |
| `CUESTA` | One-sided hills that all face the same way: a long gentle back slope and a steep front | ridges 70 apart | 2 to 4 | Mostly low |
| `PLATES` | Broken plates tilted against each other, with pressure ridges along the seams | plate 75 | 1 to 3 | Middle heights |
| `RANGES` | Long connected mountain chains with passes, and level ground between them | valley 60 to 100 | 3 to 6 | At `min`, rises |
| `ALPINE` | Rough, ridged peaks above calm, nearly flat valley floors | ridges 100 apart | 3 to 6 | Mostly low to middle |
| `ERODED` | Ridges and slopes cut by gullies that run downhill | ridges 120 apart, gully 20 | 3 to 5 | Middle heights, no level ground |
| `ATOLLS` | Broken ring islands around calm shallow lagoons | ring 40 to 60 | 1.5 to 3 | At `min`, rises |
| `SASTRUGI` | Fine wind-cut ridges that all run the same way | ridges 10 apart | 1, with a low height | Middle heights, no level ground |
| `PATCHES` | A soft mask, 0 or 1 almost everywhere | patch 80 | 2 to 5 | Half at `min`, half at `max` |
| `VEINS` | Winding threads that thicken, thin out and end. Round tubes in 3D | thread 5 wide, 40 long | 1 to 2 | At `min`, rises |

In caves and in `terrain3D`, `SINKHOLES` makes bubbles, `VEINS` makes tubes and `LEDGES` makes shelves. `COLUMNS`, `CUESTA`, `BRAIDED`, `RANGES`, `FAULTS`, `SASTRUGI`, `DRUMLINS`, `BASIN`, `POLYGONS` and `ATOLLS` show their pattern on a slant there.

## Pattern styles

`GYROID`, `QUASICRYSTAL`, `TRUCHET`, `CRATER`, `VORTEX`, `DUNE`, `STRATA`, `WOOD`, `GABOR`, `MARBLE`, `SCALES`, `CHLADNI`, `KALEIDOSCOPE`, `MENGER_SPONGE` and `CIRCUIT` draw a recognizable pattern. They work best for palettes, floors, cave walls and unusual worlds. [Pattern comparisons](#pattern-comparisons) shows each of them.

## Read the diagrams

- Black means 0, white means 1, and gray means an intermediate value. Each panel uses this same range without contrast stretching.
- Every panel covers 384 by 384 blocks in the X/Z plane. Atlas panels use `zoom: 1` and `octaves: 1`.
- The 3D panels use Y=37.25. These are horizontal slices through the field, not terrain screenshots or perspective views.
- The style seed is `1337`, passed directly to the style sampler. A world seed also passes through generation seed derivation and layer salts.
- Samples start at X=-191.875 and Z=-191.625, with 1.5 blocks between pixels. Fine scatter can look different at other resolutions.
- The diagrams show noise values before biome height bands, generator compositing, or block placement.

The common 64-block base scale describes the underlying lattice, carrier, or root shape. Patterns retain different visual wavelengths. `STATIC` remains unscaled scatter, and `FLAT` remains constant.

## Pattern comparisons

Each comparison has four panels: default 2D, a 3D slice, three octaves, and doubled zoom. Larger zoom enlarges the existing features. More octaves overlay smaller features.

### GYROID

Warped ridges trace a maze in 2D. In 3D, they form curved sheets with varying thickness.

![GYROID: default 2D, 3D at Y=37.25, three octaves, and zoom 2](/iris-assets/noise/gyroid-comparison.png)

[Open the GYROID comparison at full size](/iris-assets/noise/gyroid-comparison.png).

### QUASICRYSTAL

Fivefold wave interference produces rosettes and nested contours. Height changes the wave phases and the contour network.

![QUASICRYSTAL: default 2D, 3D at Y=37.25, three octaves, and zoom 2](/iris-assets/noise/quasicrystal-comparison.png)

[Open the QUASICRYSTAL comparison at full size](/iris-assets/noise/quasicrystal-comparison.png).

### TRUCHET

Quarter-circle ribbons join across tiles to form paths and loops. The ribbon field shifts continuously with height.

![TRUCHET: default 2D, 3D at Y=37.25, three octaves, and zoom 2](/iris-assets/noise/truchet-comparison.png)

[Open the TRUCHET comparison at full size](/iris-assets/noise/truchet-comparison.png).

### CRATER

Scattered bowls have raised rims. The 3D field extends these profiles into spherical shells, so slices show different ring sizes and depths.

![CRATER: default 2D, 3D at Y=37.25, three octaves, and zoom 2](/iris-assets/noise/crater-comparison.png)

[Open the CRATER comparison at full size](/iris-assets/noise/crater-comparison.png).

### VORTEX

Spiral eddies overlap around seeded centers. Their arms rotate with height to form winding funnels.

![VORTEX: default 2D, 3D at Y=37.25, three octaves, and zoom 2](/iris-assets/noise/vortex-comparison.png)

[Open the VORTEX comparison at full size](/iris-assets/noise/vortex-comparison.png).

### DUNE

Crescent dunes have long windward slopes and steep lee slopes. Low ripples fill the spaces between dunes.

![DUNE: default 2D, 3D at Y=37.25, three octaves, and zoom 2](/iris-assets/noise/dune-comparison.png)

[Open the DUNE comparison at full size](/iris-assets/noise/dune-comparison.png).

### STRATA

Folded bands suggest layered stone. Broad layers contain finer laminae, and height changes the fold pattern.

![STRATA: default 2D, 3D at Y=37.25, three octaves, and zoom 2](/iris-assets/noise/strata-comparison.png)

[Open the STRATA comparison at full size](/iris-assets/noise/strata-comparison.png).

### WOOD

Elongated rings form knots among directional grain. Height changes the ring positions and grain phase.

![WOOD: default 2D, 3D at Y=37.25, three octaves, and zoom 2](/iris-assets/noise/wood-comparison.png)

[Open the WOOD comparison at full size](/iris-assets/noise/wood-comparison.png).

### GABOR

Compact oriented wave packets form patches of directional ripples. The packets occupy three-dimensional neighborhoods.

![GABOR: default 2D, 3D at Y=37.25, three octaves, and zoom 2](/iris-assets/noise/gabor-comparison.png)

[Open the GABOR comparison at full size](/iris-assets/noise/gabor-comparison.png).

### MARBLE

Narrow dark veins separate smooth stone regions. Coordinate distortion bends the veins through the volume.

![MARBLE: default 2D, 3D at Y=37.25, three octaves, and zoom 2](/iris-assets/noise/marble-comparison.png)

[Open the MARBLE comparison at full size](/iris-assets/noise/marble-comparison.png).

### SCALES

Staggered semicircular grooves form overlapping scales. Seeded shading varies between scales, and height shifts the surface.

![SCALES: default 2D, 3D at Y=37.25, three octaves, and zoom 2](/iris-assets/noise/scales-comparison.png)

[Open the SCALES comparison at full size](/iris-assets/noise/scales-comparison.png).

### CHLADNI

Standing waves form bright nodal lines and plate-like figures. Height changes the balance between the two standing modes.

![CHLADNI: default 2D, 3D at Y=37.25, three octaves, and zoom 2](/iris-assets/noise/chladni-comparison.png)

[Open the CHLADNI comparison at full size](/iris-assets/noise/chladni-comparison.png).

### KALEIDOSCOPE

Mirrored wedges form local rosettes. Each motif fades to zero at its circular boundary and changes with height.

![KALEIDOSCOPE: default 2D, 3D at Y=37.25, three octaves, and zoom 2](/iris-assets/noise/kaleidoscope-comparison.png)

[Open the KALEIDOSCOPE comparison at full size](/iris-assets/noise/kaleidoscope-comparison.png).

### MENGER_SPONGE

Three recursive subdivisions remove cubic voids. Solid regions return 1 and empty regions return 0, with intentionally sharp boundaries.

![MENGER_SPONGE: default 2D, 3D at Y=37.25, three octaves, and zoom 2](/iris-assets/noise/menger_sponge-comparison.png)

[Open the MENGER_SPONGE comparison at full size](/iris-assets/noise/menger_sponge-comparison.png).

### CIRCUIT

Orthogonal tracks connect through tile ports and ring pads. The circuit field shifts continuously with height.

![CIRCUIT: default 2D, 3D at Y=37.25, three octaves, and zoom 2](/iris-assets/noise/circuit-comparison.png)

[Open the CIRCUIT comparison at full size](/iris-assets/noise/circuit-comparison.png).

## All styles

The panels follow the order of the style list in Iris. Each section shows 2D samples and links to the corresponding 3D sheet. The names below each sheet also support text search.

### Sheet 01

![2D noise samples, sheet 1: FLAT through FRACTAL_BILLOW_SIMPLEX](/iris-assets/noise/atlas-2d-01.png)

[Open 2D at full size](/iris-assets/noise/atlas-2d-01.png) · [Open the matching 3D slice](/iris-assets/noise/atlas-3d-01.png)

Styles: `FLAT`, `STATIC`, `SIMPLEX`, `CLOUDS`, `CLOVER`, `IRIS`, `NOWHERE`, `FRACTAL_WATER`, `FRACTAL_SMOKE`, `SIMPLEX_VASCULAR`, `SIMPLEX_CELLS`, `FRACTAL_BILLOW_SIMPLEX`.

### Sheet 02

![2D noise samples, sheet 2: BILLOWS through NOWHERE_VASCULAR](/iris-assets/noise/atlas-2d-02.png)

[Open 2D at full size](/iris-assets/noise/atlas-2d-02.png) · [Open the matching 3D slice](/iris-assets/noise/atlas-3d-02.png)

Styles: `BILLOWS`, `FRACTAL_BILLOW_IRIS`, `FRACTAL_RM_SIMPLEX`, `NOWHERE_SUPERFRACTAL`, `CELLULAR`, `CELLULAR_IRIS`, `NOWHERE_CELLULAR`, `CELLULAR_HEIGHT`, `CELLULAR_HEIGHT_IRIS`, `VASCULAR`, `VASCULAR_IRIS`, `NOWHERE_VASCULAR`.

### Sheet 03

![2D noise samples, sheet 3: SHARDS through DUNE](/iris-assets/noise/atlas-2d-03.png)

[Open 2D at full size](/iris-assets/noise/atlas-2d-03.png) · [Open the matching 3D slice](/iris-assets/noise/atlas-3d-03.png)

Styles: `SHARDS`, `GLOB`, `HEXAGON`, `HEX_RANDOM_SIZE`, `HEX_JAMES`, `SIERPINSKI_TRIANGLE`, `GYROID`, `QUASICRYSTAL`, `TRUCHET`, `CRATER`, `VORTEX`, `DUNE`.

### Sheet 04

![2D noise samples, sheet 4: STRATA through LEDGES](/iris-assets/noise/atlas-2d-04.png)

[Open 2D at full size](/iris-assets/noise/atlas-2d-04.png) · [Open the matching 3D slice](/iris-assets/noise/atlas-3d-04.png)

Styles: `STRATA`, `WOOD`, `GABOR`, `MARBLE`, `SCALES`, `CHLADNI`, `KALEIDOSCOPE`, `MENGER_SPONGE`, `CIRCUIT`, `PLATEAU`, `TERRACE`, `LEDGES`.

### Sheet 05

![2D noise samples, sheet 5: FAULTS through PLATES](/iris-assets/noise/atlas-2d-05.png)

[Open 2D at full size](/iris-assets/noise/atlas-2d-05.png) · [Open the matching 3D slice](/iris-assets/noise/atlas-3d-05.png)

Styles: `FAULTS`, `COLUMNS`, `BASIN`, `SINKHOLES`, `RAVINE`, `BRAIDED`, `POLYGONS`, `KARST`, `MOUNDS`, `DRUMLINS`, `CUESTA`, `PLATES`.

### Sheet 06

![2D noise samples, sheet 6: RANGES through VEINS](/iris-assets/noise/atlas-2d-06.png)

[Open 2D at full size](/iris-assets/noise/atlas-2d-06.png) · [Open the matching 3D slice](/iris-assets/noise/atlas-3d-06.png)

Styles: `RANGES`, `ALPINE`, `ERODED`, `ATOLLS`, `SASTRUGI`, `PATCHES`, `VEINS`.
