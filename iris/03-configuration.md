---
title: "Configuration"
description: "Iris documentation: Configuration"
published: true
date: 2026-12-29T21:48:47.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Edit `iris.json` in your platform's data folder to configure Iris. Run `/iris reload` or save the file and wait for automatic hotload. Settings marked **Restart** take effect after a server restart.

## File locations

| Platform | Shared settings | Packs root | Platform-only config |
|----------|-----------------|------------|----------------------|
| Paper / Purpur / Leaf / Folia / Canvas / Spigot | `plugins/Iris/iris.json` | `plugins/Iris/packs/` | none |
| Fabric / Forge / NeoForge | `<configDir>/iris/iris.json` | `<configDir>/irisworldgen/packs/` | `<configDir>/irisworldgen/modded.json` |

`<configDir>` is the loader's `config/` directory. On mod loaders, install packs under `irisworldgen/packs/`; the separate `iris/packs/` directory is unused. See [01 - Installation & Platforms](/iris/01-installation-platforms).

## Changing settings

Back up `iris.json`, edit the existing fields, and save valid JSON. For example, to change the server language, set `general.language` to `"de_DE"` in the existing `general` object:

```json
{
  "general": {
    "language": "de_DE",
    "metrics": true
  }
}
```

This example shows where the fields belong; keep the other settings in your file. Run `/iris reload`, then `/iris help` to check the language. Personal language choices are separate; see [08 - Localization](/iris/08-localization).

| Action | Result |
|--------|--------|
| First boot | Creates `iris.json` with defaults if it is missing |
| Startup | Loads the file. Invalid JSON leaves the file untouched and uses defaults for that boot |
| Successful startup or `/iris reload` | Adds missing defaults and rewrites the complete file. Custom formatting is replaced |
| `/iris reload` | Reloads settings and the locale. On mod loaders, also regenerates the datapack. Does not reload packs or restart services |
| Automatic hotload | Applies saved settings without rewriting the file. Files over 2 MiB are rejected |
| Invalid edit while running | Keeps the current settings. Correct the file and save again |
| File deleted while running | Keeps current settings without recreating the file |
| Debug command | `/iris debug toggle` on Bukkit or `/iris debug` on mod loaders changes debug mode and saves the settings |

## Storage durability

Iris writes generation-history and saved-biome records immediately and forces them to storage in the background within about two seconds. It also forces every pending record when the world saves, when the server shuts down, when a pregeneration job finishes, and before a pack update is activated. A crash of the server process loses no records. An operating-system crash or power loss can lose the records written in the last two seconds. The JVM option `-Diris.durability=relaxed` disables forced writes entirely and relies on operating-system buffering. It preserves the record formats, but a crash or power loss can lose recent writes. Remove the option to restore the default policy.

## GPU acceleration

On 64-bit Java 25, Iris detects GPU support automatically. Place `--enable-native-access=ALL-UNNAMED` before `-jar` to allow access to native libraries. On Apple Silicon with ARM64 Java, Iris uses Metal for volumetric terrain, block surface checks, eligible simplex tunnels and caverns, and river searches. Windows and Linux use OpenCL, with double precision required for volumetric terrain. All three systems can use OpenCL for water calculations. The log names the device when Iris first uses it for surface checks and reports when terrain interpolation or Metal cave carving starts.

| Calculation | GPU work | CPU work |
|---|---|---|
| [Volumetric terrain](/iris/47-volumetric-terrain) | Interpolates dense groups of terrain columns, including blends between biomes, and identifies solid blocks and fissures | Samples the pack’s density and crack settings, evaluates custom expressions and checks uncertain columns |
| Matching End profiles | Also samples 3D noise for recognized terrain expressions | Evaluates precision-sensitive expressions and handles profile boundaries |
| Biome boundaries on Bukkit 26.4 | Metal on Apple Silicon and OpenCL on Windows and Linux select the nearest biome sample for blocks where several biomes meet | Resolves ties and fills areas with a single biome |
| Block surfaces | Finds exposed decorations that may need support checks | Checks support, handles spikes and removes unsupported decorations |
| Drainage | Finds downhill neighbors on large elevation grids | Resolves ties and uncertain slopes |
| River channels | Metal on Apple Silicon and OpenCL on Windows and Linux find candidates for the nearest wet segment of each river around a change in water level | Checks the selected segments, resolves uncertain distances and sets the water levels |
| River banks | Metal on Apple Silicon and OpenCL on Windows and Linux find nearby candidates for each bank, valley and water edge. Metal can search several chunks together while the CPU samples the terrain. OpenCL can also rule out distant segments around ponds | Measures exact distances and chooses the river, bank and water level |
| Pond shorelines | Samples noise on devices with double precision | Samples the same noise on other devices |
| Cave density | On Windows and Linux, double-precision OpenCL evaluates groups of 3D cave density and warp samples built from signed simplex noise | Checks the first group for each supported noise graph, evaluates unsupported styles and applies the carving rules |
| Simplex caverns | Metal and OpenCL identify open and solid blocks in rooms with fixed coverage and supported simplex noise | Checks uncertain cells and applies pillars, terraces, water and depth limits |
| Simplex tunnels | Metal and double-precision OpenCL calculate which blocks to carve. Single-precision OpenCL identifies cells that must stay solid | Handles unsupported noise styles, uncertain cells and local restrictions such as water, depth and biome boundaries |

Iris uses the CPU while the driver starts, when the GPU is busy, when a batch is too small or when a device check fails. If a water, surface or terrain interpolation task repeatedly takes too long, Iris runs that task on the CPU for ten seconds before trying the GPU again. Java 21 runs these calculations on the CPU. Both paths use the same pack and world files.

| JVM property | Default | Takes effect | Use |
|---|---|---|---|
| `iris.gpu` | `auto` | **Restart** | Add `-Diris.gpu=off` before `-jar` to disable Metal and OpenCL calculations. The existing `-Dvolmlib.gpu=off` and `-Dvolmlib.native=off` switches also disable them. |

## Native Billow noise

Native Billow noise is enabled by default when your Iris artifact contains a compatible native library. On Java 25, add this JVM option before `-jar` to permit native access:

```none
--enable-native-access=ALL-UNNAMED
```

Only two-dimensional Billow fields with 8 or 9 octaves and coordinates from −30,000,000 through 30,000,000 use this backend. Their results preserve the Java implementation's raw floating-point bits. Other fields continue to use Java. Generation throughput depends on the pack and workload; enabling this option does not guarantee faster world generation.

| JVM property | Default | Takes effect | Use |
|---|---|---|---|
| `volmlib.noise.nativeBillow` | `true` | **Restart** | Selects the available native Billow backend; set `false` to use Java |
| `volmlib.noise.nativeBillowLibrary` | Unset | **Restart** | Optional absolute path to a compatible native Billow library instead of the bundled library |
| `volmlib.noise.nativeBillowDiagnostics` | `false` | **Restart** | Enables the native sample counter exposed by the shared noise API |

The backend uses Java when the library is absent, the platform is unsupported, native access is disabled, or its startup comparison fails. Set `-Dvolmlib.noise.nativeBillow=false` to select Java on the next startup. `/iris reload`, pack hotload, and live system-property changes do not load or replace the native library. Named-module deployments must enable native access for the module containing VolmLib instead of `ALL-UNNAMED`.

See [Workspace builds](/volmlib/api/building) for native artifact requirements and [Noise and procedural streams](/volmlib/api/noise) for backend diagnostics.

## Settings groups

Missing groups use their defaults.

| Field | Covers |
|-------|--------|
| `general` | Language, logging, colors and pack validation |
| `world` | Entity spawning, effects and pregeneration cache |
| `autoConfiguration` | Bukkit server timeout settings |
| `generator` | World creation defaults and generation transitions |
| `studio` | Studio worlds |
| `editor` | Pairing with Iris Studio |
| `performance` | Caches, memory and background maintenance |
| `pregen` | Pregeneration scheduling, limits and timeouts |
| `treeFeller` | Survival tree felling |
| `betterBoats` | Boats that climb ledges and streams, and jump |

## `general`

| Key | Default | Takes effect | Use |
|-----|---------|--------------|-----|
| `language` | `"en_US"` | Live | Server language. Non-English catalogs download when selected |
| `metrics` | `true` | **Restart** | **Bukkit only.** Enables bStats reporting |
| `updateNotifications` | `true` | Live | **Bukkit only.** Checks Iris's stable GitHub releases for shared update notices and `/volmit plugins updates`. See [Update notifications](/volmlib/api/github-releases) |
| `commandSounds` | `true` | Live | **Bukkit only.** Plays sounds for command completion and results, including quiet chimes during Studio loading and a distinct success or failure cue |
| `debug` | `false` | Live | Enables detailed console logging, Studio update wait and phase durations, and chunk error dumps under `debug/chunk-errors/`. Leave off during normal operation |
| `dumpMantleOnError` | `false` | Live | Saves a region dump under `dump/` when stored generation data cannot be read correctly |
| `disableNMS` | `false` | **Restart** | **Bukkit only.** Disables native server integration and prevents Iris world creation. Leave false for normal use |
| `eagerRuntimeInjection` | `false` | **Restart** | **Bukkit only.** Prepares and checks native server integration during startup instead of when the first Iris world loads |
| `splashLogoStartup` | `true` | **Restart** | Shows the Iris logo and version at startup |
| `useConsoleCustomColors` | `true` | Live | Enables gradient and hex colors in console messages |
| `useCustomColorsIngame` | `true` | Live | Enables gradient and hex colors in player messages |
| `progressBossBar` | `true` | Live | Shows the boss bar of pregeneration on every platform. On Bukkit also those of chunk regeneration, Studio opens, searches and downloads. The search bar clears when a search finishes, fails or is cancelled. Ordinary world creation uses an action bar |
| `adjustVanillaHeight` | `false` | **Restart** | **Bukkit only.** Applies Iris height to the vanilla Overworld, Nether and End dimension types when generating the datapack |
| `strictContentKeys` | `false` | Live | Rejects packs with unresolved content keys or invalid block-state properties. Useful while authoring. The JVM property `-Diris.strictContent=true` or `false` overrides this setting |
| `spinh` | `-20` | Live | Hue adjustment for animated Iris text |
| `spins` | `7` | Live | Saturation adjustment for animated Iris text |
| `spinb` | `8` | Live | Brightness adjustment for animated Iris text |

`strictContentKeys` does not change how Iris handles content unavailable on your Minecraft version. Use `/iris pack compat` to review version compatibility; see [25 - Pack Management](/iris/25-pack-management).

## `world`

These settings control Iris spawning and effects. Vanilla spawning has its own server settings.

| Key | Default | Takes effect | Use |
|-----|---------|--------------|-----|
| `postLoadBlockUpdates` | `true` | Live | Updates blocks near players after generation so placed objects settle and receive waterlogging updates |
| `forcePersistEntities` | `false` | Live, new spawns | Prevents distance despawning of Iris-spawned mobs when enabled. Normal chunk saving is independent of this setting |
| `ambientEntitySpawningSystem` | `true` | Live | Enables biome and region ambient spawn lists |
| `asyncTickIntervalMS` | `700` | Live, next tick | Milliseconds between Iris spawning, effects and cleanup passes |
| `targetSpawnEntitiesPerChunk` | `0.95` | Live | Stops Iris spawning when entities per loaded chunk exceed this value |
| `markerEntitySpawningSystem` | `true` | Live | Enables mobs placed at pack-defined feature markers |
| `effectSystem` | `true` | Live | Applies biome and region potion effects, particles and sounds to players |
| `globalPregenCache` | `false` | Following world-init or chunk-load event | **Bukkit only.** Saves generated-chunk records so pregeneration can skip completed chunks across restarts |

## `autoConfiguration`

These settings apply only to Bukkit servers. Iris saves changes at startup to the configuration files selected by the server launch options. Restart the server to apply the saved values. Before changing a timeout, Iris saves its original value in `plugins/Iris/server-timeouts.json`.

To manage the timeouts yourself, set the corresponding options to `false` and restart once with Iris installed. Iris restores the recorded values in the server configuration files; the following restart applies them. Values you changed after Iris's adjustment stay as you set them. Keep `server-timeouts.json` until restoration finishes; if no original value is recorded, set your intended timeout in the server configuration yourself.

| Key | Default | Takes effect | Use |
|-----|---------|--------------|-----|
| `configureSpigotTimeoutTime` | `true` | **Restart** | Raises the server watchdog timeout to at least `300` seconds. On Spigot and on Paper 26.3 and older this is `settings.timeout-time` in the Spigot configuration selected by `--spigot-settings` (default `spigot.yml`). Paper 26.4.1 has no `spigot.yml`, so Iris raises `watchdog.timeout-seconds` in `paper-global.yml` instead |
| `configurePaperWatchdogDelay` | `true` | **Restart** | Raises `watchdog.early-warning-delay` to at least `180000` milliseconds in `paper-global.yml` under `--paper-settings-directory` (default `config/`). The warning interval is unchanged |

## `generator`

| Key | Default | Takes effect | Use |
|-----|---------|--------------|-----|
| `generationTransitionWidthBlocks` | `256` | Next generation activation | Width of terrain-height and water-level transitions beside saved chunks. Range: 16–8192 blocks. Existing transitions keep their recorded width |
| `defaultWorldType` | `"overworld"` | Live | **Bukkit only.** Pack used when a world or Studio command omits one, or a world generator entry uses the bare `Iris` generator. Mod loaders use `modded.json`'s `defaultPack` |
| `preventLeafDecay` | `true` | **Restart** | Makes the leaves of saved objects persistent. Separate from the dimension's `preventLeafDecay` pack setting. Procedural objects use their own `leafDecay` instead of both |

Transitions change only new chunks. The new terrain keeps its local shape as its height meets the saved boundary. Cave openings and physical biome matching use only the first four blocks beside that boundary. The remaining band uses the new pack's materials and biomes.

## `performance`

Restart requirements are listed for each key.

| Key | Default | Takes effect | Use |
|-----|---------|--------------|-----|
| `trimMantleInStudio` | `false` | Live | Enables routine cleanup of stored generation data in Studio worlds |
| `mantleKeepAlive` | `30` | Live | Requested retention time, in seconds, for generation data in memory |
| `noiseCacheSize` | `1024` | Engine hotload or restart; live for terrain queries | Base noise cache capacity |
| `resourceLoaderCacheSize` | `1024` | **Restart / pack reload** | Number of pack resources retained per loader |
| `objectLoaderCacheSize` | `4096` | **Restart / pack reload** | Cache capacity for objects and images |
| `mantleCleanupDelay` | `200` | Live | Delay in ticks before loaded-chunk generation data cleanup. Default: 10 seconds |
| `simdKernels` | `true` | **Restart** | Enables vectorized noise calculations when the JVM starts with `--add-modules=jdk.incubator.vector` |
| `heapOccupancyTargetPercent` | `0` | **Restart** | Percentage of the Java heap that data in use may fill, from 1 to 100. Iris caches and pregeneration stay below it. `0` follows the garbage collector settings of the JVM |

### `performance.engineSVC`

| Key | Default | Takes effect | Use |
|-----|---------|--------------|-----|
| `useVirtualThreads` | `true` | **Restart** | Uses virtual threads for background maintenance |
| `forceMulticoreWrite` | `false` | Live | Enables parallel generation outside pregeneration and more frequent saving of eligible generation data |
| `priority` | `5` | **Restart** | Background thread priority, from 1 to 10. Applies only when `useVirtualThreads` is false |
| `parallelism` | `-1` | **Restart** | Background maintenance worker count. Nonpositive values choose automatically; positive values are limited to twice the number of processors |

## `pregen`

Changes apply to the next pregeneration job. See [07 - Pregeneration](/iris/07-pregeneration) for commands.

| Key | Default | Applies to | Use |
|-----|---------|------------|-----|
| `runtimeSchedulerMode` | `AUTO` | Bukkit | Scheduler selection: `AUTO`, `PAPER_LIKE` or `FOLIA`. Leave `AUTO` for normal use; Folia uses its region scheduler |
| `paperLikeBackendMode` | `AUTO` | Bukkit, non-Folia | Backend selection: `AUTO`, `TICKET` or `SERVICE`. `AUTO` uses `TICKET`; ignored on Folia |
| `chunkLoadTimeoutSeconds` | `15` | Bukkit | Seconds until Iris warns about a slow chunk request, clamped to 5–120. The request continues to wait |
| `timeoutWarnIntervalMs` | `500` | Bukkit | Minimum interval between slow-request and failed-release warnings. Minimum: 250 ms |
| `saveIntervalMs` | `30000` | Both | Progress-save interval, clamped to 5000–900000 ms |
| `moddedPregenInFlight` | `0` | Modded | The most chunks that generate at the same time, up to 512. `0` uses twice the number of processors, at least 16 and at most 48. Iris stays below this limit when that is faster or memory is short |

## `treeFeller`

Both settings apply live after reload. Players need `iris.treefeller` on Bukkit or the platform's tree-feller permission on mod loaders.

| Key | Default | Use |
|-----|---------|-----|
| `enabled` | `false` | Enables felling an entire Iris-managed tree by breaking one log |
| `durabilityPreservationChance` | `0` | Percentage chance per block that the axe loses no durability. Range: 0–100 |

See [04 - Commands & Permissions](/iris/04-commands-permissions) and [28 - Integrations](/iris/28-integrations).

## `betterBoats`

Lets boats climb onto ledges, up stepped streams and up waterfalls. Off by default. All settings apply live after reload, on Bukkit and mod loaders, and players need no client mod or permission.

| Key | Default | Use |
|-----|---------|-----|
| `enabled` | `false` | Turns the feature on |
| `irisWorldsOnly` | `false` | Limits it to Iris worlds. When `false` it covers every world on the server |
| `playersOnly` | `true` | Limits it to boats carrying a player |
| `climbInWater` | `true` | Lets floating boats climb |
| `climbUnderwater` | `true` | Lets sunken boats climb, including boats under a waterfall |
| `climbOnLand` | `true` | Lets boats climb from ice and other ground |
| `climbSpeed` | `0.35` | Upward speed of a climb in blocks per tick. The default clears ledges up to 1.25 blocks, so fences and walls still stop a boat. Raise it for taller ledges. Range: 0–4 |
| `lookAheadBlocks` | `0.5` | Extra distance before a ledge at which a moving boat starts to climb. Range: 0–8 |
| `groundBlocks` | `[]` | Blocks a boat on land can climb from. Empty allows all |
| `obstacleBlocks` | `[]` | Blocks a boat can climb onto. Empty allows all |
| `allowJumping` | `false` | Lets the driver jump the boat with the jump key |
| `allowAirJumps` | `false` | Lets the driver jump again in the air. Requires `allowJumping` |
| `jumpMultiplier` | `1.2` | Jump speed as a multiple of `climbSpeed`. Range: 0–8 |
| `ejectTicks` | `200` | Ticks under water before riders are thrown out. Vanilla uses 60. Range: 0–10000 |

Block lists take block IDs and block tags. This example lets boats climb from ice only and turns on jumping:

```json
"betterBoats": {
  "enabled": true,
  "groundBlocks": ["#minecraft:ice"],
  "allowJumping": true
}
```

## `studio`

| Key | Default | Use |
|-----|---------|-----|
| `blendChanges` | `true` | Blends accepted Studio pack edits beside existing chunks on Bukkit. Set false to generate sharp terrain cutoffs. Applies to the next accepted pack edit after settings reload or hotload; existing transitions keep their recorded behavior. Production-world updates are unaffected. Modded Studio generates direct cutoffs |
| `previewUnregisteredBiomes` | `false` | Allows new custom biomes to use their registered vanilla derivative during Studio hotload. Applies on the next pack edit. See [Preview custom biomes](/iris/25-pack-management#preview-custom-biomes) |
| `entitySpawning` | `true` | Allows mobs in Studio worlds. Natural spawning still requires an eligible player outside spectator mode |
| `disableTimeAndWeather` | `true` | Freezes the day cycle at noon and disables weather when Studio opens |
| `autoStartDefaultStudio` | `false` | Opens the default pack's Studio world automatically at startup |

See [25 - Pack Management](/iris/25-pack-management) for Studio worlds.

## `editor`

This group is for pairing [Iris Studio](/iris/studio/70-connect-server) with the server. A saved change applies without a restart, and paired browsers stay paired. The log names a value that Iris cannot use. Iris then takes the default, and with a wrong `relayUrl` the relay stays off.

| Key | Default | Use |
|-----|---------|-----|
| `enabled` | `true` | Allows pairing. `false` closes the listener and the relay, and paired browsers cannot reach the server |
| `serverName` | empty | Name of the server in Iris Studio. Empty takes the first line of the MOTD, or the name of the server folder |
| `editorUrl` | `https://iris.volmitsoftware.com` | Address of Iris Studio that the links open |
| `listenerEnabled` | `true` | Lets browsers connect to the server directly |
| `listenAddress` | `127.0.0.1` | IP address of the direct connection. Any address outside this computer needs both TLS files |
| `port` | `9798` | Port of the direct connection. Give each server on the same computer its own. `0` takes a free port at every start |
| `advertisedUrl` | empty | Public `https://` address that the links carry, without a path. See [Your own HTTPS address](/iris/studio/70-connect-server#your-own-https-address) |
| `tlsCertificate`, `tlsPrivateKey` | empty | PEM files, relative to the folder of `iris.json`. Set both or neither |
| `trustedProxies` | empty list | Proxy addresses whose forwarded client address counts toward the limits of an address |
| `allowedOrigins` | the three addresses of the hosted Iris Studio | Web addresses that may connect directly, such as `https://iris.volmitsoftware.com`. Add the address of a Studio that you host yourself |
| `tokenDays` | `7` | Days without use after which a pairing ends. From 1 to 365. A link with `expires=` has its own time |
| `relayEnabled` | `true` | Lets browsers connect through the relay |
| `relayUrl` | `wss://gloss-relay-437930007071.us-central1.run.app` | Address of the relay. It must begin with `wss://` |

### The relay

The relay passes messages between Iris Studio and a server that has no public address. The server connects out to it when somebody makes the first link, and closes the connection a day after the last pairing has ended. A server where nobody pairs never connects.

> Volmit Software runs the relay at the default address. It stores no messages, but whoever runs a relay can read everything that passes through it: the packs, and the tokens that identify the paired browsers. With such a token, its holder can do what the pairing allows.
{.is-warning}

To keep the traffic away from it, set `relayEnabled` to `false`. Browsers then need the [direct connection](/iris/studio/70-connect-server#how-studio-reaches-the-server). You can also run the [relay](https://github.com/VolmitSoftware/VolmLib/tree/master/editor-relay) yourself and set `relayUrl` to its address. A browser keeps the addresses from the link it was paired with, so make new links after you change them.

To forbid pairing altogether, set `enabled` to `false`.

## Modded-only: `modded.json`

Edit `<configDir>/irisworldgen/modded.json` and restart to apply changes. Iris creates the file with defaults if it is absent. Invalid JSON leaves the file untouched and uses defaults for that boot, except that a world with applied dimension replacements refuses to start until the file is fixed. The Bukkit plugin does not use this file.

| Key | Default | Use |
|-----|---------|-----|
| `defaultPack` | `"overworld"` | Pack used by `/iris create` when omitted. Install the pack separately |
| `primaryWorld` | `""` | Iris dimension id used for player routing |
| `routePlayersToPrimaryWorld` | `true` | Sends players to the primary world when one is set. Disconnecting cancels pending routing; a new session starts its own attempt |
| `mainWorldPack` | `""` | Pack or `pack:dimensionKey` for the main-world preset |
| `mainWorldSeed` | `0` | Seed for the main-world preset |
| `mainWorldAutoRestart` | `false` | Restarts automatically after a main-world inject |
| `dimensionReplacements` | `{}` | Dedicated servers only. Maps a vanilla or mod dimension's `namespace:path` to the replacement that generates it after a restart: `type` is `pack` or `pack:dimensionKey`, and the optional `seed` defaults to the world seed. Adding, changing, or removing an entry moves that dimension's terrain to a recovery folder. An entry for a dimension that is not created from a level stem is skipped with a logged error. `/iris replace` writes this section. See [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle#replace-on-fabric-forge-and-neoforge) and [48 - Mod Worldgen](/iris/48-mod-worldgen#replace-a-mod-dimension) |

```json
{
  "dimensionReplacements": {
    "minecraft:overworld": { "type": "overworld", "seed": 123456789 },
    "examplemod:skylands": { "type": "skylands" }
  }
}
```

World-management commands, including `/iris replace`, also update this file. They refuse to rewrite it while a `dimensionReplacements` entry is invalid. See [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle) and [30 - Platform Differences](/iris/30-platform-differences).

## Related

- [05 - Concepts & Pack Layout](/iris/05-concepts-pack-layout)
- [08 - Localization](/iris/08-localization)
- [Iris Studio](/iris/studio)
- [25 - Pack Management](/iris/25-pack-management)
- [48 - Mod Worldgen](/iris/48-mod-worldgen)
