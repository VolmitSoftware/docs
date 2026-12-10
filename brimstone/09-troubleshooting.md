---
title: "Brimstone: Troubleshooting"
description: "Common problems with startup, launching, crafting, placed launchers, settings, and languages, and how to fix them"
published: true
date: 2026-11-26T00:00:00.000Z
tags: "brimstone, troubleshooting"
editor: markdown
dateCreated: 2026-11-26T00:00:00.000Z
---

This page lists common problems and what to check for each. For a launch that fails, `/brimstone check` usually names the reason. For console lines, see [console messages](/brimstone/07-diagnostics#console-messages).

## Startup

| Problem | What to check |
|---|---|
| Brimstone does not load and the console reports an unsupported version | Brimstone runs only on Minecraft 26.1 through 26.3 with Java 25 or newer. It stops before downloading anything on other versions. |
| Brimstone does not load and the console shows `Could not resolve dependency` | The first start downloads runtime libraries from Maven Central. Allow outbound HTTPS from the server and restart. Later starts reuse the copy in `plugins/Brimstone/.libs/`. |
| The console shows `Brimstone could not enable` | Usually an invalid `brimstone.toml`. Read the exception that follows, fix the file or delete it to regenerate the defaults, and restart. |
{.dense}

## Launching

| Problem | What to check |
|---|---|
| Left-clicking does nothing and no message appears | The item must come from `/brimstone give`, crafting, or `/brimstone menu`. Ordinary TNT renamed in an anvil is not a launcher. Hold it in the main hand and left-click the air. Clicking a block or a mob does not launch. Another plugin that cancels the click also stops the launch without a message. |
| Launches are refused with no visible reason | Denials are hidden when `presentation.denialChannel = "OFF"` or the player ran `/brimstone toggle notices`. Run `/brimstone check` to see the reason. |
| A player was told launching is off | They ran `/brimstone toggle launching`. Running it again turns launching back on. |
| Spectators cannot launch | `gameplay.spectatorLaunching` is off by default. No bypass permission overrides it. |
| Every launch waits for a cooldown | `gameplay.cooldownTicks` sets the wait, 30 ticks by default. Grant `brimstone.bypass.cooldown` to skip it. |
| A launch needs fuel the player has | Fuel must be the plain item. Named or otherwise customized items do not count. The `love` launcher uses redstone and the `nuke` launcher eight gunpowder. |
| Launches stop after several TNT are in the air | `limits.tntPerPlayer`, `limits.tntPerWorld`, or `limits.tntPerServer` is full. Wait for the TNT to explode, or raise the limit. `brimstone.bypass.limits` skips the TNT limits but not the secondary limits. |
| Launches are refused in a claim or region | Brimstone asks protection plugins whether the player could break blocks there. In a WorldGuard region, non-members need `tnt: allow`. See [WorldGuard flags](/brimstone/06-integrations#flags). |
| Every launch is refused after a WorldGuard error | The WorldGuard integration is degraded, and `/brimstone status` says so. It denies everything until WorldGuard enables again. Fix WorldGuard, or set `access.worldGuard = "DISABLED"`. |
| Launches work in one world but not another | Check `access.worldMode` and `access.worlds`. World names must match exactly. |
| One launcher is refused while others work | The player lacks `brimstone.launch.<id>`, or a permissions plugin denies it. |
{.dense}

## Explosions and effects

| Problem | What to check |
|---|---|
| The TNT explodes but breaks no blocks | The launcher may have `breakBlocks = false`, or protection keeps only the blocks the player could break. `frost`, `smoke`, `airstrike`, `blackhole`, `shockwave`, and `ender` never break blocks. |
| Broken blocks come back and drop nothing | The launcher has `regenerate = true`. Blocks return after `regeneration.delayTicks`. |
| No creepers or fireworks appear | The secondary limits are full, or WorldGuard denies them with `creeper-explosion`, `mob-spawning`, `deny-spawn`, or `firework-damage`. |
| Few or no particles | Check `effects.trailParticles`, `effects.burstParticles`, and `effects.particlesPerTick`. The `low-particles` preset lowers them. The client's own Particles video setting also applies. |
| Effect sounds are missing | Check `sounds.enabled`, `sounds.launch`, `sounds.flight`, `sounds.detonation`, and `sounds.volume`. |
| A nuke cannot be defused | The player must hold `nuke.defuseItem` and right-click the primed nuke before its fuse ends. |
| Active TNT is gone after a restart | Owned effects are never saved with the world. This is intended. |
{.dense}

## Crafting and items

| Problem | What to check |
|---|---|
| A launcher recipe does not work | Check `gameplay.craftingEnabled`, a `craftingCount` above zero, `brimstone.craft` and `brimstone.craft.<id>`, and the world rules. Crafters cannot make launchers. |
| A launcher cannot be placed as a block | Placing needs `gameplay.placeableLaunchers`, `brimstone.place`, and the launcher's launch permission. Otherwise the placement is cancelled. |
| A placed launcher explodes as ordinary TNT | The player who placed it was offline. A placed launcher launches only while its owner is online. |
| A placed launcher drops as an item instead of launching | The owner failed a launch check there, such as permission, world, protection, or limits. |
| A dispenser does nothing with a launcher | `gameplay.dispenserLaunchers` must be on, and a player must have placed the dispenser. Dispensers placed before Brimstone was installed have no owner. The owner must be online and able to launch that type. |
| The detonator does nothing | Using it needs `brimstone.detonate`. It sets off only your own TNT and placed launchers within `detonator.range`, and `detonator.cooldownTicks` limits how often it works. |
{.dense}

## Settings and languages

| Problem | What to check |
|---|---|
| A file edit does not apply | The file may be invalid. The console logs why and keeps the last valid settings. With `hotReload.enabled` off, edits are ignored and not replayed. Turn it back on with `/brimstone config` or restart. |
| Operators see no notice when files change | `hotReload.notifyOperators` is off, or the player lacks `brimstone.config`. The console always logs the result. |
| A selected language stays in English | The download from GitHub failed, and the console says so. Check network access, then run `/brimstone language update`. Messages missing from a language file show in English. |
{.dense}

## Getting help

Run `/brimstone debug dump` and keep the saved report. `/volmit plugins debug` writes a combined report that includes Brimstone. Bring the report and the console log to [Discord](https://volmitsoftware.com/discord) or the [issue tracker](https://github.com/VolmitSoftware/Brimstone/issues).

## Related pages

- [Launchers and effects *What a launch needs, in order*](/brimstone/05-launchers-effects)
- [Configuration *Every setting named on this page*](/brimstone/03-configuration)
- [Diagnostics *Status, reports, and console messages*](/brimstone/07-diagnostics)
{.links-list}
