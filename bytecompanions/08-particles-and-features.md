---
title: "ByteCompanions: Particles and features"
description: "Feature switches, particle effects, decorations, attributes, buffs, potion effects, and the Spigot experience limit"
published: true
date: 2026-11-18T00:00:00.000Z
tags: "bytecompanions, particles, features"
editor: markdown
dateCreated: 2026-10-08T00:00:00.000Z
---

The `[features]` section of `config.toml` switches seven feature packs on and off. Each pack reads its own file under `plugins/ByteCompanions/features/`. This page describes the particle, decoration, attribute, buff, and potion effect packs; progression and boosters have [their own page](/bytecompanions/07-progression-and-boosters).

## Feature switches

| Switch | Default | File |
|---|---|---|
| `features.attributes` | `false` | `features/attributes.toml` |
| `features.buffs` | `false` | `features/buffs.toml` |
| `features.decorations` | `true` | `features/decorations.toml` |
| `features.effects` | `false` | `features/effects.toml` |
| `features.particles` | `true` | `features/particles.toml` |
| `features.progression` | `false` | `features/progression.toml` |
| `features.boosters` | `false` | `features/progression.toml` |

A disabled pack keeps its saved records and hides its commands and dashboard pages. Every file is validated before a reload, even for a disabled pack, so a bad file is reported while the pack is off. The starter setup menu sets these switches as a group.

## Particles

Thirty-four built-in effects can be attached to an equipped companion: `angel_ring_effect`, `aura_effect`, `autumn_leaves_effect`, `batman_effect`, `candy_cane_swirl_effect`, `cherry_blossom_effect`, `christmas_lights_effect`, `cloud_effect`, `double_helix_effect`, `dragon_wing_effect`, `ember_trail_effect`, `emerald_charm_effect`, `fireworks_burst_effect`, `halo_sparks_effect`, `harvest_glow_effect`, `haunted_wisps_effect`, `jack_o_lantern_effect`, `lightning_crackle_effect`, `love_particle_effect`, `magic_aura_effect`, `magic_effect`, `midnight_confetti_effect`, `music_effect`, `orb_effect`, `pendulum_effect`, `pulse_effect`, `rainbow_effect`, `rainbow_umbrella_effect`, `rotating_ring_effect`, `scanner_effect`, `snowfall_effect`, `soul_flame_spiral_effect`, `star_crown_effect`, and `umbrella_effect`. All of them keep emitting while the companion moves. The seasonal set covers Halloween (`jack_o_lantern_effect`, `haunted_wisps_effect`), Thanksgiving (`autumn_leaves_effect`, `harvest_glow_effect`), Christmas (`christmas_lights_effect`, `candy_cane_swirl_effect`), and New Year (`fireworks_burst_effect`, `midnight_confetti_effect`); operators gate them with the same per-effect permission as any other effect.

Players choose an effect from the dashboard or with `/bytecompanions particles equip <companion> <effect>`, and need `bytecompanions.particle.<effect>` for each one. The choice is saved per companion and survives removing and re-equipping that companion; `particles unequip` clears it. Personal viewer settings and `performance.maximumParticleIntensity` decide how many frames each viewer receives.

`features/particles.toml` holds the text format and the movement settling thresholds under `settings`, then one `items.<effect>` table per effect with `material`, `name`, `amount`, `lore`, and `custom-model-data` for the menu. Particle choices are saved through the root `storage.backend` beside companions, collections, and progression; see [Configuration](/bytecompanions/03-configuration#storage).

Companion definitions can also list effects under `animations.post-tracking`; Companion Studio toggles them. With `features.particles` off, or with the effect disabled, those entries are skipped.

### Turning effects off

`settings.disabled-effects` lists built-in effects to hide from menus, commands, and companion files. An unknown ID in the list stops the reload with an error that names it.

```toml
[settings]
disabled-effects = ["batman_effect", "music_effect"]
```

### Custom effects

Each `[effects.<id>]` table in `features/particles.toml` adds an effect built from a shape. The ID uses 1 to 48 lowercase letters, digits, or underscores, and must not match a built-in effect. Every custom effect also needs an `[items.<id>]` menu icon, and players need `bytecompanions.particle.<id>` as for any other effect. A table with an unknown setting or an out-of-range value stops the reload with an error that names the effect and the setting.

| Setting | Default | Range | Meaning |
|---|---|---|---|
| `shape` | `ring` | `ring`, `orbit`, `helix`, `spiral`, `sphere`, `sparkle` | How the particles are arranged |
| `particle` | `dust` | `dust` or a particle kind name | `dust` uses `colors`; other kinds ignore them |
| `colors` | `["#ffffff"]` | 1 to 16 `#rrggbb` values | Dust colours, cycled across points or strands |
| `size` | `1.0` | 0.1 to 4 | Dust size |
| `points` | `12` | 1 to 64 | Particles per ring, orbit, strand, or sphere |
| `radius` | `0.6` | 0.05 to 3 | Distance from the companion in blocks |
| `height` | `1.0` | -1 to 4 | Height above the companion's feet |
| `spin` | `6` | -45 to 45 | Degrees turned each frame; negative turns the other way |
| `rise` | `1.2` | 0 to 3 | Height covered by `helix` and `spiral` |
| `strands` | `2` | 1 to 6 | Strands in a `helix` |
| `trail` | `4` | 1 to 8 | Fading points behind each `orbit` point |
| `hide-while-moving` | `false` | `true` or `false` | Pauses the effect while the companion walks |

One frame may send at most 128 particles: `points × trail` for `orbit`, `points × strands` for `helix`, and `points` for the other shapes.

```toml
[effects.frost_halo]
shape = "ring"
colors = ["#bfefff", "#ffffff"]
points = 16
radius = 0.5
height = 1.4
spin = 4

[items.frost_halo]
material = "BLUE_ICE"
name = "<aqua>Frost Halo"
```

## Decorations

A decoration is a companion definition anchored at a fixed location for everyone to see. Add one table per decoration in `features/decorations.toml`:

```toml
[decorations.spawn_bee]
enabled = true
companion = "bee"
world = "world"
x = 100.5
y = 64.0
z = -200.5
yaw = 90.0
pitch = 0.0
body-yaw = 90.0
eye-height = 1.4
height = 1.8
```

| Setting | Default | What it changes |
|---|---|---|
| `settings.update-interval` | `3` | Ticks between decoration animation updates |
| `settings.view-distance` | `32` | Blocks within which players see a decoration |
| `settings.view-refresh-delay` | `3` | Ticks between viewer distance checks |

Decorations respect `serverRules.hiddenWorlds` and each viewer's visibility setting. The WorldGuard flags do not apply to decoration locations.

## Attributes

`features/attributes.toml` adds attribute modifiers while a companion is equipped. Each entry names an `attribute`, an `amount`, and an `operation` of `ADD_NUMBER`, `ADD_SCALAR`, or `MULTIPLY_SCALAR_1`. The bundled file has only commented examples.

```toml
[[companions.bee]]
attribute = "armor"
amount = 10
operation = "ADD_NUMBER"
```

## Buffs

`features/buffs.toml` changes vanilla rewards while a companion is equipped. Each companion has a `default-priority` and eight `vanilla.<category>` tables: `experience`, `experience-mob`, `experience-block`, `experience-furnace`, `experience-fishing`, `mob-loot`, `block-drops`, and `fishing-loot`. A category has `enabled`, `operation` (`SUM`, `MULTIPLY`, or `ADD_PERCENT`), `value`, and `cooldown` in milliseconds. A written table is on unless it sets `enabled = false`; a category the companion leaves out is off. When several companions buff the same category the higher priority wins. Cooldowns are kept in memory only.

A fractional result rounds up by chance in proportion to the fraction, so +10% on 5 experience gives 6 half of the time. Loot buffs change only stackable items and never raise a stack past its normal maximum. They skip player deaths, mobs that carry an inventory, such as chested donkeys, and container blocks, so stored items are never copied. Mob experience buffs also skip player deaths.

```toml
[companions.copper]
default-priority = 10

[companions.copper.vanilla.experience-block]
enabled = true
operation = "ADD_PERCENT"
value = 10
cooldown = 0
```

The bundled file gives `copper` +10% block experience, `warrior` +10% mob experience, and `scout` +10% fishing experience. On Paper, an active source-specific buff suppresses the general `experience` buff for the same pickup.

## Potion effects

`features/effects.toml` applies potion effects while a companion is equipped. Each entry has `effect`, `amplifier`, `priority`, and `stack-mode` (`SUM` or `HIGHEST`). `HIGHEST` keeps the entry with the highest priority. `SUM` adds its amplifier value to that result, so an amplifier of 0 adds nothing and an amplifier of 1 adds one level. Summed amplifiers are capped at 255. An equal or stronger effect from another source is kept; when a companion effect that replaced a weaker external effect ends, the external effect returns with its remaining time.

```toml
[[companions.mushroom]]
effect = "NIGHT_VISION"
amplifier = 0
priority = 10
stack-mode = "HIGHEST"
```

The bundled file gives `bee`, `myself`, and `rainbow` Speed I with highest-value stacking and `mushroom` Night Vision I.

## Spigot experience limit

Spigot has no event for the general experience pickup. With `features.buffs` on, every `companions.<id>.vanilla.experience` table in the buff file must be left out or set `enabled = false`; with `features.boosters` on, no booster may use the `experience` channel. A file that breaks this is rejected with the companion or booster path in the console, and the last good runtime stays active. The four source-specific experience categories and channels work on Spigot.

## Related pages

- [Configuration *The `features` and `performance` sections*](/bytecompanions/03-configuration)
- [Companions and collections *Viewer settings and particle selection*](/bytecompanions/05-companions-and-collections)
- [Companion Studio *Editing attribute, potion, and buff entries in game*](/bytecompanions/06-companion-studio)
- [Progression and boosters *Upgrades that build on these bonuses*](/bytecompanions/07-progression-and-boosters)
{.links-list}
