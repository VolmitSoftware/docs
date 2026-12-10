---
title: "Brimstone: Feature map"
description: "Implemented and partial features with their acceptance criteria"
published: true
date: 2026-11-26T00:00:00.000Z
tags: "brimstone, features"
editor: markdown
dateCreated: 2026-10-08T00:00:00.000Z
---

This page lists each Brimstone feature as implemented or partial, with what proves it complete.

## Implemented

| Feature | Acceptance criterion |
|---|---|
| Twenty effects with configurable recipes, fuel, cooldowns, names, fuse, velocity, lift, radius, and fire | Every effect launches and detonates from a configured definition |
| Explosion flags for block breaking, entity damage, and regeneration | A harmless launcher keeps every block and spares a nearby mob, and a regenerating launcher's crater fills back in |
| Placed launchers, dispenser launchers, and the remote detonator | A placed launcher primes from redstone or the detonator as its own type, and a dispenser fires a stored launcher |
| Nuke crater and defusing | Shears defuse a primed nuke, and an undefused nuke completes its fuse and detonates |
| Mining drops | A mining launcher drops the blocks it breaks |
| Launcher list cards, `info`, `check`, personal status, and the launcher browser | Each shows the configured values, and `check` names the same refusal a launch would |
| Personal toggles for launching, notices, and sounds | A player who turns off launching is refused and keeps their launcher |
| Denial channels, cooldown and fuel details, and command sounds | Denials name the seconds left or the fuel needed on the configured channel |
| Spectator blocking | A spectator is refused unless `gameplay.spectatorLaunching` is on |
| Presets | Each preset changes only its listed settings after confirmation |
| Sound controls | Launch, flight, and detonation sounds switch off separately and follow `sounds.volume` |
| Clear scopes and confirmation | `clear player` and `clear world` remove only their scope, and a full clear needs confirmation |
| CoreProtect logging, PlaceholderAPI keys, a React pack, and launch and detonate events | Each attaches only when its plugin is present |
| Launch sounds, DJ sequence, varied fireworks, and rainbow colors | Sound timing does not change with particle settings |
| World rules, per-type permissions, and a launch switch | Denied players keep their launcher and fuel |
| WorldGuard checks throughout an effect's life | Region denials hold at launch and where later effects land, and the access bypass leaves them in force |
| Other protection plugins through block break checks | A spot where the launching player cannot break blocks denies the effect, and logging listeners do not see the check |
| Per-player, per-world, and server-wide entity limits, a particle budget, and finite secondary lifetimes | Limits refuse new entities before any inventory cost |
| Owned-effect cleanup | `clear` and plugin disable remove owned effects and leave other entities alone, on Paper and Folia |
| Startup version gate | Unsupported versions stop before libraries download |
| Sectioned TOML with validated file watching and operator notices | A bad file is rejected and the last valid settings stay active |
| Recipe changes without rejoining | A connected player crafts a changed launcher |
| Status, debug reports, and version commands | A report saves locally without an upload |
| Session counters | Reports and suite metrics agree on launch and refusal counts |
| Suite service | A separate plugin discovers it, negotiates a protocol, reads readiness, and sees it withdrawn on disable |
| Built-in English, 17 repository locales, custom `[meta]` locales, `language update`, personal choices, and editors | A selected locale installs from the repository and a later update keeps local edits |
| bStats ID `34582` with plugin and server-wide opt-outs | Disabling `metrics.enabled` stops the client without a restart |

## Partial

| Feature | Current state | Acceptance criterion |
|---|---|---|
| Coverage of every server target | Gameplay checks cover Paper and Folia 26.1.2; Paper and Folia 26.3 have console command and file-change checks only | Gameplay, file-change, and restart checks pass on each target in 26.1 through 26.3 |
| CoreProtect and PlaceholderAPI | Built against CoreProtect API 9 and PlaceholderAPI 2.11; not yet run against either plugin on a server | A rollback restores Brimstone damage and every placeholder resolves on a server with each plugin |
| Update notices | The notice and its controls are in place; no GitHub release is published | A published release reaches a player with `brimstone.update` |
| BileTools hot reload | Brimstone shuts down once whether BileTools or the server stops it, and owned effects are removed; not yet run under BileTools | `/bile reload brimstone` twice in a row leaves no leaked tasks, commands, or channels, with TNT active |
| Client presentation | Sound and particle packets are checked by automated clients | Sounds, particles, menus, and translated text are reviewed in a Minecraft client |

## Related pages

- [Launchers and effects *Current gameplay behavior*](/brimstone/05-launchers-effects)
- [Diagnostics *Reports and console messages*](/brimstone/07-diagnostics)
{.links-list}
