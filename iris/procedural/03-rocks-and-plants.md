---
title: "Make Rocks, Mushrooms and Logs"
description: "Four procedural objects to copy: mossy rock spires, a giant toadstool, a hollow fallen log and a burst of crystals"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-12-27T00:00:00.000Z
---
A forest is more than its trees. This page has four short procedural objects for what stands and lies between them, and for a cave. You build the rock in three steps, and the others come as whole files with the numbers to turn.

![A mossy rock spire, a red toadstool with small ones around it, a hollow log and a purple crystal](https://media.volmitsoftware.com/iris-assets/procedural/guide/03-all.webp)

If `role`, `children` or `[2, 5]` tell you nothing yet, read [Your First Procedural Object](/iris/procedural/01-first-object) first.

## Raise a rock

A `field` is a solid piece of rock that noise has worn down. Save this as `procedural/rocks/forest-spire.json`.

```json
{
  "variants": 8,
  "materials": [
    {"role": "rock", "block": "minecraft:stone"}
  ],
  "parts": [
    {
      "role": "rock",
      "field": {
        "radius": [3, 5],
        "height": [12, 20],
        "profile": [[0, 1], [0.3, 0.7], [0.6, 0.75], [1, 0.15]],
        "erosion": 0.5,
        "ledges": 0.5,
        "lean": [0, 3]
      }
    }
  ]
}
```

![Four bare spires of gray stone](https://media.volmitsoftware.com/iris-assets/procedural/guide/03-rock-shape.webp)

- `profile` is the outline from the foot (0) to the top (1). This one has a waist at 0.3 and ends in a narrow top.
- `erosion` is how ragged the rock is, from 0 to 1.
- `ledges` lets hard layers stick out, and `lean` moves the top up to 3 blocks to one side.

## Give it layers and moss

Real rock has bands. A `palette` lists several blocks, and `bands` changes the block every so many blocks of height. A rule then swaps the faces that are open above for moss. This replaces the entry in `materials`.

```json
{
  "role": "rock",
  "bands": 2,
  "palette": {
    "style": {"style": "SIMPLEX"},
    "zoom": 6,
    "palette": [
      {"block": "minecraft:stone"},
      {"block": "minecraft:tuff"},
      {"block": "minecraft:dripstone_block"},
      {"block": "minecraft:andesite"}
    ]
  },
  "rules": [
    {"block": "minecraft:moss_block", "face": "UP", "chance": 0.4, "pattern": "PATCHES"}
  ]
}
```

![The same four spires with layers of gray and brown rock and moss on the ledges](https://media.volmitsoftware.com/iris-assets/procedural/guide/03-rock-layers.webp)

For layers, keep a wide `style` such as `SIMPLEX`. Then a layer is one block all around instead of a mix.

## Set small rocks around it

One rock alone looks as if somebody put it there. A `cluster` stands copies of a part around the middle, and `sink` buries the lowest 8% so nothing sits on top of the grass. Save this as `procedural/rocks/forest-spire.json`.

```json
{
  "variants": 8,
  "sink": 0.08,
  "materials": [
    {
      "role": "rock",
      "bands": 2,
      "palette": {
        "style": {"style": "SIMPLEX"},
        "zoom": 6,
        "palette": [
          {"block": "minecraft:stone"},
          {"block": "minecraft:tuff"},
          {"block": "minecraft:dripstone_block"},
          {"block": "minecraft:andesite"}
        ]
      },
      "rules": [
        {"block": "minecraft:moss_block", "face": "UP", "chance": 0.4, "pattern": "PATCHES"}
      ]
    }
  ],
  "parts": [
    {
      "role": "rock",
      "field": {
        "radius": [3, 5],
        "height": [12, 20],
        "profile": [[0, 1], [0.3, 0.7], [0.6, 0.75], [1, 0.15]],
        "erosion": 0.5,
        "ledges": 0.5,
        "lean": [0, 3]
      }
    },
    {
      "cluster": {
        "layout": "RING",
        "count": [2, 3],
        "radius": [4, 6],
        "part": {"role": "rock", "field": {"radius": [2, 3], "height": [3, 7], "erosion": 0.5, "ledges": 0.5}}
      }
    }
  ],
  "decorations": [
    {"block": "minecraft:vine", "on": ["rock"], "at": "SIDE", "length": [2, 5], "chance": 0.05, "pattern": "PATCHES"},
    {"block": "minecraft:fern", "at": "GROUND", "radius": 4, "chance": 0.1}
  ]
}
```

![Four mossy spires with smaller rocks at their foot, vines and ferns](https://media.volmitsoftware.com/iris-assets/procedural/guide/03-rock.webp)

| To get | Change |
|--------|--------|
| Boulders instead of spires | `height` to `[4, 7]`, `radius` to `[4, 6]`, and leave out `profile` |
| A desert hoodoo with a wide head | `profile` to `[[0, 1], [0.6, 0.6], [0.8, 1.1], [1, 0.8]]`, `ledges` to `0.8`, the blocks to sandstone and terracotta |
| Slanted ledges | `"dip": 25` in both fields |

## Grow a giant toadstool

A stalk with half a hollow ball on its tip is a mushroom. Save this as `procedural/mushrooms/toadstool.json`.

```json
{
  "variants": 8,
  "joined": true,
  "materials": [
    {"role": "stalk", "block": "minecraft:mushroom_stem"},
    {
      "role": "cap",
      "block": "minecraft:red_mushroom_block",
      "rules": [
        {"block": "minecraft:mushroom_stem", "face": "UP", "chance": 0.12}
      ]
    }
  ],
  "parts": [
    {
      "role": "stalk",
      "stem": {"length": [8, 15], "radius": 1, "taper": [[0, 1.5], [0.4, 0.9], [1, 0.9]], "lean": [5, 25], "sway": 0.8},
      "children": [
        {
          "role": "cap",
          "offset": {"y": -2},
          "blob": {"radius": [4, 6], "height": [3, 4], "depth": 0, "shell": 1.5, "open": true, "roughness": 0.1}
        }
      ]
    },
    {
      "cluster": {
        "layout": "RING",
        "count": [2, 4],
        "radius": [4, 6],
        "part": {
          "role": "stalk",
          "stem": {"length": [3, 6], "lean": [5, 25]},
          "children": [
            {"role": "cap", "offset": {"y": -1}, "blob": {"radius": [1.5, 2.5], "height": 1.5, "depth": 0}}
          ]
        }
      }
    }
  ],
  "decorations": [
    {"block": "minecraft:red_mushroom", "at": "GROUND", "radius": 5, "chance": 0.04}
  ]
}
```

![Four large red toadstools with small ones around their stalk](https://media.volmitsoftware.com/iris-assets/procedural/guide/03-toadstool.webp)

- `depth: 0` cuts the ball off flat. `shell` hollows it out, and `open` leaves the underside open.
- The cap sits 2 blocks below the tip, so the stalk reaches up into it and holds it.
- The small ones are the same two parts in a `cluster`.

| To get | Change |
|--------|--------|
| A flat brown cap | `height` of the cap to `2`, `radius` to `[5, 8]`, the block to `brown_mushroom_block`, and leave out its `rules` |
| A tall bell | `radius` of the cap to `[3, 4]`, `height` to `[5, 7]` and `offset` to `-4` |

## Lay down a hollow log

A log is a stem with a `pitch` of 0. A second stem inside it, with the mode `CARVE`, cuts out the hollow. Save this as `procedural/deadwood/hollow-log.json`.

```json
{
  "variants": 8,
  "joined": true,
  "materials": [
    {
      "role": "log",
      "block": "minecraft:dark_oak_wood",
      "rules": [
        {"block": "minecraft:moss_block", "face": "UP", "chance": 0.4, "pattern": "PATCHES"}
      ]
    },
    {"role": "branch", "block": "minecraft:dark_oak_wood"},
    {"role": "fungus", "block": "minecraft:brown_mushroom_block"}
  ],
  "parts": [
    {
      "role": "log",
      "offset": {"y": 1},
      "stem": {"length": [10, 17], "radius": 2.3, "taper": [[0, 1.1], [1, 0.6]], "pitch": 0, "azimuth": 270, "bend": [-10, 10]},
      "children": [
        {"mode": "CARVE", "at": 0, "stem": {"length": [3, 6], "radius": 1.5}},
        {
          "role": "branch",
          "branches": {
            "count": [2, 3],
            "along": {"from": 0.4, "to": 0.9},
            "pitch": [25, 60],
            "part": {"stem": {"length": [3, 5]}}
          }
        }
      ]
    },
    {
      "cluster": {
        "layout": "SURFACE",
        "on": "log",
        "face": "SIDE",
        "count": [4, 8],
        "spacing": 3,
        "part": {"role": "fungus", "mode": "FILL", "blob": {"radius": [0.8, 1.3], "height": 0.3}}
      }
    }
  ],
  "decorations": [
    {"block": "minecraft:moss_carpet", "on": ["log"], "at": "TOP", "chance": 0.3, "pattern": "PATCHES"},
    {"block": "minecraft:brown_mushroom", "on": ["log"], "at": "TOP", "chance": 0.12},
    {"block": "minecraft:fern", "at": "GROUND", "radius": 2, "chance": 0.15}
  ]
}
```

![Four fallen logs with a hollow end, stubs of branches, moss and shelf mushrooms](https://media.volmitsoftware.com/iris-assets/procedural/guide/03-log.webp)

- `azimuth` is the direction it lies in. The placement turns the whole log anyway.
- `SURFACE` puts copies onto a role that is already there, here flat mushrooms on the sides of the log. `spacing` keeps them apart.
- A log has no `rootRole`. It lies on the ground like a rock.

| To get | Change |
|--------|--------|
| A thin, solid log | `radius` of the log to `1.2`, and leave out the part with `CARVE` |
| A birch or spruce log | The blocks of `log` and `branch` |
| A log covered in mushrooms | `count` of the cluster to `[12, 18]`, `spacing` to `2` |

## Burst crystals out of the ground

Stems with six sides that run to a point are crystals. Save this as `procedural/crystals/violet-burst.json`.

```json
{
  "variants": 8,
  "joined": true,
  "materials": [
    {
      "role": "rock",
      "palette": {
        "palette": [
          {"block": "minecraft:smooth_basalt"},
          {"block": "minecraft:calcite"}
        ]
      }
    },
    {"role": "crystal", "block": "minecraft:amethyst_block"}
  ],
  "parts": [
    {"role": "rock", "field": {"radius": [3, 4], "height": [2, 3], "erosion": 0.5}},
    {
      "role": "crystal",
      "stem": {"length": [7, 12], "radius": [1.2, 1.8], "section": "HEX", "taper": [[0, 0.9], [0.6, 1], [1, 0]], "lean": [0, 12]}
    },
    {
      "role": "crystal",
      "cluster": {
        "layout": "RING",
        "count": [4, 6],
        "radius": 1.5,
        "tilt": [20, 45],
        "part": {"stem": {"length": [4, 8], "radius": [0.7, 1.1], "section": "HEX", "taper": [[0, 0.9], [0.6, 1], [1, 0]]}}
      }
    }
  ],
  "decorations": [
    {"block": "minecraft:amethyst_cluster", "on": ["rock"], "at": "ABOVE", "chance": 0.15}
  ]
}
```

![Four bursts of amethyst crystals on a foot of dark and white rock](https://media.volmitsoftware.com/iris-assets/procedural/guide/03-crystal.webp)

- `taper` ends in 0, which makes the point.
- `tilt` leans the shards away from the middle. 20 is a tight bundle, 60 an open star.

| To get | Change |
|--------|--------|
| Ice | The blocks to `packed_ice` and `blue_ice`, and leave out the decoration |
| A ring of small shards | `count` to `[10, 14]`, `radius` of the cluster to `4`, and leave out the stem in the middle |

## Make it your own

![A desert hoodoo, a flat brown mushroom, a thin birch log and a burst of blue ice](https://media.volmitsoftware.com/iris-assets/procedural/guide/03-own.webp)

These four come from the tables above. The same parts make corals, arches and basalt columns too. [Which parts make what](/iris/17-procedural-objects#which-parts-make-what) says how.

To place them, add an entry for each to a biome, as for the [stump](/iris/procedural/01-first-object#put-it-into-a-biome). The crystals belong in caves, which [Place It in the World](/iris/procedural/09-place-in-the-world) shows.

## In Iris Studio

1. Click the plus beside **Plants and rocks** and pick a template under **Start with**. **Boulder**, **Crystal fan** and **Giant mushroom** are close to the objects above.
2. **Palette**, **Bands** and **Rules** are below each role on the **Materials** tab.
3. For the hollow log, add a **Stem** as a child of the log and set its **Mode** to `CARVE`.
4. A **Cluster** with the layout `SURFACE` has the field **On**, where you choose the role it covers.

The preview in the browser mixes the blocks of a palette without the layers. The [desktop app](/iris/studio/73-desktop-app) shows them with **Generate variants**. [Procedural objects](/iris/studio/56-procedural#field) has a picture of every setting of a field.

## Next

- [Make a House *Walls, windows, roof and furniture*](/iris/procedural/04-houses)
- [Make Hands and Arms *Poses, giants, water in the palm and two hands that almost touch*](/iris/procedural/10-hands-and-arms)
- [Place It in the World *Slopes, water, caves and distance*](/iris/procedural/09-place-in-the-world)
- [Procedural Objects *Every part and every setting*](/iris/17-procedural-objects#parts)
{.links-list}
