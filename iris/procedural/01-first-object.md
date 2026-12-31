---
title: "Your First Procedural Object"
description: "Write a procedural object for an old tree stump and learn how parts, ranges, variants and decorations work"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-12-27T00:00:00.000Z
---
A procedural object is a file that describes a thing by its parts and leaves the numbers open. Iris grows a set of different objects from it. Here you write one for an old mossy stump, and every other guide in this section builds on the same ideas.

![Four mossy stumps from one procedural object, wide and narrow, some with a young shoot on top](https://media.volmitsoftware.com/iris-assets/procedural/guide/01-stumps.webp)

## Where the file goes

Procedural objects are JSON files in the `procedural/` folder of a pack. On a server, packs are in `plugins/Iris/packs/`, and with Fabric, Forge or NeoForge in `config/irisworldgen/packs/`. If you have no pack yet, [create one](/iris/25-pack-management#create-a-pack).

You can write the file in a text editor or build it in [Iris Studio](/iris/studio), where you click and see the result at once. Studio writes the same file, so either way works, and you can change between them.

## Put one part on the ground

Save this as `procedural/stumps/mossy-stump.json`.

```json
{
  "materials": [
    {"role": "trunk", "block": "minecraft:oak_log"}
  ],
  "parts": [
    {"role": "trunk", "stem": {"length": 3, "radius": 2}}
  ]
}
```

![A round stump of oak logs, three blocks tall](https://media.volmitsoftware.com/iris-assets/procedural/guide/01-trunk.webp)

- `materials` says which blocks you use. Each one has a `role`, a name you make up.
- `parts` says which shapes the object has. This one is a `stem`, a thick line that grows upward, 3 blocks long and with a radius of 2.
- The part names a role, not a block. Change the block of `trunk` once, and every part with that role follows.

## Turn numbers into ranges

One stump looks the same everywhere. Write two numbers in brackets where you had one, and Iris picks something in between for each stump.

```json
{
  "variants": 8,
  "seed": 1337,
  "materials": [
    {"role": "trunk", "block": "minecraft:oak_log"}
  ],
  "parts": [
    {"role": "trunk", "stem": {"length": [2, 5], "radius": [1.5, 3]}}
  ]
}
```

![Four bare stumps of different height and width](https://media.volmitsoftware.com/iris-assets/procedural/guide/01-ranges.webp)

- `variants` is how many stumps Iris makes, here eight. In the world each spot gets one of them.
- `seed` decides everything that is left to chance. The same seed gives the same eight stumps on every server. Type another number for eight others.

## Let roots grow out of it

A part can have `children`, parts that grow from it. Add a second material with the role `bark` and give the stump its first child. Oak wood has bark on all sides, while oak logs show their rings where they are cut. `variants` and `seed` stay as they are.

```json
{
  "materials": [
    {"role": "trunk", "block": "minecraft:oak_log"},
    {"role": "bark", "block": "minecraft:oak_wood"}
  ],
  "parts": [
    {
      "role": "trunk",
      "stem": {"length": [2, 5], "radius": [1.5, 3]},
      "children": [
        {
          "role": "bark",
          "branches": {
            "count": [4, 6],
            "along": {"from": 0, "to": 0},
            "azimuth": "EVEN",
            "part": {"stem": {"length": [4, 6], "radius": 0.8, "sway": 0.6}}
          }
        }
      ]
    }
  ]
}
```

![The same four stumps with roots that spread over the ground](https://media.volmitsoftware.com/iris-assets/procedural/guide/01-roots.webp)

`branches` makes copies of the `part` inside it and spreads them around the parent.

- `count` is how many.
- `along` is where on the parent they start, from 0 at the foot to 1 at the tip. Roots all start at 0.
- `azimuth` is how they are spread: `EVEN` leaves the same angle between them.
- `sway` lets each root wander sideways by about half a block.

## Give it a new shoot

Children can have children. This part goes into the same `children` list, after the roots: a thin stem on top of the stump, with a clump of leaves at its tip. Add one more material, `{"role": "leaves", "block": "minecraft:oak_leaves"}`.

```json
{
  "role": "bark",
  "chance": 0.7,
  "offset": {"x": 1, "z": 1},
  "stem": {"length": [1, 3]},
  "children": [
    {
      "role": "leaves",
      "mode": "FILL",
      "blob": {"radius": [1.4, 2.2], "height": 1.4, "depth": 0.8, "roughness": 0.6}
    }
  ]
}
```

![Four stumps, three of them with a small leafy shoot](https://media.volmitsoftware.com/iris-assets/procedural/guide/01-shoot.webp)

- `chance` leaves the part out now and then. With 0.7, about seven of ten stumps get a shoot.
- `offset` moves the part, here one block east and one block south, so it doesn't stand in the middle.
- A `blob` is a rounded clump. `mode: "FILL"` keeps the leaves from replacing wood.

## Add moss, mushrooms and ferns

`decorations` come last. They don't grow from a part, they settle on what is already there. The list stands beside `materials` and `parts`.

```json
{
  "decorations": [
    {"block": "minecraft:moss_carpet", "on": ["trunk", "bark"], "at": "TOP", "chance": 0.4, "pattern": "PATCHES"},
    {"block": "minecraft:brown_mushroom", "on": ["trunk", "bark"], "at": "TOP", "chance": 0.12},
    {"block": "minecraft:fern", "at": "GROUND", "radius": 3, "chance": 0.15}
  ]
}
```

![Two stumps seen from close by, with patches of moss, brown mushrooms and ferns around them](https://media.volmitsoftware.com/iris-assets/procedural/guide/01-moss.webp)

- `on` names the roles it may sit on, and `at` the spot: `TOP`, `SIDE`, `BELOW`, or `GROUND` around the object up to `radius` blocks away.
- `chance` is rolled for every spot. `PATCHES` makes the moss grow in patches instead of single blocks.

## The whole file

Save this as `procedural/stumps/mossy-stump.json`.

```json
{
  "variants": 8,
  "seed": 1337,
  "materials": [
    {"role": "trunk", "block": "minecraft:oak_log"},
    {"role": "bark", "block": "minecraft:oak_wood"},
    {"role": "leaves", "block": "minecraft:oak_leaves"}
  ],
  "parts": [
    {
      "role": "trunk",
      "stem": {"length": [2, 5], "radius": [1.5, 3]},
      "children": [
        {
          "role": "bark",
          "branches": {
            "count": [4, 6],
            "along": {"from": 0, "to": 0},
            "azimuth": "EVEN",
            "part": {"stem": {"length": [4, 6], "radius": 0.8, "sway": 0.6}}
          }
        },
        {
          "role": "bark",
          "chance": 0.7,
          "offset": {"x": 1, "z": 1},
          "stem": {"length": [1, 3]},
          "children": [
            {
              "role": "leaves",
              "mode": "FILL",
              "blob": {"radius": [1.4, 2.2], "height": 1.4, "depth": 0.8, "roughness": 0.6}
            }
          ]
        }
      ]
    }
  ],
  "decorations": [
    {"block": "minecraft:moss_carpet", "on": ["trunk", "bark"], "at": "TOP", "chance": 0.4, "pattern": "PATCHES"},
    {"block": "minecraft:brown_mushroom", "on": ["trunk", "bark"], "at": "TOP", "chance": 0.12},
    {"block": "minecraft:fern", "at": "GROUND", "radius": 3, "chance": 0.15}
  ]
}
```

## Put it into a biome

A procedural object stands nowhere until a biome places it. Open the file of a biome in the `biomes/` folder and add this entry to its `objects` list. If the biome has no such list, add the whole block.

```json
{
  "objects": [
    {
      "place": ["procedural/stumps/mossy-stump"],
      "chance": 0.3,
      "density": 1
    }
  ]
}
```

The key is the path of the file without `.json`. About three of ten chunks of the biome get a stump, turned in any of four directions. [Place it in the world](/iris/procedural/09-place-in-the-world) covers slopes, water, caves and spacing.

## See it in the world

A studio world is a temporary world for trying out a pack. You need operator rights.

1. Open one for your pack, here `mypack`:

   ```none
   /iris studio open mypack seed=1337        # Bukkit
   /iris studio open mypack 1337             # Fabric, Forge, NeoForge
   ```

2. Look at a block of the ground and type `/iris object paste procedural/stumps/mossy-stump`. That puts the first variant there. `/iris object undo` takes it away again.
3. Change a number in the object and save the file. Iris reads the pack again and updates the studio world.
4. Paste again, or fly to land that was not there before. Chunks that already exist stay as they are.
5. `/iris studio close` deletes the world. Your pack stays.

## Make it your own

![Four changed stumps: a wide one, a tall broken trunk, a birch stump and one without a shoot but with more mushrooms](https://media.volmitsoftware.com/iris-assets/procedural/guide/01-own.webp)

| To get | Change |
|--------|--------|
| The stump of a giant | `radius` of the trunk to `[4, 5]`, `length` of the roots to `[7, 10]` |
| A trunk that broke off high up | `length` of the trunk to `[7, 11]`, `radius` to `[1, 1.5]` |
| Another kind of tree | The blocks in `materials`, such as `birch_log`, `birch_wood` and `birch_leaves` |
| An old, rotten stump | `chance` of the shoot to `0`, `chance` of the mushrooms to `0.5` |

## In Iris Studio

1. In the list on the left, click the plus beside **Objects**. Type a name and click **Create**. The object starts empty.
2. Click **Stem** among the kinds of parts. The pencil beside **Length** turns a number into a **Range**.
3. **Add child** hangs another part onto the selected one, and **Add part** starts a new one beside it. **Parts** lists them all.
4. The **Materials** tab has the roles, and **Decorations** at its end. The **Variants** tab has the number of variants and the seed.
5. The small pictures below the preview show the variants after every change.
6. **Place** above the preview puts the object into a biome.

[Procedural object editor](/iris/studio/55-object-designer) explains every button. If your pack is on a server, [pair Studio with it](/iris/studio/70-connect-server).

## Next

- [Make a Tree *Trunk, limbs, leaves and roots, step by step*](/iris/procedural/02-trees)
- [Make Rocks, Mushrooms and Logs *Four short procedural objects to copy and change*](/iris/procedural/03-rocks-and-plants)
- [Procedural Objects *Every part and every setting*](/iris/17-procedural-objects)
{.links-list}
