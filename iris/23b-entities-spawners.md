---
title: "Entities & Spawners"
description: "Iris documentation: Entities & Spawners"
published: true
date: 2026-12-31T06:45:11.928Z
tags: "iris"
editor: markdown
dateCreated: 2026-09-19T00:00:00.000Z
---
Entities describe a mob and its gear. Spawners decide when and where those entities appear. Ambient effects are the sounds, particles and potions a biome applies to players standing in it. Loot tables are [23 - Loot](/iris/23-loot). Pinning a spawner to a block inside a placed object is [23c - Markers](/iris/23c-markers).

Iris Studio has an [editor for both](/iris/studio/61-entities-loot). The settings lists for [entities](/iris/studio/settings/entities) and [spawners](/iris/studio/settings/spawners) have every key with its default and its limits.

## Entities and spawners

A background loop ticks each Iris world roughly twice a second. If there is room, it picks a handful of loaded chunks whose entities are ticking and tries one spawn in each. Ambient spawning respects the world’s mob-spawning gamerule; initial chunk populations also respect that gamerule. An ongoing spawn attempt gathers every spawner the dimension, region, and surface biome list, throws out the ones whose time, weather, rate, or crowding gates fail, pools their entries, picks exactly one, and places one to a few mobs.

Vanilla natural spawning is a separate pipeline. It stays on via the biome `vanillaDerivative` unless you replace that table. Iris spawners do not turn it off, and nothing deduplicates between the two — a zombie spawner in your pack adds to whatever the server would have spawned anyway. Custom biome `spawns` merge with vanilla. See [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough).

Vanilla event spawners also run in every Iris world whose dimension `environment` is `NORMAL`. This includes worlds the server loads at startup, worlds created during play, Studio worlds, worlds on Folia, and dimensions on Fabric, Forge and NeoForge. These are wandering traders, phantoms, pillager patrols, village and swamp-hut cats, and zombie sieges. Each follows the world's own gamerules and Paper world settings, such as `entities.spawning.wandering-trader`, in the same way as the default overworld. A wandering trader never spawns where the biome carries the `minecraft:without_wandering_trader_spawns` tag. Custom biomes inherit their tags from `derivative`, so a biome derived from `minecraft:the_void` (the default) blocks traders.

| Path | Class | Role |
|------|-------|------|
| `entities/<key>.json` | `IrisEntity` | One mob: type, gear, flags, drops, passengers |
| `spawners/<key>.json` | `IrisSpawner` | The gates and rates that decide when entity keys appear |

Keys are the pack-relative path without `.json`. Dimensions, regions, and biomes list spawner keys in `entitySpawners`; ambient spawning needs `world.ambientEntitySpawningSystem` true.

The bundled Overworld pack uses native biome spawning for ordinary wildlife and hostile mobs. Each biome inherits its `vanillaDerivative` spawn table, or `derivative` when unset. Structures of the pack bring their own inhabitants. [Sulfur Galleries and Hollows](/iris/biomes/carving/sulfur) inherit the native sulfur-cave spawn table.

## Walkthrough: make a custom mob spawn in one biome

The goal is a geared zombie that appears at night in one biome and drops a custom item. Prerequisites: a validating pack, a land biome with load key `tutorial/meadow`, and `world.ambientEntitySpawningSystem: true` (the default).

**1. Drop table.** `loot/tutorial/zombie-drops.json`:

```json
{
  "name": "Tutorial Zombie Drops",
  "minPicked": 1,
  "maxPicked": 1,
  "maxTries": 4,
  "loot": [
    { "type": "iron_nugget", "rarity": 1, "minAmount": 1, "maxAmount": 3 }
  ]
}
```

**2. Entity.** `entities/tutorial/zombie.json`:

```json
{
  "type": "minecraft:zombie",
  "surface": "LAND",
  "customName": "&cMeadow Stalker",
  "helmet": { "type": "leather_helmet", "rarity": 3, "leatherColor": "#3B5323" },
  "loot": { "tables": ["tutorial/zombie-drops"] }
}
```

The entity's `loot` replaces the mob's vanilla drop table outright. Only `tables` is read here; `mode` and `multiplier` on an entity are ignored.

**3. Spawner.** `spawners/tutorial/night-zombies.json`:

```json
{
  "group": "NORMAL",
  "maxEntitiesPerChunk": 3,
  "timeBlock": { "startHour": 20, "endHour": 5 },
  "weather": "ANY",
  "allowedLightLevels": { "min": 0, "max": 7 },
  "maximumRate": { "amount": 4, "per": { "seconds": 30 } },
  "spawns": [
    { "entity": "tutorial/zombie", "rarity": 1, "minSpawns": 1, "maxSpawns": 2 }
  ]
}
```

`timeBlock` hours are clock hours where 6 is sunrise and 18 is sunset, so `20` to `5` is night wrapping past midnight. `maximumRate` of 4 per 30 seconds becomes one attempt every 7.5 seconds for this spawner across the whole world.

**4. Attach it.** In `biomes/tutorial/meadow.json`, add the spawner key. This is a field excerpt, not a new file:

```json
{
  "entitySpawners": ["tutorial/night-zombies"]
}
```

**5. Preview.** Validate the pack, open Studio, focus `tutorial/meadow`, and set night. Stand somewhere with light below 8. Named zombies spawn and drop iron nuggets when killed. On Bukkit, `/iris studio spawn tutorial/zombie` also spawns the entity directly.

## Entities (`IrisEntity`)

Folder: `entities/`. A minimal entity is one field:

```json
{ "type": "ZOMBIE" }
```

Use `tutorial/zombie` to reference `entities/tutorial/zombie.json`.

For a MythicMobs entity, keep the required base type explicit and route the custom key through the provider:

```json
{
  "type": "unknown",
  "specialType": "mythicmobs:JumpingSpider"
}
```

The `mythicmobs` namespace selects Iris's MythicMobs provider, and `JumpingSpider` must be an existing MythicMobs mob key. By default the provider-created entity is returned untouched; set `applySettingsToCustomMobAnyways` to `true` only when Iris should also apply the remaining entity fields.

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `type` | string | null | Required. The entity type key (`minecraft:zombie`, `alexsmobs:grizzly_bear`, or a bare name). Set it to `unknown` and fill `specialType` when the mob comes from a plugin instead |
| `specialType` | string | `""` | `PluginName:MobName`, spawned through the external-data service. Mythic Mobs and similar providers plug in here |
| `applySettingsToCustomMobAnyways` | boolean | `false` | By default Iris hands a `specialType` mob straight back to its provider untouched. Turn this on to layer Iris gear, names, and flags on top |
| `reason` | string | null | The `SpawnReason` reported to other plugins. Unset or unrecognised becomes `NATURAL`. Change it when another plugin gates on spawn reason |
| `customName` | string | `""` | Name tag, with `&` color codes |
| `customNameVisible` | boolean | `false` | Show the name without looking at the mob |
| `aware` | boolean | `true` | Whether the mob reacts to the world. Off makes a decorative mob that stands still but still animates |
| `ai` | boolean | `true` | Whether the mob has AI goals at all. Off is a harder freeze than `aware: false` |
| `glowing` | boolean | `false` | Outline visible through blocks |
| `gravity` | boolean | `true` | Off leaves the mob floating where it spawned |
| `invulnerable` | boolean | `false` | Only creative-mode players can damage it |
| `fireproof` | boolean | `false` | Fire, lava and magma blocks do not hurt it |
| `silent` | boolean | `false` | Suppresses the mob's sounds |
| `pickupItems` | boolean | `false` | Whether it can pick up dropped gear |
| `removable` | boolean | `true` | Allows native distance despawning. Set false for a permanent set-piece mob; `keepEntity` and `world.forcePersistEntities` also prevent distance despawning |
| `keepEntity` | boolean | `false` | Forces persistence. Also forced globally by `world.forcePersistEntities` |
| `baby` | boolean | `false` | Spawns the baby variant for ageable types |
| `color` | string | null | The color of a cushion, sheep or shulker, or of the collar of a tamed wolf or cat: one of the 16 dye colors such as `LIGHT_BLUE`. `SURFACE` takes the color of the block it stands on, so a cushion on red carpet is red. Without a color, or on a block that has none, it comes as the game makes it |
| `helmet` / `chestplate` / `leggings` / `boots` / `mainHand` / `offHand` | `IrisLoot` | null | One equipment slot each, built like a loot entry. The entry's own `rarity` is a 1-in-N roll for whether the slot gets filled at all. That is how you get "one in five wears a helmet" |
| `passengers` | `IrisEntity[]` | `[]` | Riders, spawned and mounted after the host. Nests, so a rider can carry a rider |
| `attributes` | `IrisAttributeModifier[]` | `[]` | Attribute modifiers applied to the mob. Generated inhabitants derive authored modifier rolls and identities from their spawn seed |
| `loot` | `IrisLootReference` | empty | Drop tables. Replaces the mob's vanilla drops. Only `tables` is read |
| `leashHolder` | `IrisEntity` | null | Spawns a second entity and leashes this one to it. No effect on ender dragons, withers, players, or bats |
| `spawnEffect` | `IrisEffect` | null | A one-shot effect fired at the spawn position |
| `spawnEffectRiseOutOfGround` | boolean | `false` | Spawns the mob five blocks lower when a player is nearby and walks it up out of the ground with block-crack particles. The mob is invulnerable and AI-less for up to five seconds while rising |
| `pandaMainGene` / `pandaHiddenGene` | string | null | Panda genes. Unrecognised names fall back to `NORMAL` |
| `surface` | `IrisSurface` | `LAND` | Required terrain: land checks the support block, fluids check the occupied body volume. Marker-driven land spawns skip the surface check |
| `rawCommands` | `IrisCommand[]` | `[]` | Console commands run after the mob spawns |

`IrisSurface` values apply to the supporting block for land entities and the occupied blocks for fluid entities:

| Value | Matches |
|-------|---------|
| `LAND` | Any solid block |
| `ANIMAL` | Grass block, dirt, dirt path, coarse dirt, rooted dirt, podzol, mycelium, or snow block. Narrower than `LAND` on purpose, for passive mobs |
| `WATER` | Water, seagrass, kelp, or any waterlogged block |
| `OVERWORLD` | Any solid block or any water block — use it when a spawner should work on shore and in shallows |
| `LAVA` | Lava |

### Entity drops in practice

Both platforms replace the mob's vanilla drop table rather than adding to it. The tables are rolled at the mob **spawn** coordinates. Because entry rarity is position-derived, every mob spawned on the same block rolls identical drops. Vary `minAmount`/`maxAmount` if you want visible variation from a single-entry table.

On Bukkit a synthetic loot table is bound to the mob. On modded the mob carries an `iris_loot|…` tag and Iris emits the items on death instead of the base table, and chest-carrying vehicles are filled directly at spawn. Any entity type that exposes no lootable path logs one warning per type and is skipped.

### Entity commands (`IrisCommand`, snippet type `command`)

`rawCommands` runs console commands after a mob spawns. The same object is used by ambient effect command registries.

| Field | Default | What it does |
|-------|---------|--------------|
| `commands` | `[]` | Required. Command strings. A leading `/` is stripped, and `{x}`, `{y}`, `{z}` are replaced with the spawn block coordinates |
| `delay` | `0` | Server ticks before the first run. Negative values clamp to zero |
| `repeat` | `false` | Repeat forever after the first run. There is no cancel handle. Repeats do not survive a restart |
| `repeatDelay` | `100` | Server ticks between repeats. Values below 1 clamp to 1 |
| `timeBlock` | any time | World-time window the command is allowed in |
| `weather` | `ANY` | Required weather: `NONE`, `DOWNFALL`, `DOWNFALL_WITH_THUNDER`, or `ANY` |

`timeBlock` and `weather` are evaluated once, when the command object first runs. A repeating command keeps repeating after its window closes.

## Ambient effects (`IrisEffect`, snippet type `effect`)

Biomes and regions accept `effects[]`. Each entry runs at most once per `interval` milliseconds and has a 1-in-`chance` shot at firing. A single entry can apply a potion, play a sound, emit particles, and run commands. The whole system is gated by `world.effectSystem` in `iris.json`. An effect whose biome no longer exists in the running pack is skipped rather than substituted.

| Field | Default / range | What it does |
|-------|-----------------|--------------|
| `interval` | `150` ms, >= 0 | Minimum gap between attempts. Raise it for anything expensive or loud |
| `chance` | `50`, >= 1 | One attempt in this many actually fires. Combined with `interval` this is your real frequency |
| `potionEffect` | `""` | Potion effect registry key. An unknown key falls back to `LUCK` and logs a warning |
| `potionStrength` | `-1` (-1..1024) | Amplifier. `-1` disables potion application entirely, which is the default |
| `potionTicksMin` / `potionTicksMax` | `75` / `155` | Random potion duration in ticks |
| `sound` | null | Sound registry key |
| `soundCategory` | `master` | Client volume slider that controls the sound: `master`, `music`, `record`, `weather`, `block`, `hostile`, `neutral`, `player`, `ambient`, `voice` or `ui`, case-insensitive. `ui` does not exist on Minecraft 1.20.1 or 1.21.1. An unknown category logs a warning and the effect plays no sound |
| `soundDistance` | `12` (0..512) | How far from the player the sound origin can be offset. Larger values make the source feel distant and directionless |
| `minPitch` / `maxPitch` | `0.5` / `1.5` (0.01..1.99) | Random pitch range |
| `volume` | `1.5` (0.001..512) | Sound volume |
| `particleEffect` | null | Particle registry key. Modded supports particle types that need no extra particle data |
| `particleOffset` | `0` (-32..32) | Random vertical offset from the sampled surface |
| `particleCount` | `0` (0..512) | Particle count. Zero is meaningful: on Bukkit it makes the alt XYZ values behave as velocity instead of spread |
| `particleDistance` | `20` (0..64) | How far ahead of the player particles are sampled |
| `particleDistanceWidth` | `24` (0..128) | Sampling radius left and right of the player |
| `particleAway` | `5` (0..16) | Minimum forward offset, so particles do not spawn in the player's face |
| `particleAltX` / `particleAltY` / `particleAltZ` | `0` (-8..8) | Spread, or velocity when `particleCount` is 0 |
| `randomAltX` / `randomAltY` / `randomAltZ` | `true` / `false` / `true` | Randomize each alt component between its negative and positive value. Y defaults off so vertical drift stays deliberate |
| `extra` | `0` | Particle-specific extra value, meaningful only for some particle types |
| `commandRegistry` | null | Commands to cast alongside the effect |

`IrisCommandRegistry` (snippet type `command-registry`):

| Field | Default | What it does |
|-------|---------|--------------|
| `rawCommands` | `[]` | `IrisCommand[]` to run |
| `commandOffsetX` / `commandOffsetY` / `commandOffsetZ` | `0` (-8..8) | Offsets from the player for the `{x} {y} {z}` substitutions |
| `commandRandomAltX` / `commandRandomAltY` / `commandRandomAltZ` | `true` / `false` / `true` | Randomize each coordinate within its signed offset |
| `commandAllRandomLocations` | `true` | Re-roll the coordinate for each command object. Set false to fire every command at one shared point |

```json
{
  "particleEffect": "minecraft:ash",
  "particleCount": 8,
  "sound": "minecraft:ambient.cave",
  "soundCategory": "ambient",
  "interval": 1000,
  "chance": 8,
  "commandRegistry": {
    "commandOffsetX": 4,
    "commandOffsetZ": 4,
    "rawCommands": [{ "commands": ["particle minecraft:smoke {x} {y} {z}"] }]
  }
}
```

## Spawners (`IrisSpawner`)

Folder: `spawners/`.

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `spawns` | `IrisEntitySpawn[]` | `[]` | The ongoing spawn pool. Every entry competes with entries from every other eligible spawner in the same chunk |
| `initialSpawns` | `IrisEntitySpawn[]` | `[]` | A separate pool used once when the chunk is ready for its initial population. Choices, positions, and authored equipment use the world seed and spawn location |
| `maxEntitiesPerChunk` | int | `1` | The most living mobs of the selected entity’s native spawn category in one chunk. Monsters, creatures, ambient mobs, and aquatic categories have separate counts; players are excluded. Ongoing spawns fill up what is left of it, at markers too. Entries without a known native mob category use the combined count. An initial ambient batch uses the whole number no matter what already stands there, and the first inhabitants of a marker ignore it |
| `timeBlock` | `IrisTimeBlock` | any time | World-time window for ongoing spawns. Clock hours, 6 = sunrise, 18 = sunset |
| `weather` | `IrisWeather` | `ANY` | Weather required for ongoing spawns: `NONE`, `DOWNFALL`, `DOWNFALL_WITH_THUNDER`, or `ANY` |
| `maximumRate` | `IrisRate` | infinite | World-wide throttle for ongoing spawns. Stamped only when an ongoing spawn succeeds |
| `maximumRatePerChunk` | `IrisRate` | infinite | Same throttle, tracked per chunk. Use it to stop one chunk hogging a generous global rate |
| `allowedLightLevels` | `IrisRange` | `0`..`15` | Inclusive light range for ongoing spawns. Skipped for initial populations or when left at the full range. Measured as the combined maximum of sky and block light |
| `group` | `IrisSpawnGroup` | `NORMAL` | Where in the column mobs are placed, and which biomes accept this spawner at dimension scope |

`IrisSpawnGroup`:

| Value | Position chosen | Biome check (dimension scope only) |
|-------|-----------------|------------------------------------|
| `NORMAL` | Random x/z in the chunk, one block above the fluid-inclusive surface | Land biomes only |
| `CAVE` | A live underground dry, water or lava candidate with the support and body clearance required by the entity | Accepted in every biome type |
| `UNDERWATER` | Random x/z, random Y between the solid top and the water surface | Sea biomes only |
| `BEACH` | Same water-column position as `UNDERWATER` | Shore biomes only |

The category check only applies to spawners listed on a **dimension**. Region and biome `entitySpawners` bypass that category filter. For `CAVE` attempts, Iris first chooses an actual underground candidate, then combines dimension, region and the biome owning that XYZ position. Put underground-specific spawners on cave or authored feature biomes; the overlying surface biome does not contribute its cave pool.

Dry cave spawns accept ordinary air and cave air. Aquatic and lava entities require the matching actual fluid throughout their occupied body. Every candidate must meet the entity’s surface requirement, body clearance, light range and remaining category capacity. Existing generated locations use their retained biome definitions. Complete feature-biome examples are in [Authored Subterrain Features](/iris/15b-subterrain-features).

`IrisRate` (snippet type `rate`):

| Field | Default | What it does |
|-------|---------|--------------|
| `amount` | `0` | How many firings the duration allows. The effective cooldown is `per` divided by `amount` (or by 1 when `amount` is 0) |
| `per` | empty | The window. **An empty `per` means unlimited** — that is what makes a rate infinite, not `amount` |

`IrisDuration` (snippet type `duration`) sums every field you fill in:

| Field | Real time per unit |
|-------|--------------------|
| `milliseconds` | 1 ms |
| `minecraftTicks` | 50 ms |
| `seconds` / `minutes` / `hours` / `days` | Real-world units |
| `minecraftHours` | 50 s |
| `minecraftDays` | 20 min |
| `minecraftWeeks` | 2 h 20 min (7 Minecraft days) |
| `minecraftLunarCycles` | 2 h 40 min (8 Minecraft days) |

`IrisTimeBlock` (snippet type `time-block`): `startHour` and `endHour` in 24-hour clock time, where the world's tick 0 reads as hour 6. Setting both to the same value means any time. Setting both to `-1` means never. A `startHour` greater than `endHour` wraps past midnight.

### Entity spawn entry (`IrisEntitySpawn`, snippet type `entity-spawn`)

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `entity` | string | `""` | Required. The entity key |
| `rarity` | int >= 1 | `1` | Inverse weight. All eligible entries from all eligible spawners go into one pool. Each entry gets `totalRarity / rarity` slots. Low numbers are common, high numbers are rare. Exactly one entry wins per chunk attempt |
| `minSpawns` / `maxSpawns` | int >= 1 | `1` / `1` | Inclusive range of placement attempts once this entry wins. Each attempt can still fail a surface or clearance check, and ongoing attempts also check light, so this is a ceiling not a guarantee |

Rarity is applied exactly once, as pool weighting, on both platforms.

Example spawner, `spawners/tutorial/night-patrol.json`:

Use `tutorial/zombie` from the walkthrough. Create `entities/tutorial/skeleton.json` with `{"type":"minecraft:skeleton"}` and `entities/tutorial/enderman.json` with `{"type":"minecraft:enderman"}`.

```json
{
  "group": "NORMAL",
  "maximumRate": { "amount": 2, "per": { "seconds": 30 } },
  "maximumRatePerChunk": { "amount": 1, "per": { "seconds": 60 } },
  "timeBlock": { "startHour": 20, "endHour": 3 },
  "maxEntitiesPerChunk": 2,
  "weather": "ANY",
  "allowedLightLevels": { "min": 0, "max": 0 },
  "spawns": [
    { "entity": "tutorial/zombie", "rarity": 5, "maxSpawns": 2, "minSpawns": 1 },
    { "entity": "tutorial/skeleton", "rarity": 30, "maxSpawns": 2, "minSpawns": 1 },
    { "entity": "tutorial/enderman", "rarity": 60, "maxSpawns": 1, "minSpawns": 1 }
  ]
}
```

Attach it on a dimension, region, or biome:

```json
{
  "entitySpawners": ["tutorial/night-patrol"]
}
```

### Enabling spawning

Enable `world.ambientEntitySpawningSystem` for ambient spawns. Studio also requires `studio.entitySpawning`. Pregeneration and world maintenance pause spawning in that world.

Initial ambient populations require `world.ambientEntitySpawningSystem`; initial marker populations require `world.markerEntitySpawningSystem`. Both respect the mob-spawning gamerule and Studio’s entity-spawning setting. A chunk that was skipped, because spawning was off or because no player was near, gets its inhabitants the next time a player is close and spawning is on.

Use `initialSpawns` for generated inhabitants. Initial populations ignore time, weather, light, existing mobs, and ongoing-spawn cooldowns; they still require suitable placement and obey the initial ambient batch limit. Initial spawning does not consume an ongoing cooldown. Later `spawns` use the current world conditions.

## Content unavailable on this Minecraft version

Entity types and potion effects added in a newer Minecraft do not exist on an older server. Iris checks each key against the live registry when the pack loads and removes only what cannot work. See [25 - Pack Management](/iris/25-pack-management) for the gate, the startup listing, and `/iris pack compat`.

| What is missing | Effect |
|-----------------|--------|
| `type` on an `IrisEntity` | The entity is excluded and never spawns. Every `IrisEntitySpawn` naming it is dropped, and a spawner left with no `spawns` and no `initialSpawns` is excluded in turn. `entitySpawners` lists and object markers naming the excluded spawner skip it at runtime |
| An entity in a biome `customDerivitives` spawn | The spawn entry is dropped **before** the custom-biome datapack JSON is written, so the generated datapack stays loadable and the custom biome keeps generating |
| A potion effect in an `IrisEffect` | That effect is dropped. The rest of the biome or region ambience keeps running |

Dropping is silent at runtime. The complete list is printed once at startup and available from `/iris pack compat`. A spawner pointing at an entity file that does not exist in the pack is still a blocking validation error — that is an authoring mistake, not a version gap.

## Runtime settings that gate these systems

From `iris.json` under `world` (see [03 - Configuration](/iris/03-configuration)):

| Key | Default | Effect |
|-----|---------|--------|
| `ambientEntitySpawningSystem` | `true` | Dimension, region, and biome `entitySpawners` |
| `markerEntitySpawningSystem` | `true` | Marker-driven ongoing and initial spawners |
| `effectSystem` | `true` | Biome and region `effects[]` |
| `targetSpawnEntitiesPerChunk` | `0.95` | Living entity saturation limit per loaded chunk |
| `asyncTickIntervalMS` | `700` | How often the spawn loop runs per world |
| `forcePersistEntities` | `false` | Prevents distance despawning of Iris-spawned mobs regardless of `removable`. Ordinary mobs are still saved with their chunks when this is false |

With `forcePersistEntities` set to `false`, entities with `removable: true` use native despawning. Changing the setting affects newly spawned mobs and does not rewrite existing entities. Each species keeps its native despawning rules; animals such as frogs normally remain in the world.

## Add entity spawns to a pack

1. Write `entities/<key>.json` with at least `type`. Set `surface` to match where the mob belongs.
2. Write `spawners/<key>.json`. Raise `maxEntitiesPerChunk` above the default of 1 unless you want one mob per chunk.
3. Add spawner keys to `entitySpawners` on a dimension, region, or biome, or attach them through [markers](/iris/23c-markers) on an object placement.
4. Validate the pack: the spawner-to-entity edge is a blocking check, so a typo is caught before you load a world.
5. Open Studio and confirm in-world.

Related: [11 - Dimensions](/iris/11-dimensions), [12 - Regions](/iris/12-regions), [13 - Biomes](/iris/13-biomes), [03 - Configuration](/iris/03-configuration), [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough).
