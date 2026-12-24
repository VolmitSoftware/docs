---
title: "Settings: Effects and commands"
description: "Sounds, particles, potion effects and commands"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, effects"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Effects are what a player hears, sees and feels in a biome or region: a sound, particles, a potion effect. They can also run commands.


## Effect {#effect}

A sound, particles, a potion effect or commands for players in an area.

Used by [Biomes: Effects](/iris/studio/settings/biomes#effects), [Entities: Spawn effect](/iris/studio/settings/entities#spawnEffect), [Regions: Effects](/iris/studio/settings/regions#effects).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Interval**<br>`interval`{#effect-interval} | How many milliseconds pass between two tries. | Whole number, 0 or more | **Required.** Starts as `150` |
| **Chance**<br>`chance`{#effect-chance} | How rare it is: 1 in this many tries. | Whole number, 1 or more | **Required.** Starts as `50` |
| **Potion effect**<br>`potionEffect`{#effect-potionEffect} | The potion effect that players get. | [Potion effect](/iris/studio/80-settings#mob-effect) | Empty |
| **Particle effect**<br>`particleEffect`{#effect-particleEffect} | The particles that appear. | [Particle type](/iris/studio/80-settings#particle-type) | Not set |
| **Particle offset**<br>`particleOffset`{#effect-particleOffset} | How many blocks above the ground the particles can start. | Whole number, -32 to 32 | `0` |
| **Particle alt X**<br>`particleAltX`{#effect-particleAltX} | How many blocks east (or west with a minus) of the player the commands run. | Number, -8 to 8 | `0` |
| **Particle alt Y**<br>`particleAltY`{#effect-particleAltY} | How many blocks above (or below with a minus) the player the commands run. | Number, -8 to 8 | `0` |
| **Particle alt Z**<br>`particleAltZ`{#effect-particleAltZ} | How many blocks south (or north with a minus) of the player the commands run. | Number, -8 to 8 | `0` |
| **Random alt X**<br>`randomAltX`{#effect-randomAltX} | Picks a random number between -`altX` and `altX`. | `true` or `false` | `true` |
| **Random alt Y**<br>`randomAltY`{#effect-randomAltY} | Picks a random number between -`altY` and `altY`. | `true` or `false` | `false` |
| **Random alt Z**<br>`randomAltZ`{#effect-randomAltZ} | Picks a random number between -`altZ` and `altZ`. | `true` or `false` | `true` |
| **Sound**<br>`sound`{#effect-sound} | The sound that plays. | [Sound event](/iris/studio/80-settings#sound-event) | Not set |
| **Sound distance**<br>`soundDistance`{#effect-soundDistance} | How many blocks away from the player the sound can start. | Whole number, 0 to 512 | `12` |
| **Min pitch**<br>`minPitch`{#effect-minPitch} | The lowest pitch. | Number, 0.01 to 1.99 | `0.5` |
| **Max pitch**<br>`maxPitch`{#effect-maxPitch} | The highest pitch. | Number, 0.01 to 1.99 | `1.5` |
| **Volume**<br>`volume`{#effect-volume} | How loud the sound is. | Number, 0.001 to 512 | `1.5` |
| **Sound category**<br>`soundCategory`{#effect-soundCategory} | Which volume slider of the player controls the sound. | `master`, `music`, `record`, `weather`, `block`, `hostile`, `neutral`, `player`, `ambient`, `voice` or `ui` | `master` |
| **Particle count**<br>`particleCount`{#effect-particleCount} | How many particles appear. With 0 the numbers of `altX`, `altY` and `altZ` are the direction in which one particle flies. | Whole number, 0 to 512 | `0` |
| **Particle distance**<br>`particleDistance`{#effect-particleDistance} | How many blocks in front of the player the particles can appear. | Whole number, 0 to 64 | `20` |
| **Particle distance width**<br>`particleDistanceWidth`{#effect-particleDistanceWidth} | How many blocks to the left and right of the player's view the particles can appear. | Whole number, 0 to 128 | `24` |
| **Extra**<br>`extra`{#effect-extra} | A number that some particles use, mostly for their speed. | Number | `0` |
| **Potion strength**<br>`potionStrength`{#effect-potionStrength} | How strong the potion effect is. 0 is the first level and -1 turns it off. | Whole number, -1 to 1024 | `-1` |
| **Potion ticks max**<br>`potionTicksMax`{#effect-potionTicksMax} | The longest that the potion effect lasts, in ticks. 20 ticks are one second. | Whole number, 1 or more | `155` |
| **Potion ticks min**<br>`potionTicksMin`{#effect-potionTicksMin} | The shortest that the potion effect lasts, in ticks. 20 ticks are one second. | Whole number, 1 or more | `75` |
| **Particle away**<br>`particleAway`{#effect-particleAway} | How many blocks in front of the player the particles start. | Whole number, 0 to 16 | `5` |
| **Command registry**<br>`commandRegistry`{#effect-commandRegistry} | Commands that run for the player. | [Commands at a player](#commandregistry) | Not set |

## Commands at a player {#commandregistry}

Commands that run at or near a player.

Used by [Effect: Command registry](#effect-commandRegistry).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Raw commands**<br>`rawCommands`{#commandregistry-rawCommands} | The commands that run. | List. Each entry: [command](#command) | **Required** |
| **Command offset X**<br>`commandOffsetX`{#commandregistry-commandOffsetX} | How many blocks east (or west with a minus) of the player the commands run. | Number, -8 to 8 | `0` |
| **Command offset Y**<br>`commandOffsetY`{#commandregistry-commandOffsetY} | How many blocks above (or below with a minus) the player the commands run. | Number, -8 to 8 | `0` |
| **Command offset Z**<br>`commandOffsetZ`{#commandregistry-commandOffsetZ} | How many blocks south (or north with a minus) of the player the commands run. | Number, -8 to 8 | `0` |
| **Command random alt X**<br>`commandRandomAltX`{#commandregistry-commandRandomAltX} | Picks a random spot between -[`commandOffsetX`](#commandregistry-commandOffsetX) and [`commandOffsetX`](#commandregistry-commandOffsetX). | `true` or `false` | `true` |
| **Command random alt Y**<br>`commandRandomAltY`{#commandregistry-commandRandomAltY} | Picks a random spot between -[`commandOffsetY`](#commandregistry-commandOffsetY) and [`commandOffsetY`](#commandregistry-commandOffsetY). | `true` or `false` | `false` |
| **Command random alt Z**<br>`commandRandomAltZ`{#commandregistry-commandRandomAltZ} | Picks a random spot between -[`commandOffsetZ`](#commandregistry-commandOffsetZ) and [`commandOffsetZ`](#commandregistry-commandOffsetZ). | `true` or `false` | `true` |
| **Command all random locations**<br>`commandAllRandomLocations`{#commandregistry-commandAllRandomLocations} | When true, every command gets its own random spot. When false, all of them share one. | `true` or `false` | `true` |

## Command {#command}

Commands that the server runs, with a delay, a time of day and the weather if you like.

Used by [Entities: Raw commands](/iris/studio/settings/entities#rawCommands), [Commands at a player: Raw commands](#commandregistry-rawCommands).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Commands**<br>`commands`{#command-commands} | The commands. `{x}`, `{y}` and `{z}` stand for the position. | List of texts | **Required** |
| **Delay**<br>`delay`{#command-delay} | How many ticks to wait before the commands run. 20 ticks are one second. | Whole number | `0` |
| **Repeat**<br>`repeat`{#command-repeat} | Runs the commands again and again until the server stops. | `true` or `false` | `false` |
| **Repeat delay**<br>`repeatDelay`{#command-repeatDelay} | How many ticks to wait between two runs. 20 ticks are one second. | Whole number | `100` |
| **Time block**<br>`timeBlock`{#command-timeBlock} | The hours of the day in which the commands run. | [Hours of the day](/iris/studio/settings/values#timeblock) | The defaults of [Hours of the day](/iris/studio/settings/values#timeblock) |
| **Weather**<br>`weather`{#command-weather} | The weather in which the commands run. | `NONE`, `DOWNFALL`, `DOWNFALL_WITH_THUNDER` or `ANY`, see [what they do](/iris/studio/settings/spawners#values-weather) | `ANY` |
