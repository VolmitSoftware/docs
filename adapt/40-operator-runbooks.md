---
title: "Updates"
description: "Replace Adapt and reload configuration"
published: true
date: 2026-11-29T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-12T00:00:00.000Z
---

Back up `plugins/Adapt/` before replacing the jar, or `config/adapt/`, `<world>/adapt/`, and `<world>/data/adapt/` on a mod server. With `sql.mode = "MYSQL"`, back up the schema too. Stop every backend that shares that data, then start them on the same jar. `Adapt:data:v2` has no mixed-version decoder.

| Change | Action |
|---|---|
| Gameplay settings in `adapt.toml` | Save, or use `/adapt configure`. With `hotload = false`, save and run `/adapt reload` |
| Skill or adaptation TOML | Save (`/adapt reload` with `hotload = false`) |
| `models.toml`, locale overrides | Save (`/adapt reload` with `hotload = false`) |
| SQL, Redis, metrics | Restart |
| Install, remove, enable, or disable an integration | Restart |

Malformed TOML is rejected. The previous settings stay active.

With `sql.mode = "JSON"`, profiles are `data/players/<uuid>.json`. A file Adapt cannot read is left in place. `<uuid>.json.pending-delete` is reset or purge state. `<uuid>.json.pending-sql` is a failed fenced SQL write. See [Cross-server SQL and Redis](/adapt/39-velocity-cross-server).

`/adapt default all` archives `adapt.toml` and the skill and adaptation files into `config-archive/<timestamp>/`, then regenerates them. It leaves `models.toml`, language files, and player data alone.

## Adding and removing addons

An addon is a plugin or mod that adds skills and adaptations to Adapt. Install or remove its jar and restart. Its config files are written to `skills/<namespace>/` and `adaptations/<namespace>/` on first start, and its use permissions appear with its content.

Removing an addon keeps every player's progress in its content: the XP, knowledge and learned levels stay in their saves, count toward nothing, and count again when the addon returns. `/adapt orphans list *` shows what is kept. To return the knowledge of a removed addon's adaptations or delete its progress for good, use `/adapt orphans refund` or `/adapt orphans purge`, see [Orphaned progress](/adapt/04-commands-permissions#orphaned-progress).
