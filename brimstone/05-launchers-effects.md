---
title: "Brimstone: Launchers and effects"
description: "Launching, crafting, placed launchers, the detonator, the twenty effects, and cleanup"
published: true
date: 2026-11-18T00:00:00.000Z
tags: "brimstone, gameplay, effects"
editor: markdown
dateCreated: 2026-10-08T00:00:00.000Z
---

This page covers how players get and launch TNT, what each effect does, and how Brimstone cleans up what it spawns.

## Launching

Hold a launcher in your main hand and left-click the air. A launch needs, in this order:

1. `general.enabled` on.
2. Not being in spectator mode, unless `gameplay.spectatorLaunching` is on.
3. Your own `/brimstone toggle launching` left on.
4. `brimstone.launch` and `brimstone.launch.<id>`.
5. A world allowed by `access.worldMode`.
6. A finished cooldown. The default is 30 ticks, and leaving and rejoining does not reset it.
7. Permission from [WorldGuard](/brimstone/06-integrations#worldguard) and [other protection plugins](/brimstone/06-integrations#other-protection-plugins), when they apply.
8. Enough fuel. The default is one gunpowder; the `love` launcher uses one redstone and the `nuke` launcher eight gunpowder.
9. Capacity under the [entity limits](/brimstone/03-configuration#limits).

A refused launch costs nothing and shows the reason on the action bar, in chat, or nowhere, as `presentation.denialChannel` sets. Cooldown and fuel denials name the seconds left and the item and count needed. `/brimstone check` reports the same reason without trying.

A successful launch consumes one launcher item plus the fuel. Launchers are recognized by data stored on the item, so ordinary TNT renamed in an anvil does not become a launcher.

The TNT appears just in front of the player's eyes and flies in the aimed direction at the launcher's `velocity`, plus its `lift` straight up. When a wall or low ceiling leaves no room in front of the player, it starts one block above their feet instead. The player's own movement is not added. With `effects.countdown` on, the time left shows above the TNT and turns red for the last three seconds.

## Crafting

When `gameplay.craftingEnabled` is on, each launcher with a `craftingCount` above zero has a shapeless recipe: one ordinary TNT plus its configured material and count. Crafting needs `brimstone.craft`, `brimstone.craft.<id>`, and an allowed world. Automated crafters cannot produce launchers.

## Placed launchers and dispensers

With `gameplay.placeableLaunchers` on, players with `brimstone.place` and the launcher's launch permission can place it as a block. Redstone, fire, flint and steel, or another explosion sets it off as that launcher, popping it up slightly instead of aiming it. Breaking it in survival drops the launcher item. Pistons cannot move a placed launcher, and mobs cannot change it.

A placed launcher launches only while the player who placed it is online. If that player is offline, it goes off as ordinary TNT. The launch uses that player's launch permission, world rules, protection, and limits, but no cooldown or fuel. When a check fails, the launcher drops as an item instead.

With `gameplay.dispenserLaunchers` on, a dispenser fires a launcher in the direction it faces. Only dispensers placed by a player do this, and only while that player is online and could launch the type. A refused launch puts the launcher back in the dispenser. Droppers drop launchers as items, and ordinary TNT still places and dispenses as usual.

## Detonator

The remote detonator is a tripwire hook. Craft it from one tripwire hook, one redstone torch, and one iron ingot while `detonator.crafting` is on, or get one from `/brimstone give detonator <player>`. Using it needs `brimstone.detonate`.

Right-click with the detonator to set off, at once, every TNT you launched and every launcher you placed within `detonator.range` blocks. Other players' TNT is never affected. Uses are limited by `detonator.cooldownTicks`.

## Effects

Each effect has its own launch sound and presentation. Particle and secondary-entity budgets still limit the output, and [`sounds`](/brimstone/03-configuration#sounds) controls the extra sounds.

| Effect | Presentation |
|---|---|
| `notch` | TNT priming sound, flames, and smoke |
| `creeper` | Firework launch sound, repeated hisses, a green flickering creeper-shaped firework, and charged creepers |
| `firework` | Firework launch sound and up to five rockets within 1.5 times the radius, launched three ticks apart; rockets vary their shapes, colors, fades, flicker, and trails |
| `love` | Amethyst chime launch sound, hearts, and critical-hit particles |
| `dj` | Piston launch sound, a 477-position note sequence at two ticks per position, and a bass drum and bass note at detonation |
| `rainbow` | Horse-jump launch sound, chimes that fall steadily in pitch until detonation, and pastel particle colors |
| `water` | Swimming launch sound, dripping water and splash particles, and a swimming sound at detonation |
| `impact` | Arrow launch sound and critical-hit particles; explodes as soon as it lands, hits a wall, or touches a mob or another player |
| `cluster` | Higher TNT priming sound and small flames; scatters four smaller charges at detonation |
| `bouncy` | Slime launch sound and slime particles; rebounds three times, then explodes on the next landing |
| `frost` | Snowball launch sound and snowflakes; freezes and slows nearby mobs and players without breaking blocks |
| `smoke` | Fire-extinguish launch sound and smoke; leaves a cloud that blinds everyone in it except the launching player |
| `mining` | Deepslate-break sound and scrape particles; every block it breaks drops as an item |
| `airstrike` | Rocket launch sound and a red flare; calls five bombs down in a line along the direction the TNT flew |
| `napalm` | Fire-charge sound and dripping lava; spreads fire over the ground and sets mobs and players alight |
| `lightning` | Lightning sound and sparks; strikes the four nearest mobs or players, never the launching player |
| `blackhole` | Respawn-anchor sound and portal particles; pulls everything nearby inward for four seconds, then throws it outward |
| `shockwave` | Breeze sound, a sonic boom, and an expanding ring; throws everything outward without breaking blocks |
| `ender` | Ender-pearl sound and portal particles; scatters everyone nearby and moves the launching player to the blast |
| `nuke` | Beacon sound, a siren during its 15-second fuse, a mushroom cloud, and a crater dug layer by layer |
{.dense}

Trail particles are spread along the path the TNT covered since the previous pulse, centered on the TNT, so fast launchers leave a continuous line. Explosion particles arrive in three waves over four ticks, each wider than the last.

The default `creeper` and `firework` launchers have a `lift` that makes them arc upward even when aimed level. The `creeper` effect spawns one charged creeper per two blocks of radius, rounded up, from one to eight. Each creeper is placed on solid ground within three blocks above or below its spot, so it does not start inside a crater wall. Firework rockets that would start inside a block move up to three blocks higher. With `effects.creeperAI` off, those creepers stand still and cannot explode until they expire.

`impact`, `bouncy`, and `cluster` still explode when their fuse ends first. Each `bouncy` rebound keeps most of its horizontal speed, and the TNT also rebounds off walls.

A `cluster` detonation scatters four charges with half-second to one-and-a-half-second fuses. Each explodes with 40 percent of the radius, at least 1, and never starts fires. The charges count against the secondary [limits](/brimstone/03-configuration#limits), and `/brimstone clear` removes them.

`frost` and `smoke` never break blocks or deal explosion damage, and their `radius` sets how far they reach. `frost` reaches at least 1.5 blocks. It freezes each mob or player in reach, the launching player included, for 15 seconds and gives them Slowness II for 5 seconds. `smoke` reaches 1.5 to 8 blocks. Its cloud lasts eight seconds and gives Blindness for 2.5 seconds each second to everyone in reach except the launching player. `/brimstone clear` stops a cloud early.

The `dj` sequence stops at detonation or after one pass. The full sequence needs a `fuseTicks` of at least 954, and the default 80-tick fuse plays about the first 39 positions, roughly four seconds.

### Area effects

The TNT of `frost`, `smoke`, `airstrike`, `blackhole`, `shockwave`, and `ender` never breaks blocks, starts fires, or deals explosion damage; its `radius` only sets the effect's reach. Airstrike bombs explode normally.

The `airstrike` bombs fall from 24 blocks above the blast, spaced the radius apart (at least 2.5 blocks), starting a second and a half after detonation and four ticks apart. When the TNT had no horizontal motion, the line takes a random direction. The bombs count against the secondary limits and use the launcher's flags.

`napalm` reaches 2.5 times the radius, from 3 to 12 blocks. Its fire lands only on open ground next to solid blocks and needs both TNT and fire permission from protection plugins at each spot. Mobs and players in reach burn for five seconds. With `breakBlocks` off or `regenerate` on, it starts no ground fire.

`lightning` reaches three times the radius, from 6 to 16 blocks, and strikes one target every four ticks. Each strike deals 5 damage while `damageEntities` is on. The bolts are visual and start no fires.

`blackhole` reaches 1.5 times the radius, from 3 to 12 blocks, and moves mobs, players, items, and vehicles but not the launching player or spectators. Pulled entities take no fall damage. `shockwave` reaches twice the radius, from 4 to 16 blocks, and deals 2 to 6 damage to everything but the launching player while `damageEntities` is on; the launching player is still thrown.

`ender` reaches 1.5 times the radius, from 3 to 10 blocks. Each mob or player in reach, other than the launching player and spectators, moves to a safe spot 6 to 12 blocks away in a loaded chunk. The launching player then moves to standing room near the blast, keeping the way they faced, when protection allows TNT there and they are in the same world.

### Nuke

The `nuke` fuse is 300 ticks. While it burns, any player holding `nuke.defuseItem` can right-click it to defuse it, which removes it without an explosion or a drop. After the blast, the crater grows outward layer by layer every `nuke.layerTicks` ticks until it reaches `nuke.craterRadius`. Each crater block needs the same protection checks as an explosion. Blocks with a blast resistance of 1200 or more, such as obsidian and bedrock, stay. With `breakBlocks` off, or `craterRadius` no larger than 80 percent of the radius, there is no crater.

### Explosion flags

`breakBlocks`, `damageEntities`, and `regenerate` apply to every launcher, its explosion, and its effect.

- With `breakBlocks` off, the explosion breaks nothing and starts no fires, while its blast, knockback, and effect still happen. Item frames and paintings near the blast stay up.
- With `damageEntities` off, the explosion and the effect's own damage spare players, animals, and vehicles. Status effects such as frost, smoke, and fire still apply.
- With `regenerate` on, broken blocks drop nothing and come back after `regeneration.delayTicks`. TNT blocks, containers, and other block entities stay standing, and the launcher starts no fires.

A radius of zero is not a harmless mode: an effect can still create secondary entities, sounds, and particles. Use `breakBlocks = false` and `damageEntities = false` for a launcher that only puts on a show.

## Cleanup

`/brimstone clear` removes owned TNT, cluster charges, airstrike bombs, creepers, and fireworks, and stops smoke clouds, black holes, and shockwaves. It leaves other entities alone. `clear player <name>` and `clear world <name>` limit it to one player's or one world's effects. `/brimstone status` reports TNT and secondary effects separately.

Owned effects are not saved with the world. Secondary effects expire after `effects.secondaryLifetimeTicks`, and chunk unload releases their place in the limits. Any owned effect found at startup or on chunk load that Brimstone is not tracking is removed.

When the plugin is disabled, Brimstone removes its owned effects. A full Folia shutdown only releases its counts, because the regions have already stopped.

## Related pages

- [Configuration *Launcher definitions, limits, sounds, regeneration, and the nuke and detonator settings*](/brimstone/03-configuration)
- [Commands and permissions *`give`, `clear`, `check`, and launch permissions*](/brimstone/02-commands-permissions)
- [Integrations *How WorldGuard flags apply to each effect*](/brimstone/06-integrations)
{.links-list}
