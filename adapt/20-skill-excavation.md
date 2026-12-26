---
title: "Skill - Excavation"
description: "Excavation XP sources, adaptations, controls, and configuration"
published: true
date: 2026-12-23T10:18:20.778Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Excavation gains XP from breaking blocks or dealing damage with a shovel, and block XP scales with material value, hardness, and blast resistance. Its 13 adaptations add faster digging, direct inventory drops, area excavation, downward burrowing, knock-up attacks, ore detection, treasure, safer landings, thrown clods, and OMNI - T.O.O.L.

Player-placed blocks and rejected replacements earn neither base digging XP nor digging milestone credit.

Modded shovels count as described in [Modded tools and blocks](/adapt/01-installation-configuration#modded-tools-and-blocks). A tool that is also a pickaxe or an axe pays Excavation XP only for Excavation work: a block in `minecraft:mineable/shovel` or on `extraBlocks`. A block on `extraBlocks` pays its listed XP instead of the derived value, and a block on `excludedBlocks` pays nothing.

Base damage XP and its damage milestones use final damage after mitigation, capped at the target's remaining health. Each target supplies at most its maximum health in damage credit per skill over ten minutes; healing the target or reconnecting does not refresh that allowance. Self-hits, your own tamed pets, summoned minions, and grave mobs supply no base damage credit.

[Watch the Excavation Masterwork walkthrough](/adapt/masterworks/excavation) to see **Loaded Ground**, the 4 masteries, the capstone and each adaptation’s bonuses.

**Reaching level 15**

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Reaching level 15" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/excavation/level_up.b0668428128e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reaching level 15, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/excavation/level_up-pack.90360698bd20-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reaching level 15, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/excavation/level_up-plain.bb1a9f3fc867-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

## Player controls

Every adaptation has an Enabled control in its level screen. These controls change only your player data; the server controls permitted values, defaults and locks. Personal settings never bypass learned levels, permissions, costs, cooldowns or server limits.

| Adaptation | Additional controls |
|---|---|
| Clod Hurler (`excavation-clod-hurler`) | `trigger`: Throw when |
| Burrow (`excavation-burrow`) | `depth`: Burrow depth; `food-reserve`: Keep eight food points; `durability-reserve`: Keep a quarter of tool durability |
| Earth Mover (`excavation-earth-mover`) | `ignore-passive`: Exclude neutral mobs; `food-reserve`: Keep eight food points; `offhand-empty`: Require empty offhand |
| Hasty Excavator (`excavation-haste`) | `tier`: Haste tier |
| Mudlark (`excavation-mudlark`) | `wet-haste`: Wet-weather Haste; `bonus-drops`: Bonus drops |
| OMNI - T.O.O.L. (`excavation-omnitool`) | `combat-selection`: Automatic combat selection; `mining-selection`: Automatic mining selection; `swap-sounds`: Swap sounds |
| Seismic Ping (`excavation-seismic-ping`) | `color`: Marker color; `ores`: Allowed ore markers; `cue-frequency`: Cue frequency |
| Shovel Drop to Inventory (`excavation-drop-to-inventory`) | `materials`: Allowed materials; `blocks-only`: Only collect block materials |
| Super-Seeing Spelunker (`excavation-spelunker`) | `color`: Marker color; `ores`: Allowed ore markers; `range`: Reveal range |
| Tunneler (`excavation-tunneler`) | `trigger`: Activation gesture; `materials`: Allowed materials; `block-limit`: Extra block limit |

Depth, range and extra-block presets use 100%, 50% or 25% of the earned cap. Food reserves retain eight food points; Burrow’s durability reserve retains a quarter of the tool’s base durability in addition to paying every dug block. Ore filters select one supported ore family or all; Seismic Ping performs its normal single proc roll before the filtered scan. Lower cue frequency extends its cooldown. Tunneler supports sneak-to-activate, sneak-to-suppress or always. Omni-Tool opt-outs preserve stored tools. Disabling marker adaptations removes that player’s markers, and changing Haste preferences clears their owned attribute bonus until the next eligible trigger.

Toggle defaults preserve the standard behavior. Size and rate presets default to Full; material, ore and structure filters default to the standard selection. Confirmation, additional gesture restrictions and reserves are off by default. Server policies are configured as `[playerPreferences.<control-id>]` in the adaptation’s TOML file.

## Adaptations

Tunneler, Burrow, Clod Hurler and the upgrades that dig soil dig the vanilla soil blocks, any modded block in `minecraft:mineable/shovel`, and any block on `extraBlocks`, never one on `excludedBlocks`.

### Hasty Excavator (`excavation-haste`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hasty Excavator" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/haste.7336821f2c2a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hasty Excavator" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/haste.a57a8a9cfab3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hasty Excavator, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/haste-pack.a2e01d9ede12-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hasty Excavator, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/haste-plain.e620bf7dd879-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

3 levels · 3 knowledge, then 2 per level

Starting to break any block, not only shovel blocks, adds a block-break speed modifier of `0.20 * level` (`BLOCK_BREAK_SPEED` as `ADD_SCALAR`, not the Haste effect) for `hasteDurationTicks`.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `hasteDurationTicks` | `100` | Ticks the speed bonus lasts after a block break starts. Clamped to 40-600. |
| `masterworkMaxStreakTiers` | `4` | Most extra haste tiers a masterworked unbroken dig adds, one per block dug in a row. |
| `masterworkPauseMillis` | `1500` | Milliseconds without a dug block that end a masterworked dig streak. |

### Super-Seeing Spelunker (`excavation-spelunker`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Super-Seeing Spelunker" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/spelunker.bd0c1363e0d4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Super-Seeing Spelunker" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/spelunker.e22fbcf7c9ae-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Super-Seeing Spelunker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/spelunker-pack.a01bce961be4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Super-Seeing Spelunker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/spelunker-plain.508920fbd47a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 10 knowledge, then 5 per level

Sneak with glow berries in the main hand and one ore block in the off hand to outline matching ore from the player's position, visible only to that player and colored from the ore name, within `rangeMultiplier * level` blocks clamped to 1 through 32. One glow berry is consumed only after a scan that finds ore; finding nothing, or swapping items before the scan finishes, keeps the berry.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `cooldown` | `6.0` | Seconds between scans. |
| `rangeMultiplier` | `5` | Blocks of scan radius per adaptation level. |
| `maxBlockChecks` | `8192` | Block samples one scan may take. Clamped to 8192. |
| `denseScanRadius` | `8` | Radius searched exhaustively before remaining samples are spread over the full range. |
| `maxHighlights` | `16` | Ore markers one scan may create. Clamped to 16. |
| `highlightDurationTicks` | `100` | Ticks a marker stays visible. Clamped to 20-600. |
| `displayViewRange` | `1.0` | Client render distance multiplier for markers. Clamped to 0.5-2.0. |
| `masterworkCooldown` | `3.0` | Seconds between Spelunker scans while the skill is masterworked. |
| `masterworkScanRadius` | `48` | Scan radius in blocks while the skill is masterworked, capped at 64. |
| `masterworkMaxHighlights` | `32` | Maximum ore markers one scan creates while the skill is masterworked, capped at 32. |

### OMNI - T.O.O.L. (`excavation-omnitool`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of OMNI - T.O.O.L." src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/omnitool.5e9851b48507-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of OMNI - T.O.O.L." src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/omnitool.93d030197bfc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of OMNI - T.O.O.L., resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/omnitool-pack.9feb0daea84d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of OMNI - T.O.O.L., vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/omnitool-plain.7427b385975c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 3 knowledge, then 10 per level

Pick up a tool onto your inventory cursor, then shift-left-click another tool to combine them. Repeat with the combined item to add a pickaxe, axe, shovel, sword, and hoe; capacity is `startingSlots + level`.

Hold the combined tool while mining: it selects the pickaxe for stone and ores, the axe for logs and planks, the shovel for dirt and sand, and the sword for cobwebs. Right-click grass or dirt to select the hoe, then right-click again to till it with air above the block. The demonstration shows all five tools being combined and used on these block types.

Sneak-drop the combined tool to separate its components, preserving their names, enchantments, damage, lore, and other plugins' item data. The active tool keeps its own lore, including custom enchantment lines from other plugins, with the tool list added below it. Breaking blocks and attacking are blocked while the adaptation is inactive; a component with two or fewer durability points remaining cannot be used.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `startingSlots` | `1` | Component slots granted before adaptation levels are added. |
| `masterworkSlots` | `5` | Tools an omni-tool can hold at any level while the skill is masterworked. |

### Shovel Drop to Inventory (`excavation-drop-to-inventory`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shovel Drop to Inventory" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/drop_to_inventory.12a9c0b7c8e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shovel Drop to Inventory" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/drop_to_inventory.68ab82e25b81-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shovel Drop to Inventory, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/drop_to_inventory-pack.49bab7dc939c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shovel Drop to Inventory, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/drop_to_inventory-plain.f23b0ffecf9a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 3 knowledge

Blocks broken with a shovel send their drops to the inventory and pay 2 skill XP per item caught. Protection-denied items stay on the ground, overflow drops at the feet, and there are no adaptation-specific config keys.

### Seismic Ping (`excavation-seismic-ping`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seismic Ping" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/seismic_ping.3a54f7c76045-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Seismic Ping" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/seismic_ping.718d1f9c1be2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Seismic Ping, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/seismic_ping-pack.cb355fd38d1c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Seismic Ping, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/seismic_ping-plain.b69d5285b525-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

Breaking a block while holding an item whose name ends in `_SHOVEL` or `_PICKAXE` can reveal one nearby `ANCIENT_DEBRIS`, block whose name ends in `_ORE`, or nearest HiddenOre vein for two seconds, visible only to that player. Range is `round(scanRangeBase + levelPercent * scanRangeFactor)` clamped to 6 through 32, chance is `min(maxPingChance, pingChanceBase + levelPercent * pingChanceFactor)`, and cooldown `max(350, round(cooldownMillisBase - levelPercent * cooldownMillisFactor))` ms starts when the reveal window closes.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `scanRangeBase` | `11` | Scan radius in blocks at level 0 progress. |
| `scanRangeFactor` | `18` | Blocks of scan radius added at full level. |
| `maxBlockChecks` | `1024` | Block samples one ping may take. Clamped to 2048. |
| `denseScanRadius` | `5` | Radius searched exhaustively before remaining samples are spread over the full range. |
| `pingChanceBase` | `0.14` | Chance a break triggers a ping at level 0 progress, 0-1. |
| `pingChanceFactor` | `0.37` | Extra ping chance added at full level, 0-1. |
| `maxPingChance` | `0.6` | Hard ceiling on ping chance, 0-1. |
| `cooldownMillisBase` | `2600` | Milliseconds between pings at level 0 progress. |
| `cooldownMillisFactor` | `1850` | Milliseconds removed from that cooldown at full level. |
| `xpPerPing` | `8` | Flat Excavation skill XP per successful ping. |
| `targetValueXpMultiplier` | `0.5` | Extra skill XP per point of the revealed ore's material value. |
| `masterworkOresPerPing` | `3` | Nearest ores one ping lights while the skill is masterworked, capped at 8. |

### Tunneler (`excavation-tunneler`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tunneler" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/tunneler.796f110cc906-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tunneler" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/tunneler.28109cdf668f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tunneler, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/tunneler-pack.859256344955-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tunneler, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/tunneler-plain.3cb1b72d2d72-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 5 knowledge

Sneak with a shovel and break a shovel-friendly block to break nearby blocks one tick later. Tunneler selects up to `max(1, min(8, floor(levelPercent * bonusBlocksMax)))` of the eight surrounding cells.

The selection plane is horizontal when your pitch is 50 degrees or steeper. Otherwise, it is vertical and perpendicular to your yaw. Bonus blocks can activate Grave Digger and drop-handling adaptations. The sweep stops before the shovel would break and skips protection-denied blocks at no cost.

Supported blocks include clay, dirt, coarse dirt, rooted dirt, farmland, grass block, dirt path, gravel, mycelium, and podzol. Sand, red sand, soul sand, soul soil, snow, snow block, mud, and muddy mangrove roots also work.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `bonusBlocksMax` | `8` | Bonus blocks broken at full level. Hard-capped at 8. |
| `durabilityCostPerBonusBlock` | `1` | Durability points spent per bonus block. |
| `xpPerBonusBlock` | `1.5` | Excavation skill XP per bonus block broken. |
| `masterworkBonusBlocksMax` | `24` | Bonus blocks at maximum level while the skill is masterworked, carving up to a 5 by 5 face. |

### Treasure Hunter (`excavation-treasure-hunter`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Treasure Hunter" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/treasure_hunter.609f73460586-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Treasure Hunter" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/treasure_hunter.9097f8355637-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Treasure Hunter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/treasure_hunter-pack.cdaf50744623-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Treasure Hunter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/treasure_hunter-plain.d52e65ca9938-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

Breaking `SAND`, `RED_SAND`, `GRAVEL`, `MUD`, or `CLAY` with a shovel can roll the loot table at `min(maxTreasureChance, treasureChanceBase + levelPercent * treasureChanceFactor)`. Entries with weight 6 or lower count as rare and play an extra effect.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `treasureChanceBase` | `0.01` | Treasure chance per eligible block at level 0 progress, 0-1. |
| `treasureChanceFactor` | `0.05` | Extra treasure chance added at full level, 0-1. |
| `maxTreasureChance` | `0.06` | Hard ceiling on treasure chance, 0-1. |
| `lootTable` | `["BONE:30:1:2", "FLINT:30:1:2", "CLAY_BALL:15:1:3", "ANGLER_POTTERY_SHERD:6:1:1", "ARMS_UP_POTTERY_SHERD:6:1:1", "SKULL_POTTERY_SHERD:4:1:1", "EMERALD:3:1:1"]` | Weighted drops as `MATERIAL:weight:min:max`. Unparsable or zero-weight rows are dropped. |
| `xpPerTreasure` | `12` | Excavation skill XP per treasure found. |

### Soft Fall (`excavation-soft-fall`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soft Fall" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/soft_fall.90a71526d34f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Soft Fall" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/soft_fall.efd5ebb8a3b0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Soft Fall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/soft_fall-pack.b3f2d5add8eb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Soft Fall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/soft_fall-pack.435ec708b684-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Soft Fall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/soft_fall-plain.9c134ce346cb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Soft Fall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/soft_fall-plain.e4320c6b780d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 3 knowledge

Only `FALL` damage is reduced, by `min(maxReduction, reductionBase + levelPercent * reductionFactor)`, when the block landed in or the block under it is dirt or a dirt variant, grass, podzol, mycelium, path, farmland, sand, red sand, gravel, clay, mud, muddy mangrove roots, soul sand, soul soil, or snow.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `reductionBase` | `0.15` | Fraction of fall damage removed at level 0 progress, 0-1. |
| `reductionFactor` | `0.85` | Extra fraction removed at full level, 0-1. |
| `maxReduction` | `1.0` | Hard ceiling on the removed fraction, 0-1. |
| `xpPerDamagePrevented` | `3.0` | Excavation skill XP per half-heart of damage prevented. |
| `masterworkHeaveMinPrevented` | `4.0` | Fall damage a masterworked landing must cushion before it heaves nearby hostile mobs. |
| `masterworkHeaveRadius` | `4.0` | Radius in blocks of the masterworked landing heave. |
| `masterworkHeaveDamageShare` | `0.5` | Share of the cushioned fall damage the heave deals to each hostile mob. |
| `masterworkHeaveForce` | `0.9` | Horizontal push of the masterworked landing heave. |
| `masterworkHeaveLift` | `0.35` | Upward lift of the masterworked landing heave. |
| `masterworkHeaveSlowTicks` | `60` | Ticks of Slowness the masterworked landing heave leaves on mobs it hits. |

### Earth Mover (`excavation-earth-mover`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earth Mover" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/earth_mover.60358e6ea116-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Earth Mover" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/earth_mover.afb347990b87-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Earth Mover, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/earth_mover-pack.52f0d71133b3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Earth Mover, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/earth_mover-pack.475ae05c8dda-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Earth Mover, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/earth_mover-plain.6bf77dc75fc3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Earth Mover, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/earth_mover-plain.9107158a274a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 7 knowledge, then 6 per level

Sneak-right-click with a shovel, in air or on a block, to damage hostile mobs, launch them, and slow them, using base shovel damage of 2.5 for wood and gold, 3.5 for stone and copper, 4.5 for iron, 5.5 for diamond, and 6.5 for netherite, times `max(0, damageMultiplierBase + levelPercent * damageMultiplierFactor)`. A mob that takes no damage is not launched; neutral species stay excluded even when provoked; cooldown is `max(500, round((cooldownMillisBase - levelPercent * cooldownMillisFactor) * cooldownScale))` ms.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `ignorePassiveMobs` | `false` | Exclude neutral enemy species from the shockwave. Passive animals are always excluded. |
| `radiusBase` | `3` | Horizontal wave radius in blocks at level 0 progress. |
| `radiusFactor` | `5` | Blocks of radius added at full level. |
| `verticalRange` | `3` | Blocks above and below the caster that the wave reaches. |
| `forceBase` | `0.6` | Horizontal knockback velocity at level 0 progress. |
| `forceFactor` | `1.0` | Knockback velocity added at full level. |
| `damageMultiplierBase` | `0.75` | Multiplier on the held shovel's base damage at level 0 progress. |
| `damageMultiplierFactor` | `0.75` | Extra damage multiplier at full level. |
| `liftVelocity` | `0.35` | Upward velocity applied to launched mobs. |
| `slowTicksBase` | `40` | Slowness duration in ticks at level 0 progress. |
| `slowTicksFactor` | `60` | Ticks of slowness added at full level. |
| `slowAmplifierMax` | `2` | Slowness amplifier at full level. 0 at no progress. |
| `cooldownMillisBase` | `16000` | Pre-scale cooldown in milliseconds at level 0 progress. |
| `cooldownMillisFactor` | `8000` | Milliseconds removed from that cooldown at full level. |
| `cooldownScale` | `0.5` | Multiplier applied after level scaling. Clamped to 0-1. |
| `hungerCost` | `2` | Food points spent per wave. 0 disables the cost. |
| `xpPerMobHit` | `6` | Excavation skill XP per mob that actually took damage. |
| `maxCandidatesPerActivation` | `16` | Mobs inspected per wave. Clamped to 32. |
| `maxAffectedPerActivation` | `12` | Mobs launched per wave. Clamped to 16. |
| `maxTargetFxPerActivation` | `8` | Launched mobs that get their own particle burst. Clamped to 12. |
| `masterworkClodCooldownCutMillis` | `2000` | Milliseconds each Clod Hurler clod that hits a mob takes off the wave's cooldown while the skill is masterworked. |

### Burrow (`excavation-burrow`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/burrow.ee19923c185d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/burrow.8b246953aec8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Burrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/burrow-pack.ebf121db8d31-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Burrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/burrow-pack.f4dc5dbec283-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Burrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/burrow-plain.61be19c0f32a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Burrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/burrow-plain.b0ae5579989e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 6 knowledge, then 5 per level

Sneak-right-click a Tunneler shovel-friendly block with a shovel to dig `max(2, round(depthBase + levelPercent * depthFactor))` blocks straight down, breaking the first immediately and spending no hunger or cooldown if that break fails. The shaft also stops at `worldMinHeight + safeFloorMargin`, at lava directly below, at a two-block air gap, at a non-shovel-friendly block, or at a denied block, and each later block is authorized again; cooldown is `max(2000, round(cooldownMillisBase - levelPercent * cooldownMillisFactor))` ms.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `depthBase` | `3` | Blocks dug per activation at level 0 progress. |
| `depthFactor` | `13` | Blocks of depth added at full level. |
| `ticksPerBlock` | `2` | Server ticks between each block in the shaft. |
| `safeFloorMargin` | `16` | Blocks above the world floor where the shaft stops. |
| `durabilityCostPerBlock` | `1` | Durability points spent per block dug. |
| `hungerCost` | `1` | Food points spent per activation. 0 disables the cost. |
| `cooldownMillisBase` | `14000` | Milliseconds between burrows at level 0 progress. |
| `cooldownMillisFactor` | `7000` | Milliseconds removed from that cooldown at full level. |
| `xpPerBlock` | `2` | Excavation skill XP per block dug. |
| `masterworkSpringWindowMillis` | `5000` | Milliseconds after a masterworked burrow finishes that a jump at its floor still springs you to the top. |
| `masterworkSpringCushionMillis` | `5000` | Milliseconds after a masterworked shaft spring that a fall is cushioned. |

### Grave Digger (`excavation-grave-digger`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Digger" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/grave_digger.b4b1ff9ca1e2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grave Digger" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/grave_digger.b53815c24394-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Grave Digger, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/grave_digger-pack.a21b385b8b5c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Grave Digger, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/grave_digger-plain.ff4cb678c8a5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

Digging `DIRT`, `GRASS_BLOCK`, `COARSE_DIRT`, `ROOTED_DIRT`, `PODZOL`, `MYCELIUM`, or `DIRT_PATH` with a shovel rolls loot and a grave independently. A grave spawns a zombie or skeleton that is already targeting the player and tagged `adapt:excavation_grave_mob`.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `lootChanceBase` | `0.008` | Loot chance per eligible block at level 0 progress, 0-1. |
| `lootChanceFactor` | `0.035` | Extra loot chance added at full level, 0-1. |
| `maxLootChance` | `0.045` | Hard ceiling on loot chance, 0-1. |
| `graveChanceBase` | `0.001` | Grave spawn chance at level 0 progress, 0-1. |
| `graveChanceFactor` | `0.004` | Extra grave chance added at full level, 0-1. |
| `maxGraveChance` | `0.005` | Hard ceiling on grave chance, 0-1. |
| `graveCooldownMillis` | `45000` | Minimum milliseconds between grave spawns for one player. |
| `lootTable` | `["BONE:40:1:2", "BONE_MEAL:25:2:4", "ROTTEN_FLESH:20:1:2", "BONE_BLOCK:6:1:1", "SKELETON_SKULL:2:1:1"]` | Weighted drops as `MATERIAL:weight:min:max`. |
| `xpPerLoot` | `8` | Excavation skill XP per loot drop. |
| `xpPerGrave` | `35` | Excavation skill XP per disturbed grave. |
| `masterworkExtraDazeTicks` | `60` | Extra ticks a grave mob stays dazed after rising while the skill is masterworked. |
| `masterworkSlownessAmplifier` | `1` | Slowness amplifier a grave mob rises with while the skill is masterworked. |

### Mudlark (`excavation-mudlark`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mudlark" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/mudlark.e52214367cbe-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mudlark" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/mudlark.17d3877f06cd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mudlark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/mudlark-pack.3b386d613311-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mudlark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/mudlark-plain.926ebfb7bff0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 3 knowledge

Breaking `CLAY`, `MUD`, `MUDDY_MANGROVE_ROOTS`, `SOUL_SAND`, or `SOUL_SOIL` with a shovel can drop an extra clay ball, mud, mud, soul sand, or soul soil respectively, at `min(maxBonusChance, bonusChanceBase + levelPercent * bonusChanceFactor)`. Standing in water, or under open sky during a storm, also adds `BLOCK_BREAK_SPEED` as an `ADD_SCALAR` of `0.20 * (amplifier + 1)`, where amplifier is `round(levelPercent * (maxHasteLevel - 1))`.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `bonusChanceBase` | `0.05` | Bonus drop chance at level 0 progress, 0-1. |
| `bonusChanceFactor` | `0.2` | Extra bonus drop chance added at full level, 0-1. |
| `maxBonusChance` | `0.25` | Hard ceiling on bonus drop chance, 0-1. |
| `maxHasteLevel` | `3` | Displayed haste steps at full level. Drives the break-speed scalar. |
| `hasteDurationTicks` | `60` | Ticks the wet-dig speed bonus lasts. 0 or less disables it. |
| `xpPerBonusDrop` | `3` | Excavation skill XP per bonus drop. |

### Clod Hurler (`excavation-clod-hurler`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clod Hurler" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/clod_hurler.35e644f4c9c6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Clod Hurler" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/clod_hurler.2ddc73451e4c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Clod Hurler, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/clod_hurler-pack.f7bcc35379c6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Clod Hurler, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/excavation/clod_hurler-plain.dd7f9ba559e0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 6 knowledge for level 1, 42 in all

Break a natural soft-ground block with a shovel while a hostile mob is in sight and in range, and the block flings out of the hole at the nearest one. It tumbles on an arc with a dust trail, bursts with its own break particles and sound where it lands, and deals damage to the mob it hits. Then the block's drop (what the dig would have dropped, Silk Touch and Fortune included) hops back to you and goes into your inventory with the pickup sound. A full inventory drops it at your feet; if you died or changed worlds before it arrived, it drops where the block landed. With no target in range the dig is an ordinary dig, Shovel Drop to Inventory included.

Targets are hostile mobs only: never players, pets, passive animals, or mobs that only fight back (endermen, piglins, spiders). Protection and PvE rules are checked when the block hits. Player-placed blocks, Tunneler and Landshaper bonus blocks, and build batches never throw, so one dig throws at most one block. Breaks that drop more than one stack dig normally.

Damage is `min(maxDamage, shovel * heft * distance * (damageMultiplierBase + levelPercent * damageMultiplierFactor))`:

- `shovel` is the attack damage of the shovel in hand, read from the player while they hold it, so shovels from other mods count at their own damage. For vanilla shovels that is wood and gold 2.5, stone 3.5, iron 4.5, diamond 5.5, netherite 6.5. Sharpness adds `0.5 * level + 0.5`.
- `heft`: snow 0.4, snow block 0.5, sand and red sand 0.7, dirt, farmland and dirt path 0.8, coarse dirt, rooted dirt, grass, mycelium and podzol 0.85, soul sand and soul soil 0.9, mud and muddy mangrove roots 1.0, gravel 1.15, clay 1.25.
- `distance` rises from `closeFactor` at point blank to 1 at `sweetSpotBlocks` and holds there, so a long shot hits hardest.

| Throw | Level | Damage |
|-------|-------|--------|
| Diamond shovel, gravel, 8+ blocks | 5 | 8.9 |
| Iron shovel, dirt, 8+ blocks | 5 | 5.0 |
| Iron shovel, dirt, point blank | 5 | 3.0 |
| Wooden shovel, sand, 2 blocks | 1 | 1.1 |
| Netherite shovel with Sharpness V, clay, 10 blocks | 5 | 14 (cap) |

| Level | Range | Damage multiplier | Cooldown |
|-------|-------|-------------------|----------|
| 1 | 12 blocks | 0.92 | 2.0 s |
| 3 | 22 blocks | 1.16 | 1.25 s |
| 5 | 32 blocks | 1.40 | 0.5 s |

Each hit on a natural mob pays `xpPerHit`; spawner, trial spawner, bred and other farmed mobs pay nothing. Hits also count as shovel damage for the skill's own combat XP.

The flying block is a snowball carrying the drop with a half-size block display riding it. Neither is ever saved: a quit, chunk unload, timeout or server stop returns the drop to you, and the drop is written into your player data until it arrives, so a crash returns it on your next join. Tagged leftovers are removed when their chunk loads.

No upgrade replaces Clod Hurler: a player who mutates Excavation keeps it at level 1, free and without a power slot.

Personal controls: Throw when (always, sneak to activate, or sneak to suppress).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `rangeBase` | `7` | Range in blocks at level 0. |
| `rangeFactor` | `25` | Range in blocks added at full level. |
| `damageMultiplierBase` | `0.8` | Damage multiplier at level 0. |
| `damageMultiplierFactor` | `0.6` | Damage multiplier added at full level. |
| `maxDamage` | `14` | Most damage one throw deals. |
| `sweetSpotBlocks` | `8` | Flight distance at which damage peaks. |
| `closeFactor` | `0.6` | Share of full damage at point blank. |
| `throwSpeed` | `1.1` | Blocks per tick before the arc. Sets the flight time. |
| `flightGraceTicks` | `20` | Extra ticks a miss may fly before it returns on its own. |
| `returnTicks` | `7` | Ticks the drop takes to fly back after landing. |
| `maxInFlight` | `64` | Most flung blocks in the air on the server. |
| `xpPerHit` | `4` | Excavation skill XP per hit on a natural mob. |
| `masterworkBounceRange` | `6` | Blocks around a hit mob a masterworked clod looks for another hostile to bounce onto. |
| `masterworkBounceShare` | `0.5` | Share of the clod's damage its masterworked bounce deals to the second mob. |

## Reference

### Skill XP and stats

Two sources: every qualifying shovel break pays, and shovel damage pays at most once per `cooldownDelay`:

Block value is `MaterialValue * valueXPMultiplier + min(maxHardnessBonus, hardness) + min(maxBlastResistanceBonus, blastResistance)`.

| Stat key | Recorded |
|----------|----------|
| `excavation.blocks.broken` | 1 per block broken with a shovel |
| `excavation.blocks.value` | Computed block value per break |
| `excavation.gravel` | 1 per `GRAVEL`, `SAND`, `RED_SAND`, `CLAY`, `SOUL_SAND`, or `SOUL_SOIL` broken |
| `excavation.damage` | Damage dealt with a shovel |

### Skill configuration defaults

Written to `plugins/Adapt/skills/adapt/excavation.toml` on first load.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `enabled` | `true` | Turns the whole skill and its adaptations off when false. |
| `skillColor` | `"&e"` | Legacy ampersand color code used for this skill in menus and text. |
| `xpMultiplier` | `1.0` | Scales every gameplay XP award of this skill before anti-farming rules and boosts. `2` doubles it, `0.5` halves it, `0` stops it. Orb and admin XP is not scaled. |
| `xpSources` | `{}` | Multiplier per XP source, on top of `xpMultiplier`; `0` stops a source. Source names: `combat`, `dig`, `general` for unlabelled XP, and the id of an adaptation or upgrade without `adapt:` for the XP it pays. Example: `[xpSources]` then `combat = 0.0`. |
| `xpProtections` | all `"inherit"` | Per-skill overrides of the XP anti-farming rules: `all`, `freshness`, `novelty`, `earningLimits`, `placedBlocks`, `repeatBlocks`, `spawnedMobs`, `combatBudget`, `itemTransfer`, `upgradeXpCap`. Each is `"inherit"` (follow `xpProtections` in `adapt.toml`), `"on"` (apply for this skill even when the global switch is off) or `"off"`. A rule left at inherit takes `all`. `repeatBlocks` is the same-spot decay that pays less each time one block spot is mined again; `"off"` pays that skill full block XP at a stone generator. |
| `getXpForAttackingWithTools` | `true` | Allows shovel melee damage to award Excavation XP at all. |
| `maxHardnessBonus` | `9` | Cap on the block-hardness term added to a block's XP value. |
| `maxBlastResistanceBonus` | `10` | Cap on the blast-resistance term added to a block's XP value. |
| `challengeExcavationReward` | `1200` | Base knowledge reward for the Excavation milestones. |
| `valueXPMultiplier` | `0.6` | Multiplier on the base material value before the hardness terms are added. |
| `cooldownDelay` | `1250` | Milliseconds between Excavation combat XP awards. Digging has no cooldown. |
| `axeDamageXPMultiplier` | `4.0` | Skill XP per point of melee damage dealt with a shovel. The key name says axe. The code uses it for shovels. |
| `extraTools` | `[]` | Item ids or `#tags` that also count as a shovel for this skill and all its adaptations. |
| `excludedTools` | `[]` | Item ids or `#tags` that never count as a shovel, whatever another rule says. |
| `extraBlocks` | `{}` | Block id or `#tag` to XP. Listed blocks count as Excavation work and pay that XP per block before placed-block scaling. |
| `excludedBlocks` | `[]` | Block ids or `#tags` that never pay Excavation XP. |
| `toolTagRule` | `true` | Counts items in `minecraft:shovels`, `forge:tools/shovels`, `c:shovels` or `fabric:shovels` as a shovel. |
| `toolCapabilityRule` | `true` | Counts items the mod loader says dig as a shovel. |
| `toolBehaviourRule` | `true` | Counts items that are the correct tool for dirt as a shovel, and pays for Excavation work broken with its correct tool. |
| `masterworkEarthMax` | `64` | Masterwork: most Earth a player can load. |
| `masterworkEarthCost` | `16` | Masterwork: Earth one Earth Mover or Burrow spends in place of its cooldown. |
| `dowserOutlineMillis` | `20000` | Dowser Mastery: how long Seismic Ping outlines the nearest ore's whole vein, in milliseconds. |
| `dowserVeinBlocks` | `64` | Dowser Mastery: most blocks of one vein Seismic Ping outlines. |
| `gravediggersLotResistanceMillis` | `4000` | Gravedigger's Lot Mastery: how long Resistance lasts after you disturb a grave, in milliseconds. |
| `gravediggersLotResistanceAmplifier` | `0` | Gravedigger's Lot Mastery: Resistance amplifier; 0 is Resistance I. |
| `capstoneDamage` | `4.0` | Capstone: damage the dirt or cobblestone a melee hit flings adds to the hit. |

### Shared knobs

| Key | Behavior |
|-----|----------|
| `baseCost`, `costFactor`, `maxLevel`, `initialCost` | Knowledge cost curve and level cap. Defaults per adaptation below. |

In the formulas below, `levelPercent` is the learned level divided by `maxLevel`, clamped to 0 through 1.

### Challenges

| Challenge | Threshold | Reward knob |
|---|---|---|
| `challenge_excavate_1k` | 1000 | `challengeExcavationReward` |
| `challenge_excavate_5k` | 5000 | `challengeExcavationReward` |
| `challenge_excavate_50k` | 50000 | `challengeExcavationReward` |
| `challenge_dig_damage_1k` | 1000 | `challengeExcavationReward` |
| `challenge_dig_damage_10k` | 10000 | `challengeExcavationReward` * 2 |
| `challenge_dig_value_5k` | 5000 | `challengeExcavationReward` |
| `challenge_dig_value_50k` | 50000 | `challengeExcavationReward` * 2 |
| `challenge_dig_gravel_500` | 500 | `challengeExcavationReward` |
| `challenge_dig_gravel_5k` | 5000 | `challengeExcavationReward` * 2 |

## See also

Catalog: [Skills](/adapt/10-skills-catalog). Rules: [Concepts](/adapt/02-concepts).

Upgrades after a mutation: [Excavation upgrades](/adapt/upgrades/excavation).
