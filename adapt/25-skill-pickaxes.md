---
title: "Skill - Pickaxes"
description: "Pickaxes XP sources, adaptations, controls, and configuration"
published: true
date: 2026-12-23T18:49:13.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Pickaxes (`pickaxe`) gains XP from mining stone or ore and from damage dealt with a pickaxe. Its 14 adaptations add autosmelting, inventory drops, repairs, break protection, deepslate and obsidian speed, vein mining, tunnel excavation, ore detection, private ore light, and extra drops at a durability cost.

[Watch the Pickaxe Masterwork walkthrough](/adapt/masterworks/pickaxe) to see **Deep Reach**, the 3 masteries, the capstone and each adaptation’s bonuses.

## Earning XP

Breaking a block with a pickaxe pays from that block's material value, plus hardness and blast resistance, both capped, plus an ore bonus that is multiplied again for deepslate ore, then scaled by a fixed factor. Those config values are relative weights, not raw XP. Silk Touch skips that formula and pays a flat 5 XP. Blocks the anti-farm system has already devalued, including placed blocks and repeatedly farmed areas, pay nothing. Player-placed blocks and rejected replacements also provide no mining milestone credit. Hitting a valid mob with a pickaxe pays XP from credited damage, and counts toward the `pickaxe.damage` challenges, at most once per `cooldownDelay`. Mining has no cooldown.

Modded pickaxes count as described in [Modded tools and blocks](/adapt/01-installation-configuration#modded-tools-and-blocks). A tool that is also an axe or a shovel pays Pickaxes XP only for Pickaxes work: a block in `minecraft:mineable/pickaxe`, `forge:ores`, `c:ores`, `forge:stone` or `c:stones`, or on `extraBlocks`. A block on `extraBlocks` pays its listed XP instead of the formula, and a block on `excludedBlocks` pays nothing.

Base damage XP and its damage milestones use final damage after mitigation, capped at the target's remaining health. Each target supplies at most its maximum health in damage credit per skill over ten minutes; healing the target or reconnecting does not refresh that allowance. Self-hits, your own tamed pets, summoned minions, and grave mobs supply no base damage credit.

**Reaching level 15**

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Reaching level 15" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/pickaxe/level_up.bb4051f3b9eb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reaching level 15, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/pickaxe/level_up-pack.52052e2b8bd3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reaching level 15, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/pickaxe/level_up-plain.72700080cf1d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

## Player preferences

Every adaptation has an enable switch in the bottom settings row of its level screen. Server policy controls which choices are available; settings change only your player profile. Defaults preserve the standard behavior.

| Adaptation | Personal controls |
| --- | --- |
| Autosmelt | Sneak to bypass; restrict materials to all, ores/minerals, iron, gold, copper, diamond/emerald, or stone/deepslate. The adaptation's normal smelting list remains the outer limit. |
| Drop to Inventory | Sneak to bypass; use the same material presets for collected drops. |
| Chisel | Require sneaking; retain at least 0%, 10%, 25%, or 50% tool durability after the full chisel cost. |
| Silk Spawner | Add a sneak requirement to the existing server requirements. |
| Quarry Sense | Scan while sneaking, while not sneaking, or always; restrict ore types; choose ore colors, white, cyan, or gold outlines. Ordinary interactive blocks and active Chisel take precedence over a non-sneaking scan. |
| Tunnel Bore | Choose the sneak gesture and material preset; cap the learned tunnel at its full size, 3 by 2, or 1 by 2. |
| Veinminer | Choose the sneak gesture and material preset, including HiddenOre mineral displays. |
| Unbreakable Pact | Show a rate-limited notice at 10% remaining durability. |

Deep Core, Obsidian Rush, Repair Rhythm, Stone Skin, Gem Polish, and Glow Miner have the enable switch. Ore/mineral presets include ores, raw metals, ingots, coal, diamond, emerald, redstone, lapis, quartz, and ancient debris; the narrower gem preset excludes tools and armor. A preference never expands the adaptation's normal block or item list.

## Adaptations

### Ore Chisel (`pickaxe-chisel`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ore Chisel" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/chisel.95350eba9e93-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ore Chisel" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/chisel.fc092c17e356-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ore Chisel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/chisel-pack.04bee3d7c9e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ore Chisel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/chisel-plain.dd6863c69955-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

7 levels · 5 knowledge, then 6 per level

Right-click natural ore with a main-hand pickaxe that has neither Silk Touch nor Mending. You can also right-click the air while aiming at ore within five blocks. If you cannot break the block, the attempt costs nothing.

Each natural ore can give **one bonus chip** across all players and chisel abilities. That includes [Knuckle Chisel](/adapt/mutation-abilities/unarmed#knuckle-chisel), [Chisel Shot](/adapt/mutation-abilities/pickaxe#chisel-shot) and [Chisel Kit](/adapt/mutation-abilities/crafting#chisel-kit). Player-placed ore gives no chip. A miss can be retried if the ore survives. Each attempt has a separate 25% chance to break the block. You can still mine a surviving block for its normal drop.

A chip can give coal, raw copper, raw gold from gold or Nether gold ore, raw iron, diamond, lapis lazuli, emerald, quartz or redstone. Deepslate variants give the same item.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `cooldownTime` | `5` | Item cooldown put on the held pickaxe after a chisel, in ticks. |
| `dropChanceBase` | `0.07` | Extra-ore chance before the level bonus, 0-1. |
| `dropChanceFactor` | `0.22` | Extra-ore chance added at max level, scaled by level progress, 0-1. |
| `breakChance` | `0.25` | Chance the chiselled block breaks normally, 0-1. Level does not change it. |
| `damagePerBlockBase` | `1` | Durability charged on every chisel. |
| `damageFactorInverseMultiplier` | `2` | Extra durability charged at level 1, falling to 0 at max level. |
| `masterworkVeinGlowTicks` | `300` | Ticks the rest of a vein glows after a masterworked chisel tap reads it. |
| `masterworkVeinMaxBlocks` | `32` | Most vein blocks a masterworked chisel tap reads, not counting the tapped ore. |
| `masterworkVeinRadius` | `8` | Farthest a read vein block may be from the tapped ore, in blocks. |

### Veinminer (`pickaxe-veinminer`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Veinminer" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/veinminer.00bbfd2ece08-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Veinminer" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/veinminer.3a39c4f87ed7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Veinminer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/veinminer-pack.1eedeb44b9f3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Veinminer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/veinminer-plain.831c48e87f44-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge, then 6 per level

Sneak-breaking ore, obsidian, or ancient debris with a pickaxe also breaks connected blocks of the same family: any material ending in `_ORE`, with `DEEPSLATE_*_ORE` grouped with its base ore, plus `OBSIDIAN` and `ANCIENT_DEBRIS`. Each extra block breaks normally, so enchantments and Autosmelt apply per block, drops are not merged, and HiddenOre veins chain the same way. A modded block in `forge:ores` or `c:ores` counts as an ore.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `baseRange` | `2` | Blocks added to the vein search radius. Radius is level plus this value. |
| `maxBlocks` | `64` | Cap on blocks collected by one vein, counting the block you broke. |
| `masterworkNextVeinRadius` | `6` | Blocks around a finished masterworked vein searched for the next vein of the same ore. |
| `masterworkNextVeinGlowTicks` | `100` | Ticks the next vein glows after a masterworked vein finishes. |

### Autosmelt (`pickaxe-autosmelt`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Autosmelt" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/autosmelt.1e814a833099-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Autosmelt" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/autosmelt.3f9454287804-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Autosmelt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/autosmelt-pack.1e1233a01dec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Autosmelt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/autosmelt-plain.309ebd0af436-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

4 levels · 4 knowledge, then 6 per level

Iron, gold, and copper ore, including deepslate variants, drop ingots when the pickaxe is the correct tool and lacks Silk Touch. The extra-ingot chance is `level * 1.25%` and is not a config key.

### Pickaxe Drop to Inventory (`pickaxe-drop-to-inventory`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pickaxe Drop to Inventory" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/drop_to_inventory.64752e79a0e4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pickaxe Drop to Inventory" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/drop_to_inventory.351e311abe04-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pickaxe Drop to Inventory, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/drop_to_inventory-pack.93447056dbdb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pickaxe Drop to Inventory, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/drop_to_inventory-plain.3957e5d0db71-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 3 knowledge

Pickaxe breaks put drops into the inventory. Overflow falls at the player's feet, and a drop that a protection plugin would block picking up stays on the ground.

### Pickaxe Silk-Spawner (`pickaxe-silk-spawner`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pickaxe Silk-Spawner" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/silk_spawner.add694aa88e7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pickaxe Silk-Spawner" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/silk_spawner.7b9f23549f9e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pickaxe Silk-Spawner, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/silk_spawner-pack.0cec6ff0e3fe-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pickaxe Silk-Spawner, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/silk_spawner-pack.85afa68e380c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pickaxe Silk-Spawner, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/silk_spawner-plain.45737fa0ccab-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pickaxe Silk-Spawner, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/silk_spawner-plain.e5bfd3f71422-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

2 levels · 4 knowledge, then 6 per level

A spawner broken with the correct pickaxe drops a spawner item that keeps only the mob type, so timers and other block state are not copied and matching mob types stack. Level 1 requires Silk Touch, level 2 requires sneak and no Silk Touch, and a later cancelled drop event removes the spawner item.

### Quarry Sense (`pickaxe-quarry-sense`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarry Sense" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/quarry_sense.83d415154a42-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quarry Sense" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/quarry_sense.5b21e2bf5927-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quarry Sense, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/quarry_sense-pack.0e0d5fd7c863-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quarry Sense, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/quarry_sense-plain.38b77a396122-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

A sneak-right-click with an iron, diamond, or netherite pickaxe consumes the click and shows the scanning player private outlines colored by ore type, including HiddenOre veins. A modded pickaxe qualifies when it is on `extraTools` or mines diamond ore. Only one scan runs at a time; radius is clamped to 4-32 blocks and markers to 16, whatever the config says.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `costsReduceMaxDurability` | `false` | When true, a scan lowers the pickaxe's maximum durability instead of damaging it. |
| `scanRadiusBase` | `10` | Scan radius in blocks before the level bonus. |
| `scanRadiusFactor` | `18` | Blocks added to the scan radius at max level. |
| `maxBlockChecks` | `2048` | World block samples budgeted per scan. |
| `denseScanRadius` | `6` | Radius in blocks searched exhaustively before the remaining samples spread over the full radius. |
| `maxHighlightsBase` | `6` | Ore markers shown before the level bonus. |
| `maxHighlightsFactor` | `10` | Extra markers at max level. |
| `highlightTicksBase` | `90` | Marker lifetime in ticks before the level bonus. |
| `highlightTicksFactor` | `90` | Extra marker ticks at max level. |
| `cooldownTicksBase` | `60` | Pickaxe cooldown in ticks before the level reduction. |
| `cooldownTicksFactor` | `40` | Cooldown ticks removed at max level. |
| `durabilityCostPercentBase` | `0.006` | Fraction of max durability charged per scan before the level reduction, 0-1. |
| `durabilityCostPercentFactor` | `0.0045` | Fraction subtracted from the scan cost at max level. |
| `minDurabilityCostPercent` | `0.001` | Floor for the scan cost fraction, 0-1. |
| `xpPerFoundOre` | `6` | Pickaxes XP granted per ore revealed by a successful scan. |

### Tunnel Bore (`pickaxe-tunnel-bore`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tunnel Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/tunnel_bore.551002cf6719-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tunnel Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/tunnel_bore.024a63867098-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tunnel Bore, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/tunnel_bore-pack.3c62cf5957eb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tunnel Bore, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/tunnel_bore-plain.62b6781d4dae-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

3 levels · 4 knowledge, then 5 per level

Sneaking and breaking `STONE`, `COBBLESTONE`, `MOSSY_COBBLESTONE`, `DEEPSLATE`, `COBBLED_DEEPSLATE`, `TUFF`, `CALCITE`, `ANDESITE`, `DIORITE`, or `GRANITE` with a pickaxe also breaks a facing-aligned face one tick later: 1 by 2 at level 1, 3 by 2 at level 2, and 3 by 3 at level 3. Pitch past 60 degrees lays that face flat, and only those block types inside the face break. Bonus blocks use the same protection, drop handling, and durability adaptations as normal player mining.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `durabilityPerBonusBlock` | `1` | Durability charged per bonus block broken, on top of the normal break. |

### Deep Core (`pickaxe-deep-core`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Core" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/deep_core.60f96ab30f5a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Deep Core" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/deep_core.e2f03a9972c7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Deep Core, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/deep_core-pack.dd4a80517fb7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Deep Core, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/deep_core-plain.4a00f4e95e21-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

3 levels · 3 knowledge, then 4 per level

Hitting `DEEPSLATE`, `COBBLED_DEEPSLATE`, `POLISHED_DEEPSLATE`, `DEEPSLATE_BRICKS`, `DEEPSLATE_TILES`, or any `DEEPSLATE_*_ORE` with a pickaxe refreshes a `BLOCK_BREAK_SPEED` modifier, not Haste. Amplifier is `min(maxAmplifier, amplifierBase + level - 1)`.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `amplifierBase` | `2` | Amplifier at level 1. Speed bonus is 20% per amplifier step plus 20%. |
| `maxAmplifier` | `5` | Cap on the amplifier, worth +120% break speed. |
| `durationTicks` | `60` | How long the speed bonus lasts after each hit on deepslate, in ticks. |

### Obsidian Rush (`pickaxe-obsidian-rush`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Obsidian Rush" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/obsidian_rush.0547879b84cd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Obsidian Rush" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/obsidian_rush.10d32a6af3bf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Obsidian Rush, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/obsidian_rush-pack.9066470cb1f2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Obsidian Rush, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/obsidian_rush-plain.72a1c5355192-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

3 levels · 4 knowledge, then 5 per level

Hitting `OBSIDIAN` or `CRYING_OBSIDIAN` with a diamond or netherite pickaxe refreshes a `BLOCK_BREAK_SPEED` modifier. A modded pickaxe qualifies when it is on `extraTools` or mines obsidian. Any other pickaxe does nothing.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `amplifierBase` | `3` | Amplifier added on top of the adaptation level. Speed bonus is 20% per amplifier step plus 20%. |
| `maxAmplifier` | `7` | Cap on the amplifier, worth +160% break speed. |
| `durationTicks` | `120` | How long the burst lasts after each hit on obsidian, in ticks. |

### Unbreakable Pact (`pickaxe-unbreakable-pact`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unbreakable Pact" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/unbreakable_pact.411982bc4066-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Unbreakable Pact" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/unbreakable_pact.c0d71bc69f0b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Unbreakable Pact, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/unbreakable_pact-pack.c25f3ed51f74-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Unbreakable Pact, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/unbreakable_pact-plain.5a4eab0758b4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 5 knowledge, then 6 per level

A durability hit that would break the pickaxe stops at 1 remaining durability, including Tunnel Bore costs. Masterwork pickaxes use their extended durability limit. Ignore chance is `min(maxIgnoreChance, level * ignoreChancePerLevel)`.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `ignoreChancePerLevel` | `0.04` | Chance per level to cancel a durability hit outright, 0-1. |
| `maxIgnoreChance` | `0.25` | Cap on the ignore chance, 0-1. |
| `masterworkSpareMinimumDurability` | `10` | Durability a spare pickaxe needs left to swap into a masterworked hand the pact just held. |

### Repair Rhythm (`pickaxe-repair-rhythm`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Repair Rhythm" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/repair_rhythm.e463478d7652-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Repair Rhythm" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/repair_rhythm.d82f6e3ece5d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Repair Rhythm, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/repair_rhythm-pack.e2859ac803b5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Repair Rhythm, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/repair_rhythm-plain.d37d83579d03-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge, then 5 per level

Any block broken with a pickaxe, not only stone, can cancel that break's durability loss and restore durability, but only when the tool is already damaged. Chance is `min(maxChance, chanceBase + level * chancePerLevel)`.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `chanceBase` | `0.05` | Repair chance before the level bonus, 0-1. |
| `chancePerLevel` | `0.06` | Repair chance added per level, 0-1. |
| `maxChance` | `0.5` | Cap on the repair chance, 0-1. |
| `restoreMin` | `1` | Fewest durability points restored per proc. |
| `restoreMax` | `2` | Most durability points restored per proc. |

### Trophy Polish (`pickaxe-gem-polish`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trophy Polish" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/gem_polish.bf9c68761b5a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Trophy Polish" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/gem_polish.b5552e8094aa-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trophy Polish, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/gem_polish-pack.d23967b1cb0b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trophy Polish, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/gem_polish-plain.a00200261c07-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge, then 6 per level

Breaking a naturally generated skeleton, wither skeleton, zombie, player, creeper, dragon, or piglin head or skull, including wall forms, or a dragon egg, with a pickaxe spawns one vanilla XP orb of `min(maximumXpPerTrophy, vanillaXpAtLevelOne + (level - 1) * vanillaXpPerAdditionalLevel)` and does not duplicate the trophy. Ores and amethyst never qualify, and a piston, gravity, or teleport move pays nothing.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `headsEnabled` | `true` | Allows naturally generated standing and wall heads or skulls. |
| `dragonEggEnabled` | `true` | Allows naturally generated dragon egg blocks. |
| `rejectPlayerModifiedBlocks` | `true` | Permanently rejects player-placed or previously player-modified trophies. |
| `vanillaXpAtLevelOne` | `7` | Vanilla XP points granted at adaptation level one. |
| `vanillaXpPerAdditionalLevel` | `3` | XP points added for every level after level one. |
| `maximumXpPerTrophy` | `24` | Hard cap on one trophy reward. |

### Stone Skin (`pickaxe-stone-skin`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Skin" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/stone_skin.7da6ad3940b7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stone Skin" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/stone_skin.453d8c893bf1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stone Skin, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/stone_skin-pack.4fa237069c2c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stone Skin, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/stone_skin-pack.44846d77e06b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stone Skin, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/stone_skin-plain.8103831e9ba8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stone Skin, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/stone_skin-plain.006ce98ffc89-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

4 levels · 4 knowledge, then 5 per level

Each break of a Tunnel Bore block adds one stack and refreshes Resistance. Amplifier is `stacks / blocksPerStack`, capped at `min(level, maxAmplifier + 1)`.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `blocksPerStack` | `4` | Stone blocks broken per Resistance tier. |
| `stackDurationMs` | `6000` | Milliseconds of no mining before built stacks reset. |
| `effectDurationTicks` | `80` | Resistance duration reapplied on each qualifying break, in ticks. |
| `maxAmplifier` | `3` | Cap on the Resistance amplifier, worth Resistance IV. |

### Glow Miner (`pickaxe-glow-miner`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Glow Miner" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/glow_miner.8068a421d04c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Glow Miner, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/glow_miner-pack.18ac4031e2ba-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Glow Miner, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/pickaxe/glow_miner-plain.42ac429cd47f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 6 knowledge

While you wear a golden helmet, ores near you give off light that only your client sees. The server sends your client a `minecraft:light` block in each air, cave air or still water spot touching an exposed ore face; the world and other players keep the real block. Rarer ores glow brighter: coal, copper and nether quartz use `dimLight`, iron, redstone and lapis `mediumLight`, gold and nether gold `brightLight`, diamond, emerald and ancient debris `brilliantLight`. Deepslate variants match their stone ores, and modded blocks in `forge:ores` or `c:ores` are placed by name (diamond, emerald or netherite brightest, gold or platinum bright, coal, copper, tin or quartz dim, anything else medium).

Range is `floor(rangeBase + rangePerSkillLevel * Pickaxes level)`, at least 1 and at most `rangeMax` (never above 24). The scan reads at most `blockReadsPerTick` blocks per tick for each player and skips unloaded chunks. It starts again only after you move a block, your range changes, or a block breaks within range, and then lights the `maxLights` brightest, nearest spots. Taking the helmet off, switching the adaptation off, leaving the world or logging out removes the light.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `rangeBase` | `4` | Range in blocks at Pickaxes level 0. |
| `rangePerSkillLevel` | `0.12` | Blocks of range added per Pickaxes level. |
| `rangeMax` | `12` | Largest range in blocks; values above 24 count as 24. |
| `maxLights` | `64` | Most private light blocks one player sees at once; capped at 256. |
| `blockReadsPerTick` | `1024` | Most world blocks one player's scan reads per tick; capped at 8192. |
| `dimLight` | `6` | Light level of coal, copper and nether quartz ore. |
| `mediumLight` | `9` | Light level of iron, redstone and lapis ore. |
| `brightLight` | `12` | Light level of gold and nether gold ore. |
| `brilliantLight` | `15` | Light level of diamond, emerald and ancient debris. |

## Reference

### Skill configuration defaults

Written to `plugins/Adapt/skills/adapt/pickaxe.toml` on first load.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `enabled` | `true` | Turns the whole Pickaxes skill off when false. |
| `skillColor` | `"&6"` | Legacy ampersand color code used for this skill in menus and text. |
| `xpMultiplier` | `1.0` | Scales every gameplay XP award of this skill before anti-farming rules and boosts. `2` doubles it, `0.5` halves it, `0` stops it. Orb and admin XP is not scaled. |
| `xpSources` | `{}` | Multiplier per XP source, on top of `xpMultiplier`; `0` stops a source. Source names: `combat`, `mine`, `general` for unlabelled XP, and the id of an adaptation or upgrade without `adapt:` for the XP it pays. Example: `[xpSources]` then `combat = 0.0`. |
| `xpProtections` | all `"inherit"` | Per-skill overrides of the XP anti-farming rules: `all`, `freshness`, `novelty`, `earningLimits`, `placedBlocks`, `repeatBlocks`, `spawnedMobs`, `combatBudget`, `itemTransfer`, `upgradeXpCap`. Each is `"inherit"` (follow `xpProtections` in `adapt.toml`), `"on"` (apply for this skill even when the global switch is off) or `"off"`. A rule left at inherit takes `all`. `repeatBlocks` is the same-spot decay that pays less each time one block spot is mined again; `"off"` pays that skill full block XP at a stone generator. |
| `getXpForAttackingWithTools` | `true` | When false, hitting mobs with a pickaxe grants no Pickaxes XP. |
| `damageXPMultiplier` | `6.0` | XP granted per point of damage dealt with a pickaxe. |
| `blockValueMultiplier` | `0.125` | Scales the configured material value before hardness and ore bonuses are added. |
| `maxHardnessBonus` | `9` | Cap on the block hardness added to a block's mining value. |
| `maxBlastResistanceBonus` | `10` | Cap on the block blast resistance added to a block's mining value. |
| `coalBonus` | `18` | Value added for coal ore. |
| `copperBonus` | `22` | Value added for copper ore. |
| `ironBonus` | `30` | Value added for iron ore. |
| `goldBonus` | `38` | Value added for gold ore. |
| `redstoneBonus` | `55` | Value added for redstone ore. |
| `lapisBonus` | `75` | Value added for lapis ore. |
| `netherGoldBonus` | `105` | Value added for Nether gold ore. |
| `netherQuartzBonus` | `125` | Value added for Nether quartz ore. |
| `diamondBonus` | `175` | Value added for diamond ore. |
| `emeraldBonus` | `210` | Value added for emerald ore, and the base unit for every Pickaxes milestone reward. |
| `debrisBonus` | `210` | Value added for ancient debris. |
| `deepslateMultiplier` | `1.35` | Multiplier applied to the ore bonus of deepslate ore variants. |
| `cooldownDelay` | `1250` | Milliseconds between pickaxe combat XP awards. Mining has no cooldown. |
| `extraTools` | `[]` | Item ids or `#tags` that also count as a pickaxe for this skill and all its adaptations. |
| `excludedTools` | `[]` | Item ids or `#tags` that never count as a pickaxe, whatever another rule says. |
| `extraBlocks` | `{}` | Block id or `#tag` to XP. Listed blocks count as Pickaxes work and pay that XP per block before placed-block scaling. |
| `excludedBlocks` | `[]` | Block ids or `#tags` that never pay Pickaxes XP. |
| `toolTagRule` | `true` | Counts items in `minecraft:pickaxes`, `forge:tools/pickaxes`, `c:pickaxes` or `fabric:pickaxes` as a pickaxe. |
| `toolCapabilityRule` | `true` | Counts items the mod loader says dig as a pickaxe. |
| `toolBehaviourRule` | `true` | Counts items that are the correct tool for stone as a pickaxe, and pays for Pickaxes work broken with its correct tool. |
| `masterworkReach` | `3.0` | Blocks of extra reach a masterworked player gets while holding a pickaxe. |
| `veinbreakerGap` | `1` | Veinbreaker Mastery: blocks of stone between two ores of the same vein that Veinminer jumps. |
| `borerBonusTicks` | `100` | Borer Mastery: ticks the Deep Core and Obsidian Rush speed boosts last longer. |
| `oreReaderGlowMillis` | `60000` | Ore Reader Mastery: how long a Quarry Sense scan widens Glow Miner's range, in milliseconds. |
| `oreReaderRangeFactor` | `2.0` | Ore Reader Mastery: what a Quarry Sense scan multiplies Glow Miner's range by. |
| `capstoneReach` | `5.0` | Capstone on mod loaders: blocks of extra reach while holding a pickaxe, in place of the masterwork reach. |
| `capstoneVeinminerRange` | `2` | Capstone on Bukkit servers: blocks added to the Veinminer range. |

### Challenges

| Challenge | Threshold | Reward knob |
|---|---|---|
| `challenge_pickaxe_1k` | 1000 | `emeraldBonus` x 2 |
| `challenge_pickaxe_5k` | 5000 | `emeraldBonus` x 5 |
| `challenge_pickaxe_50k` | 50000 | `emeraldBonus` x 10 |
| `challenge_pick_damage_1k` | 1000 | `emeraldBonus` |
| `challenge_pick_damage_10k` | 10000 | `emeraldBonus` x 2 |
| `challenge_pick_value_5k` | 5000 | `emeraldBonus` |
| `challenge_pick_value_50k` | 50000 | `emeraldBonus` x 2 |
| `challenge_pick_ores_500` | 500 | `emeraldBonus` |
| `challenge_pick_ores_5k` | 5000 | `emeraldBonus` x 2 |

## See also

Catalog: [Skills](/adapt/10-skills-catalog). Rules: [Concepts](/adapt/02-concepts).

Upgrades after a mutation: [Pickaxes upgrades](/adapt/upgrades/pickaxe).
