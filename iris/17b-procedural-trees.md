---
title: "Procedural Trees"
description: "Write recipes for living and dead trees, with crowns, roots, leaf decay and tree felling"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-09-19T00:00:00.000Z
---
A tree is a [recipe](/iris/17-procedural-objects) that sets `rootRole`. The role it names is the wood that has to reach the ground. Everything else is made of the same parts as other recipes, and a biome or region places it in the same way.

You can grow a tree with a live preview in the [Object designer](/iris/studio/55-object-designer) of Iris Studio. The settings list for [recipe parts](/iris/studio/settings/procedural-parts) has every key with its default and its limits.

## Grow a broadleaf tree

The `colony` part grows a trunk and lets branches spread through a crown. Whatever you give it as `part` grows at the tip of every branch, here a clump of leaves. Save this as `procedural/trees/hill-oak.json`.

```json
{
  "variants": 12,
  "rootRole": "wood",
  "canopyRole": "leaves",
  "materials": [
    {"role": "wood", "block": "minecraft:oak_log"},
    {"role": "leaves", "block": "minecraft:oak_leaves"}
  ],
  "parts": [
    {
      "role": "wood",
      "colony": {
        "crown": "ROUND",
        "radius": [4, 6],
        "height": [6, 8],
        "trunk": [3, 5],
        "hollow": 0.4,
        "gnarl": 0.2,
        "part": {
          "role": "leaves",
          "mode": "FILL",
          "blob": {"radius": 2.2, "height": 1.6, "depth": 1.2, "jitter": 0.2}
        }
      }
    }
  ]
}
```

- `crown`, `radius` and `height` set the silhouette, and `trunk` how far it is off the ground.
- `hollow` keeps the middle of the crown free of leaves, so its limbs can be seen from below.
- `mode: "FILL"` on the leaves keeps them from replacing wood.
- `variants` sets how many different trees there are. Each has its own trunk, branches and crown.

The leaf clump is what makes a crown thick or airy. A `radius` around 2 closes it, a smaller one with more `points` in the colony gives fine foliage. All fields of a colony are on [17 - Procedural Objects](/iris/17-procedural-objects#colony).

## Crowns

![Seven oaks with the crowns round, dome, cone, vase, column, umbrella and tiers, and a round one leaning in the wind](/iris-assets/procedural/crowns.png)

| `crown` | Form | Fits |
|---------|------|------|
| `ROUND` | A ball, widest in the middle | Oaks, maples, orchard trees |
| `DOME` | Wide below, round on top | Old oaks, figs, willows with `droop` |
| `CONE` | Narrows toward the top | Young broadleaf trees, cypresses |
| `VASE` | Narrow below, spreading toward the top | Elms, cherries |
| `COLUMN` | The same width all the way up | Poplars |
| `UMBRELLA` | A flat top on a bare trunk | Acacias, baobabs, stone pines |
| `TIERS` | Separate layers with gaps between them | Cedars, bonsais |

`profile` replaces these with a curve of your own. `sweep` moves the crown off to one side, as for the last tree in the picture, and `droop` lets the branches hang.

## Grow a conifer

Spruces and pines have one straight trunk with short branches all around it. Use a `stem` with `branches` whose length shrinks toward the top. Save this as `procedural/trees/pine.json`.

```json
{
  "variants": 12,
  "rootRole": "wood",
  "canopyRole": "leaves",
  "materials": [
    {"role": "wood", "block": "minecraft:spruce_log"},
    {"role": "leaves", "block": "minecraft:spruce_leaves"}
  ],
  "parts": [
    {
      "role": "wood",
      "stem": {"length": [11, 19], "lean": [0, 3]},
      "children": [
        {
          "branches": {
            "count": [22, 30],
            "along": {"from": 0.25, "to": 0.95},
            "azimuth": "GOLDEN",
            "pitch": -8,
            "part": {
              "stem": {"length": [[0, 5], [1, 1.5]], "droop": 0.15},
              "children": [
                {"role": "leaves", "mode": "FILL", "at": 0.7, "blob": {"radius": 1.8, "height": 0.8, "jitter": 0.3}}
              ]
            }
          }
        },
        {"role": "leaves", "mode": "FILL", "blob": {"radius": 1.2, "height": 2}}
      ]
    }
  ]
}
```

The curve in `length` runs along the trunk: branches are 5 blocks long at the bottom of it and 1.5 at the top. The last part caps the tip with leaves.

For dead trees, leave out the leaves and let `branches` repeat with `depth`, as in the snag on [17 - Procedural Objects](/iris/17-procedural-objects#branches). Fallen trunks and stumps aren't trees. Leave `rootRole` out so they lie on the ground like any other object.

## Roots

With `rootRole` set, the lowest blocks of that role are the roots. When the tree stands on a slope, each root that hangs in the air is extended down to the ground, by up to `rootExtension` blocks (4, from 0 to 16). If one can't reach solid ground within that, the tree isn't placed at that spot. This keeps trees off cliff edges.

`canopyRole` names the leaves. Where they meet the wood of another tree or a structure, the leaves give way.

Visible roots are parts like any other. This fig stands on arched stilt roots, so its trunk starts 4 blocks up. Save it as `procedural/trees/stilt-fig.json`.

```json
{
  "variants": 8,
  "rootRole": "wood",
  "rootExtension": 6,
  "canopyRole": "leaves",
  "materials": [
    {"role": "wood", "block": "minecraft:mangrove_wood"},
    {"role": "leaves", "block": "minecraft:mangrove_leaves"}
  ],
  "parts": [
    {
      "role": "wood",
      "offset": {"y": 4},
      "colony": {
        "crown": "DOME",
        "radius": [5, 7],
        "height": [5, 6],
        "trunk": [4, 6],
        "part": {"role": "leaves", "mode": "FILL", "blob": {"radius": 2.2, "height": 1.2, "jitter": 0.2}}
      },
      "children": [
        {
          "branches": {
            "count": [5, 7],
            "along": {"from": 0, "to": 0.15},
            "azimuth": "EVEN",
            "pitch": [20, 35],
            "part": {
              "stem": {"length": [6, 8], "bend": 100},
              "children": [{"stem": {"length": 5, "pitch": -90}}]
            }
          }
        }
      ]
    }
  ],
  "decorations": [
    {"block": "minecraft:vine", "on": ["leaves"], "at": "SIDE", "length": [1, 3], "chance": 0.08}
  ]
}
```

### Ground contact

Roots are extended for trees that Iris places on the surface. A placement with the `mode` `PAINT` or `FLOATING`, one at a fixed height or in a cave, and trees inside a structure follow their placement alone.

To choose what a tree may stand on, use `groundWhitelist`, `groundBlacklist` and `groundFilterFootprint` on its placement. They are described under [Ground filter](/iris/20-object-placement#ground-filter).

## Leaf decay

With `leafDecay` left at `true`, leaves up to 6 steps from a log behave like those of a vanilla tree: they stay as long as the log does, and decay once it is cut down. Leaves farther away never decay, so wide crowns keep their shape. Set `leafDecay` to `false` to make all leaves permanent.

Logs, wood and stripped logs of every kind count. Around a trunk of any other block, such as bone or mushroom stem, the leaves never decay.

## Tree felling

Players can fell whole trees with an axe when [tree felling](/iris/28-integrations#tree-feller) is on. It works on:

- recipes with `rootRole` set
- saved models under `objects/trees/`
- any object in a placement with a `trees` entry, see below

The block a player breaks has to be a log or wood. Trees that are part of a structure can't be felled.

## Replace grown saplings

A sapling can grow into one of your trees. Add `trees` to the object placement in the `objects` list of a biome or region:

| Field of a `trees` entry | What it does |
|--------------------------|--------------|
| `treeTypes` | The vanilla trees it replaces, such as `TREE`, `BIRCH` or `REDWOOD` |
| `sizes` | The sapling squares it applies to, each with `width` and `depth` |

Nothing is replaced until the dimension turns it on in `treeSettings`:

| Field | Default | What it does |
|-------|---------|--------------|
| `enabled` | `false` | Turns sapling replacement on |
| `mode` | `FIRST` | `FIRST` uses the biome's placements and falls back to the region's when the biome has none. `ALL` draws from both |

[35 - Vanilla Passthrough](/iris/35-vanilla-passthrough) has the steps for a working setup.

## Poplar biomes

The Overworld and Underworld packs have four poplar biomes each, made of the same shapes in different blocks.

| Biome key | Selected within | Overworld foliage | Underworld counterpart |
|-----------|-----------------|-------------------|------------------------|
| `temperate/golden-poplar-grove` | Birch Forest | Yellow | Nether Wastes, crimson stems and nether wart canopies |
| `tundra/amber-poplar-forest` | Autumn | Orange and yellow | Soul Sand Valley, warped hyphae and warped wart canopies |
| `tundra/russet-poplar-woods` | Taiga | Red and orange | Soul Sand Valley, warped hyphae and warped wart canopies |
| `estranged/emberbark-poplar-grove` | Emberbark Woods | Orange and red | Warped Forest, warped stems and warped wart canopies |

Find one in an Iris world:

```none
/iris find biome temperate/golden-poplar-grove
/iris what biome
```

Overworld poplar blocks, red shrubs and shelf mushrooms require Minecraft 26.3 or newer. The Underworld has shroomlights in place of shelf mushrooms, and its golden poplar recipes glow at the top. Underworld canopies don't decay.

Each biome mixes recipes with saved models. The recipes are named after the color and the form of the tree. `procedural/trees/temperate/golden-poplar` is the mature tree. `young-golden-poplar`, `leaning-golden-poplar` and `forked-golden-poplar` are its other forms.

The Overworld's saved models are `trees/poplar/<form>-<color>`, with the extra form `broken` and the colors `yellow`, `orange` and `red`, and `fallen-1`, `fallen-2`, `stump-1` and `stump-2` for deadwood. Underworld models are `underworld/<palette>/trees/poplar/<name>`, where the palette is `soul`, `wastes` or `warped`.

Change the mix with `chance` and `density` in the biome's `objects` and `proceduralObjects.recipes`.

See the atlas entries for [Golden Poplar Grove](/iris/biomes/temperate/birch-forest#golden-poplar-grove), [Amber Poplar Forest](/iris/biomes/tundra/autumn#amber-poplar-forest), [Russet Poplar Woods](/iris/biomes/tundra/taiga#russet-poplar-woods) and [Emberbark Poplar Grove](/iris/biomes/estranged/emberbark-woods#emberbark-poplar-grove).

For shelf mushrooms on the trunk of your own tree, add this to the recipe's `decorations`. The mushrooms turn to face away from the wood.

```json
{
  "block": "minecraft:shelf_mushroom[age=1]",
  "on": ["wood"],
  "at": "SIDE",
  "chance": 0.03
}
```

Related: [17 - Procedural Objects](/iris/17-procedural-objects), [20 - Object Placement](/iris/20-object-placement), [28 - Integrations](/iris/28-integrations), [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough).
