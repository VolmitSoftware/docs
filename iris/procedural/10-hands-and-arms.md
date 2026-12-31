---
title: "Make Hands and Arms"
description: "Raise an arm of stone out of the ground, choose its pose, make every copy differ, then a hand that carries a tree, one that spills water and two that almost touch"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-12-27T00:00:00.000Z
---
A hand is a part like a stem or a rock. You choose a pose and a size, and Iris draws the arm, the palm and every finger with its joints. In this guide you raise a weathered stone arm that moss and small trees have taken over. After it come a hand that carries an oak, one that holds water, two that almost touch, and a tree whose limbs are arms.

![Four stone arms from one procedural object, with moss, grass and small trees on their fingers](https://media.volmitsoftware.com/iris-assets/procedural/guide/10-hands.webp)

You need to know what a part, a role and a range are. [Your First Procedural Object](/iris/procedural/01-first-object) explains them.

## Raise an arm

Save this as `procedural/hands/weathered-hand.json`.

```json
{
  "variants": 8,
  "materials": [{"role": "wood", "block": "minecraft:oak_wood"}],
  "parts": [{"role": "wood", "hand": {"pose": "REACHING", "size": [22, 28]}}]
}
```

![Three wooden arms that reach out of the ground with half open hands](https://media.volmitsoftware.com/iris-assets/procedural/guide/10-arm.webp)

`size` is the number of blocks from the wrist to the longest fingertip. The arm and the fingers are measured by it, and the arm adds one and a half times as much. With 22 to 28 the whole thing is about 50 to 60 blocks high. The same procedural object with a `size` of 10 stands in a garden, and with 50 it is a landmark.

## Choose a pose

The pose sets every angle of the hand and the arm.

![Eighteen stone hands, each with the name of its pose](https://media.volmitsoftware.com/iris-assets/procedural/guide/10-poses.webp)

Whatever you write beside `pose` replaces that one angle. These arms bend more at the elbow, the hands bend back at the wrist, and the fingers stand further apart:

```json
{
  "hand": {"pose": "REACHING", "size": [22, 28], "elbow": [30, 60], "wrist": [-45, -15], "spread": [8, 16]}
}
```

![Three arms with a bent elbow and spread fingers](https://media.volmitsoftware.com/iris-assets/procedural/guide/10-bend.webp)

- `elbow` and `wrist` are in degrees. A `wrist` of 90 lets the hand hang down, and one below 0 bends it back.
- `spread` is the angle between one finger and the next.
- `bend` tips the fingers forward at the knuckles, and `curl` rolls them in: 0 is straight and 1 is a fist.

## Make every hand differ

```json
{
  "hand": {
    "pose": "REACHING",
    "into": "CLAW",
    "blend": [0, 0.6],
    "size": [22, 28],
    "elbow": [30, 60],
    "wrist": [-45, -15],
    "spread": [8, 16],
    "claws": [0.3, 1],
    "missing": 0.08,
    "broken": 0.12,
    "gnarl": 0.5
  }
}
```

![Eight arms with fingers from half open to hooked, some with claws](https://media.volmitsoftware.com/iris-assets/procedural/guide/10-vary.webp)

- `into` is a second pose, and `blend` says how far the hand is on the way to it. With `[0, 0.6]` one hand still reaches, and another one is more than halfway to a claw.
- `missing` and `broken` are chances for each finger. A broken one ends in a stump.
- `gnarl` lets every joint stray from the pose, so no two fingers are bent alike.
- `claws` is the length of the nails. 0 leaves them out.

A single finger can have settings of its own. This stretches the first one and tucks in the thumb:

```json
{
  "thumb": {"curl": 0.8},
  "each": [{"finger": 1, "curl": 0, "bend": 0}]
}
```

## Turn it into weathered stone

The knuckles, the sinews and the nails can each have a role of their own. This is the list of `materials`:

```json
{
  "materials": [
    {
      "role": "stone",
      "palette": {
        "style": {"style": "SIMPLEX"},
        "zoom": 0.2,
        "palette": [
          {"block": "minecraft:stone", "weight": 3},
          {"block": "minecraft:andesite", "weight": 2},
          {"block": "minecraft:tuff"}
        ]
      },
      "rules": [{"block": "minecraft:moss_block", "face": "UP", "chance": 0.5, "pattern": "PATCHES", "scale": 5}]
    },
    {
      "role": "joint",
      "block": "minecraft:cobblestone",
      "rules": [{"block": "minecraft:moss_block", "face": "UP", "chance": 0.4}]
    },
    {"role": "sinew", "block": "minecraft:spruce_wood"},
    {"role": "nail", "block": "minecraft:cobbled_deepslate"}
  ]
}
```

And these three fields go into `hand`:

```json
{
  "hand": {"jointRole": "joint", "sinewRole": "sinew", "nailRole": "nail"}
}
```

![The eight arms in gray stone with moss on top, sinews of wood and dark nails](https://media.volmitsoftware.com/iris-assets/procedural/guide/10-stone.webp)

`sinews` run along the arm and over the back of the hand. Made of wood, they look like roots that hold the stone. `palmRole`, `fingerRole` and `armRole` do the same for the larger pieces.

## Let something grow on it

A `cluster` with the layout `SURFACE` puts copies of a part on the blocks of a role, here two to five small trees on whatever stone looks up. Vines and grass are decorations. Save this as `procedural/hands/weathered-hand.json`.

```json
{
  "variants": 8,
  "materials": [
    {
      "role": "stone",
      "palette": {
        "style": {"style": "SIMPLEX"},
        "zoom": 0.2,
        "palette": [
          {"block": "minecraft:stone", "weight": 3},
          {"block": "minecraft:andesite", "weight": 2},
          {"block": "minecraft:tuff"}
        ]
      },
      "rules": [{"block": "minecraft:moss_block", "face": "UP", "chance": 0.5, "pattern": "PATCHES", "scale": 5}]
    },
    {
      "role": "joint",
      "block": "minecraft:cobblestone",
      "rules": [{"block": "minecraft:moss_block", "face": "UP", "chance": 0.4}]
    },
    {"role": "sinew", "block": "minecraft:spruce_wood"},
    {"role": "nail", "block": "minecraft:cobbled_deepslate"},
    {"role": "leaves", "block": "minecraft:oak_leaves"}
  ],
  "parts": [
    {
      "role": "stone",
      "hand": {
        "pose": "REACHING",
        "into": "CLAW",
        "blend": [0, 0.6],
        "size": [22, 28],
        "elbow": [30, 60],
        "wrist": [-45, -15],
        "spread": [8, 16],
        "claws": [0.3, 1],
        "missing": 0.08,
        "broken": 0.12,
        "gnarl": 0.5,
        "jointRole": "joint",
        "sinewRole": "sinew",
        "nailRole": "nail"
      }
    },
    {
      "role": "sinew",
      "cluster": {
        "layout": "SURFACE",
        "on": "stone",
        "face": "UP",
        "count": [2, 5],
        "spacing": 5,
        "part": {
          "stem": {"length": [2, 4], "pitch": 90, "bend": [-20, 20]},
          "children": [
            {"role": "leaves", "blob": {"radius": [1.4, 2.2], "height": 1, "depth": 0.6, "roughness": 0.4}}
          ]
        }
      }
    }
  ],
  "decorations": [
    {
      "block": "minecraft:vine",
      "on": ["stone"],
      "at": "SIDE",
      "length": [2, 8],
      "chance": 0.05,
      "pattern": "PATCHES"
    },
    {"block": "minecraft:short_grass", "on": ["stone"], "at": "ABOVE", "chance": 0.3, "pattern": "PATCHES"}
  ]
}
```

![Eight arms with small trees, vines and grass on them](https://media.volmitsoftware.com/iris-assets/procedural/guide/10-grown.webp)

Placed in a biome, a hand this size needs room. Give it a `density` of 1, a `chance` of 0.01 to 0.03 and a [`separation`](/iris/20-object-placement).

## Put something into the hand

A part in `children` grows out of the palm. This hand holds a rock with the oak from [Make a Tree](/iris/procedural/02-trees) on it. Save it as `procedural/hands/oak-bearer.json`.

```json
{
  "variants": 6,
  "materials": [
    {
      "role": "stone",
      "palette": {
        "style": {"style": "SIMPLEX"},
        "zoom": 0.2,
        "palette": [
          {"block": "minecraft:stone", "weight": 3},
          {"block": "minecraft:andesite", "weight": 2},
          {"block": "minecraft:tuff"}
        ]
      },
      "rules": [{"block": "minecraft:moss_block", "face": "UP", "chance": 0.5, "pattern": "PATCHES", "scale": 5}]
    }
  ],
  "parts": [
    {
      "role": "stone",
      "hand": {"pose": "HOLDING", "size": [26, 32], "arm": {"length": 0.8}},
      "children": [
        {
          "at": 1,
          "role": "stone",
          "field": {"radius": [5, 6], "height": [4, 5], "profile": [[0, 0.7], [0.6, 1], [1, 0.8]], "erosion": 0.4},
          "children": [{"object": {"place": ["procedural/trees/wayside-oak"]}}]
        }
      ]
    }
  ]
}
```

![Three stone hands that carry an oak each](https://media.volmitsoftware.com/iris-assets/procedural/guide/10-bearer.webp)

With an `at` below 1 the child sits on the arm: 0 is the ground, and 0.6 is just above the elbow.

## Fill it with water

The palm of `CUPPED` is a hollow with a raised edge. `poolRole` fills it, and `fallRole` lets the water run over the edge and fall straight to the ground. Save this as `procedural/hands/spring-hand.json`.

```json
{
  "variants": 8,
  "materials": [
    {
      "role": "stone",
      "palette": {
        "style": {"style": "SIMPLEX"},
        "zoom": 0.2,
        "palette": [
          {"block": "minecraft:stone", "weight": 3},
          {"block": "minecraft:andesite", "weight": 2},
          {"block": "minecraft:tuff"}
        ]
      },
      "rules": [{"block": "minecraft:moss_block", "face": "UP", "chance": 0.5, "pattern": "PATCHES", "scale": 5}]
    },
    {"role": "water", "block": "minecraft:water"},
    {"role": "fall", "block": "minecraft:water[level=8]"}
  ],
  "parts": [
    {
      "role": "stone",
      "hand": {
        "pose": "CUPPED",
        "size": [32, 40],
        "spread": [5, 14],
        "poolRole": "water",
        "fallRole": "fall",
        "gnarl": 0.5
      }
    }
  ]
}
```

![Four hands of rock with a pool in the palm and a thin waterfall over the edge](https://media.volmitsoftware.com/iris-assets/procedural/guide/10-spring.webp)

`water[level=8]` is falling water. The fingers stay free: `spread`, `bend` and `curl` don't let the pool run out. Below a `size` of 20 the pool is only a few blocks wide.

## Let two hands almost touch

`CREATING` draws two arms, one that points and one that hangs from its wrist. Save this as `procedural/hands/almost-touching.json`.

```json
{
  "variants": 8,
  "materials": [
    {
      "role": "stone",
      "palette": {
        "style": {"style": "SIMPLEX"},
        "zoom": 0.2,
        "palette": [
          {"block": "minecraft:stone", "weight": 3},
          {"block": "minecraft:andesite", "weight": 2},
          {"block": "minecraft:tuff"}
        ]
      },
      "rules": [{"block": "minecraft:moss_block", "face": "UP", "chance": 0.5, "pattern": "PATCHES", "scale": 5}]
    },
    {"role": "sinew", "block": "minecraft:spruce_wood"}
  ],
  "parts": [
    {
      "role": "stone",
      "hand": {"pose": "CREATING", "size": [30, 36], "gap": 2, "apart": 3.5, "facing": 0, "sinewRole": "sinew"}
    }
  ]
}
```

![Four pairs of arms whose first fingers are two blocks apart](https://media.volmitsoftware.com/iris-assets/procedural/guide/10-touching.webp)

- `gap` is the number of empty blocks between the fingertips.
- `apart` is the distance between the two arms at the ground, as a multiple of `size`. The elbows bend until the hands meet.
- `facing: 0` keeps the pair in line from west to east. The placement still turns the whole object.

`pair` does this for any other pose: `PALMS` lays two hands flat against each other, `EDGES` puts them side by side, and `CROSSED` crosses the arms.

## Grow arms from a tree

Hands grow from any other part. Here they are the limbs of a dead tree. Save this as `procedural/hands/grasping-tree.json`.

```json
{
  "variants": 8,
  "materials": [{"role": "wood", "block": "minecraft:pale_oak_wood"}],
  "parts": [
    {
      "role": "wood",
      "stem": {"length": [7, 11], "radius": 2.2, "taper": [[0, 1.7], [0.4, 1], [1, 0.8]], "lean": [0, 15], "sway": 1},
      "children": [
        {
          "branches": {
            "count": [3, 4],
            "along": {"from": 0.6, "to": 1},
            "azimuth": "EVEN",
            "pitch": [45, 75],
            "part": {
              "hand": {
                "pose": "OPEN",
                "into": "CLAW",
                "blend": [0, 1],
                "size": [14, 19],
                "arm": {"length": [0.7, 1.1]},
                "elbow": [-20, 50],
                "gnarl": 0.6
              }
            }
          }
        },
        {
          "branches": {
            "count": [4, 6],
            "along": {"from": 0, "to": 0.1},
            "azimuth": "EVEN",
            "pitch": [-15, 0],
            "part": {"stem": {"length": [4, 7], "radius": 0.9, "droop": 0.3}}
          }
        }
      ]
    }
  ]
}
```

![Four pale trunks that split into arms with open and clawed hands](https://media.volmitsoftware.com/iris-assets/procedural/guide/10-tree.webp)

## Make it your own

| To get | Change |
|--------|--------|
| Only fingers that break through the ground | `pose` to `BURIED` |
| A thin arm of bones | `flesh` to `0`, `joints` to `1.5` |
| A long crooked arm | `"arm": {"length": 3, "elbows": 3}` |
| Six fingers | `"fingers": 5`, since the thumb is not counted |
| A hand turned around | `twist` to `180` |
| Left hands only | `"side": "LEFT"` |

![A bare bony claw, an arm with three elbows, a hand with six fingers, fingers in the ground](https://media.volmitsoftware.com/iris-assets/procedural/guide/10-own.webp)

[Hand](/iris/17-procedural-objects#hand) lists every field.

## In Iris Studio

1. Click the plus beside **Objects** and pick a template under **Start with**: **Giant hand**, **Cupped hand** or **Almost touching hands**.
2. Click the hand in the list **Parts**. The picture of the hand at the top of **Part** opens the list of poses, each drawn with your own settings.
3. Below **Fingers** is a button for the thumb and for each finger. Click one to give it settings of its own.
4. To add a hand to another object, select the part it grows from and choose **Add child → Hand**. While a hand is selected, the same panel can put a part on its **Fingertips**.

[Procedural objects](/iris/studio/56-procedural#hand) shows what the settings change.

## Next

- [Make Rocks, Mushrooms and Logs *What stands and lies around the hands*](/iris/procedural/03-rocks-and-plants)
- [Place It in the World *Single landmarks, slopes and water*](/iris/procedural/09-place-in-the-world)
- [Procedural Objects *Every part and field*](/iris/17-procedural-objects#hand)
{.links-list}
