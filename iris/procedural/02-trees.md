---
title: "Make a Tree"
description: "Grow an oak step by step, then a fir, a leaning willow and a dead tree from the same parts"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-12-27T00:00:00.000Z
---
In this guide you grow an old oak with crooked limbs, roots and hanging vines. Then you change the same steps into a fir, a leaning willow and a dead tree.

![Four old oaks from one recipe, each with its own trunk and crown](https://media.volmitsoftware.com/iris-assets/procedural/guide/02-oaks.webp)

You need to know what a part, a role and a range are. [Your First Recipe](/iris/procedural/01-first-recipe) explains them.

## Grow the trunk

Save this as `procedural/trees/wayside-oak.json`.

```json
{
  "variants": 8,
  "materials": [
    {"role": "wood", "block": "minecraft:oak_wood"},
    {"role": "leaves", "block": "minecraft:oak_leaves"}
  ],
  "parts": [
    {
      "role": "wood",
      "stem": {
        "length": [6, 9],
        "radius": 1.1,
        "taper": [[0, 1.8], [0.3, 1.1], [1, 0.8]],
        "lean": [0, 10],
        "sway": 0.6
      }
    }
  ]
}
```

![Four bare trunks with a wide foot, slightly bent](https://media.volmitsoftware.com/iris-assets/procedural/guide/02-trunk.webp)

- `taper` makes the foot wide and the top slim. It is a curve: the first number of each pair is the position, from 0 at the foot to 1 at the tip, the second one multiplies the radius there.
- `lean` tips the trunk over by up to 10 degrees, and `sway` lets it wander a little. Without the two, every trunk is a straight post.

## Let the limbs spread

Add `children` to the trunk. A `colony` is a part whose branches look for free space inside a crown and split on the way, so no two crowns are alike.

```json
{
  "children": [
    {
      "colony": {
        "crown": "DOME",
        "radius": [7, 9],
        "height": [7, 9],
        "trunk": 0,
        "trunkRadius": 0.9,
        "points": 80,
        "spacing": 2.5,
        "taper": 3,
        "gnarl": 0.35
      }
    }
  ]
}
```

![The four trunks with crooked bare limbs](https://media.volmitsoftware.com/iris-assets/procedural/guide/02-limbs.webp)

- `crown` is the outline the limbs fill. `radius` and `height` are its size.
- `trunk: 0` starts the crown right at the tip of the trunk you already have.
- `points` and `spacing` decide how many limbs there are. More points give more of them, a wider spacing fewer.
- `taper` keeps the limbs heavy, and `gnarl` makes them crooked.

## Add the leaves

Whatever you put into the `part` of a colony grows at the tip of every branch. Add this below `gnarl`, inside `colony`.

```json
{
  "part": {
    "role": "leaves",
    "mode": "FILL",
    "blob": {"radius": [2, 2.8], "height": 1.6, "depth": 0.8, "roughness": 0.3}
  }
}
```

![The four oaks with full green crowns](https://media.volmitsoftware.com/iris-assets/procedural/guide/02-leaves.webp)

Flat clumps with gaps between them look more like a crown than one round ball. `height` and `depth` are the blocks above and below the middle of a clump, and `roughness` frays its edge.

## Hold it in the ground

Roots are branches at the foot of the trunk. This is the second entry in `children`.

```json
{
  "branches": {
    "count": [4, 6],
    "along": {"from": 0, "to": 0.1},
    "azimuth": "EVEN",
    "pitch": [-15, 0],
    "part": {"stem": {"length": [3, 6], "radius": 0.7, "droop": 0.3, "sway": 0.4}}
  }
}
```

![The foot of two oaks with roots that run into the ground](https://media.volmitsoftware.com/iris-assets/procedural/guide/02-roots.webp)

`pitch` is the angle: 0 is level, and numbers below 0 point down. `droop` lets the end of each root sink into the soil.

Then add these two lines at the top of the file, beside `variants`:

```json
{
  "rootRole": "wood",
  "canopyRole": "leaves"
}
```

`rootRole` tells Iris that this is a tree. On a slope, the lowest wood is carried down to the ground, and a spot where that takes more than 4 blocks gets no tree. `canopyRole` names the leaves, which give way to the wood of trees and buildings beside it.

## Hang vines from it

```json
{
  "decorations": [
    {"block": "minecraft:vine", "on": ["leaves"], "at": "SIDE", "length": [1, 4], "chance": 0.08, "pattern": "PATCHES"},
    {"block": "minecraft:moss_carpet", "on": ["wood"], "at": "TOP", "chance": 0.4, "pattern": "PATCHES"}
  ]
}
```

![Two finished oaks, with vines that hang from the crown](https://media.volmitsoftware.com/iris-assets/procedural/guide/02-vines.webp)

The vines hang 1 to 4 blocks down from the edge of the crown. The moss lies on the roots and wherever a limb is open to the sky.

## Decide what happens to the leaves

Minecraft removes leaves that are too far from wood. You don't have to plan for that, because Iris marks every leaf of a recipe for you. Leaves up to 6 blocks from wood behave as on any other tree: they stay as long as the wood stands and fall after somebody cuts it. Leaves farther out never fall.

If no leaf should ever fall, add `"leafDecay": false` beside `variants`.

## The whole file

Save this as `procedural/trees/wayside-oak.json`.

```json
{
  "variants": 8,
  "rootRole": "wood",
  "canopyRole": "leaves",
  "materials": [
    {"role": "wood", "block": "minecraft:oak_wood"},
    {"role": "leaves", "block": "minecraft:oak_leaves"}
  ],
  "parts": [
    {
      "role": "wood",
      "stem": {
        "length": [6, 9],
        "radius": 1.1,
        "taper": [[0, 1.8], [0.3, 1.1], [1, 0.8]],
        "lean": [0, 10],
        "sway": 0.6
      },
      "children": [
        {
          "colony": {
            "crown": "DOME",
            "radius": [7, 9],
            "height": [7, 9],
            "trunk": 0,
            "trunkRadius": 0.9,
            "points": 80,
            "spacing": 2.5,
            "taper": 3,
            "gnarl": 0.35,
            "part": {
              "role": "leaves",
              "mode": "FILL",
              "blob": {"radius": [2, 2.8], "height": 1.6, "depth": 0.8, "roughness": 0.3}
            }
          }
        },
        {
          "branches": {
            "count": [4, 6],
            "along": {"from": 0, "to": 0.1},
            "azimuth": "EVEN",
            "pitch": [-15, 0],
            "part": {"stem": {"length": [3, 6], "radius": 0.7, "droop": 0.3, "sway": 0.4}}
          }
        }
      ]
    }
  ],
  "decorations": [
    {"block": "minecraft:vine", "on": ["leaves"], "at": "SIDE", "length": [1, 4], "chance": 0.08, "pattern": "PATCHES"},
    {"block": "minecraft:moss_carpet", "on": ["wood"], "at": "TOP", "chance": 0.4, "pattern": "PATCHES"}
  ]
}
```

In a biome it needs an entry like the one for the [stump](/iris/procedural/01-first-recipe#put-it-into-a-biome). A `density` of 3 to 5 with a `chance` of 1 makes a forest.

## Turn it into a fir

A fir has one straight trunk and many short branches instead of a colony. Save this as `procedural/trees/highland-fir.json`.

```json
{
  "variants": 8,
  "joined": true,
  "rootRole": "wood",
  "canopyRole": "needles",
  "materials": [
    {"role": "wood", "block": "minecraft:spruce_wood"},
    {"role": "needles", "block": "minecraft:spruce_leaves"}
  ],
  "parts": [
    {
      "role": "wood",
      "stem": {"length": [16, 26], "radius": 0.9, "taper": [[0, 1.4], [0.5, 0.6], [1, 0.5]], "lean": [0, 4]},
      "children": [
        {
          "branches": {
            "count": [24, 32],
            "along": {"from": 0.18, "to": 0.97},
            "azimuth": "GOLDEN",
            "pitch": [-15, 0],
            "part": {
              "stem": {"length": [[0, 5], [0.5, 3.5], [1, 1]], "droop": 0.15},
              "children": [
                {"role": "needles", "mode": "FILL", "blob": {"radius": [1.6, 2.4], "height": 1, "depth": 0.6, "roughness": 0.4}}
              ]
            }
          }
        },
        {"role": "needles", "mode": "FILL", "blob": {"radius": 1.5, "height": 3}}
      ]
    }
  ]
}
```

![Four slim firs of different height](https://media.volmitsoftware.com/iris-assets/procedural/guide/02-firs.webp)

- The `length` of the branches is a curve along the trunk: 5 blocks at its foot, 1 at its tip. That gives the pointed form.
- `GOLDEN` turns each branch further around the trunk than the last one, so they never stand in rows.
- `joined` closes the gaps that thin, slanted branches would have at their corners.

## Turn it into a willow

This trunk leans, and the leaves run on from the limbs in long arcs with strands below them. Save this as `procedural/trees/bank-willow.json`.

```json
{
  "variants": 8,
  "joined": true,
  "rootRole": "wood",
  "canopyRole": "leaves",
  "materials": [
    {"role": "wood", "block": "minecraft:mangrove_wood"},
    {"role": "leaves", "block": "minecraft:oak_leaves"}
  ],
  "parts": [
    {
      "role": "wood",
      "stem": {"length": [7, 10], "radius": 1.2, "taper": [[0, 1.7], [0.4, 1], [1, 0.9]], "lean": [12, 35], "sway": 0.8},
      "children": [
        {
          "branches": {
            "count": [6, 8],
            "along": {"from": 0.7, "to": 1},
            "azimuth": "EVEN",
            "pitch": [30, 60],
            "part": {
              "stem": {"length": [4, 6], "radius": 0.6},
              "children": [
                {
                  "role": "leaves",
                  "mode": "FILL",
                  "stem": {"length": [6, 8], "radius": 1.6, "bend": [70, 100], "roughness": 0.4},
                  "children": [
                    {"branches": {"count": [8, 12], "part": {"stem": {"length": [3, 9], "pitch": -90}}}}
                  ]
                }
              ]
            }
          }
        },
        {"role": "leaves", "mode": "FILL", "blob": {"radius": [3, 4], "height": 2.5, "depth": 0.6, "roughness": 0.3}},
        {
          "branches": {
            "count": [4, 6],
            "along": {"from": 0, "to": 0.1},
            "azimuth": "EVEN",
            "pitch": [-15, 0],
            "part": {"stem": {"length": [3, 6], "radius": 0.7, "droop": 0.3}}
          }
        }
      ]
    }
  ]
}
```

![Four leaning willows with curtains of leaves](https://media.volmitsoftware.com/iris-assets/procedural/guide/02-willows.webp)

- `lean` between 12 and 35 degrees tips the whole tree. Everything else follows the trunk.
- `bend` turns the leafy arcs downward, by 70 to 100 degrees until their end.
- The strands have a `pitch` of -90, which is straight down. Their `length` sets how low the curtain reaches.

## Turn it into a dead tree

A dead tree is the oak without the leaf part. A longer, paler trunk and hanging moss do the rest. Save this as `procedural/trees/withered-oak.json`.

```json
{
  "variants": 8,
  "rootRole": "wood",
  "materials": [
    {"role": "wood", "block": "minecraft:pale_oak_wood"}
  ],
  "parts": [
    {
      "role": "wood",
      "stem": {"length": [7, 11], "radius": 1, "taper": [[0, 1.8], [0.3, 1.1], [1, 0.8]], "lean": [0, 15], "sway": 1},
      "children": [
        {
          "colony": {
            "crown": "VASE",
            "radius": [7, 9],
            "height": [7, 10],
            "trunk": 0,
            "trunkRadius": 0.8,
            "points": 90,
            "spacing": 2.5,
            "taper": 2.6,
            "gnarl": 0.4,
            "hollow": 0.2
          }
        },
        {
          "branches": {
            "count": [4, 6],
            "along": {"from": 0, "to": 0.1},
            "azimuth": "EVEN",
            "pitch": [-15, 0],
            "part": {"stem": {"length": [3, 6], "radius": 0.7, "droop": 0.3}}
          }
        }
      ]
    }
  ],
  "decorations": [
    {"block": "minecraft:pale_hanging_moss", "on": ["wood"], "at": "BELOW", "length": [1, 4], "chance": 0.12}
  ]
}
```

![Four grey dead trees with bare limbs and pale moss hanging from them](https://media.volmitsoftware.com/iris-assets/procedural/guide/02-dead.webp)

## Make it your own

Each of these is the oak with one or two lines changed.

![Five changed oaks: a flat crown, a crown pushed to one side, a tall trunk, a pink cherry and a thin crown](https://media.volmitsoftware.com/iris-assets/procedural/guide/02-own.webp)

| To get | Change |
|--------|--------|
| A flat, wide crown | `crown` to `UMBRELLA`, its `height` to `[4, 5]` |
| A tree bent by the wind | `"sweep": 4` in the colony |
| A tall forest tree | `length` of the trunk to `[13, 18]`, `radius` of the crown to `[5, 6]` |
| A blossoming cherry | The blocks to `cherry_wood` and `cherry_leaves`, `droop` in the colony to `0.4` |
| A thin crown that lets light through | `points` to `40`, `radius` of the leaf clumps to `[1.4, 2]` |

The other forms of `crown` are pictured under [Crowns](/iris/17b-procedural-trees#crowns).

Players can cut down a whole tree at once when it has a `rootRole` and [tree felling](/iris/17b-procedural-trees#tree-felling) is on, and saplings grow into your trees after a few lines for [saplings](/iris/17b-procedural-trees#replace-grown-saplings).

## In Iris Studio

1. Open **Pack → Trees**, click **New tree**, the plus at the top of the list, and choose a template under **Start with**: **Branching oak**, **Tall spruce** or **Willow** are close to the trees above.
2. The **Hierarchy** lists the parts. Click the trunk or the colony and change its numbers beside the preview. A **Colony** gets its leaves with **Add child → Limb tips**.
3. **Taper** and the length of branches are curves: click the pencil and drag the points under **Keyframes**.
4. **Root role** and **Canopy role** are on the **Variants** tab, below the buttons.

[Recipes](/iris/studio/56-procedural#colony) shows every setting of a colony as a picture.

## Next

- [Make Rocks, Mushrooms and Logs *What stands and lies between the trees*](/iris/procedural/03-rocks-and-plants)
- [Place It in the World *Forests, single trees, slopes and water*](/iris/procedural/09-place-in-the-world)
- [Procedural Trees *Crowns, roots, felling and saplings in detail*](/iris/17b-procedural-trees)
{.links-list}
