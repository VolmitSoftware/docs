---
title: "Skill - Chronos"
description: "Chronos XP sources, adaptations, controls, and configuration"
published: true
date: 2026-12-23T11:35:14.211Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Chronos gains XP from movement, sleep, Speed effects, and survival time. Carrying a clock raises payouts, with the largest bonus in the off hand. Low movement reduces XP, while varied recent actions add a bonus. Its 13 adaptations store and spend time, throw time bombs, create stasis, rewind players, extend potion effects, improve survival, and accelerate nearby blocks.

[Watch the Chronos Masterwork walkthrough](/adapt/masterworks/chronos) to see **Stop the Clock**, the 3 masteries, the capstone and each adaptation’s bonuses.

**Reaching level 15**

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Reaching level 15" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/chronos/level_up.9046dd415d1d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reaching level 15, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/chronos/level_up-pack.201bd0ca9573-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reaching level 15, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/chronos/level_up-plain.d4e696d8f403-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

## Player controls

Every adaptation has an Enabled control in its level screen. These controls change only your player data; the server controls permitted values, defaults and locks. Personal settings never bypass learned levels, permissions, costs, cooldowns or server limits.

| Adaptation | Additional controls |
|---|---|
| Aberrant Touch (`chronos-aberrant-touch`) | `clock-sounds`: Clock sounds; `passive-targets`: Passive targets; `player-targets`: Player targets; `food-reserve`: Keep at least eight food points |
| Accelerate (`chronos-accelerate`) | `crops`: Crop acceleration; `furnaces`: Furnace acceleration; `brewing`: Brewing acceleration; `radius`: Acceleration radius |
| Hourglass Guard (`chronos-hourglass-guard`) | `clock-sounds`: Clock sounds; `death-save-priority`: First, Normal, or Last |
| Instant Recall (`chronos-instant-recall`) | `clock-click`: Clock-click trigger; `sprint-click`: Sprint-click trigger; `sneak-trigger`: Sneak trigger; `double-jump`: Double-jump trigger; `left-click`: Left clicks; `right-click`: Right clicks; `air-clicks`: Air clicks; `block-clicks`: Block clicks; `clock-sounds`: Clock sounds; `sneak-sprint`: Sneak also requires sprint; `sneak-clock`: Sneak also requires held clock; `jump-sprint`: Double-jump also requires sprint; `jump-clock`: Double-jump also requires held clock |
| Overtime (`chronos-overtime`) | `shorten-harmful`: Shorten harmful effects; `speed`: Speed; `jump-boost`: Jump Boost; `regeneration`: Regeneration; `resistance`: Resistance; `fire-resistance`: Fire Resistance; `water-breathing`: Water Breathing; `invisibility`: Invisibility; `night-vision`: Night Vision; `health-boost`: Health Boost; `absorption`: Absorption; `saturation`: Saturation; `luck`: Luck; `slow-falling`: Slow Falling; `dolphins-grace`: Dolphins Grace; `hero-of-the-village`: Hero Of The Village; `haste`: Haste; `strength`: Strength |
| Pocket Watch (`chronos-pocket-watch`) | `require-sneak`: Hold sneak while falling |
| Rewind (`chronos-rewind`) | `rescue` sets the health threshold to 25% (default), 50% or manual only. `clock-sounds` controls sound and `require-clock` requires a clock for the manual gesture. |
| Stasis Field (`chronos-stasis-field`) | `clock-sounds`: Clock sounds; `offhand-shard`: Require shard in offhand |
| Temporal Echo (`chronos-temporal-echo`) | `melee` enables the shade and target return. `arrow`, `snowball`, `egg` and `ender-pearl` control projectile echoes separately. |
| Time Bomb (`chronos-time-bomb`) | `clock-sounds`: Clock sounds; `private-visuals`: Owner-only field visuals |
| Time in a Bottle (`chronos-time-bottle`) | `extension` sets the most extra time to buy per field. `clock-sounds` controls sound. `trees`, `furnaces`, `brewing`, `campfires`, `growth` and `animals` select targets. |

Trigger options can restrict the server’s enabled inputs and add sprint or held-clock requirements. An eligible Manual Blink owns the double-jump gesture ahead of Instant Recall, including during its cooldown; Recall’s other enabled inputs remain available. Clock sounds remain subject to the server sound gate. Borrowed Time always repays existing damage debt. Pocket Watch’s automatic falling mode still requires any server-required clock and shares its existing airtime budget. Changing Pocket Watch preferences ends its own current slow-fall pulse while preserving unrelated potion effects and the spent airtime budget. Time Bomb presentation choices are captured for each deployed field and never alter its mechanics. Overtime’s individual effect toggles only filter its supported beneficial effects, and harmful shortening still requires maximum level.

Toggle defaults preserve the standard behavior. Size and rate presets default to Full; material, ore and structure filters default to the standard selection. Confirmation, additional gesture restrictions and reserves are off by default. Server policies are configured as `[playerPreferences.<control-id>]` in the adaptation’s TOML file.

## Adaptations

### Time in a Bottle (`chronos-time-bottle`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Time in a Bottle" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/time_bottle.1b6c858ca3b7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Time in a Bottle" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/time_bottle.6db03583e304-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Time in a Bottle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/time_bottle-pack.8ee7c08ee892-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Time in a Bottle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/time_bottle-plain.a65012e64305-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 6 knowledge

Carry a charged bottle in your inventory to pay for Instant Recall. You can also set **Extension** to buy extra time for Stasis Field and Time Bomb. Choose a limit of one to four extra seconds. The total prices are 12, 36, 84 and 180 stored seconds respectively. Each cast buys the longest extension you can afford within that limit. The default is off.

Shapeless recipe `chronos-time-bottle` is `CLOCK` + `POTION` + `GLASS_BOTTLE`, and the potion must be `SWIFTNESS`. The first carried bottle that is not full charges; with `chargeAllCarriedBottles` every carried bottle charges. Right-click spends stored time on furnaces, smokers, blast furnaces, brewing stands, campfires, growable blocks, or Ageable entities. Furnaces and brewing stands need container access. Campfires and growables need block-place permission. A sapling generates a tree only when nothing protects the space that tree would fill. Blocks in the server's [`blacklistedGrowables`](/adapt/01-installation-configuration#growth-blacklist) list are not grown, and the bottle spends no stored time on them.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `playClockSounds` | `true` | Plays the clock charge, spend, and reject sounds. |
| `baseMaxStoredSeconds` | `900` | Stored-time cap in seconds at level 0. |
| `maxStoredSecondsPerLevel` | `180` | Extra stored-time cap in seconds per level. |
| `chargePerSecond` | `0.1` | Stored seconds gained per real second of carrying. |
| `chargePerSecondPerLevel` | `0.02` | Extra stored seconds gained per real second per level. |
| `chargeAllCarriedBottles` | `false` | Charges every carried bottle instead of only the first one that is not full. |
| `maxPlayersPerPass` | `32` | Learned players charged in one charge pass. |
| `baseCookTicksPerStoredSecond` | `20` | Furnace cook ticks bought per stored second at level 0. |
| `cookTicksPerSecondPerLevel` | `3` | Extra furnace cook ticks per stored second per level. |
| `maxCookTicksPerUse` | `140` | Cook ticks a single furnace click can add at level 0. |
| `maxCookTicksPerUsePerLevel` | `35` | Extra cook ticks per click per level. |
| `furnaceSpendMultiplier` | `1` | Stored-time price multiplier for furnace targets. |
| `baseBrewingTicksPerStoredSecond` | `20` | Brewing ticks bought per stored second at level 0. |
| `brewingTicksPerSecondPerLevel` | `3` | Extra brewing ticks per stored second per level. |
| `maxBrewingTicksPerUse` | `140` | Brewing ticks a single click can add at level 0. |
| `maxBrewingTicksPerUsePerLevel` | `35` | Extra brewing ticks per click per level. |
| `brewingSpendMultiplier` | `1.05` | Stored-time price multiplier for brewing stands. |
| `baseCampfireTicksPerStoredSecond` | `20` | Campfire cook ticks bought per stored second at level 0. |
| `campfireTicksPerSecondPerLevel` | `3` | Extra campfire ticks per stored second per level. |
| `maxCampfireTicksPerUse` | `160` | Campfire ticks a single click can add at level 0. |
| `maxCampfireTicksPerUsePerLevel` | `40` | Extra campfire ticks per click per level. |
| `campfireSpendMultiplier` | `0.9` | Stored-time price multiplier for campfires. |
| `baseEntityAgeTicksPerStoredSecond` | `20` | Age ticks bought per stored second at level 0. |
| `entityAgeTicksPerSecondPerLevel` | `4` | Extra age ticks per stored second per level. |
| `maxEntityAgeTicksPerUse` | `180` | Age ticks a single click can add at level 0. |
| `maxEntityAgeTicksPerUsePerLevel` | `55` | Extra age ticks per click per level. |
| `entitySpendMultiplier` | `1.35` | Stored-time price multiplier for Ageable entities. |
| `maxGrowthStepsPerUse` | `6` | Growth stages a single click can advance at level 0. |
| `maxGrowthStepsPerUsePerLevel` | `2` | Extra growth stages per click per level. |
| `allowSaplingTreeGeneration` | `true` | Lets a fully grown sapling attempt to generate a tree. |
| `saplingGrowChanceBase` | `0.18` | Chance per attempt that a sapling advances, 0-1. |
| `saplingGrowChancePerLevel` | `0.04` | Extra sapling advance chance per level, 0-1. |
| `growthCostMultiplier` | `1` | Global multiplier on the stored-second price of one growth step. |
| `growthCostReductionPerLevel` | `0.05` | Fraction shaved off the growth price per level. |
| `minGrowthCostLevelScale` | `0.45` | Floor on the level-based growth price multiplier. |
| `minGrowthStepSeconds` | `0.06` | Minimum stored seconds charged for one growth step. |
| `saplingGrowthSteps` | `2` | Stages assumed for a sapling when pricing growth. |
| `stemGrowthSteps` | `7` | Stages assumed for melon and pumpkin stems. |
| `berryGrowthSteps` | `3` | Stages assumed for berry bushes. |
| `vineGrowthSteps` | `5` | Stages assumed for vines. |
| `caveVineGrowthSteps` | `5` | Stages assumed for cave vines. |
| `kelpGrowthSteps` | `5` | Stages assumed for kelp. |
| `defaultGrowthSteps` | `4` | Stages assumed for anything not listed. |
| `cropNaturalSeconds` | `300` | Seconds a crop is assumed to take to grow naturally. |
| `netherWartNaturalSeconds` | `420` | Seconds nether wart is assumed to take naturally. |
| `saplingNaturalSeconds` | `900` | Seconds a sapling is assumed to take naturally. |
| `stemNaturalSeconds` | `660` | Seconds a stem is assumed to take naturally. |
| `berryBushNaturalSeconds` | `260` | Seconds a berry bush is assumed to take naturally. |
| `vineNaturalSeconds` | `300` | Seconds a vine is assumed to take naturally. |
| `caveVineNaturalSeconds` | `280` | Seconds a cave vine is assumed to take naturally. |
| `kelpNaturalSeconds` | `240` | Seconds kelp is assumed to take naturally. |
| `defaultGrowableNaturalSeconds` | `420` | Seconds assumed for anything not listed. |
| `cropCostMultiplier` | `1` | Price multiplier for crops. |
| `netherWartCostMultiplier` | `1.2` | Price multiplier for nether wart. |
| `saplingCostMultiplier` | `2.2` | Price multiplier for saplings. |
| `stemCostMultiplier` | `1.4` | Price multiplier for stems. |
| `berryBushCostMultiplier` | `0.8` | Price multiplier for berry bushes. |
| `vineCostMultiplier` | `0.85` | Price multiplier for vines. |
| `caveVineCostMultiplier` | `0.9` | Price multiplier for cave vines. |
| `kelpCostMultiplier` | `0.75` | Price multiplier for kelp. |
| `defaultGrowableCostMultiplier` | `1` | Price multiplier for anything not listed. |
| `xpPerCookTick` | `0.08` | XP per furnace cook tick added. |
| `xpPerBrewTick` | `0.08` | XP per brewing tick added. |
| `xpPerCampfireTick` | `0.08` | XP per campfire tick added. |
| `xpPerEntityAgeTick` | `0.06` | XP per entity age tick added. |
| `xpPerGrowthStep` | `2` | XP per growth stage advanced. |
| `maxXPPerUse` | `55` | Ceiling on XP from a single spend. |
| `baseFactorCap` | `4` | On modded servers: highest tick factor a bottle reaches at level 1. |
| `factorCapPerLevel` | `2` | On modded servers: tick factor cap added per level after the first. |
| `maxAccelerationFactor` | `16` | On modded servers: server-wide ceiling on the tick factor of any bottle. |
| `accelerationTicks` | `600` | On modded servers: longest single acceleration, in ticks. |
| `secondsPerExtraSecond` | `0.5` | On modded servers: stored seconds spent for each extra second an accelerated block runs. |
| `xpPerAcceleratedTick` | `0.02` | On modded servers: skill XP per extra tick an accelerated block runs. |
| `masterworkStopCostSeconds` | `20` | Masterwork: stored seconds spent to stop a creature a Chronos slow holds. |
| `masterworkStopTicks` | `40` | Masterwork: ticks a stopped creature is held in place. |

The stored-second price of one growth step is `naturalSeconds / steps`, times the profile multiplier, times `growthCostMultiplier`, times the level scale, floored at `minGrowthStepSeconds`.

### Aberrant Touch (`chronos-aberrant-touch`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Aberrant Touch" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/aberrant_touch.9de081ab960a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Aberrant Touch" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/aberrant_touch.e27e4673d657-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Aberrant Touch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/aberrant_touch-pack.63a6c7262922-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Aberrant Touch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/aberrant_touch-plain.b60f36473514-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 6 knowledge, then 7 per level

Melee hits apply stacking slowness, and the stack threshold roots a mob. A player gets a shorter, weaker slow in place of the root.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `playClockSounds` | `true` | Plays the touch sounds. |
| `durationAddTicks` | `30` | Slowness ticks added per hit at level 0. |
| `durationPerLevelTicks` | `6` | Extra slowness ticks per hit per level. |
| `playerDurationCapTicks` | `80` | Hard cap on slowness ticks against a player. |
| `playerAmplifierCap` | `1` | Hard cap on slowness amplifier against a player. |
| `entityDurationCapTicks` | `120` | Cap on slowness ticks against a non-player at level 0. |
| `entityDurationCapPerLevelTicks` | `10` | Extra non-player slowness tick cap per level. |
| `entityAmplifierCap` | `4` | Cap on slowness amplifier against a non-player. |
| `hungerCost` | `1.0` | Food points spent per proc. |
| `minimumFoodLevel` | `4` | Food level required for the touch to proc at all. |
| `rootAtStacks` | `5` | Stacks on one target that trigger the root. |
| `rootDurationTicks` | `20` | Root duration in ticks. |
| `masteryStillPointStacks` | `2` | Mastery Still Point: stacks one hit adds to a mob inside your own Stasis Field. |
| `rootAmplifier` | `10` | Slowness amplifier used for the root. |
| `playerRootDurationTicks` | `10` | Ticks of the heavy slow a player gets in place of the root. |
| `playerRootAmplifier` | `3` | Slowness amplifier a player gets in place of the root; 3 is Slowness IV. |
| `stackResetMillis` | `2500` | Milliseconds without a hit before a target's stacks clear. |
| `cooldownMillis` | `250` | Minimum milliseconds between procs. |
| `xpPerProc` | `4` | XP per proc at level 0. |
| `xpPerLevel` | `1.25` | Extra XP per proc per level. |
| `masterworkSpreadRadius` | `4` | Masterwork: radius in blocks around a rooted mob in which other hostiles take one stack of slowed time. |
| `masterworkSpreadMaxTargets` | `8` | Masterwork: most hostiles one root spreads slowed time to. |

### Instant Recall (`chronos-instant-recall`)

**15 seconds**

<div class="adapt-demo">
<video aria-label="First-person demonstration of 15 seconds" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/instant_recall-full.495d2a9f6a13-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of 15 seconds" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/instant_recall-full.32dd1e9d9220-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of 15 seconds, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/instant_recall-full-pack.93b206a9e7d3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of 15 seconds, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/instant_recall-full-pack.1eb194df3f6d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of 15 seconds, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/instant_recall-full-plain.5c1f97d26c15-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of 15 seconds, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/instant_recall-full-plain.68ac468f564d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

<div class="adapt-demo">
<video aria-label="First-person demonstration of Instant Recall" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/instant_recall.9b27ee9c641f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Instant Recall" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/instant_recall.baf8a2f0c80e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Instant Recall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/instant_recall-pack.b42db1ab2d5a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Instant Recall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/instant_recall-plain.58902677423d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 3 knowledge

Press Recall or click with a clock to rewind your position, health and hunger. Your inventory stays as it is. The clock is reusable. You pay 12 stored seconds from carried Time in a Bottle items for each started second you travel back. Level 1 reaches five seconds into the past. Level 5 reaches fifteen seconds and costs up to three minutes of stored time. The charge is taken when Recall starts, even if you are interrupted afterward.

Recalling out of a Time Bomb restores your flight permissions. The server can also enable sprint-click, one sneak press or a double-tap jump. All three are off by default.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `playClockSounds` | `true` | Plays the recall sounds. |
| `rewindAnimationDurationMillis` | `1000` | Target length of the rewind animation in milliseconds. |
| `rewindAnimationTicks` | `18` | Fallback tick count used only when the duration value is invalid. |
| `rewindUseTemporarySpectator` | `true` | Puts the player in spectator during the animation so the camera passes through blocks. |
| `rewindUseClientCamera` | `true` | Anchors a client-side camera during the rewind so the server position only moves at the end. |
| `rewindTeleportXpSuppressExtraTicks` | `10` | Extra ticks after a recall during which teleport XP and stats are suppressed. |
| `enableClockClickTrigger` | `true` | Enables plain click-with-clock activation. |
| `clockClickLeftClick` | `true` | Allows left-click for the clock-click trigger. |
| `clockClickRightClick` | `true` | Allows right-click for the clock-click trigger. |
| `enableSprintClickTrigger` | `false` | Enables sprint-plus-click activation. |
| `sprintClickLeftClick` | `false` | Allows left-click for the sprint-click trigger. |
| `sprintClickRightClick` | `true` | Allows right-click for the sprint-click trigger. |
| `allowAirClicks` | `true` | Lets air clicks fire the enabled click triggers. |
| `allowBlockClicks` | `true` | Lets block clicks fire the enabled click triggers. |
| `enableSingleSneakTrigger` | `false` | Enables one sneak press as an activation. |
| `singleSneakRequiresSprint` | `false` | Requires sprinting for the single-sneak trigger. |
| `singleSneakRequiresClockInHand` | `true` | Requires a clock in either hand for the single-sneak trigger. |
| `enableDoubleJumpTrigger` | `false` | Enables double-tap jump as an activation. |
| `doubleJumpRequiresSprint` | `false` | Requires sprinting for the double-jump trigger. |
| `doubleJumpRequiresClockInHand` | `true` | Requires a clock in either hand for the double-jump trigger. |
| `initialHistorySeconds` | `5` | Seconds of history available at level 1. |
| `extraHistorySeconds` | `2.5` | Additional seconds per level, capped at 15 seconds of total history. |
| `cooldownPaddingSeconds` | `1` | Seconds added on top of the rewind window to form the cooldown. |
| `snapshotIntervalMillis` | `50` | Milliseconds between position snapshots. |
| `historyPaddingSeconds` | `2` | Extra seconds of snapshot history kept beyond the max rewind window. |
| `rewindProtectionTicks` | `25` | Ticks of damage protection after a rewind lands. |
| `xpPerDistanceBlock` | `0.35` | XP per block of distance recovered. |
| `xpPerHealthPoint` | `0.85` | XP per health point restored. |
| `xpPerHungerPoint` | `0.7` | XP per food point restored. |
| `xpPerSaturationPoint` | `0.18` | XP per saturation point restored. |
| `xpLevelMultiplierPerLevel` | `0.08` | Extra XP multiplier per adaptation level. |
| `xpMinRawReward` | `1.35` | Raw reward below which the recall pays nothing beyond the minimum. |
| `xpMinAward` | `0.5` | Floor on XP for a paying recall. |
| `xpMaxAward` | `36` | Ceiling on XP for one recall. |
| `xpCrossWorldDistanceCredit` | `16` | Distance in blocks credited when the recall crosses worlds. |
| `xpDiminishWindowMillis` | `45000` | Window in which repeated recalls lose value. |
| `xpDiminishMinMultiplier` | `0.18` | Floor on the diminishing multiplier. |
| `xpRepeatWindowMillis` | `180000` | Window in which recalling between the same two spots counts as a repeat. |
| `xpRepeatSourceRadius` | `3.5` | Blocks within which a start point counts as the same start point. |
| `xpRepeatTargetRadius` | `3.5` | Blocks within which a destination counts as the same destination. |
| `xpRepeatPenaltyMultiplier` | `0.2` | Multiplier applied to XP for a repeated route. |
| `masterworkSlowRadius` | `5` | Masterwork: radius in blocks around the spot a recall leaves in which creatures are slowed. |
| `masterworkSlowTicks` | `60` | Masterwork: duration of that slow, in ticks. |
| `masterworkSlowAmplifier` | `2` | Masterwork: Slowness amplifier of that slow. |

### Time Bomb (`chronos-time-bomb`)

**Four extra seconds**

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Four extra seconds" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/time_bomb-extended.da5774fe5b02-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Four extra seconds, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/time_bomb-extended-pack.1e60a616d6f5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Four extra seconds, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/time_bomb-extended-plain.736d7233c770-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

<div class="adapt-demo">
<video aria-label="First-person demonstration of Time Bomb" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/time_bomb.043449c3c8e6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Time Bomb" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/time_bomb.d1e95dc800c5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Time Bomb, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/time_bomb-pack.18def2cbbe07-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Time Bomb, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/time_bomb-pack.7d94e043a7be-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Time Bomb, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/time_bomb-plain.e7cca76f76a1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Time Bomb, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/time_bomb-plain.dc471f3049f3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 7 knowledge, then 8 per level

Shapeless recipe `chronos-time-bomb` is `SNOWBALL` + `CLOCK` + `DIAMOND` + `SAND` and produces a lingering potion. Right-click throws it. The field slows entities, applies mining fatigue, pins airborne players, and stops projectiles that enter it. A throw during cooldown plays a reject sound and is cancelled. Projectiles overlapping Stasis Field stay frozen until both effects release them, then regain their original gravity and motion.

Enemies in the field take 25% more damage from every source, and keep the bonus for 1.5 seconds after the field ends or they leave it. A projectile that was inside the field at any point deals 25% more damage on its first hit, frozen ones included. Overlapping Chronos fields give each bonus once; a field projectile hitting an enemy inside a field gets both.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `playClockSounds` | `true` | Plays the arm, tick, and reject sounds. |
| `baseRadius` | `6` | Field radius in blocks at level 0. |
| `radiusPerLevel` | `1.5` | Extra field radius in blocks per level. |
| `baseDurationTicks` | `60` | Field lifetime in ticks at level 0. |
| `durationPerLevelTicks` | `25` | Extra field lifetime in ticks per level. |
| `cooldownMillis` | `15000` | Milliseconds between throws. |
| `fieldCenterYOffset` | `1.25` | Blocks the field center sits above the impact point. |
| `slownessAmplifier` | `2` | Slowness amplifier applied to entities in the field. |
| `casterSlownessAmplifier` | `1` | Slowness amplifier applied to the thrower. |
| `fatigueAmplifier` | `1` | Mining fatigue amplifier applied in the field. |
| `freezePlayersInAir` | `true` | Pins airborne players in place instead of only slowing them. |
| `accumulateFrozenImpulse` | `true` | Stores the motion a frozen entity tried to apply and releases it on thaw. |
| `frozenImpulseMinMagnitude` | `0.03` | Motion below this magnitude is not stored. |
| `frozenImpulseSampleCap` | `2.8` | Ceiling on a single stored motion sample. |
| `frozenImpulseReleaseCap` | `7.5` | Ceiling on the motion released when an entity thaws. |
| `effectRefreshTicks` | `24` | Duration in ticks of each reapplied effect pulse. |
| `showFieldSphere` | `true` | Draws the sphere outline. |
| `fieldSphereParticleCount` | `280` | Particles requested per sphere refresh, before per-field caps. |
| `fieldSphereRefreshMillis` | `100` | Milliseconds between sphere refreshes. |
| `fieldTickSoundIntervalMillis` | `325` | Starting milliseconds between field tick sounds. |
| `fieldTickMinIntervalMillis` | `70` | Shortest the field tick interval can get. |
| `fieldTickPitchStart` | `0.42` | Pitch of the first field tick. |
| `fieldTickPitchEnd` | `1.96` | Pitch of the last field tick. |
| `fieldTickPitchCurveExponent` | `3.75` | Exponent shaping the pitch ramp. Higher values hold the low pitch longer. |
| `fieldTickAccelerationFactor` | `0.82` | Multiplier applied to the tick interval each tick, speeding the sound up. |
| `maxActiveFields` | `32` | Concurrent temporal fields the server will run. |
| `fieldScanIntervalMillis` | `250` | Milliseconds between entity scans per field. |
| `maxRegionScansPerCycle` | `64` | Loaded-region scans shared by all fields per cycle. |
| `maxRegionScansPerField` | `8` | Loaded-region scans one field gets per cycle. |
| `maxEntitiesPerScanCycle` | `512` | Entities scheduled for evaluation per cycle across all fields. |
| `maxEntitiesPerField` | `64` | Entities one field evaluates per cycle. |
| `maxEntitiesPerRegion` | `64` | Entities read from one owned region during a scan. |
| `maxFrozenEntitiesPerTick` | `256` | Frozen non-player entities reconciled per tick. |
| `maxFrozenPlayersPerTick` | `128` | Frozen players reconciled per tick. |
| `maxFieldFxParticlesPerTick` | `512` | Field particles shared by all fields per tick. |
| `maxFieldFxParticlesPerField` | `48` | Field particles one field gets per tick. |
| `maxFieldSphereParticlesPerField` | `36` | Sphere particles one field emits per refresh. |
| `maxFreezeFxParticlesPerScan` | `256` | Freeze-impact particles shared by all fields per scan cycle. |
| `maxFreezeFxParticlesPerField` | `24` | Freeze-impact particles one field gets per scan cycle. |
| `xpOnCast` | `28` | XP per bomb thrown at level 0. |
| `xpPerLevel` | `3` | Extra XP per bomb per level. |
| `thrownVelocity` | `1.5` | Speed the bomb leaves the hand at, in blocks per tick; 1.5 is a snowball's. |
| `damageTakenBonus` | `0.25` | Extra damage enemies inside take from every source, as a fraction. Overlapping fields do not stack. |
| `projectileDamageBonus` | `0.25` | Extra damage on the first hit of a projectile that was inside, as a fraction. Does not apply to you or your pets. |
| `lingerTicks` | `30` | Ticks enemies keep the damage taken bonus after the field ends or they leave it. |

### Temporal Echo (`chronos-temporal-echo`)

**Offensive rewind**

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Offensive rewind" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/temporal_echo-return.cda19252b8ce-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Offensive rewind, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/temporal_echo-return-pack.294e817042f6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Offensive rewind, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/temporal_echo-return-plain.ca4aa0431d6c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Melee shade**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Melee shade" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/temporal_echo-melee.677c6178c11a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Melee shade" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/temporal_echo-melee.236623917474-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Melee shade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/temporal_echo-melee-pack.b86400bda6cd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Melee shade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/temporal_echo-melee-pack.b4e3b63528e1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Melee shade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/temporal_echo-melee-plain.4af3656ec3b1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Melee shade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/temporal_echo-melee-plain.0def1ed033c8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

<div class="adapt-demo">
<video aria-label="First-person demonstration of Temporal Echo" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/temporal_echo.890f4ed4c681-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Temporal Echo" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/temporal_echo.2d8625605989-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Temporal Echo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/temporal_echo-pack.ade4bf1c48fb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Temporal Echo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/temporal_echo-pack.20a3d5781ebe-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Temporal Echo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/temporal_echo-plain.7b0111604e46-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Temporal Echo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/temporal_echo-plain.b1cee0d25117-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 5 knowledge

After a melee hit, a shade swings the same item five ticks later for 45% of the original damage before defenses. Both you and the target must stay within five blocks of where you struck, with a clear line of sight between you.

To pull a target back instead, sneak and land a melee hit with a clock in your off hand. Two seconds later the target returns to the impact spot if it moved at least half a block, the spot is safe and both of you are still within 12 blocks. This leaves damage intact. Mounted targets and targets carrying passengers are ineligible.

Arrows, snowballs, eggs and ender pearls echo once after a delay at reduced velocity.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `meleeShare` | `0.45` | Fraction of melee damage the shade repeats before defenses. |
| `echoDelayTicksBase` | `18` | Ticks between the original shot and the echo at level 0. |
| `echoDelayTicksFactor` | `10` | Tick adjustment applied per level to the echo delay. |
| `echoVelocityFactorBase` | `0.45` | Fraction of the original velocity the echo starts with at level 0. |
| `echoVelocityFactorFactor` | `0.45` | Velocity fraction gained per level. |
| `maxEchoVelocityFactor` | `0.92` | Ceiling on the echo velocity fraction. |
| `cooldownMillisBase` | `5000` | Milliseconds between echoes at level 0. |
| `cooldownMillisFactor` | `2600` | Milliseconds of cooldown removed as level rises. |
| `xpPerEcho` | `12` | XP per echo produced. |
| `masterworkRootTicks` | `20` | Masterwork: ticks an echo roots a creature already under slowed time. |
| `masterworkRootAmplifier` | `10` | Masterwork: Slowness amplifier of that root where ticks do not scale. |

### Stasis Field (`chronos-stasis-field`)

**Side view**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Side view" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/stasis_field-side.45f1e3cef59f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Side view" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/stasis_field-side.5d12597fcc36-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Side view, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/stasis_field-side-pack.7ef1804c2b51-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Side view, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/stasis_field-side-pack.06b23a71e918-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Side view, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/stasis_field-side-plain.e5df2e529b97-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Side view, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/stasis_field-side-plain.57411d064b45-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Four extra seconds**

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Four extra seconds" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/stasis_field-extended.3ffc4000922c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Four extra seconds, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/stasis_field-extended-pack.3252defcb067-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Four extra seconds, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/stasis_field-extended-plain.a524dde2fe49-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stasis Field" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/stasis_field.377bd5b0f5ea-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stasis Field" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/stasis_field.edc89b796c50-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stasis Field, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/stasis_field-pack.4ca6aea5a316-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stasis Field, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/stasis_field-pack.797f687d5122-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stasis Field, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/stasis_field-plain.ee66e55f7a5b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stasis Field, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/stasis_field-plain.ec0993228653-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 6 knowledge, then 7 per level

Hold an amethyst shard and sneak-right-click air or a permitted block. The bubble freezes projectiles and pins mobs inside it. Projectiles shared with Time Bomb resume only after both effects release them, unless projectile removal is enabled.

Enemies in the bubble, other players included where PvP is allowed, take 25% more damage from every source and keep it for 1.5 seconds after the bubble ends or they leave. A projectile that was inside the bubble deals 25% more damage on its first hit, frozen ones included. The bonuses never stack across overlapping fields.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `playClockSounds` | `true` | Plays the bubble sounds. |
| `consumeShard` | `true` | Takes the amethyst shard on cast. |
| `baseRadius` | `7` | Bubble radius in blocks at level 0. |
| `radiusPerLevel` | `1.5` | Extra bubble radius in blocks per level. |
| `baseDurationMillis` | `6000` | Bubble lifetime in milliseconds at level 0. |
| `durationPerLevelMillis` | `1500` | Extra bubble lifetime in milliseconds per level. |
| `cooldownMillis` | `20000` | Milliseconds between casts. |
| `centerYOffset` | `1` | Blocks the bubble center sits above the caster. |
| `slownessAmplifier` | `5` | Slowness amplifier applied to mobs inside. |
| `jumpLockAmplifier` | `-6` | Jump strength reduction applied to mobs inside, scaling linearly from 0 (none) to -6 (full lock). Positive values apply nothing. |
| `effectRefreshTicks` | `20` | Duration in ticks of each reapplied stasis pulse. |
| `pulseIntervalMillis` | `250` | Milliseconds between bubble scans. |
| `removeProjectilesOnExpire` | `false` | Deletes frozen projectiles on expiry instead of giving their motion back. |
| `outlineParticleCount` | `10` | Outline particles requested per refresh. |
| `outlineRefreshMillis` | `400` | Milliseconds between outline refreshes. |
| `damageTakenBonus` | `0.25` | Extra damage enemies inside take from every source, as a fraction. Overlapping fields do not stack. |
| `projectileDamageBonus` | `0.25` | Extra damage on the first hit of a projectile that was inside, as a fraction. Does not apply to you or your pets. |
| `lingerTicks` | `30` | Ticks enemies keep the damage taken bonus after the field ends or they leave it. |
| `xpOnCast` | `22` | XP per admitted cast at level 0. |
| `xpPerLevel` | `3` | Extra XP per cast per level. |
| `masterworkKillExtendTicks` | `20` | Masterwork: ticks each kill inside your own field adds to it, up to the field's own limit. |

### Rewind (`chronos-rewind`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rewind" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/rewind.38c0e27ddf7c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rewind" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/rewind.d1bef52f5642-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rewind, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/rewind-pack.f7b967c44a71-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rewind, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/rewind-plain.c369c95aa6fb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 5 knowledge, then 6 per level

Rewind can rescue you when a nonlethal hit drops your health from above 25% to that threshold or lower. Change **Rescue** to 50% for an earlier return or choose manual only. A rescue uses an unexpired mark with more health, or up to three seconds of recent history if it can restore health. Hourglass Guard handles lethal hits.

On Paper, sneak and press swap hands (F by default) to mark your position, health and hunger. A dark glass shade of you stands at the mark until you return or the mark runs out. Repeat within ten seconds to return. On servers with Adapt movement prediction, one press retraces your recent path. A completed rewind costs six food points by default.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `playClockSounds` | `true` | Plays the mark and rewind sounds. |
| `hungerCost` | `6` | Food points spent per completed rewind. |
| `snapshotWindowMillis` | `10000` | Milliseconds after marking during which the rewind can be completed. |
| `baseCooldownMillis` | `45000` | Cooldown in milliseconds after a rewind at level 0. |
| `cooldownReductionPerLevelMillis` | `4000` | Cooldown removed in milliseconds per level. |
| `minimumCooldownMillis` | `15000` | Floor on the cooldown regardless of level. |
| `xpOnRewind` | `18` | XP per completed rewind at level 0. |
| `xpPerLevel` | `3` | Extra XP per rewind per level. |
| `historyMillis` | `3000` | Rolling history in milliseconds for a rescue or a traced return, capped at three seconds. |
| `traceSampleMillis` | `100` | Milliseconds between samples of your path. |
| `traceTicks` | `24` | On modded servers: how long the run back takes, in ticks. |
| `backstepWindowMillis` | `3000` | Backstep Mastery: milliseconds after a rewind in which another press goes back where you were. |
| `traceProtectionTicks` | `10` | On modded servers: ticks after the run back during which the player takes no damage and is not targeted. |

### Borrowed Time (`chronos-borrowed-time`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Time" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/borrowed_time.9fcdbbade9ec-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Borrowed Time" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/borrowed_time.99686da32619-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Borrowed Time, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/borrowed_time-pack.0efb39d28f98-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Borrowed Time, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/borrowed_time-plain.7d171def93ee-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 5 knowledge, then 6 per level

A fraction of each accepted hit is deferred and repaid one pulse per second. Deferral runs after Adapt’s other damage modifiers and before death saves. Debt equals the health damage actually postponed after armor, resistance, and absorption; a cancelled hit creates no debt or deferred-damage credit. Damage that is already deferred is not deferred again. A repayment waits while post-hit damage immunity is active, and unpaid damage survives reconnects.

Repaying deferred damage does not knock you back.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `baseDeferFraction` | `0.1` | Fraction of a hit deferred at level 0. |
| `deferFractionPerLevel` | `0.06` | Extra deferred fraction per level. |
| `maxDeferFraction` | `0.45` | Ceiling on the deferred fraction. |
| `minimumDeferDamage` | `1.0` | Final damage a hit must reach before any of it is deferred. |
| `paybackPulses` | `10` | One-second pulses the deferred damage is repaid over. |
| `xpPerDeferredDamage` | `3` | Chronos XP per point of damage deferred. `0` disables it. |

### Overtime (`chronos-overtime`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Overtime" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/overtime.5b7e08d8a39a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Overtime" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/overtime.b51b9052058a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Overtime, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/overtime-pack.47f5adfc4fd7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Overtime, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/overtime-plain.ad385501f3a3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge, then 5 per level

Beneficial potion effects applied to the player gain extra duration. At max level, harmful effects are shortened as well.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `baseExtensionPercent` | `0.05` | Fraction of the original duration added at level 0. |
| `extensionPercentPerLevel` | `0.07` | Extra added fraction per level. |
| `maxExtensionPercent` | `0.4` | Ceiling on the added fraction. |
| `maxBonusTicks` | `2400` | Ceiling on bonus ticks for any one effect application. |
| `minimumDurationTicks` | `60` | Original duration an effect needs before it qualifies. |
| `maximumBaseDurationTicks` | `72000` | Original duration above which an effect is left alone. |
| `xpPerBonusSecond` | `0.2` | XP per bonus second granted. |
| `maxXpPerExtension` | `8` | Ceiling on XP from one extension. |
| `halveHarmfulEffectsAtMaxLevel` | `true` | Shortens harmful effects applied to you once this adaptation is maxed. |
| `maxLevelHarmfulDurationMultiplier` | `0.5` | Fraction of the original duration a harmful effect keeps at max level. |

### Accelerate (`chronos-accelerate`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Accelerate" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/accelerate.a8d350a1d59f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Accelerate" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/accelerate.1f01b8c07f00-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Accelerate, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/accelerate-pack.8560310babc9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Accelerate, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/accelerate-plain.61e1d0e14af8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge, then 5 per level

An unaimed aura samples nearby block columns every second and advances crop growth or remaining cook and brew time on furnaces, smokers, blast furnaces, and brewing stands. Crops need block-place permission. Those stations need container access. Crops in the server's [`blacklistedGrowables`](/adapt/01-installation-configuration#growth-blacklist) list are not advanced.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `pulseIntervalMillis` | `1000` | Milliseconds between acceleration pulses. Also sets the adaptation tick interval. |
| `baseRadius` | `4` | Aura radius in blocks at level 0. |
| `radiusPerLevel` | `0.8` | Extra aura radius in blocks per level. |
| `baseSamplesPerPulse` | `6` | Random block columns sampled per pulse at level 0. A column runs from two blocks above your feet to two below, and its highest crop or station is sped up. |
| `maxSamplesPerPulse` | `16` | Ceiling on block columns sampled per pulse. |
| `maxPlayersPerPass` | `512` | Learned players prepared in one pass. |
| `maxSamplesPerPass` | `8192` | Block jobs admitted in one pass across all players. |
| `baseGrowChance` | `0.45` | Chance a sampled crop advances a stage at level 0, 0-1. |
| `growChancePerLevel` | `0.07` | Extra crop growth chance per level, 0-1. |
| `baseCookBoostFraction` | `0.25` | Fraction of total cook or brew time skipped per hit at level 0. |
| `cookBoostFractionPerLevel` | `0.07` | Extra skipped fraction per level. |
| `maxCookBoostFraction` | `0.6` | Ceiling on the skipped fraction per hit. |
| `xpPerAcceleratedBlock` | `0.05` | XP per block actually accelerated. |
| `masterworkBabyAgeTicks` | `200` | Masterwork: ticks each pulse ages the baby animals inside the aura toward adulthood. |
| `masterworkMaxBabiesPerPulse` | `8` | Masterwork: most baby animals one pulse ages. |

### Hourglass Guard (`chronos-hourglass-guard`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hourglass Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/hourglass_guard.bbccf24bb5aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hourglass Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/hourglass_guard.a42c41c3070f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hourglass Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/hourglass_guard-pack.8777e36b344b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hourglass Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/hourglass_guard-pack.070139592ed4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hourglass Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/hourglass_guard-plain.0ee8a0242fe9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hourglass Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/hourglass_guard-plain.df3fb88abcdd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

3 levels · 8 knowledge, then 9 per level

A hit that would kill the player instead leaves them at the configured health, applies a short invulnerability window, and slows nearby enemies. Its cooldown continues across reconnects, server restarts, configuration reloads, unlearning, and personal-setting changes.

Personal controls include Death-save priority: First, Normal, or Last. Only one eligible death save activates per hit; see [death-save selection](/adapt/03-player-usage#personal-settings).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `playClockSounds` | `true` | Plays the save sound. |
| `survivalHealth` | `1.0` | Health points you are left with after a save. |
| `invulnerabilityMillis` | `2000` | Milliseconds of invulnerability after a save. |
| `baseCooldownMillis` | `480000` | Cooldown in milliseconds at level 0. |
| `cooldownReductionPerLevelMillis` | `60000` | Cooldown removed in milliseconds per level. |
| `minimumCooldownMillis` | `180000` | Floor on the cooldown regardless of level. |
| `enemySlowRadius` | `5` | Radius in blocks for the slow applied on a save. |
| `enemySlowTicks` | `50` | Duration in ticks of that slow. |
| `enemySlowAmplifier` | `2` | Slowness amplifier of that slow. |
| `xpOnSave` | `60` | XP per save at level 0. |
| `xpPerLevel` | `10` | Extra XP per save per level. |
| `masterworkRewindMillis` | `4000` | Masterwork: how far back a killing blow rewinds you, in milliseconds. |
| `masterworkSnapshotIntervalMillis` | `100` | Masterwork: milliseconds between two recorded positions on the rewind trail. |
| `masterworkSaveHealthShare` | `0.5` | Masterwork: most health the rewind leaves, as a share of maximum health; never more than you had before the blow. |

### Pocket Watch (`chronos-pocket-watch`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Watch" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/pocket_watch.5aad122826aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pocket Watch" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/pocket_watch.f54170ab7eb7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pocket Watch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/pocket_watch-pack.beec4b9f69e6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pocket Watch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/pocket_watch-pack.6d46abc772f7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pocket Watch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/pocket_watch-plain.5026e0760a1d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pocket Watch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/pocket_watch-plain.248a4aab783e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 3 knowledge, then 4 per level

Sneak while falling spends a per-airtime slow-falling budget. Each successful pulse immediately slows an existing fast descent. Landing refills the budget.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `baseBudgetSeconds` | `2` | Seconds of slow falling available per airtime at level 0. |
| `budgetSecondsPerLevel` | `1` | Extra seconds of slow falling per level. |
| `pulseDurationTicks` | `15` | Duration in ticks of each slow falling pulse. |
| `minFallDistance` | `1.5` | Blocks you must have fallen before it engages. |
| `requireClock` | `true` | Requires a clock somewhere in the inventory. |
| `xpPerPulse` | `0.3` | XP per slow falling pulse. |
| `maxPlayersPerPass` | `512` | Learned players processed per pulse pass. |
| `driftGravity` | `0.2` | On modded servers: share of gravity that still pulls a drifting player. Lower is floatier. |
| `driftMaxFall` | `0.12` | On modded servers: fastest fall while drifting, in blocks per tick. |
| `driftSoundPitch` | `0.7` | On modded servers: pitch of world sounds for a drifting player. `1` leaves sounds unchanged. |

### Deja Vu (`chronos-deja-vu`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deja Vu" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/deja_vu.114c8a88d1db-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Deja Vu" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/deja_vu.1c1498b8d45a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Deja Vu, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/deja_vu-pack.65621c3e171d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Deja Vu, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/chronos/deja_vu-plain.ec62a76e886d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 3 knowledge, then 4 per level

The same damage cause inside the memory window deals less damage, and each repeat refreshes that window.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `memoryWindowMillis` | `8000` | Milliseconds a damage cause stays familiar. |
| `masteryBorrowedHoursMemoryMillis` | `10000` | Mastery Borrowed Hours: milliseconds after an Hourglass Guard save during which every damage type counts as familiar. |
| `baseReductionFraction` | `0.15` | Fraction of a repeated hit absorbed at level 0. |
| `reductionFractionPerLevel` | `0.09` | Extra absorbed fraction per level. |
| `maxReductionFraction` | `0.6` | Ceiling on the absorbed fraction. |
| `xpPerAbsorbedDamage` | `0.8` | XP per point of damage absorbed. |
| `fxCooldownMillis` | `1500` | Minimum milliseconds between familiar-hit effects. |
| `masterworkSlowTicks` | `40` | Masterwork: ticks the mob behind a familiar hit stays slowed. |
| `masterworkSlowAmplifier` | `1` | Masterwork: Slowness amplifier on that mob. |

## Reference

### XP sources

| Source | Stat side effects |
|--------|-------------------|
| Active movement per pulse | `minutes.online`, `chronos.active.distance` |
| Passive activity while recently active | none |
| Survival time, checked once per minute | none |
| Sleeping until the night is skipped | `chronos.beds.used` |
| Speed potion drunk, splashed, or lingering cloud applied to a player | none |

Clock multipliers apply to all of these. For Speed potions the clock can raise a payout only up to `speedPotionClockXpCap`. One lingering Speed cloud pays out once.

Entering or leaving a bed pays nothing. When enough players sleep for the night to be skipped, including under a sleep-percentage game rule, every player asleep long enough at that moment earns `sleepThroughNightXp`. Each world day pays once. Sleeping through the night after the one you last slept through, in the same world, extends a streak that adds `sleepStreakBonusXp` per extra night, up to `sleepStreakBonusCap`; missing a night resets it to 1. The streak is saved with your Chronos data, so logging out or dying does not break it.

### Skill configuration defaults

Written to `plugins/Adapt/skills/adapt/chronos.toml` on first load.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `setInterval` | `5050` | Milliseconds between Chronos pulses that award movement, passive, and survival XP. |
| `enabled` | `true` | Turns the whole skill on or off. |
| `skillColor` | `"&b"` | Legacy ampersand color code for this skill in menus and text. |
| `xpMultiplier` | `1.0` | Scales every gameplay XP award of this skill before anti-farming rules and boosts. `2` doubles it, `0.5` halves it, `0` stops it. Orb and admin XP is not scaled. |
| `xpSources` | `{}` | Multiplier per XP source, on top of `xpMultiplier`; `0` stops a source. Source names: `movement`, `passive`, `survival`, `sleep`, `speed-potion`, `general` for unlabelled XP, and the id of an adaptation or upgrade without `adapt:` for the XP it pays. Example: `[xpSources]` then `movement = 0.0`. |
| `xpProtections` | all `"inherit"` | Per-skill overrides of the XP anti-farming rules: `all`, `freshness`, `novelty`, `earningLimits`, `placedBlocks`, `repeatBlocks`, `spawnedMobs`, `combatBudget`, `itemTransfer`, `upgradeXpCap`. Each is `"inherit"` (follow `xpProtections` in `adapt.toml`), `"on"` (apply for this skill even when the global switch is off) or `"off"`. A rule left at inherit takes `all`. `repeatBlocks` is the same-spot decay that pays less each time one block spot is mined again; `"off"` pays that skill full block XP at a stone generator. |
| `minimumMovementForActiveCheck` | `0.35` | Blocks moved since the last pulse before the pulse counts as active movement. |
| `distancePerBonusXP` | `5` | Blocks travelled that equal one unit of `activeMovementXP`. |
| `activeMovementXP` | `5.25` | XP per `distancePerBonusXP` blocks of active movement. |
| `activeMovementXPCapPerTick` | `9` | Ceiling on movement XP per pulse, scaled by actual elapsed time. |
| `clockOffhandXpMultiplier` | `5` | Multiplier on all Chronos XP while a clock is in the off hand. Takes precedence over the inventory multiplier. |
| `clockInventoryXpMultiplier` | `2` | Multiplier on all Chronos XP while a clock is anywhere in the inventory and none is in the off hand. |
| `positionHistorySize` | `12` | Recent positions kept for the AFK variance check. |
| `afkVarianceThreshold` | `2.0` | Mean distance from the average position, in blocks, below which you may be judged AFK. |
| `afkMinActionTypes` | `3` | Distinct recent action categories that keep you out of the AFK penalty. |
| `afkPenaltyMultiplier` | `0.03` | Multiplier applied to Chronos XP while judged AFK. |
| `passiveActiveXP` | `0.6` | Base XP per pulse for having done anything inside the activity window. |
| `activityWindow` | `15000` | Milliseconds an action stays counted for passive XP and for the diversity bonus. |
| `activityTypesForBonus` | `4` | Distinct action categories inside the window that trigger the diversity bonus. |
| `activityBonusMultiplier` | `1.5` | Multiplier on passive XP once the diversity threshold is met. |
| `nightActivityMultiplier` | `1.3` | Multiplier on passive XP while world time is between 12542 and 23460. |
| `sleepThroughNightXp` | `150` | XP for sleeping until the night is skipped. |
| `sleepStreakBonusXp` | `15` | Extra XP per consecutive night slept through, from the second night on. |
| `sleepStreakBonusCap` | `300` | Largest streak bonus paid for one night. |
| `speedPotionBaseXP` | `120` (`DEFAULT_SPEED_POTION_BASE_XP`) | Base XP for applying Speed to yourself or another player. |
| `speedPotionLevelMultiplier` | `1.5` | Multiplier applied when the Speed amplifier is 1 or higher. |
| `speedPotionRewardCooldown` | `1000` | Minimum milliseconds between Speed potion payouts from one player. |
| `speedPotionDiminishingDecay` | `0.15` | Fraction shaved per consecutive Speed payout, compounding. |
| `speedPotionDiminishingFloor` | `0.25` | Lowest multiplier the diminishing chain can reach. |
| `speedPotionResetWindow` | `300000` | Milliseconds without a Speed payout before the consecutive counter resets. |
| `speedPotionClockXpCap` | `60` | Most XP a clock can raise one Speed payout to. A payout already above it without the clock keeps its unclocked amount. |
| `survivalXPPerMinute` | `4.5` | XP per minute survived since your last death. |
| `survivalStreakBonusPerHour` | `0.2` | Extra survival multiplier earned per continuous hour alive. |
| `survivalStreakHourCap` | `5` | Hours counted toward the survival multiplier before it stops growing. |
| `challengeChronosReward` | `500` | Base knowledge reward for the Chronos challenge chain. |
| `masterworkStopRadius` | `8.0` | Masterwork: blocks around the player Stop the Clock freezes creatures and projectiles. |
| `masterworkStopMillis` | `3000` | Masterwork: milliseconds Stop the Clock holds its freeze. |
| `masterworkStopCostSeconds` | `20.0` | Masterwork: stored seconds Stop the Clock takes from a Time in a Bottle. |
| `masterworkStopCooldownMillis` | `45000` | Masterwork: milliseconds between two uses of Stop the Clock. |
| `capstoneStopRadius` | `10.0` | Capstone: blocks around the player Stop the Clock freezes once the Capstone is bought. |
| `capstoneStopMillis` | `4000` | Capstone: milliseconds Stop the Clock holds its freeze once the Capstone is bought. |

A `speedPotionBaseXP` of exactly `45` is rewritten to `120` on load.

### Challenges

| Challenge | Threshold | Reward knob |
|---|---|---|
| `challenge_chronos_1h` | 60 | `challengeChronosReward` |
| `challenge_chronos_24h` | 1440 | `challengeChronosReward` x3 |
| `challenge_active_dist_1k` | 1000 | `challengeChronosReward` |
| `challenge_active_dist_10k` | 10000 | `challengeChronosReward` x3 |
| `challenge_active_dist_100k` | 100000 | `challengeChronosReward` x8 |
| `challenge_beds_10` | 10 | `challengeChronosReward` |
| `challenge_beds_100` | 100 | `challengeChronosReward` x3 |

## See also

Catalog: [Skills](/adapt/10-skills-catalog). Rules: [Concepts](/adapt/02-concepts).

Upgrades after a mutation: [Chronos upgrades](/adapt/upgrades/chronos).
