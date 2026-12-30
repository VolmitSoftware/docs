---
title: "Settings: Procedural objects"
description: "A recipe that grows trees, rocks and ruins in many versions"
published: true
date: 2026-12-30T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, procedural"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A recipe describes how to build an object from parts: a trunk, branches and leaves, or walls and a roof. Iris makes several versions of it, so that no two trees in a forest have to look alike. In Studio you find [recipes](/iris/studio/56-procedural) under **Pack → Recipes**, and trees under **Pack → Trees**.

Studio shows it in [Objects](/iris/studio/54-objects) and edits it in the [Settings](/iris/studio/41-edit-settings) tab. How it works in the world is on [Procedural objects](/iris/17-procedural-objects).

## Example {#example}

The file `procedural/birch.json`:

```json
{
  "variants": 12,
  "materials": [
    {"role": "wood", "block": "minecraft:birch_log"},
    {"role": "leaves", "block": "minecraft:birch_leaves"}
  ],
  "parts": [
    {
      "role": "wood",
      "stem": {"length": [6, 9], "radius": 0.5},
      "children": [
        {
          "role": "leaves",
          "at": 1,
          "mode": "FILL",
          "blob": {"radius": [2.5, 3.5]}
        }
      ]
    }
  ]
}
```

| Line | What it says |
|---|---|
| [`variants`](#variants) | Iris makes 12 different birches. |
| [`materials`](#materials) | The roles `wood` and `leaves` with their blocks. |
| [`parts`](#parts) | A trunk of 6 to 9 blocks with a round crown at its tip. |

## Settings {#settings}

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Materials**<br>`materials`{#materials} | Define each named role once. A root part with no role uses the first material. | List. Each entry: [material](/iris/studio/settings/procedural-parts#proceduralmaterial) | **Required** |
| **Parts**<br>`parts`{#parts} | The parts the object grows from, each starting at the object's base. | List. Each entry: [part](/iris/studio/settings/procedural-parts#proceduralpart) | **Required** |
| **Variants**<br>`variants`{#variants} | How many different variants to bake. More means more variety for a little memory. | Whole number, 1 to 64 | `6` |
| **Seed**<br>`seed`{#seed} | The seed every variant is baked from. The same seed and settings always bake the same variants. | Whole number | `1337` |
| **Params**<br>`params`{#params} | Named numbers parts share, rolled once per variant. | List. Each entry: [param](/iris/studio/settings/procedural-parts#proceduralparam) | Empty |
| **Themes**<br>`themes`{#themes} | Sets of materials, one of which is drawn per variant. | List. Each entry: [theme](/iris/studio/settings/procedural-parts#proceduraltheme) | Empty |
| **Warps**<br>`warps`{#warps} | Modifiers in the order they change the shape, before painting, wear and decoration. | List. Each entry: [change the shape of an object](/iris/studio/settings/procedural-parts#proceduralwarp) | Empty |
| **Wear**<br>`wear`{#wear} | How time has worn the object down. | [Wear](/iris/studio/settings/procedural-parts#proceduralwear) | Not set |
| **Decorations**<br>`decorations`{#decorations} | Blocks placed against the finished object, such as vines, moss or fruit. | List. Each entry: [decoration](/iris/studio/settings/procedural-parts#proceduraldecoration) | Empty |
| **Joined**<br>`joined`{#joined} | If true a block is added wherever two blocks of the object would meet only at an edge or corner, so thin leaning shapes have no gaps. Leaves, plants, chains and pointed dripstone stay as they are. A part can set its own. | `true` or `false` | `false` |
| **Leaf decay**<br>`leafDecay`{#leafDecay} | Whether leaves can decay as in Minecraft. Leaves near wood stay, and those more than 6 blocks away from it are set to last. When it is off, all leaves last. | `true` or `false` | `true` |
| **Waterlogged**<br>`waterlogged`{#waterlogged} | If true every block that can hold water is waterlogged, so coral stays alive. | `true` or `false` | `false` |
| **Sink**<br>`sink`{#sink} | Sinks the object into the ground by this fraction of its height. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |
| **Root role**<br>`rootRole`{#rootRole} | When set, ground the lowest layer of this material role on the terrain. | A name from `materials.role` | Not set |
| **Canopy role**<br>`canopyRole`{#canopyRole} | Role that yields to existing wood and structures during tree placement. | A name from `materials.role` | Not set |
| **Root extension**<br>`rootExtension`{#rootExtension} | Maximum number of blocks roots may extend downward to reach solid ground. | Whole number, 0 to 16 | `4` |
