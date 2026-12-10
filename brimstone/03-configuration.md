---
title: "Brimstone: Configuration"
description: "Every setting, launcher definitions, the in-game editor, and file watching"
published: true
date: 2026-11-18T00:00:00.000Z
tags: "brimstone, configuration"
editor: markdown
dateCreated: 2026-10-08T00:00:00.000Z
---

Brimstone stores settings in `plugins/Brimstone/brimstone.toml`. Change them with `/brimstone config` or by saving the file.

Settings are written as `section.key`, so `gameplay.cooldownTicks` is the `cooldownTicks` key under `[gameplay]`. Values outside their range reject the whole file.

## general

| Setting | Default | What it changes |
|---|---|---|
| `general.enabled` | `true` | Allow new launches; when off, a launch is refused with a chat notice and costs nothing, while TNT already in flight finishes |
| `general.language` | `en_US` | Server default [language](/brimstone/04-languages) |
| `general.updateNotifications` | `true` | Check GitHub releases once at startup and notify players with `brimstone.update` |

## metrics

| Setting | Default | What it changes |
|---|---|---|
| `metrics.enabled` | `true` | Report anonymous statistics to [bStats](/brimstone/07-diagnostics#bstats), subject to the global opt-out |

## presentation

| Setting | Default | What it changes |
|---|---|---|
| `presentation.splashScreen` | `true` | Print the startup banner with the version, platform, and supported Minecraft range |
| `presentation.alternateSplashes` | `true` | Let one start in ten use alternate banner art; the detail rows stay the same |
| `presentation.commandSounds` | `true` | Play a sound for command results, editor saves, menu clicks, and denied launches; paging and help stay silent |
| `presentation.denialChannel` | `ACTION_BAR` | Where launch denials appear: `ACTION_BAR`, `CHAT`, or `OFF` |

The banner always prints when Brimstone fails to enable, whatever these settings say. Players can hide denials for themselves with `/brimstone toggle notices` and silence command sounds with `/brimstone toggle sounds`. Cooldown and fuel denials name the seconds left and the item and count needed.

## hotReload

| Setting | Default | What it changes |
|---|---|---|
| `hotReload.enabled` | `true` | Apply file changes automatically |
| `hotReload.pollIntervalMillis` | `1000` | Watcher poll interval, 250 to 60000 milliseconds |
| `hotReload.cooldownMillis` | `1500` | Quiet period before a change applies, 250 to 60000 milliseconds |
| `hotReload.notifyOperators` | `true` | Show players with `brimstone.config` an action bar line when changes apply or are rejected |

## debug

| Setting | Default | What it changes |
|---|---|---|
| `debug.uploadEnabled` | `true` | Allow `/brimstone debug dump upload=true` to upload reports to mclo.gs; reports are always saved locally and upload only when asked |

## gameplay

| Setting | Default | What it changes |
|---|---|---|
| `gameplay.craftingEnabled` | `true` | Register launcher recipes |
| `gameplay.cooldownTicks` | `30` | Delay between launches by one player, 0 to 72000 ticks |
| `gameplay.fuelMaterial` | `GUNPOWDER` | Default fuel item |
| `gameplay.fuelCount` | `1` | Default fuel count, 0 to 64 |
| `gameplay.spectatorLaunching` | `false` | Let spectators launch, place, or detonate; off blocks them even with bypass permissions |
| `gameplay.placeableLaunchers` | `true` | Let players with `brimstone.place` place launchers as blocks that keep their type when ignited |
| `gameplay.dispenserLaunchers` | `true` | Let dispensers placed by a player fire launchers |

A cooldown keeps running if the player leaves and rejoins, and it resets when the server restarts.

Each launch consumes one launcher item. A fuel count of zero or the fuel bypass removes only the extra fuel cost. Named or otherwise customized items do not count as fuel.

## access

| Setting | Default | What it changes |
|---|---|---|
| `access.worldMode` | `ALL` | `ALL`, `ALLOWLIST`, or `DENYLIST` |
| `access.worlds` | `[]` | Exact world names for the mode; at most 128 unique, nonblank names of up to 128 characters |
| `access.worldGuard` | `AUTO` | `AUTO`, `REQUIRED`, or `DISABLED`; see [WorldGuard](/brimstone/06-integrations#worldguard) |
| `access.protectionPlugins` | `true` | Deny TNT effects wherever the launching player could not break blocks; see [other protection plugins](/brimstone/06-integrations#other-protection-plugins) |

## limits

| Setting | Default | What it changes |
|---|---|---|
| `limits.tntPerPlayer` | `8` | Live launched TNT per player, 0 to 10000 |
| `limits.tntPerWorld` | `64` | Live launched TNT per world, 0 to 10000 |
| `limits.tntPerServer` | `256` | Live launched TNT on the server, 0 to 10000 |
| `limits.secondaryPerPlayer` | `16` | Live creepers and fireworks from one player's TNT, 0 to 50000 |
| `limits.secondaryPerWorld` | `128` | Live creepers and fireworks in one world, 0 to 50000 |
| `limits.secondaryPerServer` | `512` | Live creepers and fireworks on the server, 0 to 50000 |

Limits count work still being spawned. A limit of zero denies new entities. Fuel is spent only after the TNT is admitted and spawned.

## effects

| Setting | Default | What it changes |
|---|---|---|
| `effects.trailIntervalTicks` | `2` | Ticks between particle trail pulses, 1 to 200 |
| `effects.trailParticles` | `4` | Particles in each trail pulse, 0 to 256 |
| `effects.burstParticles` | `60` | Particles in each explosion burst, 0 to 4096 |
| `effects.particlesPerTick` | `4096` | Particles Brimstone may emit per tick across the server, 0 to 65536 |
| `effects.secondaryLifetimeTicks` | `600` | Ticks before a secondary creeper, firework, or cluster charge is removed, 1 to 72000 |
| `effects.creeperAI` | `true` | Let creeper-effect creepers chase and explode near players; when off, they stand still and cannot explode |
| `effects.countdown` | `true` | Show the time left above primed launcher TNT to every nearby player |

These settings cover particles only. DJ notes, creeper hisses, and rainbow chimes keep their own timing, including when trail particles are zero or the budget is spent. Sounds missed while an entity is unavailable are not replayed.

## sounds

| Setting | Default | What it changes |
|---|---|---|
| `sounds.enabled` | `true` | Play Brimstone's own sounds; vanilla explosion sounds always play |
| `sounds.volume` | `1.0` | Volume multiplier for Brimstone sounds, 0 to 2 |
| `sounds.launch` | `true` | Play the launch sound |
| `sounds.flight` | `true` | Play sounds while TNT flies, such as the DJ melody, the creeper hiss, and the nuke siren |
| `sounds.detonation` | `true` | Play the extra sounds an effect adds when it detonates |

## regeneration

| Setting | Default | What it changes |
|---|---|---|
| `regeneration.delayTicks` | `200` | Ticks after an explosion before blocks start to come back, 20 to 72000 |
| `regeneration.blocksPerTick` | `16` | Blocks restored per tick in each chunk, 1 to 512 |

These apply to launchers with `regenerate = true`. Blocks come back from the bottom up. A block whose space holds a mob or player waits two seconds and tries again, and a spot that something else has filled in the meantime keeps what is there. When Brimstone stops on Paper and other non-Folia servers, pending blocks are put back at once. On Folia they are saved to `plugins/Brimstone/regeneration.tsv` and come back after the next start.

## nuke

| Setting | Default | What it changes |
|---|---|---|
| `nuke.craterRadius` | `14` | Radius of the crater dug after the blast, 0 to 32; zero leaves only the normal explosion |
| `nuke.layerTicks` | `2` | Ticks between crater layers, 1 to 20 |
| `nuke.siren` | `true` | Sound a siren while the fuse burns |
| `nuke.defusable` | `true` | Let any player defuse a primed nuke by right-clicking it with the defuse item; a defused nuke drops nothing |
| `nuke.defuseItem` | `SHEARS` | Item used to defuse |

## detonator

| Setting | Default | What it changes |
|---|---|---|
| `detonator.enabled` | `true` | Allow the remote detonator |
| `detonator.range` | `64` | Reach in blocks, 8 to 256 |
| `detonator.crafting` | `true` | Register the detonator recipe: one tripwire hook, one redstone torch, and one iron ingot |
| `detonator.cooldownTicks` | `20` | Ticks between uses by one player, 0 to 1200 |

## definitions

`definitions.<id>` configures one launcher. The file accepts 1 to 64 definitions. An ID starts with a lowercase letter, then uses lowercase letters, digits, underscores, or hyphens, up to 32 characters. The launcher list, the launcher menu, and command completion show launchers in ID order, whatever their order in the file.

| Setting | Default | What it changes |
|---|---|---|
| `effect` | `notch` | `notch`, `creeper`, `firework`, `love`, `dj`, `rainbow`, `water`, `impact`, `cluster`, `bouncy`, `frost`, `smoke`, `mining`, `airstrike`, `napalm`, `lightning`, `blackhole`, `shockwave`, `ender`, or `nuke` |
| `name` | `&6Notch TNT` | Item name with `&` color codes, up to 256 characters; renaming does not change the launcher's ID |
| `lore` | One usage line | Up to 16 lines of up to 512 characters each, with `&` color codes |
| `velocity` | `1.5` | Launch speed in blocks per tick along the aimed direction, 0 to 4 |
| `lift` | `0.0` | Extra upward launch speed in blocks per tick, 0 to 2, added to the aimed direction |
| `radius` | `3.0` | Explosion radius, 0 to 16; zero still runs the effect's sounds and secondary entities; `frost` and `smoke` use it as their reach and never break blocks |
| `fire` | `false` | Set fire around the explosion |
| `fuseTicks` | `80` | Fuse length, 1 to 1200 ticks |
| `craftingMaterial` | `TNT` | Ingredient combined with one TNT; must be an item |
| `craftingCount` | `8` | Ingredient count, 0 to 8; zero omits the recipe |
| `fuelMaterial` | Empty | Fuel item; empty uses `gameplay.fuelMaterial` |
| `fuelCount` | `-1` | Fuel count, -1 to 64; -1 uses `gameplay.fuelCount` |
| `breakBlocks` | `true` | Let the explosion break blocks; off also turns off fire, while the blast, knockback, and effect still happen |
| `damageEntities` | `true` | Let the explosion and its effect damage players, animals, and vehicles; status effects such as frost and smoke still apply |
| `regenerate` | `false` | Put broken blocks back after `regeneration.delayTicks`; broken blocks drop nothing, containers and other block entities stay standing, and fire is off |

Two launchers with recipes cannot share the same `craftingMaterial` and `craftingCount`. Such a change is rejected and the log names both launchers.

The default launchers:

| ID | Velocity | Lift | Radius | Fire | Fuse | Recipe with one TNT | Fuel |
|---|---|---|---|---|---|---|---|
| `notch` | 0.5 | 0 | 8 | Yes | 80 | 3 coal | 1 gunpowder |
| `creeper` | 2.5 | 1.0 | 8 | Yes | 80 | 8 gunpowder | 1 gunpowder |
| `firework` | 1.0 | 1.5 | 10 | No | 80 | 4 firework stars | 1 gunpowder |
| `love` | 1.25 | 0 | 3 | Yes | 80 | 2 redstone | 1 redstone |
| `dj` | 1.69 | 0 | 10 | Yes | 80 | 1 diamond | 1 gunpowder |
| `rainbow` | 1.0 | 0 | 15 | No | 80 | 3 gold ingots | 1 gunpowder |
| `water` | 1.5 | 0 | 5 | No | 80 | 1 cod | 1 gunpowder |
| `impact` | 1.6 | 0.1 | 4 | No | 100 | 2 arrows | 1 gunpowder |
| `cluster` | 1.0 | 0.3 | 4 | No | 60 | 4 iron nuggets | 1 gunpowder |
| `bouncy` | 1.0 | 0.4 | 4 | No | 120 | 2 slime balls | 1 gunpowder |
| `frost` | 1.2 | 0.2 | 5 | No | 60 | 4 snowballs | 1 gunpowder |
| `smoke` | 1.0 | 0.2 | 6 | No | 60 | 3 charcoal | 1 gunpowder |
| `mining` | 1.0 | 0.2 | 3 | No | 60 | 2 iron ingots | 1 gunpowder |
| `airstrike` | 1.2 | 0.4 | 3 | No | 50 | 3 feathers | 1 gunpowder |
| `napalm` | 1.2 | 0.3 | 2.5 | Yes | 60 | 2 blaze powder | 1 gunpowder |
| `lightning` | 1.2 | 0.3 | 2 | No | 60 | 3 copper ingots | 1 gunpowder |
| `blackhole` | 1.0 | 0.3 | 6 | No | 60 | 1 crying obsidian | 1 gunpowder |
| `shockwave` | 1.0 | 0.3 | 6 | No | 50 | 1 breeze rod | 1 gunpowder |
| `ender` | 1.5 | 0.3 | 5 | No | 60 | 2 ender pearls | 1 gunpowder |
| `nuke` | 0.8 | 0.4 | 8 | Yes | 300 | None | 8 gunpowder |

The default `mining` launcher has `damageEntities = false`. Every other default launcher breaks blocks and damages entities, and none regenerates.

Changes to limits, access, effects, and languages leave unchanged recipes in place. Changes to recipe membership, item names, lore, ingredients, or counts rebuild the recipes, and connected players can craft the changed launcher without rejoining.

## In-game editor

`/brimstone config` opens the settings in a six-row inventory menu and needs `brimstone.config`. The opening pages list the fourteen sections, eight per page, each with its own icon, followed by a Presets button and a Languages button that opens the language editor. Each launcher under `definitions` shows as a TNT block.

| Control | Action |
|---|---|
| Click a section or launcher | Open it |
| Click a true or false value | Toggle it |
| Left-click or right-click a number | Raise or lower it by one step; hold Shift for ten steps. The value stops at its range |
| Click a choice setting such as `presentation.denialChannel`, `access.worldMode`, `access.worldGuard`, or a launcher's `effect` | Pick a value from a list |
| Click a material setting such as `gameplay.fuelMaterial`, `nuke.defuseItem`, or a launcher's `craftingMaterial` or `fuelMaterial` | Use the item in your hand, or type a value in chat |
| Click `access.worlds` | Click loaded worlds to add or remove them |
| Press the drop key on a number, or click any other value | Type the new value in chat; type `cancel` to return |
| Back, Previous, Next | Move between sections and pages |
| Refresh | Reload the values from the file |
| Close | Close the editor |

Each save posts the setting with its old and new values in chat. A success or failure sound plays unless `presentation.commandSounds` is off.

A chat prompt expires after 60 seconds. If the value changed after you opened the editor, the save is refused and you reopen it to try again.

An editor save changes only that key and keeps the rest of your file, including comments. Choosing a server language rewrites the file from the current settings, which removes hand-written comments.

## Presets

A preset changes a few settings at once. Apply one with `/brimstone preset <id>`, which asks you to run it again within 10 seconds, or click it under the Presets button in the settings editor. Settings a preset does not list keep their values.

| Preset | Changes |
|---|---|
| `survival` | `gameplay.cooldownTicks = 60`, `gameplay.fuelCount = 2`, `gameplay.spectatorLaunching = false`, `limits.tntPerPlayer = 4`, `limits.secondaryPerPlayer = 8` |
| `low-particles` | `effects.trailIntervalTicks = 4`, `effects.trailParticles = 1`, `effects.burstParticles = 20`, `effects.particlesPerTick = 512` |
| `celebration` | `gameplay.cooldownTicks = 10`, `effects.trailParticles = 8`, `effects.burstParticles = 160`, `effects.particlesPerTick = 8192`, `sounds.volume = 1.5` |

## File watching

Brimstone watches `brimstone.toml` and every installed `languages/<locale>.toml`. A saved change applies once the file has stopped changing for `hotReload.cooldownMillis`.

A file that fails validation is rejected as a whole. The console logs a SEVERE message with the reason and the last valid settings stay active. The console logs every applied or rejected change, whatever `hotReload.notifyOperators` says. Saving the last accepted content again changes nothing and sends no notice.

Deleting `brimstone.toml` regenerates the defaults. Saves from the in-game editors apply directly and do not trigger a second reload.

Edits made while `hotReload.enabled` is off are not replayed later. Because file edits are ignored while it is off, turn it back on with `/brimstone config` or restart the server.

## What needs a restart

`presentation.splashScreen` and `presentation.alternateSplashes` are read once at startup. A restart is also needed after changing the global `plugins/bStats/config.yml` file. Every other setting applies without a restart, and Brimstone attaches to WorldGuard whenever WorldGuard enables.

## Related pages

- [Commands and permissions *The `config` command and its permission*](/brimstone/02-commands-permissions)
- [Brimstone languages *The `general.language` setting and language files*](/brimstone/04-languages)
- [Launchers and effects *What the launcher settings do in play*](/brimstone/05-launchers-effects)
{.links-list}
