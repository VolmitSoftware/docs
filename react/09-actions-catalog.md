---
title: "Actions Catalog"
description: "Operator actions, parameters, and safety rules"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "react"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Operator actions queue one-time cleanup or lag-response jobs. Every action TOML inherits `enabled = true`; command and API parameters belong to one ticket and are not persisted.

## Console and actions in React Web

**Console** shows the server log and takes commands. Reading it needs the `console:read` scope, and running a command needs `console:execute`; the Admin role has both. Filter the log by **All**, **Warnings and errors** or **Errors**, or search it. **Pause** holds new lines back until **Resume**. The **...** menu clears the view and saves the shown lines as a file.

The **Actions** panel beside the log lists every action with **Run**. An action with parameters opens a form first, and one marked **Destructive** needs the Admin role and always asks. **Recent runs** shows the state and the result of the actions that you started in this visit.

## Actions

List actions with `/react action audit` (aliases `list`, `ls`). Disabling an action prevents new tickets from running.

The HTTP API treats `purge-entities`, `purge-chunks`, `collect-garbage`, `action-quarantine-hot-chunks`, `action-trim-entities-by-age-priority`, and `action-incident-playbook` as destructive. Those IDs require a pairing with the `admin` scope and `confirm:true`; an operator pairing can run only non-destructive actions. Authorization uses the canonical runtime ID, so the `action-` prefix cannot bypass confirmation.

### `collect-garbage`

This action requests JVM garbage collection. It reports reclaimed heap.

- **Config:** `plugins/React/action/collect-garbage.toml`
- **CLI:** `/react action collect-garbage` (alias `gc`)
- **TOML fields:** `enabled`

| Execution parameter | Type | Default | Description |
|---|---|---|---|
| `postGcWaitTicks` | int | `2` | Ticks to wait after requesting GC before sampling memory. |

### `purge-chunks`

Attempts a saved unload of the selected chunks. It does not delete the entities stored in them, and it never loads a chunk that is not already loaded.

- **Config:** `plugins/React/action/purge-chunks.toml`
- **CLI:** `/react action purge-chunks [world=ALL]` (alias `pc`)
- **TOML fields:** `enabled`

| Execution parameter | Type | Default | Description |
|---|---|---|---|
| `area` | `AreaActionParams` | builder defaults | Loaded-coordinate selection for target chunks; explicit coordinates take precedence over all-world traversal. |

### `purge-entities`

Purges matching entities in an area. Type, named-entity, and protection guards apply, and it never loads a chunk that is not already loaded.

Ender Dragons are always excluded, including when a saved blacklist omits them or an execution filter explicitly includes them. They receive no purge countdown or removal, preserving the dragon fight and its boss bar.

- **Config:** `plugins/React/action/purge-entities.toml`
- **CLI:** `/react action purge-entities [radius=0] [world=ALL]` (alias `pe`). A positive player radius is clamped to 10 chunks. Zero does not add a radius restriction.

TOML fields:

| Field | Type | Default | Description |
|---|---|---|---|
| `enabled` | boolean | `true` | Enables or disables this action. |
| `blacklist` | list of entity types | built-in protected list | Entity types excluded when `defaultBlacklist` is enabled. Includes `ENDER_DRAGON`; dragon protection also applies independently of this list. |
| `defaultBlacklist` | boolean | `true` | Applies the built-in entity type blacklist. |
| `secondsToPurge` | int | `5` | Baseline for the kill countdown. Each purged entity receives a random countdown from `secondsToPurge - 1` to `secondsToPurge + 1` seconds, read from the current configuration when the entity is scheduled. It is not an entity-age check. |
| `protectNamedEntities` | boolean | `true` | Protect entities with nonblank custom names in default action parameters. Disable to make them eligible. |

Execution parameters:

| Parameter | Type | Default | Description |
|---|---|---|---|
| `area` | `AreaActionParams` | builder defaults | Loaded-coordinate selection for target entities; an explicit player radius stays limited to that selection. |
| `entityFilter` | `FilterParams<EntityType>` | builder defaults | Include/exclude entity type filter. |
| `protectNamedEntities` | boolean | `true` | Protect entities with nonblank custom names. Set false explicitly to include them. |

### `action-quarantine-hot-chunks`

This action isolates the hottest sampled chunks. Unload and cull options are available.

- **Config:** `plugins/React/action/action-quarantine-hot-chunks.toml`
- **CLI:** `/react action quarantine-hot-chunks [max-chunks=24] [min-score=90] [world=ALL]` (alias `aqhc`). The command clamps chunk count to 1–256 and score to at least zero.
- **TOML fields:** `enabled`

| Execution parameter | Type | Default | Description |
|---|---|---|---|
| `world` | String | null/empty | Optional world name filter. |
| `maxChunks` | int | `24` | Maximum chunks processed. |
| `minimumChunkScore` | double | `90` | Minimum chunk score to qualify. |
| `unsafePlayerRadius` | double | `56` | Skip chunks with players within this radius (blocks). |
| `unloadChunk` | boolean | `true` | Unload qualifying chunks. |
| `cullEntities` | boolean | `true` | Cull entities in qualifying chunks. With `unloadChunk` enabled, culled entities are removed immediately so the chunk unload cannot save them. With `unloadChunk` disabled, each culled entity receives a 4–11 second kill countdown. |
| `includeNeighborRing` | boolean | `true` | Include neighbor chunk ring. |
| `minEntityAgeTicks` | int | `200` | Minimum entity age before cull. |
| `protectNamed` | boolean | `true` | Protect named entities. |
| `protectTamed` | boolean | `true` | Protect tamed entities. |
| `protectBosses` | boolean | `true` | Protect boss entities. |

### `action-trim-entities-by-age-priority`

This action trims old low-priority entities. Protection guards apply.

- **Config:** `plugins/React/action/action-trim-entities-by-age-priority.toml`
- **CLI:** `/react action trim-entities-by-age-priority [max-entities=600] [min-age-seconds=300] [world=ALL]` (alias `ateap`). The command clamps the maximum to 1–10,000 and age to at least one second.
- **TOML fields:** `enabled`

| Execution parameter | Type | Default | Description |
|---|---|---|---|
| `world` | String | null/empty | Optional world name filter. |
| `maxTrim` | int | `600` | Maximum entities trimmed total. |
| `maxTrimPerChunk` | int | `12` | Maximum trimmed per chunk. |
| `minimumEntitiesPerChunk` | int | `0` | Minimum observed entity count for a chunk to qualify; zero allows any density. The incident playbook supplies its own threshold. |
| `minEntityAgeTicks` | int | `6000` | Minimum entity age (`20 * 60 * 5` ticks). |
| `protectNamed` | boolean | `true` | Protect named entities. |
| `protectTamed` | boolean | `true` | Protect tamed entities. |
| `protectVillagers` | boolean | `true` | Protect villagers. |
| `protectBosses` | boolean | `true` | Protect bosses. |
| `protectNearPlayers` | boolean | `true` | Protect entities near players. |
| `playerProtectRadius` | double | `24` | Player protect radius (blocks). |
| `allowItems` | boolean | `true` | Allow trimming items. |
| `allowMonsters` | boolean | `true` | Allow trimming monsters. |
| `allowNonLiving` | boolean | `false` | Allow trimming non-living entities. |

### `action-hopper-network-normalize`

This action normalizes hopper hotspots. It merges nearby transfer items. It can unload idle hot chunks.

- **Config:** `plugins/React/action/action-hopper-network-normalize.toml`
- **CLI:** `/react action hopper-network-normalize [max-chunks=20] [min-hopper-updates=25] [world=ALL]` (alias `ahnn`). The command clamps the chunk count to 1–256 and update threshold to at least one.
- **TOML fields:** `enabled`

| Execution parameter | Type | Default | Description |
|---|---|---|---|
| `world` | String | null/empty | Optional world name filter. |
| `maxChunks` | int | `20` | Maximum chunks processed. |
| `minimumHopperUpdatesPerChunk` | double | `25` | Minimum per-chunk `hopper` score a chunk needs to qualify. Each hopper item move charged to the chunk adds 1 and the score halves about once per second, so a chunk moving N items per second holds a score between N and 2 × N. See `hopper` in [10 - Samplers & Metrics](/react/10-samplers-metrics). |
| `unsafePlayerRadius` | double | `24` | Skip near players (blocks). |
| `itemMergeRadius` | double | `2` | Item merge radius (blocks). |
| `maxMergedItemEntitiesPerChunk` | int | `48` | Cap on merged item entities per chunk. |
| `unloadIdleHotChunks` | boolean | `true` | Unload idle hot chunks after normalize. |

### `action-prewarm-critical-chunks`

This action preloads critical sampled chunks and neighbors. On Paper and Folia, chunk loads use the server's asynchronous loading API with at most 32 pending loads per ticket. Snapshot and entity preparation run after loading on the owning region. The ticket completes after those steps finish. Canceling stops further dispatch and preparation; already requested server loads may still finish. Other supported servers load on their owning scheduler.

- **Config:** `plugins/React/action/action-prewarm-critical-chunks.toml`
- **CLI:** `/react action prewarm-critical-chunks [max-chunks=40] [neighbor-radius=1] [world=ALL]` (alias `apcc`). The command clamps chunk count to 1–512 and radius to 0–4 chunks.
- **TOML fields:** `enabled`

| Execution parameter | Type | Default | Description |
|---|---|---|---|
| `world` | String | null/empty | Optional world name filter. |
| `maxChunks` | int | `40` | Maximum chunks processed. |
| `neighborRadius` | int | `1` | Neighbor ring radius (chunks). |
| `includePlayerChunks` | boolean | `true` | Include chunks around players. |
| `playerChunkRadius` | int | `1` | Player chunk radius. |
| `generateMissingChunks` | boolean | `true` | Generate missing chunks when prewarming. |
| `touchChunkSnapshot` | boolean | `true` | Touch chunk snapshot during prewarm. |

### `capture-profile`

This action saves a local JDK Flight Recorder capture containing execution samples, allocation samples, and garbage-collection events. Captures are written under `plugins/React/diagnostics/profiles/`; the three newest React captures are retained. Nothing is uploaded. Open a completed `.jfr` file with a compatible Java profiler to inspect it.

- **Config:** `plugins/React/action/capture-profile.toml`
- **CLI:** `/react action capture-profile [seconds=30]`. Duration is clamped to 1–300 seconds.
- **TOML fields:** `enabled`

Only one React capture can run at a time. A capture uses a 64 MiB rolling recording limit and stops after its requested duration. Output larger than 64 MiB is discarded with an error. Disabling the action or stopping React cancels its active capture. Initial JVM arguments, environment variables, and system-property events are excluded.

| Execution parameter | Type | Default | Description |
|---|---|---|---|
| `seconds` | int | `30` | Recording duration, clamped to 1–300 seconds. |

### `action-incident-playbook`

This action runs one relevant mitigation at a time and waits for its outcome. It selects hopper normalization, entity trimming, then chunk quarantine from observed hotspots, checking sustained pressure between stages. It completes when pressure subsides or no relevant enabled stage remains; a failed or timed-out stage fails the playbook. Prewarming is not part of this action.

- **Config:** `plugins/React/action/action-incident-playbook.toml`
- **CLI:** `/react action incident-playbook [include-gc=false] [tier=-1] [world=ALL]` (alias `aip`). Tier is clamped to `-1`–`2`.
- **TOML fields:** `enabled`

| Execution parameter | Type | Default | Description |
|---|---|---|---|
| `world` | String | null/empty | Optional world name filter. |
| `includeGarbageCollection` | boolean | `false` | Permit a final GC stage only with at least 90% heap use, estimated reclaimable heap of at least 10% of maximum heap, and GC time below 2%. |
| `tierOverride` | int | `-1` | Force mitigation intensity. `-1` infers it from incident score and tick MS. Pressure and hotspot evidence are still required. |
| `minimumIncidentScore` | double | `35` | Continue while this score or `minimumTickMS` is reached. |
| `minimumTickMS` | double | `48` | Tick-time threshold for continued mitigation. |
| `minimumEntitiesPerChunk` | int | `80` | Minimum observed entity count in a chunk before selecting entity trimming. |
| `recheckDelayMS` | long | `2000` | Minimum observation delay after each completed stage; clamped to at least 1,000 ms. Available incident telemetry must refresh before continuing. |
| `childTimeoutMS` | long | `60000` | Maximum stage runtime or wait for refreshed incident telemetry; clamped to at least 1,000 ms. |
