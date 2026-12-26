---
title: "Skill - Axes"
description: "Axes XP sources, adaptations, controls, and configuration"
published: true
date: 2026-12-23T15:55:48.416Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Axes gains XP by breaking logs, wood, mushroom blocks, or mangrove roots with an axe and by dealing axe damage. Eleven adaptations cover tree cutting, wood and leaf vein mining, inventory drops, log conversion, thrown axes, area damage, armor shred, shield pressure, and absorption; Iris Feller registers only when the Iris tree-feller service is available.

[Watch the Axes Masterwork walkthrough](/adapt/masterworks/axes) to see **Heavy Blow**, the 4 masteries, the capstone and each adaptation’s bonuses.

## Earning XP

Breaking a log, wood, mushroom block, mangrove roots, or muddy mangrove roots block, a modded block in `minecraft:logs`, or a block on `extraBlocks` with an axe pays XP from that block's material value plus hardness and blast resistance, up to the configured caps. A modded block also gets the `logOrWoodXPMultiplier` bonus, and a block on `extraBlocks` pays its listed XP instead. Each log pays on its own break. Damaging a living entity with an axe pays `axeHitXp` plus `axeDamageXPMultiplier` per point of credited damage, at most once per `cooldownDelay`; a hit that earns no damage credit does not start that cooldown. Blocks with zero hardness pay nothing, and blocks already paid by XP provenance do not pay again. Breaking provenance-eligible leaves with an axe only increments `axes.leaves` and does not pay XP. Placed blocks and rejected replacements do not advance block milestones. `leavesMultiplier` does not change earnings.

Modded axes count as described in [Modded tools and blocks](/adapt/01-installation-configuration#modded-tools-and-blocks). A tool that is also a pickaxe or a shovel pays Axes XP only for Axes work: a block in `minecraft:mineable/axe` or on `extraBlocks`. A block on `excludedBlocks` pays nothing. Axe Chop, Wood-Miner, Axe Drop to Inventory, Bark Hide and the other adaptations that act on logs treat a modded block in `minecraft:logs` as a log.

Base damage XP and its damage milestones use final damage after mitigation, capped at the target's remaining health. Each target supplies at most its maximum health in damage credit per skill over ten minutes; healing the target or reconnecting does not refresh that allowance. Self-hits, your own tamed pets, summoned minions, and grave mobs supply no base damage credit.

**Reaching level 15**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reaching level 15" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/axes/level_up.3af571e99259-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Reaching level 15" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/axes/level_up.3c6d91fd71b4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Reaching level 15, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/axes/level_up-pack.5dbb8ceb9dcd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reaching level 15, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/axes/level_up-pack.335aa7758d7d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Reaching level 15, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/axes/level_up-plain.adaa573d459e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reaching level 15, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/axes/level_up-plain.3346e67f6b2e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

## Player preferences

Every adaptation has an enable switch in the bottom settings row of its level screen. Server policy controls which choices are available; settings change only your player profile. Defaults preserve the standard behavior.

| Adaptation | Personal controls |
| --- | --- |
| Chop | Require sneaking for right-click chopping, on by default so a plain click strips the log; full, half, or quarter of learned work per activation. |
| Drop to Inventory | Collect all permitted drops, logs/stems, saplings/propagules, or apples. |
| Ground Smash | Ignore passive mobs; require at least 5, 10, or 15 hunger before activation. |
| Cleave | Ignore passive mobs; exclude other players from secondary hits. |
| Iris Feller | Hold sneak or latch the run. A latched run starts with a sneak-break; sneak again, change the held slot, swap hands, or disconnect to stop. Keep 0, 5, 10, or 15 hunger after each full log cost. Full work adds no personal cap; half and quarter stop at 128 and 64 committed logs. Iris limits still apply. |
| Leaf Veinminer, Wood Veinminer | Activate while sneaking, while not sneaking, or always; use full, half, or quarter of the server block cap. |
| Throwing Axe | Require sneaking to throw; ignore passive mobs after ricochets. Direct intentional hits keep their normal targeting rules. |

Bark Hide, Craft Log Swap, Shield Splitter, and Sunder have the enable switch. Disabling a thrown axe effect does not discard its recovery record or return another copy of the axe. Felling stops before the next unpaid log; committed hunger and cooldown remain spent.

## Adaptations

Extra broken blocks use the player's own break action. A denied claim does not break.

### Axe Ground Smash (`axe-ground-smash`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Axe Ground Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/ground_smash.9bd620e47725-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Axe Ground Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/ground_smash.abb1639c0c57-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Axe Ground Smash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/ground_smash-pack.da3358433f26-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Axe Ground Smash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/ground_smash-pack.bb948e159662-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Axe Ground Smash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/ground_smash-plain.016bb81d262b-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Axe Ground Smash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/ground_smash-plain.f724ad061a35-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 8 knowledge, then 6 per level

With a main-hand axe, jump, hold sneak in the air, and land while still sneaking to damage and launch nearby living entities. Releasing sneak, or landing after the arm expires, cancels it. When `ignore passiveMobs` is true, neutral mobs stay excluded even if provoked.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `ignorePassiveMobs` | `false` | Exclude passive and neutral mobs from smash damage and launch. |
| `falloffFactor` | `3` | Curve exponent for how fast damage and force drop off with distance. Higher concentrates the hit near the center. |
| `radiusLevelFactorMultiplier` | `8` | Blocks of smash radius added across the full level range. |
| `damageLevelFactorMultiplier` | `8` | Health points of center damage added across the full level range. |
| `forceFactorMultiplier` | `1.15` | Launch velocity added across the full level range. |
| `forceBase` | `0.27` | Launch velocity applied at level 1. |
| `cooldownTicksBase` | `80` | Cooldown in ticks at max level. |
| `cooldownTicksInverseLevelMultiplier` | `225` | Extra cooldown ticks at level 1, removed as you level. |
| `masteryIronbarkBoostPerHeart` | `0.2` | Mastery Ironbark: extra smash radius and damage for each Bark Hide heart spent, as a fraction. |

### Axe Chop (`axe-chop`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Axe Chop" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/chop.bbe7dfae1863-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Axe Chop" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/chop.c3dad864ef0f-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Axe Chop, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/chop-pack.afdc51d38483-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Axe Chop, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/chop-pack.677022546baf-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Axe Chop, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/chop-plain.a04422bca8a2-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Axe Chop, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/chop-plain.9b2505b004fd-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 2 knowledge, then 3 per level

Sneak and right-click a log with a main-hand axe to remove the top log of the column above the clicked block, once per adaptation level. Without sneaking the click strips the log as usual; players can turn the sneak requirement off.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `rangeLevelMultiplier` | `5` | Blocks of column height searched per level when finding the top log. |
| `cooldownTicksBase` | `15` | Item cooldown in ticks at max level. |
| `cooldownTicksInverseLevelMultiplier` | `16` | Extra item cooldown ticks at level 1, removed as you level. |
| `damagePerBlockBase` | `1` | Durability spent per log at max level. |
| `damagePerBlockInverseLevelMultiplier` | `4` | Extra durability per log at level 1, removed as you level. |

### Axe Drop to Inventory (`axe-drop-to-inventory`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Axe Drop to Inventory" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/drop_to_inventory.85a3056dfd86-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Axe Drop to Inventory" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/drop_to_inventory.dabce2742ad2-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Axe Drop to Inventory, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/drop_to_inventory-pack.2659abc0e61c-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Axe Drop to Inventory, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/drop_to_inventory-plain.eb760b377645-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1 level · 3 knowledge

Logs and leaves broken with an axe go into the inventory. Drops blocked by protection stay on the ground. Overflow drops at the feet with a fail sound. No adaptation-specific config keys.

### Leaf-Miner (`axe-leaf-veinminer`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Leaf-Miner" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/leaf_veinminer.35a7cd48d20a-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Leaf-Miner" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/leaf_veinminer.87685eed7362-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Leaf-Miner, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/leaf_veinminer-pack.5df68e7a20f4-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Leaf-Miner, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/leaf_veinminer-plain.1c605d9e7d19-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 1 knowledge, then 6 per level

Sneak-break a leaf with a main-hand axe to break connected leaves of the same type in range. Mangrove roots and muddy mangrove roots count as leaves. The axe must still be held when the chain runs. Blocks the player cannot break stay in place and do not count toward the stat.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `baseRange` | `5` | Blocks of chain radius before level is added. Effective radius is level plus this. |
| `maxBlocks` | `128` | Hard cap on leaves taken by one chain. |
| `masterworkReachMultiplier` | `2` | Multiplier on the leaf radius and block cap while the Axes skill is masterworked. |

### Iris Feller (`axe-iris-feller`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iris Feller" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/iris_feller.ad680e1bf4fe-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iris Feller" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/iris_feller.68e03e85e99b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Iris Feller, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/iris_feller-pack.4e52cbae640d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Iris Feller, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/iris_feller-pack.d20d667cebf1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Iris Feller, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/iris_feller-plain.b39713397be4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Iris Feller, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/iris_feller-plain.a49dc3a7fbd3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

3 levels · 4 knowledge, then 3 per level

Registers only when Iris is installed. Sneak-break a naturally generated Iris tree log with a main-hand axe to erode the tree while sneak and that same axe stay held. Iris must recognize the tree’s generation provenance; manually assembled log-and-leaf trees do not qualify. A refused break spends nothing, and the cooldown starts once Iris accepts the run. Durability preservation is 0 percent at level 1, 25 percent at level 2, and 75 percent at level 3 or higher. `maxLevel` stays configurable.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `hungerCost` | `2` | Hunger points reserved per log and spent only after that log actually comes out. Clamped to 0 through 20. 0 disables the cost. |
| `cooldownSeconds` | `30` | Seconds before another fell can be accepted. 0 disables the cooldown. |
| `masterworkCooldownSeconds` | `15` | Masterwork: cooldown in seconds after Iris accepts a tree-felling request. |

### Wood-Miner (`axe-wood-veinminer`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wood-Miner" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/wood_veinminer.095c0c6f2292-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Wood-Miner" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/wood_veinminer.97538a8d33cb-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Wood-Miner, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/wood_veinminer-pack.f3a00463d829-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Wood-Miner, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/wood_veinminer-pack.030b6beb3fdc-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wood-Miner, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/wood_veinminer-plain.f3efb6f52311-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Wood-Miner, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/wood_veinminer-plain.a84033403ed5-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 4 knowledge, then 3 per level

Sneak-break a log or wood block with a main-hand axe to break matching blocks in range. Planks do not match. Blocks the player cannot break are skipped. Drops still follow Drop to Inventory when that adaptation is learned.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `maxBlocks` | `20` | Hard cap on logs taken by one chain. |
| `baseRange` | `3` | Blocks of chain radius before level is added. Effective radius is level plus this. |
| `masterworkMaxBlocks` | `96` | Log cap while the Axes skill is masterworked, enough for a large dark oak or jungle tree. |
| `masterworkRange` | `32` | Search range in blocks while the Axes skill is masterworked. |
| `masteryWoodsmanReach` | `4` | Mastery Woodsman: extra blocks the Wood-Miner and Leaf-Miner reach. |

### Lucy's Log-Swapper (`axe-logswap`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lucy&#x27;s Log-Swapper" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/logswap.9280c9838d18-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Lucy&#x27;s Log-Swapper" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/logswap.374b89ca7a2a-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Lucy&#x27;s Log-Swapper, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/logswap-pack.20d57fa97e57-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lucy&#x27;s Log-Swapper, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/logswap-plain.db1e16564638-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1 level · 2 knowledge

Shapeless crafting turns eight logs of one type plus one sapling into eight logs of that sapling's tree. Up to 70 recipes are registered in the `adapt` namespace as `axe-swap<from><to>`. Cherry and pale oak entries are skipped when those materials do not exist. `permanent` defaults to `true`, unlike the other Axes adaptations, so it cannot be unlearned. No adaptation-specific config keys.

### Throwing Axe (`axe-throwing-axe`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Throwing Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/throwing_axe.f932cab7a67d-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Throwing Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/throwing_axe.b4edc8cfde89-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Throwing Axe, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/throwing_axe-pack.61997688e757-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Throwing Axe, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/throwing_axe-plain.0ea44e85b67d-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

4 levels · 5 knowledge

Left-click air with a main-hand axe to throw it. The axe leaves the inventory, and the throw also starts an item cooldown on that axe type. A left-click on a block does not throw, and the swing immediately after an axe block break is ignored. When `ignore passiveMobs` is true, provoked neutral mobs stay excluded from ricochets.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `ignorePassiveMobs` | `false` | Exclude passive and neutral mobs from ricochet hits; the initial aimed throw is unchanged. |
| `damageMultiplierBase` | `0.6` | Fraction of the axe's melee damage dealt on a hit at level 1. |
| `damageMultiplierFactor` | `0.6` | Extra fraction added across the full level range. |
| `throwSpeedBase` | `1.2` | Launch velocity in blocks per tick at level 1. |
| `throwSpeedFactor` | `0.8` | Extra launch velocity added across the full level range. |
| `cooldownMsBase` | `1200` | Throw cooldown in milliseconds at level 1. |
| `cooldownMsLevelReduction` | `600` | Milliseconds of cooldown removed at max level. The result never drops below 250. |
| `durabilityCost` | `3` | Durability spent from the axe on each throw. |
| `maxFlightTicks` | `80` | Ticks a thrown axe stays airborne before it is recovered automatically. |
| `returnUnlockLevelPercent` | `1.0` | Level progress, 0 to 1, needed before thrown axes return to your hand instead of dropping. |
| `xpPerHit` | `6` | Skill XP per thrown-axe hit on an entity. |
| `masterworkReturnTargets` | `8` | Most creatures a returning axe strikes on its way back while the Axes skill is masterworked. |
| `masterworkReturnDamageRatio` | `0.5` | Fraction of the throw damage each creature on the return path takes while masterworked. |
| `masterworkReturnPathWidth` | `1.25` | How far from the line between the impact and you a creature is struck on the return, in blocks. |
| `masterworkReturnDurabilityPerHit` | `1` | Axe durability each creature struck on the return costs while masterworked. |

### Sunder (`axe-sunder`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sunder" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/sunder.4817b4cc2b64-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Sunder" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/sunder.de296f033f97-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Sunder, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/sunder-pack.65eb0a64bd5a-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sunder, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/sunder-plain.205fa3ec1f4b-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 4 knowledge

Each axe hit strips armor and a share of armor toughness, stacking up to the cap.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `shredPerStackBase` | `1.5` | Armor points removed per stack at level 1. |
| `shredPerStackFactor` | `1.5` | Extra armor points per stack added across the full level range. |
| `toughnessShredPerStackRatio` | `0.5` | Fraction of the armor shred also taken off armor toughness. |
| `maxStacksBase` | `2` | Stack cap at level 1. |
| `maxStacksFactor` | `3` | Extra stack cap added across the full level range. |
| `durationTicks` | `120` | Ticks before the whole stack expires. Every fresh hit restarts this. |
| `xpPerStack` | `3` | Skill XP per stack applied. |
| `masteryArmorBreakerDamageBonus` | `0.15` | Mastery Armor Breaker: extra axe damage while a full shred's bonus lasts, as a fraction. |
| `masteryArmorBreakerMillis` | `4000` | Mastery Armor Breaker: how long the bonus of a full shred lasts, in milliseconds. |

### Cleave (`axe-cleave`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/cleave.ee1d8bcf51e8-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/cleave.d232da9a6264-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Cleave, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/cleave-pack.be34d666a4e9-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Cleave, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/cleave-plain.00f50a49aa84-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

3 levels · 6 knowledge, then 5 per level

An axe hit also damages other living entities in a forward cone. Armor stands are skipped. A target already cleaved by that swing is not hit again. When `ignore passiveMobs` is true, provoked neutral mobs stay excluded from secondary hits.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `ignorePassiveMobs` | `false` | Exclude passive and neutral mobs from secondary cleave damage; the directly struck target is unchanged. |
| `halfArcDegreesBase` | `25` | Half the cone width in degrees at level 1. The menu shows double this. |
| `halfArcDegreesFactor` | `25` | Extra half-arc degrees added across the full level range. |
| `radiusBase` | `2.5` | Cleave reach in blocks at level 1. |
| `radiusFactor` | `1.5` | Extra reach in blocks added across the full level range. |
| `targetCapBase` | `2` | Secondary targets one swing can hit at level 1. |
| `targetCapMaxBonus` | `2` | Extra secondary targets at max level. |
| `damageShareBase` | `0.25` | Fraction of the primary hit's damage dealt to each cleaved target at level 1. |
| `damageShareFactor` | `0.45` | Extra damage-share fraction added across the full level range. |
| `durabilityCost` | `1` | Durability spent from the axe when a cleave connects. |
| `xpPerTarget` | `4` | Skill XP per cleaved target. |

### Bark Hide (`axe-bark-hide`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bark Hide" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/bark_hide.145050c20757-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Bark Hide" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/bark_hide.c7f3084b0288-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Bark Hide, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/bark_hide-pack.8627dcd90c63-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bark Hide, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/bark_hide-plain.9b4c4e3ea6e9-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 4 knowledge

Each log broken with an axe adds one absorption stack. One stack is 4 absorption points, or 2 hearts. Death clears the stored absorption. The next chop starts it again.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `absorptionCapBase` | `1` | Stack cap at level 1. |
| `absorptionCapFactor` | `3` | Extra stack cap added across the full level range. |
| `gracePeriodTicksBase` | `100` | Ticks the absorption survives after your last chop at level 1. Never less than 20. |
| `gracePeriodTicksFactor` | `200` | Extra grace ticks added across the full level range. |
| `xpPerStack` | `2` | Skill XP each time a fresh stack is added. |

### Shield Splitter (`axe-shield-splitter`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shield Splitter" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/shield_splitter.118b751d4e57-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Shield Splitter" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/shield_splitter.e3a223c28e23-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Shield Splitter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/shield_splitter-pack.62d936b047e6-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shield Splitter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/axes/shield_splitter-plain.5b2d6d1e5157-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

4 levels · 4 knowledge

An axe hit against an actively blocking target deals bonus damage. A player shield stays disabled for at least the configured duration, including after a vanilla axe shield break, and a longer existing cooldown is kept. At maximum level the default duration is 120 ticks (6 seconds). Mobs that raise a shield also take the bonus damage.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `disableTicksBase` | `60` | Shield cooldown in ticks applied at level 1. Never less than 20. |
| `disableTicksFactor` | `60` | Extra shield-cooldown ticks added across the full level range. |
| `bonusDamagePctBase` | `0.15` | Extra damage fraction against a blocking target at level 1. |
| `bonusDamagePctFactor` | `0.35` | Extra damage fraction added across the full level range. |
| `xpPerBreak` | `5` | Skill XP per shield broken open. |

## Reference

### Skill configuration defaults

Written to `plugins/Adapt/skills/adapt/axes.toml` on first load.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `enabled` | `true` | Turns the whole Axes skill off when false. |
| `skillColor` | `"&e"` | Legacy ampersand color code used for this skill in menus and text. |
| `xpMultiplier` | `1.0` | Scales every gameplay XP award of this skill before anti-farming rules and boosts. `2` doubles it, `0.5` halves it, `0` stops it. Orb and admin XP is not scaled. |
| `xpSources` | `{}` | Multiplier per XP source, on top of `xpMultiplier`; `0` stops a source. Source names: `combat`, `chop`, `general` for unlabelled XP, and the id of an adaptation or upgrade without `adapt:` for the XP it pays. Example: `[xpSources]` then `combat = 0.0`. |
| `xpProtections` | all `"inherit"` | Per-skill overrides of the XP anti-farming rules: `all`, `freshness`, `novelty`, `earningLimits`, `placedBlocks`, `repeatBlocks`, `spawnedMobs`, `combatBudget`, `itemTransfer`, `upgradeXpCap`. Each is `"inherit"` (follow `xpProtections` in `adapt.toml`), `"on"` (apply for this skill even when the global switch is off) or `"off"`. A rule left at inherit takes `all`. `repeatBlocks` is the same-spot decay that pays less each time one block spot is mined again; `"off"` pays that skill full block XP at a stone generator. |
| `getXpForAttackingWithTools` | `true` | When false, axe combat damage stops paying XP. Block breaking still pays. |
| `maxHardnessBonus` | `9` | Cap on how much of a block's hardness is added to its XP value. |
| `maxBlastResistanceBonus` | `10` | Cap on how much of a block's blast resistance is added to its XP value. |
| `challengeChopReward` | `1750` | XP paid by the Axes milestones. The larger tier of each pair pays double this. |
| `logOrWoodXPMultiplier` | `2.0` | Flat bonus added to the value of any `_LOG` or `_WOOD` block and of any modded block. |
| `leavesMultiplier` | `0.75` | Flat bonus that would be added to the value of any `_LEAVES` block. The Axes block-break path never asks for a leaf block's value, so this knob is inert. |
| `cooldownDelay` | `1500` | Milliseconds between axe combat XP awards. Chopping has no cooldown. |
| `valueXPMultiplier` | `0.175` | Multiplier applied to the base material value before the hardness and resistance bonuses. |
| `axeDamageXPMultiplier` | `7.0` | XP per point of damage dealt with an axe. |
| `axeHitXp` | `5.0` | Flat XP for each credited axe hit, added to the damage XP. |
| `extraTools` | `[]` | Item ids or `#tags` that also count as an axe for this skill and all its adaptations. |
| `excludedTools` | `[]` | Item ids or `#tags` that never count as an axe, whatever another rule says. |
| `extraBlocks` | `{}` | Block id or `#tag` to XP. Listed blocks count as Axes work and pay that XP per block before placed-block scaling. |
| `excludedBlocks` | `[]` | Block ids or `#tags` that never pay Axes XP. |
| `toolTagRule` | `true` | Counts items in `minecraft:axes`, `forge:tools/axes`, `c:axes` or `fabric:axes` as an axe. |
| `toolCapabilityRule` | `true` | Counts items the mod loader says dig as an axe. |
| `toolBehaviourRule` | `true` | Counts items that are the correct tool for an oak log as an axe, and pays for Axes work broken with its correct tool. |
| `masterworkChainHits` | `3` | Masterwork: axe hits on one target that make a Heavy Blow. |
| `masterworkChainMillis` | `4000` | Masterwork: longest gap between hits of a Heavy Blow chain, in milliseconds. |
| `masterworkLaunchLift` | `0.55` | Masterwork: upward speed a Heavy Blow launches its target with. |
| `masterworkLaunchPush` | `0.35` | Masterwork: speed a Heavy Blow pushes its target away with. |
| `masterworkArcMultiplier` | `2.0` | Masterwork: multiple of the Cleave arc a Heavy Blow swings, up to a full circle. |
| `capstoneChainMillis` | `6000` | Capstone: longest gap between hits of a Heavy Blow chain, in milliseconds. |

### Challenges

| Challenge | Threshold |
|---|---|
| `challenge_chop_1k` | 1000 |
| `challenge_chop_5k` | 5000 |
| `challenge_chop_50k` | 50000 |
| `challenge_axe_damage_1k` | 1000 |
| `challenge_axe_damage_10k` | 10000 |
| `challenge_axe_value_5k` | 5000 |
| `challenge_axe_value_50k` | 50000 |
| `challenge_leaves_500` | 500 |
| `challenge_leaves_5k` | 5000 |
| `challenge_axe_ground_smash_500` | 500 |
| `challenge_axe_chop_100` | 100 |
| `challenge_axe_chop_2500` | 2500 |
| `challenge_axe_dti_5k` | 5000 |
| `challenge_axe_leaf_5k` | 5000 |
| `challenge_axe_wood_vein_2500` | 2500 |
| `challenge_axe_log_swap_500` | 500 |
| `challenge_axe_throw_500` | 500 |
| `challenge_axe_throw_5k` | 5000 |
| `challenge_axe_sunder_500` | 500 |
| `challenge_axe_sunder_5k` | 5000 |
| `challenge_axe_cleave_1k` | 1000 |
| `challenge_axe_cleave_10k` | 10000 |
| `challenge_axe_bark_hide_2500` | 2500 |
| `challenge_axe_shield_splitter_250` | 250 |

## See also

Catalog: [Skills](/adapt/10-skills-catalog). Rules: [Concepts](/adapt/02-concepts).

Upgrades after a mutation: [Axes upgrades](/adapt/upgrades/axes).
