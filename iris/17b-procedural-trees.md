---
title: "Procedural Trees"
description: "Write procedural objects for living and dead trees, with crowns, roots, leaf decay and tree felling"
published: true
date: 2026-12-30T09:37:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-09-19T00:00:00.000Z
---
A tree is a [procedural object](/iris/17-procedural-objects) that sets `rootRole`. The role it names is the wood that has to reach the ground. Everything else is made of the same parts as other procedural objects, and a biome or region places it in the same way.

[Make a Tree](/iris/procedural/02-trees) builds one step by step. You can also grow a tree with a live preview in the [procedural object editor](/iris/studio/55-object-designer) of Iris Studio. The settings list for [procedural parts](/iris/studio/settings/procedural-parts) has every key with its default and its limits.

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

A colony can steer its branches while they grow. Add `"bias":{"x":0.25,"y":0.12}` to `colony` to push each step east and a little upward. Negative Y pulls downward. Use a param for the strength to vary it between trees.

To leave a space on the east side of the crown, add `"avoid":{"x":4,"y":9,"z":0},"clearance":3`. The center is relative to the base. Branches steer away and omit targets and new branch points inside that radius. The trunk and leaf blobs can still enter that space. Zero clearance turns this test off. [Draw a crown in Studio](/iris/studio/56-procedural#colony) to set the radius at each height.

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

### Grow around another part

In a procedural garden, put the wall before the tree in `parts`. Set `"avoidance":0.9,"sunlight":0.8` inside the tree's `colony`. The branch centers steer away from the wall and favor open sky. Set both to zero for growth independent of earlier parts. A colony can only sense blocks already placed in the same procedural object. Allow extra room for foliage and trunk thickness. See [Colony](/iris/17-procedural-objects#colony).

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

- procedural objects with `rootRole` set
- saved models under `objects/trees/`
- any object in a placement with a `trees` entry, see below

The block a player breaks has to be a log or wood. Trees that are part of a structure can't be felled.

## Replace grown saplings

A sapling can grow into one of your trees. Add `trees` to its object placement in a biome or region, in the `objects` list or under `proceduralObjects.recipes`:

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

Overworld poplar blocks, red shrubs and shelf mushrooms require Minecraft 26.3 or newer. The Underworld has shroomlights in place of shelf mushrooms, and its golden procedural poplars glow at the top. Underworld canopies don't decay.

The objects are named after the color and the form of the tree. `procedural/trees/temperate/golden-poplar` is the full-grown tree, and `young-golden-poplar`, `leaning-golden-poplar` and `forked-golden-poplar` are its other forms. The amber and russet procedural objects in `procedural/trees/tundra/` follow the same pattern.

The golden, amber and russet biomes mix these objects with saved models. Overworld's models are `trees/poplar/<form>-<color>`, with the extra form `broken` and the colors `yellow`, `orange` and `red`, and `fallen-1`, `fallen-2`, `stump-1` and `stump-2` for deadwood. Underworld models are `underworld/<palette>/trees/poplar/<name>`, where the palette is `wastes` for golden poplars and `soul` for the other two.

Emberbark Poplar Grove uses procedural objects only. `flame-poplar`, `young-flame-poplar` and `charred-poplar` stand in `procedural/trees/estranged/`, next to `fallen-flame-poplar` and `flame-poplar-stump` for its deadwood.

Change the mix with `chance` and `density` in the biome's `objects` and `proceduralObjects.recipes`.

See the atlas entries for [Golden Poplar Grove](/iris/biomes/temperate/birch-forest#golden-poplar-grove), [Amber Poplar Forest](/iris/biomes/tundra/autumn#amber-poplar-forest), [Russet Poplar Woods](/iris/biomes/tundra/taiga#russet-poplar-woods) and [Emberbark Poplar Grove](/iris/biomes/estranged/emberbark-woods#emberbark-poplar-grove).

For shelf mushrooms on the trunk of your own tree, add this to the object's `decorations`. The mushrooms turn to face away from the wood.

```json
{
  "block": "minecraft:shelf_mushroom[age=1]",
  "on": ["wood"],
  "at": "SIDE",
  "chance": 0.03
}
```

## Trees of the built-in packs

The tables list the procedural trees each biome of the Overworld and Underworld packs places, for each biome family. Both packs use the same keys with their own blocks. The keys are relative to `procedural/`, so `trees/temperate/field-oak` is the file `procedural/trees/temperate/field-oak.json`. Copy one into your pack to use it or to change it.

### Estranged

| Biome | Trees |
|---|---|
| `estranged/baobab-grove` | `trees/estranged/giant-baobab`, `trees/estranged/young-baobab` |
| `estranged/birchglass-heath` | `trees/estranged/birchglass`, `trees/estranged/wide-birchglass` |
| `estranged/bloomspire-orchard` | `trees/estranged/bloomspire` |
| `estranged/bonsai` | `trees/estranged/green-bonsai`, `trees/estranged/blossom-bonsai` |
| `estranged/candlewood-grove` | `trees/estranged/candlewood` |
| `estranged/emberbark-poplar-grove` | `trees/estranged/flame-poplar`, `trees/estranged/young-flame-poplar`, `trees/estranged/charred-poplar`, `trees/estranged/fallen-flame-poplar`, `trees/estranged/flame-poplar-stump` |
| `estranged/emberbark-woods` | `trees/estranged/emberbark`, `trees/estranged/tall-emberbark` |
| `estranged/mistveil-swamp` | `trees/estranged/mistveil-spire`, `trees/estranged/young-mistveil` |
| `estranged/pallid-necropolis` | `trees/estranged/pallid-willow`, `trees/estranged/pallid-spindle` |
| `estranged/skyreach-pines` | `trees/estranged/skyreach-pine` |
| `estranged/slinky-spires` | `trees/estranged/pink-lollipop-tree`, `trees/estranged/teal-lollipop-tree` |
| `estranged/snarlwood-thicket` | `trees/estranged/snarlwood` |
| `estranged/spindlewood` | `trees/estranged/golden-spindlewood`, `trees/estranged/whorled-spindlewood` |
| `estranged/stiltroot-shallows` | `trees/estranged/stiltroot` |
| `estranged/taxodium` | `trees/estranged/taxodium` |
| `estranged/weeping-mire` | `trees/estranged/weeping-willow` |

### Fallen

| Biome | Trees |
|---|---|
| `fallen/clutching-ridge`, Overworld | `fallen/trees/knuckle-pine`, `trees/tundra/rock-pine`, `trees/mountain/young-hemlock`, `trees/mountain/nodding-hemlock`, `trees/vanilla/wind-bent-oak`, `trees/mountain/boulder-spruce`, `fallen/trees/crooked-sapling` |
| `fallen/clutching-ridge`, Underworld | `fallen/trees/knuckle-pine`, `trees/mountain/young-hemlock`, `trees/mountain/nodding-hemlock`, `trees/vanilla/wind-bent-oak`, `trees/mountain/boulder-spruce`, `fallen/trees/crooked-sapling` |
| `fallen/drowning-mire`, Overworld | `trees/swamp/shore-alder`, `trees/swamp/curtain-willow`, `trees/swamp/young-curtain-willow`, `trees/swamp/young-wayward-oak` |
| `fallen/drowning-mire`, Underworld | `trees/swamp/shore-alder` |
| `fallen/finger-karst`, Overworld | `trees/temperate/forest-oak`, `fallen/trees/ledge-fig`, `trees/temperate/honey-linden`, `trees/temperate/young-beech`, `trees/swamp/curtain-willow`, `trees/swamp/young-curtain-willow` |
| `fallen/finger-karst`, Underworld | `trees/temperate/forest-oak`, `fallen/trees/ledge-fig`, `trees/temperate/honey-linden` |
| `fallen/knuckle-wood`, Overworld | `trees/temperate/forest-oak`, `trees/swamp/wayward-oak`, `trees/temperate/old-oak`, `trees/temperate/grey-beech`, `trees/temperate/young-beech`, `trees/mountain/young-hemlock`, `trees/swamp/young-curtain-willow`, `fallen/trees/combed-oak`, `fallen/trees/crooked-sapling` |
| `fallen/knuckle-wood`, Underworld | `trees/swamp/wayward-oak`, `trees/swamp/young-wayward-oak`, `trees/temperate/young-clump-birch`, `trees/swamp/young-curtain-willow` |
| `fallen/rib-glades`, Overworld | `trees/temperate/forest-oak`, `trees/temperate/field-oak`, `trees/temperate/young-clump-birch`, `trees/swamp/young-wayward-oak`, `fallen/trees/crooked-sapling` |
| `fallen/rib-glades`, Underworld | `trees/temperate/young-clump-birch`, `trees/swamp/young-wayward-oak` |
| `fallen/unmet-hills`, Overworld | `trees/temperate/field-oak`, `trees/temperate/forest-oak`, `trees/temperate/young-clump-birch`, `trees/temperate/wind-shorn-hawthorn`, `trees/swamp/young-wayward-oak`, `fallen/trees/combed-oak`, `fallen/trees/crooked-sapling` |
| `fallen/unmet-hills`, Underworld | `trees/temperate/field-oak`, `trees/temperate/forest-oak`, `trees/temperate/wind-shorn-hawthorn`, `fallen/trees/combed-oak`, `fallen/trees/crooked-sapling` |

### Frozen

| Biome | Trees |
|---|---|
| `frozen/fields/cold-spines` | `trees/frozen/spine-pine`, `trees/frozen/young-spine-pine` |
| `frozen/fields/mountain-spruce-frosty`, `frozen/fields/mountain-spruce-frosty-extended` | `trees/frozen/rime-spruce`, `trees/frozen/rime-shrub` |
| `frozen/fields/mountain-spruce-winter`, `frozen/fields/mountain-spruce-winter-extended` | `trees/frozen/snow-ghost`, `trees/frozen/bowing-snow-ghost`, `trees/frozen/small-snow-ghost` |
| `frozen/hills`, `frozen/hills-extended` | `trees/frozen/bowed-birch` |
| `frozen/mountains/large-mountain`, `frozen/mountains/large-mountain-top` | `trees/frozen/flag-spruce`, `trees/frozen/krummholz` |
| `frozen/pale-pines` | `trees/frozen/mourning-pine`, `trees/frozen/hooded-pine` |
| `frozen/pine-hills` | `trees/frozen/lodgepole-pine`, `trees/frozen/leaning-lodgepole-pine`, `trees/frozen/fallen-lodgepoles` |
| `frozen/pine-plains` | `trees/frozen/plate-pine` |
| `frozen/pines` | `trees/frozen/bell-fir` |
| `frozen/plains` | `trees/frozen/spruce-island`, `trees/frozen/skirted-spruce` |
| `frozen/spruce-hills`, `frozen/spruce-hills-extended` | `trees/frozen/tent-spruce`, `trees/frozen/young-tent-spruce` |
| `frozen/spruce-plains` | `trees/frozen/harp-spruce`, `trees/frozen/candelabra-spruce` |
| `frozen/tundra-winter` | `trees/frozen/hoarfrost-oak`, `trees/frozen/hoarfrost-birch` |
| `frozen/vander` | `trees/frozen/ice-parasol`, `trees/frozen/glazed-willow` |

### Hot

| Biome | Trees |
|---|---|
| `hot/oasis` | `trees/hot/date-palm` |
| `hot/shore/beach` | `trees/hot/skirted-palm` |
| `hot/shore/beach-grass` | `trees/hot/doum-palm` |
| `hot/small-valley` | `trees/hot/dragon-tree`, `trees/hot/young-dragon-tree` |

### Magnetics

| Biome | Trees |
|---|---|
| `magnetics/dunes` | `trees/magnetics/filings-burst` |
| `magnetics/frozen` | `trees/magnetics/pole-spruce` |
| `magnetics/mycelium` | `trees/magnetics/facing-caps` |
| `magnetics/noise` | `trees/magnetics/shifted-oak` |
| `magnetics/plains` | `trees/magnetics/arc-oak`, `trees/magnetics/parted-oak` |

### Mesa

| Biome | Trees |
|---|---|
| `mesa/plateau-dirt` | `trees/mesa/boojum-tree`, `trees/mesa/elephant-tree` |
| `mesa/plateau-dirt-high` | `trees/mesa/boojum-tree` |
| `mesa/shore/beach` | `trees/mesa/tamarisk` |
| `mesa/valleys` | `trees/mesa/joshua-tree`, `trees/mesa/young-joshua-tree` |

### Mountain

| Biome | Trees |
|---|---|
| `mountain/forest`, `mountain/forest-extended` | `trees/mountain/nodding-hemlock`, `trees/mountain/young-hemlock`, `trees/mountain/boulder-spruce` |
| `mountain/mplain-extended` | `trees/mountain/ponderosa-pine`, `trees/mountain/young-ponderosa-pine` |
| `mountain/pale-oak-highlands` | `trees/mountain/antler-oak`, `trees/mountain/combed-pale-oak` |
| `mountain/plain-extended` | `trees/mountain/bristlecone-pine` |
| `mountain/plains` | `trees/mountain/pollard-ash`, `trees/mountain/cut-pollard-ash` |

### Mushroom

| Biome | Trees |
|---|---|
| `mushroom/crimson-forest`, `mushroom/crimson-forest-extended` | `trees/mushroom/crimson-stiltcap`, `trees/mushroom/crimson-veilcap`, `trees/mushroom/bleeding-tooth` |
| `mushroom/forest` | `trees/mushroom/fly-agaric`, `trees/mushroom/king-bolete`, `trees/mushroom/fallen-agaric` |
| `mushroom/forest-extended` | `trees/mushroom/bonnet-tuft`, `trees/mushroom/shelf-spire`, `trees/mushroom/fly-agaric` |
| `mushroom/plains` | `trees/mushroom/puffball`, `trees/mushroom/fairy-ring`, `trees/mushroom/giant-parasol` |
| `mushroom/sea/lake`, `mushroom/sea/ocean` | `trees/mushroom/sea-bell` |
| `mushroom/shore/beach` | `trees/mushroom/puffball` |
| `mushroom/warped-forest`, `mushroom/warped-forest-extended` | `trees/mushroom/warped-trumpet`, `trees/mushroom/warped-corkscrew` |

### Prismatics

| Biome | Trees |
|---|---|
| `prismatics/black` | `trees/prismatics/bramble-arch`, `trees/prismatics/bramble-shoot` |
| `prismatics/blue` | `trees/prismatics/crook-bell`, `trees/prismatics/bell-shoot` |
| `prismatics/brown` | `trees/prismatics/morel`, `trees/prismatics/morel-button` |
| `prismatics/cyan`, `prismatics/sea` | `trees/prismatics/sea-tentacles`, `trees/prismatics/curled-tentacle` |
| `prismatics/gray` | `trees/prismatics/smoke-plume`, `trees/prismatics/smoke-wisp` |
| `prismatics/green` | `trees/prismatics/fiddlehead`, `trees/prismatics/fiddlehead-sprout` |
| `prismatics/light-blue` | `trees/prismatics/ice-fountain`, `trees/prismatics/ice-spurt` |
| `prismatics/light-gray`, `prismatics/shore` | `trees/prismatics/stacked-pale-oak`, `trees/prismatics/young-stacked-pale-oak` |
| `prismatics/lime` | `trees/prismatics/bubble-tree`, `trees/prismatics/bubble-sprout` |
| `prismatics/magenta` | `trees/prismatics/quill-plume`, `trees/prismatics/quill-shoot` |
| `prismatics/orange` | `trees/prismatics/flame-tulip`, `trees/prismatics/tulip-bud` |
| `prismatics/pink` | `trees/prismatics/lotus`, `trees/prismatics/lotus-bud` |
| `prismatics/purple` | `trees/prismatics/geode-tree`, `trees/prismatics/geode-sapling` |
| `prismatics/red` | `trees/prismatics/vein-tree`, `trees/prismatics/vein-shoot` |
| `prismatics/white` | `trees/prismatics/dandelion-clock`, `trees/prismatics/dandelion-puff` |
| `prismatics/yellow` | `trees/prismatics/sun-disc`, `trees/prismatics/sun-disc-seedling` |

### Savanna

| Biome | Trees |
|---|---|
| `savanna/acacia-denmyre` | `trees/savanna/goblet-acacia` |
| `savanna/cliff`, `savanna/cliff-extended` | `trees/savanna/cliff-fig`, `trees/savanna/leaning-cliff-fig` |
| `savanna/forest` | `trees/savanna/fever-tree`, `trees/savanna/fever-tree-snag` |
| `savanna/plateau` | `trees/savanna/quiver-tree`, `trees/savanna/young-quiver-tree` |
| `savanna/savanna` | `trees/savanna/umbrella-thorn`, `trees/savanna/young-umbrella-thorn` |

### Swamp

| Biome | Trees |
|---|---|
| `swamp/cambian-drift`, `swamp/cambian-drift-extended` | `trees/swamp/drift-mast`, `trees/swamp/snapped-drift-mast`, `trees/swamp/plated-fungus` |
| `swamp/creaks` | `trees/swamp/creaking-oak`, `trees/swamp/creaking-snag`, `trees/swamp/crooked-ink-cap` |
| `swamp/denmyre` | `trees/swamp/den-oak` |
| `swamp/marsh` | `trees/swamp/osier-pollard` |
| `swamp/marsh-rotten` | `trees/swamp/rotten-osier` |
| `swamp/roofed-forest`, `swamp/roofed-forest-extended` | `trees/swamp/thatch-oak`, `trees/swamp/young-thatch-oak`, `trees/swamp/penny-bun` |
| `swamp/roofed-wayward`, `swamp/roofed-wayward-extended` | `trees/swamp/wayward-oak`, `trees/swamp/young-wayward-oak`, `trees/swamp/leaning-toadstools` |
| `swamp/sea/ocean-tree` | `trees/swamp/water-tupelo` |
| `swamp/shore/beach` | `trees/swamp/shore-alder` |
| `swamp/swamp-forest` | `trees/magic/mire-tree`, `trees/magic/bowing-tree` |
| `swamp/swamp-mangrove-lake` | `trees/swamp/striding-mangrove`, `trees/swamp/cage-mangrove` |
| `swamp/swamp-puddle` | `trees/swamp/puddle-willow`, `trees/swamp/young-puddle-willow` |
| `swamp/willow-forest`, `swamp/willow-forest-extended` | `trees/swamp/curtain-willow`, `trees/swamp/young-curtain-willow`, `trees/swamp/sunken-willow` |

### Temperate

| Biome | Trees |
|---|---|
| `temperate/birch-denmyre` | `trees/temperate/bowed-birch`, `trees/temperate/twin-bowed-birch` |
| `temperate/birch-tall` | `trees/temperate/clump-birch`, `trees/temperate/young-clump-birch`, `trees/temperate/fallen-clump-birch` |
| `temperate/birch-thin` | `trees/temperate/whip-birch`, `trees/temperate/bent-whip-birch` |
| `temperate/cherry-blossom-forest` | `trees/temperate/cloud-cherry`, `trees/temperate/young-cloud-cherry` |
| `temperate/combo-forest`, `temperate/combo-forest-extended` | `trees/temperate/entwined-oak-and-birch`, `trees/temperate/grey-beech`, `trees/temperate/young-beech` |
| `temperate/croak` | `trees/temperate/sheaf-oak`, `trees/temperate/split-sheaf-oak` |
| `temperate/flower-forest`, `temperate/flower-forest-extended` | `trees/temperate/flowering-dogwood`, `trees/temperate/honey-linden` |
| `temperate/golden-poplar-grove` | `trees/temperate/young-golden-poplar`, `trees/temperate/golden-poplar`, `trees/temperate/leaning-golden-poplar`, `trees/temperate/forked-golden-poplar` |
| `temperate/longtree-forest`, `temperate/longtree-forest-extended` | `trees/temperate/long-tree`, `trees/temperate/young-long-tree` |
| `temperate/lush-plains` | `trees/temperate/horse-chestnut` |
| `temperate/lush-plains-red` | `trees/temperate/flame-tree` |
| `temperate/lush-plains-yellow` | `trees/temperate/golden-chain-tree` |
| `temperate/meadows` | `trees/temperate/orchard-apple`, `trees/temperate/blossoming-apple` |
| `temperate/oak-denmyre` | `trees/temperate/kneeling-oak` |
| `temperate/oak-forest`, `temperate/oak-forest-extended` | `trees/temperate/forest-oak`, `trees/temperate/old-oak`, `trees/temperate/stag-headed-oak` |
| `temperate/oak-forest-flat` | `trees/temperate/coppice-oak`, `trees/temperate/forest-oak`, `trees/temperate/old-oak` |
| `temperate/osaka-red-forest` | `trees/temperate/red-maple`, `trees/temperate/tall-red-maple`, `trees/temperate/young-red-maple` |
| `temperate/osaka-violet-forest` | `trees/temperate/wisteria-tree`, `trees/temperate/leaning-wisteria-tree` |
| `temperate/overflowed` | `trees/temperate/pollard-willow` |
| `temperate/pale-denmyre` | `trees/temperate/hollow-pale-oak`, `trees/temperate/pale-stump-tower` |
| `temperate/plains` | `trees/temperate/field-oak` |
| `temperate/reaching-forest` | `trees/magic/reaching-tree`, `trees/magic/young-rope-tree` |
| `temperate/reaching-forest-violet` | `trees/magic/bell-tree`, `trees/magic/young-bell-tree` |
| `temperate/roughplains` | `trees/temperate/wind-shorn-hawthorn` |
| `temperate/sakura-forest` | `trees/temperate/weeping-cherry`, `trees/temperate/young-weeping-cherry` |
| `temperate/shattered-plains` | `trees/temperate/split-oak` |
| `temperate/shore/oak-beach` | `trees/temperate/strand-oak` |
| `temperate/stranged-plains` | `trees/temperate/scarecrow-tree` |

### Terralost

| Biome | Trees |
|---|---|
| `terralost/alpine-grove` | `trees/terralost/ice-bound-fir`, `trees/terralost/buried-fir`, `trees/terralost/bowed-fir` |
| `terralost/alpine-highlands` | `trees/terralost/upturned-fir`, `trees/terralost/young-upturned-fir`, `trees/terralost/silver-snag` |
| `terralost/amethyst-canyon` | `trees/terralost/geode-clasper`, `trees/terralost/violet-tree-fern`, `trees/terralost/amethyst-strangler` |
| `terralost/amethyst-rainforest` | `trees/terralost/amethyst-strangler`, `trees/terralost/tiered-kapok`, `trees/terralost/violet-tree-fern` |
| `terralost/ancient-sands` | `trees/terralost/welwitschia`, `trees/terralost/weathered-logs` |

### Tropical

| Biome | Trees |
|---|---|
| `tropical/bamboo-forest` | `trees/tropical/giant-bamboo`, `trees/tropical/arching-bamboo` |
| `tropical/beach` | `trees/tropical/coconut-palm` |
| `tropical/beach-charred` | `trees/tropical/charred-palm` |
| `tropical/highlands` | `trees/tropical/candelabra-pine` |
| `tropical/island-beach` | `trees/tropical/screw-pine`, `trees/tropical/coconut-palm` |
| `tropical/jungle-denmyre` | `trees/tropical/rain-tree`, `trees/tropical/young-rain-tree` |
| `tropical/mountain` | `trees/tropical/ridge-streamer` |
| `tropical/mountain-extreme` | `trees/tropical/giant-groundsel`, `trees/tropical/giant-lobelia` |
| `tropical/mountain-middle` | `trees/tropical/coral-tree` |
| `tropical/mountain-plains` | `trees/tropical/floss-silk-tree` |
| `tropical/plains` | `trees/tropical/royal-palm`, `trees/tropical/mango-tree` |
| `tropical/plains-hills` | `trees/tropical/traveller-tree`, `trees/tropical/mango-tree` |
| `tropical/rainforest` | `trees/tropical/kapok`, `trees/tropical/strangler-fig`, `trees/tropical/tree-fern`, `trees/tropical/giant-kapok`, `trees/tropical/fallen-kapok` |
| `tropical/rainforest-hills` | `trees/tropical/cecropia`, `trees/tropical/walking-palm` |
| `tropical/rainforest-island` | `trees/tropical/banyan`, `trees/tropical/screw-pine` |
| `tropical/rainforest-wicked` | `trees/tropical/corkscrew-tree`, `trees/tropical/corkscrew-snag` |
| `tropical/rainforest-wicked-child` | `trees/tropical/looping-tree`, `trees/tropical/corkscrew-snag` |
| `tropical/wilds` | `trees/tropical/jackfruit-tree`, `trees/tropical/banana-plant`, `trees/tropical/mango-tree` |

### Tundra

| Biome | Trees |
|---|---|
| `tundra/amber-poplar-forest` | `trees/tundra/young-amber-poplar`, `trees/tundra/amber-poplar`, `trees/tundra/leaning-amber-poplar`, `trees/tundra/forked-amber-poplar` |
| `tundra/autumn`, `tundra/autumn-extended` | `trees/tundra/golden-larch`, `trees/tundra/young-larch`, `trees/tundra/rowan`, `trees/tundra/broken-larch` |
| `tundra/bonsai-extended`, `tundra/bonsai-forest` | `trees/tundra/cloud-pine`, `trees/tundra/cascade-pine`, `trees/tundra/rock-pine` |
| `tundra/ether` | `trees/magic/mist-mast`, `trees/magic/drop-tree`, `trees/magic/young-mist-mast` |
| `tundra/ether-extended` | `trees/magic/drop-tree`, `trees/magic/mist-mast`, `trees/magic/young-mist-mast` |
| `tundra/forest` | `trees/tundra/black-spruce`, `trees/tundra/leaning-black-spruce`, `trees/tundra/black-spruce-clump` |
| `tundra/forest-extended-cliffs` | `trees/tundra/black-spruce`, `trees/tundra/leaning-black-spruce`, `trees/tundra/black-spruce-clump`, `trees/tundra/pistolbutt-spruce` |
| `tundra/magic-forest` | `trees/magic/elder-tree`, `trees/magic/rope-tree`, `trees/magic/serpent-tree`, `trees/magic/rose-tree`, `trees/magic/young-rope-tree` |
| `tundra/magic-forest-extended` | `trees/magic/elder-tree`, `trees/magic/parted-tree`, `trees/magic/serpent-tree`, `trees/magic/young-rope-tree` |
| `tundra/mountains` | `trees/tundra/curtain-spruce`, `trees/tundra/lightning-spruce` |
| `tundra/mountains-extended-cliffs` | `trees/tundra/curtain-spruce`, `trees/tundra/lightning-spruce`, `trees/tundra/pistolbutt-spruce` |
| `tundra/redwood-extended-cliffs` | `trees/tundra/coast-redwood`, `trees/tundra/young-redwood`, `trees/tundra/redwood-ring` |
| `tundra/redwood-forest` | `trees/tundra/coast-redwood`, `trees/tundra/young-redwood`, `trees/tundra/hollow-redwood`, `trees/tundra/redwood-ring`, `trees/tundra/fallen-redwood` |
| `tundra/russet-poplar-woods` | `trees/tundra/young-russet-poplar`, `trees/tundra/russet-poplar`, `trees/tundra/leaning-russet-poplar`, `trees/tundra/forked-russet-poplar` |
| `tundra/sea/lake` | `trees/tundra/drowned-spruce` |
| `tundra/sequia-redwoods`, `tundra/sequia-redwoods-extended` | `trees/tundra/giant-sequoia`, `trees/tundra/young-sequoia`, `trees/tundra/broken-sequoia` |
| `tundra/spruce-denmyre` | `trees/tundra/den-spruce`, `trees/tundra/bog-spruce` |
| `tundra/taiga`, `tundra/taiga-extended` | `trees/tundra/skirted-fir`, `trees/tundra/weeping-birch`, `trees/tundra/taiga-snag` |

### Vanilla

| Biome | Trees |
|---|---|
| `vanilla/cherry_grove` | `trees/vanilla/grove-cherry` |
| `vanilla/grove` | `trees/vanilla/snow-laden-spruce`, `trees/vanilla/drifted-spruce` |
| `vanilla/mangrove_swamp` | `trees/vanilla/prop-root-mangrove`, `trees/vanilla/tall-mangrove`, `trees/vanilla/young-mangrove` |
| `vanilla/old_growth_birch_forest` | `trees/vanilla/old-growth-birch`, `trees/vanilla/broken-old-birch` |
| `vanilla/old_growth_pine_taiga` | `trees/vanilla/old-growth-pine`, `trees/vanilla/old-growth-spruce`, `trees/vanilla/old-pine-snag` |
| `vanilla/savanna_plateau` | `trees/vanilla/crooked-acacia` |
| `vanilla/windswept_forest` | `trees/vanilla/flag-pine`, `trees/vanilla/wind-bent-oak` |
| `vanilla/windswept_gravelly_hills` | `trees/vanilla/creeping-spruce` |
| `vanilla/windswept_savanna` | `trees/vanilla/windswept-acacia` |
| `vanilla/wooded_badlands` | `trees/vanilla/badlands-juniper`, `trees/vanilla/juniper-snag` |

Related: [17 - Procedural Objects](/iris/17-procedural-objects), [20 - Object Placement](/iris/20-object-placement), [28 - Integrations](/iris/28-integrations), [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough).
