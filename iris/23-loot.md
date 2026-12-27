---
title: "Loot"
description: "Iris documentation: Loot"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-09-19T00:00:00.000Z
---
Loot tables decide what appears inside generated chests, what custom mobs drop, and what a broken block gives up. Mobs and spawning are [23b - Entities & Spawners](/iris/23b-entities-spawners). Marker-driven spawns are [23c - Markers](/iris/23c-markers).

Iris Studio has an [editor for loot tables](/iris/studio/61-entities-loot). The settings list for [loot](/iris/studio/settings/loot) has every key with its default and its limits.

## Loot sources

Iris fills generated storage chests from loot tables assigned to the object placement, dimension, region, surface biome, and cave biome. Each source can add, replace, clear, or provide fallback tables.

Everything is deterministic from the world seed and the block position, so the same chest at the same coordinates always contains the same items.

Files live at `loot/<key>.json`. The key is the pack-relative path without `.json`, so `loot/tutorial/dungeon-cache.json` is referenced as `tutorial/dungeon-cache`.

| Holder | Field | Effect |
|--------|-------|--------|
| Dimension / region / biome | `loot` | Contributes tables to every container in that scope |
| Object placement | `loot` | Contributes one table to containers the object placed |
| Object placement | `vanillaLoot` | Same, but the table is a real Minecraft loot table |
| Object placement | `overrideGlobalLoot` | Discards the dimension/region/biome contribution for that placement |
| Entity | `loot` | Replaces the mob's vanilla drop table |
| Dimension / region / biome | `blockDrops` | Adds or replaces drops when a player breaks a matching block |

The bundled Overworld pack's dimension-level loot uses `FALLBACK`, so `global-clutter` only reaches chests that nothing else claimed.

## Walkthrough: put custom loot in a dungeon chest

The goal is a chest inside one placed object that rolls your table and ignores the pack's global tables. Prerequisites: a validating pack, an `.iob` object containing at least one chest, and a biome that places it.

**1. Write the table.** `loot/tutorial/dungeon-cache.json`:

```json
{
  "name": "Tutorial Dungeon Cache",
  "rarity": 1,
  "minPicked": 2,
  "maxPicked": 4,
  "maxTries": 24,
  "loot": [
    { "type": "iron_ingot", "rarity": 1, "minAmount": 2, "maxAmount": 6 },
    { "type": "bread", "rarity": 1, "minAmount": 1, "maxAmount": 4 },
    { "type": "diamond", "rarity": 6, "minAmount": 1, "maxAmount": 2 },
    {
      "type": "iron_sword",
      "rarity": 8,
      "minDurability": 0.4,
      "maxDurability": 0.9,
      "displayName": "&7Rusted Blade",
      "enchantments": [{ "enchantment": "sharpness", "minLevel": 1, "maxLevel": 2, "chance": 0.5 }]
    }
  ]
}
```

`maxTries` needs headroom over `maxPicked`, because a try that lands on a rare entry and fails is spent. With four entries and rare items at 1-in-6 and 1-in-8, 24 tries reliably reaches 2-4 picks.

**2. Bind it to the placement.** In the biome that places your object, on the `objects[]` entry:

```json
{
  "place": ["tutorial/dungeon"],
  "chance": 0.02,
  "overrideGlobalLoot": true,
  "loot": [
    { "name": "tutorial/dungeon-cache", "weight": 1 }
  ]
}
```

`overrideGlobalLoot: true` means chests inside this object use only this table. Drop it if you want the pack's dimension and region tables mixed in.

**3. Verify.** Open the table in [Iris Studio](/iris/studio/61-entities-loot#look-into-a-chest). Its page has a chest that Iris fills from the table, and **Roll** shows the next one. Each entry also says in how many chests it is: about 80% for the iron and the bread, 11% for the diamond and 8% for the sword. Then open the pack in a Studio world, find a placement, and open the chest. Iris spreads the 2-4 drawn stacks over more slots.

## Container loot selection

Generated storage chests use `STORAGE` entries. These include normal and trapped chests, barrels, shulker boxes, dispensers, droppers, hoppers, and all copper chest variants supported by the server. Enable `world.postLoadBlockUpdates` in `iris.json` to fill them. Objects placed directly in Studio fill their chests immediately.

If a loot roll or inventory write fails, the container keeps its previous contents. Generated containers remain pending so Iris can retry the update.

On Bukkit, plugins can use `LootGenerateEvent` to cancel a fill or edit its items before insertion. Iris dispatches the event on the container’s owning server or Folia region thread.

An object placement selects at most one table. Matching `exact` block-state filters take priority over material filters, followed by entries without filters. `weight` selects among matches at the same priority. Placement `loot` and `vanillaLoot` compete together. Each `vanillaLoot` roll uses the current Minecraft loot table, including changes applied by a datapack reload.

With `overrideGlobalLoot: true`, a selected placement table excludes the other sources. Otherwise, dimension, region, surface biome, and cave biome tables contribute in that order. `ADD` appends, `REPLACE` replaces, `CLEAR` removes, and `FALLBACK` contributes only when no table is selected.

Scope multipliers combine and scale the number of tables that apply, not item stack sizes. A factor of `0.5` drops half the tables on average, while `2` doubles them, up to 256 sources.

Each table makes up to `maxTries` attempts to reach a count between `minPicked` and `maxPicked`. Each entry has a 1-in-(`table rarity` × `entry rarity`) chance. Iris rolls it once per container, so an entry that fails cannot appear in that container, however many tries are left. Set `maxTries` above `maxPicked` to allow for unsuccessful attempts.

## Rerollable tables

Iris gives a container the name of its loot table. Minecraft rolls the items when a player first opens or breaks the container, as it does in its own structures. Plugins that refill containers or give every player their own loot recognize them by that name.

For loot that Iris rolls only once, set `rerollable` to `false` in the table:

```json
{
  "name": "Founder's Chest",
  "rerollable": false,
  "loot": [
    { "type": "minecraft:diamond", "minAmount": 2, "maxAmount": 4 }
  ]
}
```

Iris puts the items of such a table into the container when its chunk is loaded for the first time. On mod loaders it waits until a player first comes near. Containers that already have their loot do not change when you edit `rerollable`.

Iris adds the loot tables of all installed packs to Minecraft as `iris:<dimension>/<table>`. `/loot give @s loot iris:overworld/buildings/home` rolls one of them for you.

- A container can name one table. When several apply and at least one of them is rerollable, Iris uses the table of the object, or picks one if the object has none. It rolls all of them only when each has `rerollable` set to `false`.
- A container that already has a Minecraft loot table keeps it.
- An edited table reaches Minecraft when the server starts, and then counts for every container that nobody has opened.
- Minecraft cannot roll items of other plugins or entries with `itemFlags`, `attributes`, `dyeColor`, `leatherColor`, or `customNbt`. A container with such a table gets the items once, and so does one whose table is newer than the last start. The console names each of these tables once.
- On Bukkit, `LootGenerateEvent` arrives when the container is opened, or when Iris puts the items in.

## Loot tables (`IrisLootTable`)

Folder: `loot/`.

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `name` | string | `""` | Human label. Required, at least 2 characters. The lookup key is the file path, not this name |
| `rarity` | int >= 1 | `1` | Multiplied into every entry's rarity. Raise it to make a whole table rare without editing each entry. Leave at 1 and tune entries individually |
| `minPicked` | int 0..64 | `1` | Floor of the random target count. Set to 0 when a chest is allowed to come out empty |
| `maxPicked` | int 1..64 | `5` | Ceiling of the random target count. This is the most items one table can contribute |
| `maxTries` | int 1..256 | `10` | How many entry draws are allowed before the table gives up. Raise it when entries have high rarity, or the table will routinely undershoot `minPicked` |
| `rerollable` | boolean | `true` | Containers name the table, and Minecraft rolls the items when a player opens them. `false` makes Iris put the items in once. See [Rerollable tables](#rerollable-tables) |
| `loot` | `IrisLoot[]` | `[]` | The entries. An empty table contributes nothing and is not an error |

### Loot entry (`IrisLoot`, snippet type `loot`)

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `type` | string | `""` | Required. The item key, such as `minecraft:diamond_sword`. `diamond_sword` and `DIAMOND_SWORD` name the same item. Items from mods and other plugins need their namespace |
| `rarity` | int >= 1 | `1` | 1-in-N chance for this entry, multiplied by the table's rarity and rolled once per container. Use it to make one entry rare inside an otherwise common table |
| `minAmount` / `maxAmount` | int 1..64 | `1` / `1` | Inclusive stack-size range rolled per pick |
| `displayName` | string | null | Item name. `&` color codes are translated |
| `lore` | string[] | `[]` | Lore lines. Lines over 24 characters are word-wrapped into several lines |
| `minDurability` / `maxDurability` | 0..1 | `0` / `1` | Fraction of durability *remaining*, rolled per pick. `0`/`1` gives anything from nearly broken to pristine. Set both to 1 for undamaged gear |
| `customModel` | int | null | Custom model data, written into the item's model-data component as a float. For resource packs that key off model data |
| `unbreakable` | boolean | `false` | Marks the item unbreakable |
| `itemFlags` | string[] | `[]` | Bukkit `ItemFlag` names, for hiding enchantments or attributes in the tooltip. Case does not matter. An unknown name is skipped and logged once |
| `enchantments` | `IrisEnchantment[]` | `[]` | Each has its own level range and application chance |
| `attributes` | `IrisAttributeModifier[]` | `[]` | Attribute modifiers baked into the item. Their values and modifier identities follow the loot roll’s seeded randomness |
| `dyeColor` | string | null | The base colour of a shield, as a `DyeColor` name such as `LIGHT_BLUE`. Case does not matter. Other items ignore it, and an unknown colour is logged once |
| `leatherColor` | string | null | `#RRGGBB`, applied to leather armour |
| `customNbt` | object | null | Raw platform NBT merged into the item. Also carries the payload for namespaced third-party items |

In a Studio world on Bukkit, the gear and the drops of Iris entities have extra lore: the 1-in-N chance and, for drops, the source table. Containers and production worlds never get that lore.

### Loot reference (`IrisLootReference`, snippet type `loot-registry`)

The shape used by dimension, region, biome, and entity `loot` fields:

```json
{
  "loot": {
    "mode": "FALLBACK",
    "multiplier": 0.5,
    "tables": ["temperate/clutter", "temperate/food"]
  }
}
```

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `mode` | `IrisLootMode` | `ADD` | How this scope's tables combine with the scopes above it — see below |
| `tables` | string[] | `[]` | Loot table keys. A key that does not resolve is skipped |
| `multiplier` | double 0..16 | `1` | Scales how many tables end up in the final list for containers in this scope. Below 1 randomly drops tables, above 1 randomly duplicates them. Multiplied across every contributing scope |

| Mode | Behavior |
|------|-----------|
| `ADD` | Append these tables to whatever the outer scopes contributed. The default and the right choice most of the time |
| `REPLACE` | Wipe the list, then append these. Use on a biome that should ignore the dimension's global tables |
| `CLEAR` | Wipes every parent table and adds nothing, even if tables are listed here (the validator warns about dead entries). Use it to make an area drop no Iris loot |
| `FALLBACK` | Only contribute when nothing already claimed the container — no object `loot`, no object `vanillaLoot`, no native loot table on the block. This lets a pack provide a broad filler table without stepping on structure chests |

Entities read only `tables` from this object. Setting `mode` or `multiplier` on an entity's `loot` has no effect.

### Object loot

On `IrisObjectPlacement` (see [20 - Object Placement](/iris/20-object-placement)):

| Field | What it does |
|-------|--------------|
| `loot` | `IrisObjectLoot[]` — Iris tables offered to containers this placement created |
| `vanillaLoot` | `IrisObjectVanillaLoot[]` — Minecraft loot table keys offered the same way |
| `overrideGlobalLoot` | When a table was picked from this placement, stop there and skip dimension, region, and biome tables |

Both entry types share the same fields:

| Field | Default | What it does |
|-------|---------|--------------|
| `name` | required | The Iris loot table key, or for `vanillaLoot` a namespaced Minecraft loot table key such as `minecraft:chests/simple_dungeon` |
| `weight` | `1` | Relative odds inside its match bucket. Entries with weight 0 or below are ignored entirely |
| `filter` | `[]` | Blocks this entry applies to. Empty means every container the object placed |
| `exact` | `false` | Compare the whole block state instead of just the material. An exact match outranks a material match, which outranks an unfiltered entry |

One table is picked per container, not one per entry. The buckets decide which entries are eligible and `weight` decides between them.

## Custom block drops (`IrisBlockDrops`, snippet type `block-drops`)

Dimensions, regions, and biomes accept `blockDrops[]`. When a player breaks a block, matching providers from the biome run first. Unless a matching biome provider sets `skipParents`, matching region and then dimension providers are appended.

| Field | Default | What it does |
|-------|---------|--------------|
| `blocks` | `[]` | Required. Block types this rule reacts to |
| `exactBlocks` | `false` | False matches on material alone, so any barrel matches `minecraft:barrel`. True requires the full block state, so `minecraft:barrel[axis=x]` matches only that orientation |
| `drops` | `[]` | `IrisLoot[]`. Each entry rolls its own `rarity` independently — unlike loot tables there is no pick count or try budget, so every entry gets exactly one chance |
| `skipParents` | `false` | On a matching biome provider, stops region and dimension providers running for this break. Use it when a biome needs to fully own a block's drops |
| `replaceVanillaDrops` | `false` | If any matching provider sets this, vanilla drops are suppressed while Iris drops from every selected provider still fire |

```json
{
  "blocks": [{ "block": "minecraft:stone" }],
  "exactBlocks": false,
  "drops": [{ "type": "flint", "rarity": 4 }],
  "skipParents": false,
  "replaceVanillaDrops": false
}
```

This runs on Bukkit and on Fabric, Forge, and NeoForge. Rules use the saved biome, region, dimension, and pack definitions belonging to the broken block. On Bukkit, blocks break immediately while saved biome information loads; matching loot is delivered after that lookup completes. If saved information cannot be read, the normal block loot is preserved. Protection cancellations remain effective.

## Content unavailable on this Minecraft version

Items, enchantments, and potion effects added in a newer Minecraft do not exist on an older server. Iris checks each key against the live registry when the pack loads and removes only what cannot work. See [25 - Pack Management](/iris/25-pack-management) for the gate, the startup listing, and `/iris pack compat`.

| What is missing | Effect |
|-----------------|--------|
| An item on an `IrisLoot` entry | That loot entry is dropped. The rest of the table still rolls. A loot table with no entries left is excluded, and `loot.tables` references to it are dropped |
| An enchantment on a loot entry | The enchantment is dropped on its own. The item still generates, unenchanted by that entry |

## Add loot to a pack

1. Write `loot/<key>.json` tables. Give `maxTries` room above `maxPicked` if any entry is rare.
2. Reference them from `loot.tables` on a dimension, region, or biome, or from `loot[].name` on an object placement.
3. Confirm `world.postLoadBlockUpdates` is true in `iris.json` (see [03 - Configuration](/iris/03-configuration)).
4. Open the table in [Iris Studio](/iris/studio/61-entities-loot#look-into-a-chest) and check the chest and the share of each entry.

Related: [05 - Concepts & Pack Layout](/iris/05-concepts-pack-layout), [11 - Dimensions](/iris/11-dimensions), [12 - Regions](/iris/12-regions), [13 - Biomes](/iris/13-biomes), [19 - Objects](/iris/19-objects), [20 - Object Placement](/iris/20-object-placement), [03 - Configuration](/iris/03-configuration), [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough).
