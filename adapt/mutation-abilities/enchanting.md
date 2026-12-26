---
title: "Mutation Abilities - Enchanting"
description: "The abilities of every mutation Enchanting leads"
published: true
date: 2026-12-23T18:48:43.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Discovery](/adapt/mutation-abilities/discovery) · [All mutations](/adapt/mutation-abilities) · [Excavation →](/adapt/mutation-abilities/excavation)

Choose a partner below to see the three abilities you get when **Enchanting** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/enchanting/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/enchanting/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Enchanting leading Agility makes the **Fleet Runesmith**. [Swap lead to Agility](/adapt/mutation-abilities/agility#enchanting)

[← Previous](/adapt/mutation-abilities/discovery#unarmed "Iron-Fisted Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#architect "Stonewrought Runesmith")

### Windcut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Windcut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/1-windcut.d26ef2dc3d6a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Windcut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/1-windcut.2236b9c60703-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Windcut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/1-windcut-pack.1a878388c15a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Windcut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/1-windcut-pack.f71b94851fac-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Windcut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/1-windcut-plain.9d9d63196bbe-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Windcut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/1-windcut-plain.207b340bffae-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your air dash carries your weapon: every creature you pass through takes its swing with all its enchantments. At the top level a dash kill readies another dash.

How to use: Sprint-jump, then left-click the air with a weapon in your main hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `weaponShareByLevel` | `0.6, 0.8, 1` | Share of your attack damage each creature passed takes at levels 1, 2 and 3, before the weapon's damage enchantments. |
| `maxTargetsByLevel` | `3, 4, 6` | Most creatures one dash strikes at levels 1, 2 and 3. |
| `playerShare` | `0.5` | Share of the strike a player takes. |
| `rearmAtLevel` | `3` | Lowest level at which killing a natural mob readies another dash, once per airtime. |
| `hitRadius` | `1.2` | Blocks around the dash path a creature's body may be and still be struck. |
| `sweepTicks` | `8` | Ticks after the dash starts that the path keeps striking. |
| `pushSpeed` | `0.3` | Speed each struck creature is pushed along the dash, in blocks per tick. |
| `pushLift` | `0.1` | Upward speed each struck creature is given. |

### Updraft Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Updraft Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/2-updraft-edge.99f2486831d3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Updraft Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/2-updraft-edge.d097bd986454-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Updraft Edge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/2-updraft-edge-pack.507a88c318b1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Updraft Edge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/2-updraft-edge-pack.7982ca844bff-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Updraft Edge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/2-updraft-edge-plain.2e833e1df9e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Updraft Edge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/2-updraft-edge-plain.96e75f74ec3c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Hits you land in the air carry more of your weapon's enchantments, and every airborne kill gives back a mid-air charge.

How to use: Hit and kill creatures while airborne.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `airborneBonusByLevel` | `0.5, 0.75, 1` | Extra share of the weapon's Sharpness, Smite, Bane or Impaling bonus an airborne hit adds at levels 1, 2 and 3. |
| `playerFactor` | `0.5` | Share of the airborne bonus a player takes. |
| `refundSpacingMillis` | `400` | Fewest milliseconds between two refunds. |
| `chargesPerKillByLevel` | `1, 2, 2` | Mid-air charges an airborne kill gives back at levels 1, 2 and 3; from level 2 the second one is the dash's. |
| `airborneTicks` | `6` | Ticks your feet must be off the ground before a hit counts as airborne. |

### Blur Ward

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blur Ward" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/3-blur-ward.f31307f0b5f3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blur Ward" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/3-blur-ward.aec46d67bce6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blur Ward, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/3-blur-ward-pack.8a5163a3ddf1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blur Ward, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/3-blur-ward-pack.e2806a05edf9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blur Ward, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/3-blur-ward-plain.1d66fb89ae2d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blur Ward, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/3-blur-ward-plain.1dcfc5092121-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While you sprint, slide or fly, your armor's Protection gives a chance to dodge melee hits outright.

How to use: Keep moving: sprint, slide or stay airborne.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chancePerLevelByLevel` | `0.02, 0.025, 0.03` | Dodge chance per Protection level on your armor at levels 1, 2 and 3; Fire, Blast and Projectile Protection count too. |
| `capByLevel` | `0.3, 0.4, 0.5` | Highest dodge chance against mobs at levels 1, 2 and 3. |
| `playerFactor` | `0.5` | Share of the dodge chance that holds against players. |
| `playerCapByLevel` | `0.15, 0.2, 0.25` | Highest dodge chance against players at levels 1, 2 and 3. |
| `playerRepeatMillis` | `1000` | Milliseconds after dodging a player in which that player's next hits always land. |
| `refundAtLevel` | `3` | Lowest level at which a dodge of a natural mob gives back a Skyrunner mid-air charge. |
| `refundGateMillis` | `3000` | Fewest milliseconds between two charge refunds. |

## Architect {#architect .pt-4 .pt-md-0}

Enchanting leading Architect makes the **Stonewrought Runesmith**. [Swap lead to Architect](/adapt/mutation-abilities/architect#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#agility "Fleet Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#axes "Cleaving Runesmith")

### Warded Masonry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Warded Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/1-warded-masonry.df514050b591-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Warded Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/1-warded-masonry.7ffcae15732b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Warded Masonry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/1-warded-masonry-pack.0d943696868b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Warded Masonry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/1-warded-masonry-pack.cb82d1b0c44f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Warded Masonry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/1-warded-masonry-plain.93722f6cef3d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Warded Masonry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/1-warded-masonry-plain.e05b0de8a7e1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Blocks your Architect tools place are warded against creepers, ghasts, withers, fire and endermen; player TNT still breaks them. Costs a level per block count, and the oldest ward lapses past the cap.

How to use: Build with the Builder's Wand, Chalk Line or Mason's Template (at the top level, any block you place).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `4096, 8192, 16384` | Most warded blocks per player at levels 1, 2 and 3; past it the oldest ward lapses first. |
| `blocksPerLevelByLevel` | `256, 192, 128` | Blocks one experience level of cost wards at levels 1, 2 and 3. |
| `handPlacedAtLevel` | `3` | Ability level from which blocks you place by hand are warded too. |
| `wardsResistPlayerExplosives` | `false` | Whether wards also hold against player-lit TNT, TNT minecarts, end crystals, beds and respawn anchors. |
| `mobExplosionTypes` | `"creeper", "wither", "wither_skull", "fireball"` | Entity types whose explosions never break a ward; a fireball only counts when no player shot it. |
| `mobChangerTypes` | `"enderman", "wither"` | Entity types that cannot lift or smash a warded block. |
| `flashCap` | `6` | Most warded blocks that flash glyphs in one blast. |
| `shimmerRadiusCap` | `8` | Widest the placement shimmer spreads, in blocks. |
| `shimmerCountCap` | `12` | Most glints one placement shimmer draws. |

### Wide Script

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wide Script" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/2-wide-script.2d12d83de95a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wide Script" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/2-wide-script.ce89af497c68-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Wide Script, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/2-wide-script-pack.c4fd6719a010-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Wide Script, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/2-wide-script-pack.a67874096599-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wide Script, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/2-wide-script-plain.79f09b654643-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Wide Script, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/2-wide-script-plain.c84aacc39408-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Efficiency on your Chalk Wand widens your builder's wand faces and speeds up your chalk fills, to larger sizes at higher levels.

How to use: Apply an Efficiency book to your Chalk Wand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerSidePerTwoLevels` | `2` | Blocks added to each side of a wand face for every two Efficiency levels; any Efficiency counts as one step. |
| `faceCapByLevel` | `9, 11, 13` | Widest a wand face grows at levels 1, 2 and 3, in blocks across. |
| `fillStepCapByLevel` | `1, 2, 3` | Most Efficiency steps that count toward a chalk fill's block limit at levels 1, 2 and 3. |
| `fillSpeedByLevel` | `1.5, 2, 3` | Blocks per tick multiplier on chalk fills at levels 1, 2 and 3. |
| `fillLimitPerStep` | `0.5` | Share added to a chalk fill's block limit for each width step the face cap allows. |
| `scanMillis` | `250` | How long a read of the Efficiency on the player's Chalk Wands is reused, in milliseconds. |

### Silken Erasure

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silken Erasure" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/3-silken-erasure.35fc617d2787-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Silken Erasure, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/3-silken-erasure-pack.2b36fd4df036-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Silken Erasure, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/3-silken-erasure-plain.537f29ec5a3d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your Chalk Wand erases natural terrain at the speed of your Silk Touch tool, a column or a 3x3 face at once, into your inventory as Silk Touch drops. Ores and blocks harder than deepslate are never erased. Each block costs the tool 1 durability, and Wrecking Hand can undo it.

How to use: Break a natural block with the Chalk Wand while a Silk Touch tool is on your hotbar. Sneak to set a chalk point on it instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `faceByLevel` | `1, 2, 9` | Blocks one break erases at levels 1, 2 and 3: one, a column of two, a 3x3 face. |
| `hardnessCap` | `3` | Hardest block the wand erases; ores, containers and spawners are never erased. |
| `maxBlocks` | `9` | Most blocks erased by one break. |
| `speedTicks` | `100` | Ticks the wand's break speed lasts after you start on a block. |

## Axes {#axes .pt-4 .pt-md-0}

Enchanting leading Axes makes the **Cleaving Runesmith**. [Swap lead to Axes](/adapt/mutation-abilities/axes#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#architect "Stonewrought Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#blocking "Shielded Runesmith")

### Sunder Rune

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sunder Rune" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/1-sunder-rune.d55dff7e0c98-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sunder Rune" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/1-sunder-rune.564ebb27590a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sunder Rune, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/1-sunder-rune-pack.2b7b35c15e08-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sunder Rune, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/1-sunder-rune-pack.a583e0b8f0f9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sunder Rune, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/1-sunder-rune-plain.357839f21d51-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sunder Rune, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/1-sunder-rune-plain.0324255c40bf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot.

An axe hit on a target at full shred detonates it: extra damage for every enchantment level on your axe, half of it to the creatures around, and the shred starts over.

How to use: Hit a creature at Sundering Cleave's full shred with an axe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perLevelDamageByLevel` | `1, 1.5, 2` | Damage per enchantment level on the axe at levels 1, 2 and 3. |
| `splashShare` | `0.5` | Share of the detonation each creature around the target takes. |
| `mobCap` | `30` | Most damage one detonation deals to a mob. |
| `playerCap` | `8` | Most damage one detonation deals to a player; their armor reduces it further. |
| `targetCooldownMillisByLevel` | `6000, 5000, 4000` | Milliseconds before the same target can detonate again for you, at levels 1, 2 and 3. |
| `thrownSplashRadius` | `4` | Blocks around a thrown detonation that take the splash when Sundering Cleave cannot give its reach. |

### Runic Hurl

<div class="adapt-demo">
<video aria-label="First-person demonstration of Runic Hurl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/2-runic-hurl.c6dbb96cf3f1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Runic Hurl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/2-runic-hurl.bcee07e95733-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Runic Hurl, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/2-runic-hurl-pack.ea7adc0e8f79-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Runic Hurl, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/2-runic-hurl-pack.898e1c7a8800-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Runic Hurl, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/2-runic-hurl-plain.3c3ae618ffeb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Runic Hurl, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/2-runic-hurl-plain.2b4a0172a301-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your thrown axe cuts through creatures on the way out, adds its enchantment bonus to every hit, fills their shred to full, and sets off Sunder Rune on anything already fully shredded.

How to use: Left-click the air with an axe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `piercesByLevel` | `3, 5, 8` | Creatures the outbound flight passes through before it stops, at levels 1, 2 and 3. |
| `bonusFactorByLevel` | `1, 1.25, 1.5` | Share of the axe's Sharpness, Smite or Bane bonus each creature the throw hits takes on top, at levels 1, 2 and 3. |
| `maxPlayers` | `3` | Most players one throw cuts with the bonus, the shred fill and the detonation. |

### Ring Count

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ring Count" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/3-ring-count.ff1abe0b7948-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ring Count" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/3-ring-count.4c62c341591b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ring Count, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/3-ring-count-pack.1ec1770e97ee-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ring Count, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/3-ring-count-pack.c510d10db024-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ring Count, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/3-ring-count-plain.88024ab113e4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ring Count, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/3-ring-count-plain.af14eae063ae-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Natural logs you fell with Timberfall are banked as grain. Each axe swing that hits a mob spends one grain and counts the axe's enchantments a level higher, two at level 3, with no durability lost.

How to use: Fell trees, then fight with your axe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bankByLevel` | `64, 128, 192` | Most grain the bank holds at levels 1, 2 and 3. |
| `deltaByLevel` | `1, 1, 2` | Enchantment levels a grain swing adds at levels 1, 2 and 3. |
| `damageEnchantCap` | `7` | Highest Sharpness, Smite or Bane of Arthropods level a grain swing reaches. |
| `fireAspectCap` | `4` | Highest Fire Aspect level a grain swing reaches. |
| `knockbackCap` | `4` | Highest Knockback level a grain swing reaches. |
| `lootingCap` | `5` | Highest Looting level a grain swing reaches. |
| `maxTracked` | `256` | Most creatures waiting for raised Looting at once. |

## Blocking {#blocking .pt-4 .pt-md-0}

Enchanting leading Blocking makes the **Shielded Runesmith**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#axes "Cleaving Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#brewing "Distilled Runesmith")

### Rune Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rune Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/1-rune-shield.0e213e03f7ce-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rune Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/1-rune-shield.94417154d2a3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rune Shield, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/1-rune-shield-pack.9a1a76542b79-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rune Shield, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/1-rune-shield-pack.bb1b3ab1d8ac-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rune Shield, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/1-rune-shield-plain.7019ff3accc1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rune Shield, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/1-rune-shield-plain.25f08b6b72b1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your shield takes weapon and armor books. Its Sharpness strengthens your hits and your parries' reflected damage, Fire Aspect burns and Knockback shoves what you parry, and Thorns and Protection guard you.

How to use: Apply books to your shield.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxLevelByLevel` | `3, 4, 5` | Highest enchantment level a shield takes at levels 1, 2 and 3. |
| `reflectPerSharpnessByLevel` | `0.1, 0.15, 0.2` | Extra share of Mirror Guard's reflected melee damage per Sharpness level on the shield, at levels 1, 2 and 3. |
| `fireTicksPerLevel` | `80` | Ticks a parried attacker burns for each Fire Aspect level. |
| `shovePerLevel` | `1` | Blocks a parried attacker is shoved for each Knockback level. |
| `speedPerBlock` | `0.4` | Velocity that moves a creature one block across the ground. |
| `shoveLift` | `0.1` | Upward velocity added to a shove. |
| `protectionPerLevel` | `0.04` | Share of damage each shield Protection level cuts from hits the shield does not cover. |
| `maximumProtection` | `0.6` | Largest share of damage shield Protection can cut. |
| `thornsPerLevel` | `1` | Damage each shield Thorns level deals back to a mob whose hit the shield blocked. |
| `frontArcAlignment` | `0` | Lowest alignment between your facing and an attacker for the shield to cover the hit; 0 is the half plane in front. |

### Spellguard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spellguard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/2-spellguard.df779149373f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spellguard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/2-spellguard.d6e00a4baf97-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spellguard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/2-spellguard-pack.4ab6208d7078-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Spellguard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/2-spellguard-pack.96630c8d2e41-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spellguard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/2-spellguard-plain.71864e2116ed-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Spellguard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/2-spellguard-plain.357240d057e7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your raised enchanted shield blocks magic from the front: fangs, beams, harmful potions, wither skulls and at the top level a warden's sonic boom. Blocked magic charges the shield, and your next timed block or bash releases it.

How to use: Raise an enchanted shield toward the caster.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `levelOneSources` | `"evoker_fangs", "guardian", "elder_guardian", "shulker_bullet"` | Damage sources stopped from level 1: an entity type or a damage cause. |
| `levelTwoSources` | `"wither_skull", "dragon_fireball", "dragon_breath"` | Damage sources also stopped from level 2. |
| `levelThreeSources` | `"sonic_boom"` | Damage sources also stopped at level 3. |
| `harmfulEffects` | `"instant_damage", "poison", "wither", "slowness", "weakness", "blindness", "nausea", "hunger", "mining_fatigue", "levitation", "darkness"` | Potion effects a ward keeps off you. |
| `harmfulPotions` | `"harming", "strong_harming", "poison", "long_poison", "strong_poison", "slowness", "long_slowness", "strong_slowness", "weakness", "long_weakness", "turtle_master", "long_turtle_master", "strong_turtle_master"` | Base potions of a lingering cloud a ward treats as harmful. |
| `maxCharges` | `3` | Most rune charges the shield holds. |
| `chargeLifeMillis` | `30000` | Milliseconds a charge lasts. |
| `chargeDamage` | `4` | Magic damage each charge deals in the burst. |
| `perEnchantLevel` | `0.1` | Extra share of burst damage per enchantment level on the shield. |
| `burstRadius` | `4` | Blocks the burst spreads from where the timed block or bash landed. |
| `playerFactor` | `0.5` | Share of the burst a player takes. |
| `playerCap` | `6` | Most burst damage a player takes. |
| `frontArcAlignment` | `0` | Lowest alignment between your facing and the caster for the shield to cover a spell; 0 is the half plane in front. |
| `wardMillis` | `250` | Milliseconds after a block in which harmful effects from that spell are refused. |
| `cloudChargeGapMillis` | `1000` | Fewest milliseconds between two charges from one lingering cloud. |

### Sigil Circle

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sigil Circle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/3-sigil-circle.6843c456db91-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sigil Circle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/3-sigil-circle.f8d40e8e0a39-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sigil Circle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/3-sigil-circle-pack.a4acaafafba5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sigil Circle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/3-sigil-circle-pack.16c462cc84ba-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sigil Circle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/3-sigil-circle-plain.ce72b025f6f8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sigil Circle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/3-sigil-circle-plain.2f0583fe661b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While your shield is up, a rune circle cuts hits to your sides and back, more with Protection armor. Against players it cuts at most 30% and breaks after 4 hits.

How to use: Raise your shield.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseCutByLevel` | `0.2, 0.3, 0.4` | Share of a flank hit the circle cuts at levels 1, 2 and 3, before Protection. |
| `perProtectionLevel` | `0.02` | Extra share cut for each Protection level on your worn armor. |
| `capByLevel` | `0.5, 0.6, 0.7` | Largest share the circle and Rune Shield together cut from a flank hit by a mob, at levels 1, 2 and 3. |
| `playerCap` | `0.3` | Largest share cut from a flank hit by a player. |
| `playerHitsToBreak` | `4` | Player hits the circle absorbs before it breaks. |
| `reformMillis` | `8000` | Milliseconds a broken circle needs before it reforms when the shield is lowered and raised. |
| `hitMemoryMillis` | `10000` | Milliseconds without a player hit after which the circle forgets the hits it absorbed. |
| `frontArcAlignment` | `0` | Lowest alignment between your facing and an attacker for the shield to cover the hit; 0 is the half plane in front. |

## Brewing {#brewing .pt-4 .pt-md-0}

Enchanting leading Brewing makes the **Distilled Runesmith**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#blocking "Shielded Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#chronos "Timeless Runesmith")

### Ascendant Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ascendant Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/1-ascendant-draught.2c1273fccf94-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ascendant Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/1-ascendant-draught.814aaf4460d1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ascendant Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/1-ascendant-draught-pack.e8b1402f6732-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ascendant Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/1-ascendant-draught-pack.d4d3b0029907-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ascendant Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/1-ascendant-draught-plain.dffb2f5fc4f9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ascendant Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/1-ascendant-draught-plain.e83ec3cd86fb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Brew an enchanted book into a draught only you can use. Drinking it raises that enchantment past its maximum on every item you carry for minutes. Looting and Fortune cannot be brewed.

How to use: Brew an Awkward potion with an enchanted book, then drink it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraLevelsByLevel` | `1, 1, 2` | Levels past the vanilla maximum a draught gives at levels 1, 2 and 3. |
| `minutesByLevel` | `3, 5, 8` | Minutes a draught lasts at levels 1, 2 and 3. |
| `distillerMultiplier` | `2` | Duration multiplier when you also hold Master Distiller. |
| `longestMinutes` | `16` | Longest a draught lasts in minutes, after Master Distiller. |
| `brewable` | `"minecraft:sharpness", "minecraft:smite", "minecraft:bane_of_arthropods", "minecraft:power", "minecraft:impaling", "minecraft:efficiency", "minecraft:unbreaking", "minecraft:protection", "minecraft:fire_protection", "minecraft:blast_protection", "minecraft:projectile_protection", "minecraft:feather_falling", "minecraft:density", "minecraft:breach"` | Enchantments a book can brew into a draught. Looting, Fortune and Luck of the Sea are left out on purpose. |
| `brewingTicks` | `400` | Ticks a draught brews. |
| `fuelCost` | `20` | Blaze fuel a draught brew uses; 20 is one blaze powder. |
| `pulseMillis` | `1000` | Milliseconds between checks that put the draught's levels on newly held gear and end it on time. |

### Coated Steel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Coated Steel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/2-coated-steel.6fd7989f2ef2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Coated Steel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/2-coated-steel.fae63f8f183c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Coated Steel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/2-coated-steel-pack.0ac8fe195f33-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Coated Steel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/2-coated-steel-pack.537a9a3b4c07-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Coated Steel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/2-coated-steel-plain.55d8b92c5169-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Coated Steel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/2-coated-steel-plain.8cc133a2ad9c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Coat a weapon with a harmful potion to poison, slow or wither on every hit, or a piece of armor with a helpful one to keep it running while worn. Unbreaking makes coatings last longer. One armor coating runs at a time; instant potions cannot be coated.

How to use: Left-click a potion onto a weapon or armor piece in your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `secondsPerHitByLevel` | `4, 6, 8` | Seconds a coated weapon's effects last on each hit at levels 1, 2 and 3. |
| `hitsByLevel` | `40, 80, 150` | Hits a weapon coating lasts at levels 1, 2 and 3, before Unbreaking. |
| `hitsPerUnbreaking` | `0.5` | Extra share of hits for each Unbreaking level on the weapon. |
| `wornFactorByLevel` | `1, 1.5, 2` | Multiplier on the potion's duration for an armor coating at levels 1, 2 and 3. |
| `wornPerUnbreaking` | `0.25` | Extra share of worn time for each Unbreaking level on the armor piece. |
| `playerShare` | `0.5` | Share of the per-hit duration a player target gets. |
| `pulseMillis` | `1000` | Milliseconds between armor coating pulses. |
| `overlapTicks` | `40` | Extra ticks each armor pulse's effect lasts past the next pulse, so it never blinks off. |

### Runed Splash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Runed Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/3-runed-splash.b13dffc6ac6f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Runed Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/3-runed-splash.16e603d64ef2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Runed Splash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/3-runed-splash-pack.a9f2ffcce4ae-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Runed Splash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/3-runed-splash-pack.b0e4c2cbd80e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Runed Splash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/3-runed-splash-plain.3b9d452160bc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Runed Splash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/3-runed-splash-plain.1f5859d1a576-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your harmful splash potions deal damage from the brew's own strength and carry the enchantments of the best weapon on your hotbar to every creature they dose.

How to use: Throw a harmful splash or lingering potion.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perEffectLevelByLevel` | `2, 3, 4` | Magic damage per harmful effect level in the brew at levels 1, 2 and 3; an effect counts its amplifier plus one. |
| `fireTicksPerLevel` | `60` | Ticks of fire per Fire Aspect level on the weapon. |
| `maxTargets` | `12` | Most creatures one splash or cloud strikes. |
| `playerShare` | `0.5` | Share of the damage a player takes. |
| `playerCap` | `8` | Most damage one splash deals to a player. |
| `lootingChance` | `0.5` | Chance each Looting level of the weapon adds a drop to a creature the splash killed. |
| `lootWindowMillis` | `1000` | Milliseconds after a strike in which the creature's death still counts for Looting. |
| `cloudMemoryMillis` | `60000` | Milliseconds a lingering cloud's struck list is kept. |

## Chronos {#chronos .pt-4 .pt-md-0}

Enchanting leading Chronos makes the **Timeless Runesmith**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#brewing "Distilled Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#crafting "Forged Runesmith")

### Stasis Script

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stasis Script" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/1-stasis-script.812a12769056-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stasis Script" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/1-stasis-script.1b88a2cf7694-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stasis Script, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/1-stasis-script-pack.f1018a22bb31-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stasis Script, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/1-stasis-script-pack.e0825a8a233f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stasis Script, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/1-stasis-script-plain.3da07c073b92-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stasis Script, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/1-stasis-script-plain.d56eb9e8e1d9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Frozen Moment](/adapt/upgrades/chronos#frozen-moment-upgraded-chronos-frozen-moment).

Mobs held in your Frozen Moment field take damage every second from the best damage enchantment on your weapon, burn with its Fire Aspect, and are thrown out by its Knockback when the field ends.

How to use: Throw a Frozen Moment shard with an enchanted weapon in hand or on your hotbar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perLevelDpsByLevel` | `0.4, 0.6, 0.8` | Damage per second for each level of the weapon's best damage enchantment, at levels 1, 2 and 3. |
| `knockPerLevel` | `1` | Blocks a held mob is thrown per Knockback level when the field ends. |
| `fireTicksPerLevel` | `80` | Burning kept on held mobs per Fire Aspect level, in ticks. |

### Replayed Runes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Replayed Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/2-replayed-runes.ed6b011f5793-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Replayed Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/2-replayed-runes.eded8936f6b4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Replayed Runes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/2-replayed-runes-pack.4a2c194b2c58-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Replayed Runes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/2-replayed-runes-pack.eb10e37e7c7c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Replayed Runes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/2-replayed-runes-plain.97ecce02fc8f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Replayed Runes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/2-replayed-runes-plain.58342e41d842-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Second Chance](/adapt/upgrades/chronos#second-chance-upgraded-chronos-second-chance).

After a rewind your hits deal double their enchantment bonus for a few seconds, the first one replays the hits you took back, and each kill shortens Second Chance's cooldown.

How to use: Rewind with Second Chance, then fight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `6000, 8000, 10000` | How long the window after a rewind lasts at levels 1, 2 and 3, in milliseconds. |
| `replayCapByLevel` | `20, 30, 40` | Most replayed enchantment damage the first hit adds against mobs at levels 1, 2 and 3. |
| `refundMillisByLevel` | `10000, 15000, 20000` | Second Chance cooldown each natural mob kill in the window takes off at levels 1, 2 and 3, in milliseconds. |
| `maxRefundShare` | `0.5` | Most of the Second Chance cooldown one window can take off, as a share. |
| `factor` | `2` | How many times the enchantment bonus counts on mobs in the window. |
| `playerFactor` | `1.5` | How many times the enchantment bonus counts on players in the window. |
| `playerReplayCap` | `10` | Most replayed enchantment damage the first hit adds against a player. |
| `keepMillis` | `6000` | How far back hits are remembered for a replay, in milliseconds. |
| `maxHits` | `64` | Most hits remembered per player. |

### Quickened Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quickened Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/3-quickened-edge.d4d5e3f9f671-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quickened Edge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/3-quickened-edge-pack.0894cda482c4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quickened Edge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/3-quickened-edge-plain.3b623541982a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

In a fight, every enchantment level on your melee weapon makes its swing recharge faster, up to 40%. Against players, at most 15%.

How to use: Fight with an enchanted melee weapon.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutPerLevelByLevel` | `0.02, 0.025, 0.03` | Recharge cut per non-curse enchantment level at levels 1, 2 and 3, as a share. |
| `capByLevel` | `0.2, 0.3, 0.4` | Largest recharge cut at levels 1, 2 and 3, as a share. |
| `pvpCap` | `0.15` | Largest recharge cut while a player is in the fight, as a share. |
| `combatMillis` | `5000` | How long after the last hit dealt or taken the fight lasts, in milliseconds. |
| `refreshMillis` | `500` | How often the cut is checked while it runs, in milliseconds. |
| `glintGapMillis` | `1000` | Shortest time between two recharge glints, in milliseconds. |
| `glintTicks` | `6` | How long the pack tier's dial mark shows, in ticks. |

## Crafting {#crafting .pt-4 .pt-md-0}

Enchanting leading Crafting makes the **Forged Runesmith**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#chronos "Timeless Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#discovery "Wayfaring Runesmith")

### Runed Reforge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Runed Reforge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-crafting/1-runed-reforge.bea541576b26-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Runed Reforge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-crafting/1-runed-reforge-pack.23c27ffc54d6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Runed Reforge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-crafting/1-runed-reforge-plain.6f392e1ebc3e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Craft the Runed Book, hold it in your main hand with masterwork gear from Grand Artisan in your off hand, and right-click to move the gear's bonus durability into the book, keeping a share of it. Right-click with the filled book and gear that has no bonus to set the bonus there, using up the book.

| Key | Default | What it does |
|---|---|---|
| `keptAtFirstLevel` | `0.7` | Share of the bonus durability a book keeps at level 1. |
| `keptAtTopLevel` | `1` | Share of the bonus durability a book keeps at the top level. |
| `edgeLevel` | `2` | Level from which the Masterwork Edge moves with the bonus. |

### Masterwork Offers

<div class="adapt-demo">
<video aria-label="First-person demonstration of Masterwork Offers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-crafting/2-masterwork-offers.d6d14b5953d7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Masterwork Offers, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-crafting/2-masterwork-offers-pack.01362007c3c9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Masterwork Offers, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-crafting/2-masterwork-offers-plain.6fa49cd525ec-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you enchant gear that has a masterwork bonus (rolled by Grand Artisan when you craft it), the enchanting table's offers come out as if more bookshelves stood around it, higher in level and in cost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `powerByLevel` | `4, 8, 12` | Bookshelf power added at levels 1, 2 and 3. |

### Donor Salvage

<div class="adapt-demo">
<video aria-label="First-person demonstration of Donor Salvage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-crafting/3-donor-salvage.2600daba669a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Donor Salvage, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-crafting/3-donor-salvage-pack.f1084d818637-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Donor Salvage, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-crafting/3-donor-salvage-plain.340af45e5697-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak while using Arcane Hand to move the last enchantment off a piece of gear (right-click it onto other gear), and the stripped piece breaks down into a share of the materials it was crafted from, which go to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnByLevel` | `0.4, 0.55, 0.75` | Share of the main ingredient returned at levels 1, 2 and 3. |

## Discovery {#discovery .pt-4 .pt-md-0}

Enchanting leading Discovery makes the **Wayfaring Runesmith**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#crafting "Forged Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#excavation "Earthen Runesmith")

### Ruin Table

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ruin Table" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-discovery/1-ruin-table.1e0d98c295ce-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ruin Table, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-discovery/1-ruin-table-pack.9e2d8ebaabe2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ruin Table, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-discovery/1-ruin-table-plain.874fc6ecbb95-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Looting a chest in a structure attunes your enchanting tables to its treasure: Swift Sneak from an ancient city, Soul Speed from a bastion, Frost Walker from an igloo or Mending from a stronghold.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.45, 0.75, 1` | Chance each offer turns into the treasure enchantment at levels 1, 2 and 3. |
| `chargesByLevel` | `1, 2, 3` | Treasure enchants stored from looted chests at levels 1, 2 and 3. |

### Relic Grind

<div class="adapt-demo">
<video aria-label="First-person demonstration of Relic Grind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-discovery/2-relic-grind.31d7b06706e8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Relic Grind, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-discovery/2-relic-grind-pack.e3159515b68a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Relic Grind, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-discovery/2-relic-grind-plain.c57461ae0216-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: enchanted gear in a structure chest whose loot you open first is marked as found. Grinding a found piece at a grindstone also gives you some of its enchantments as books, the highest ones first at this ability's top level.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `booksByLevel` | `1, 1, 2` | Books one found piece gives up at levels 1, 2 and 3. |
| `highestFirstLevel` | `3` | Level from which the highest enchantments come first. |

### Seeking Tome

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seeking Tome" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-discovery/3-seeking-tome.63ce46ba3e79-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Seeking Tome, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-discovery/3-seeking-tome-pack.fdc711fef745-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Seeking Tome, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-discovery/3-seeking-tome-plain.662d5d029cb1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot.

Any enchanted book turns a compass into a guide to treasure that fits it: frost to an igloo, fire to a ruined portal, tide to a wreck, blades to a temple, the rest to buried treasure.

How to use: Click the book onto a compass, then use the compass.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pulsesByLevel` | `3, 6, 10` | Pulses one book charges at levels 1, 2 and 3. |
| `searchChunks` | `64` | Chunks searched for each structure. |
| `pulseCooldownMillis` | `2000` | Milliseconds between two pulses of one player. |

## Excavation {#excavation .pt-4 .pt-md-0}

Enchanting leading Excavation makes the **Earthen Runesmith**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#discovery "Wayfaring Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#golemancy "Clockwork Runesmith")

### Haunted Graves

<div class="adapt-demo">
<video aria-label="First-person demonstration of Haunted Graves" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-excavation/1-haunted-graves.8889f1a3c363-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Haunted Graves" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-excavation/1-haunted-graves.8616dc4fb305-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Haunted Graves, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-excavation/1-haunted-graves-pack.df87a4c67203-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Haunted Graves, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-excavation/1-haunted-graves-pack.1f0a53347f97-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Haunted Graves, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-excavation/1-haunted-graves-plain.628c100cea79-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Haunted Graves, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-excavation/1-haunted-graves-plain.4e0a388f45da-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot.

Passive: digging dirt, grass, podzol or similar soil with a shovel can open a grave that raises a zombie or skeleton against you, at most once every few seconds. The mob wears one enchanted piece, and killing it gives extra experience and may drop that enchantment as a book.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `graveChance` | `0.03` | Chance an earthen shovel dig opens a grave. |
| `graveCooldownMillis` | `20000` | Milliseconds between graves for one player. |
| `payoutByLevel` | `1.5, 2, 3` | Experience a haunted grave mob drops, as a multiple of its own, at levels 1, 2 and 3. |
| `bonusExperience` | `5` | Flat experience added to a haunted grave mob's drop. |
| `bookChanceByLevel` | `0.45, 0.65, 0.9` | Chance a haunted grave mob gives up its enchantment as a book, at levels 1, 2 and 3. |
| `maxPieceLevel` | `2` | Highest level of the enchantment on a grave mob's piece. |

### Omni Binding

<div class="adapt-demo">
<video aria-label="First-person demonstration of Omni Binding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-excavation/2-omni-binding.294719255fa9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Omni Binding, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-excavation/2-omni-binding-pack.2646598f8e86-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Omni Binding, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-excavation/2-omni-binding-plain.5d979b156748-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Pick up an enchanted book and click it onto your omni-tool (several tools merged into one by Omni-Tool) to enchant the tool showing and the tools stored inside it. Each tool takes only the enchantments it can hold, up to a number of tools, and the book is used up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `toolsByLevel` | `2, 3, 5` | Tools one book enchants, the one showing included, at levels 1, 2 and 3. |

### Earthen Reroll

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earthen Reroll" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-excavation/3-earthen-reroll.8c44c4c73f4c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Earthen Reroll, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-excavation/3-earthen-reroll-pack.47db054a7f21-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Earthen Reroll, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-excavation/3-earthen-reroll-plain.3a9bdaf79abb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot.

Sneak and right-click an enchanting table to roll it new offers, paid with clay balls or mud from your inventory. It steps in only when you cannot pay for the lapis reroll (Fate Weaver or Offer Reroll), and the table then waits a few seconds before the next reroll.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `costByLevel` | `3, 2, 1` | Items one reroll takes at levels 1, 2 and 3. |
| `tableCooldownTicks` | `100` | Ticks the enchanting table waits after a reroll, shared with Offer Reroll. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Enchanting leading Golemancy makes the **Clockwork Runesmith**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#excavation "Earthen Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#herbalism "Verdant Runesmith")

### Golem Inscription

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Inscription" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/1-golem-inscription.5786a5d84c6e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Inscription" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/1-golem-inscription.d4fe822f256c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Golem Inscription, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/1-golem-inscription-pack.b03a97686316-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Golem Inscription, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/1-golem-inscription-pack.985a42e9627f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Golem Inscription, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/1-golem-inscription-plain.0a4dbcfaeeae-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Golem Inscription, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/1-golem-inscription-plain.88ec0c5da621-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Right-click a golem you built with Golemancy while holding an enchanted book to write the book's Sharpness, Protection or Efficiency onto it, using up the book. Sharpness adds to its attack damage, Protection cuts the damage it takes and Efficiency makes it work faster.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `enchantmentsByLevel` | `1, 2, 3` | Enchantments one golem can hold at levels 1, 2 and 3. |
| `strengthByLevel` | `0.5, 0.75, 1` | Strength written enchantments work at, at levels 1, 2 and 3. |
| `attackPerLevel` | `1` | Attack damage each Sharpness level adds to the golem. |
| `protectionPerLevel` | `0.04` | Share of damage each Protection level cuts from the golem. |
| `maximumProtection` | `0.6` | Largest share of damage Protection can cut. |
| `workSpeedPerLevel` | `0.1` | Extra work speed each Efficiency level gives. |

### Golem Tooling

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Tooling" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/2-golem-tooling.1abfe11722a9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Tooling" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/2-golem-tooling.c9f42975fe6d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Golem Tooling, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/2-golem-tooling-pack.6993d2a9d4bb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Golem Tooling, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/2-golem-tooling-pack.595aebedcaa9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Golem Tooling, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/2-golem-tooling-plain.c47da93686a4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Golem Tooling, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/2-golem-tooling-plain.e8be25ed826b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Bind tool books into your golems: Breaker golems mine with Fortune or Silk Touch, Guardian golems burn and throw what they punch, frost golems throw Power snowballs.

How to use: Use a Fortune, Silk Touch, Fire Aspect, Knockback, Thorns, Power, Punch or Flame book on your golem.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slotsByLevel` | `1, 2, 3` | Tool inscriptions one golem can hold at levels 1, 2 and 3, apart from Golem Inscription's. |
| `levelCost` | `3` | Experience levels each tool inscription costs when it is written. |
| `powerPerLevel` | `1.5` | Damage each Power level adds to a frost golem's snowball. |
| `knockPerLevel` | `1` | Blocks each Knockback level throws what a golem punches. |
| `punchPerLevel` | `1` | Blocks each Punch level throws what a frost golem hits. |
| `thornsPerLevel` | `1` | Damage each Thorns level deals to whatever hits the golem. |
| `fireSecondsPerLevel` | `4` | Seconds each Fire Aspect level burns what a golem punches. |
| `flameSeconds` | `5` | Seconds a Flame inscription burns what a frost golem hits. |
| `velocityPerBlock` | `0.4` | Velocity that moves a target one block, used by Knockback and Punch. |
| `lift` | `0.25` | Upward velocity added to every shove. |

### Rune Link

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rune Link" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/3-rune-link.97f7f0d2da41-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rune Link" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/3-rune-link.1e10679d6932-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rune Link, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/3-rune-link-pack.9a62c213c2d7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rune Link, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/3-rune-link-pack.b9ec2f39a6c9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rune Link, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/3-rune-link-plain.b6c9a9a6a685-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rune Link, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/3-rune-link-plain.f52d01e6ad9d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While an inscribed Guardian golem defends you, part of every mob hit you take moves to it, and its runes strike back at the attacker. Player damage is never moved.

How to use: Keep an inscribed Guardian golem set to defend you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.25, 0.35, 0.45` | Share of each mob hit you take that moves to the golem at levels 1, 2 and 3. |
| `floor` | `0.2` | Share of its own health the golem is never taken below by this. |
| `range` | `8` | Blocks around you the golem must be within. |
| `returnPerLevel` | `1` | Damage the attacker takes for each Sharpness or Thorns level on the golem. |
| `protectionShare` | `0.5` | Share of the golem's Protection cut you also gain against mob damage. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Enchanting leading Herbalism makes the **Verdant Runesmith**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#golemancy "Clockwork Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#hunter "Feral Runesmith")

### Verdant Table

<div class="adapt-demo">
<video aria-label="First-person demonstration of Verdant Table" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-herbalism/1-verdant-table.879752153c6e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Verdant Table, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-herbalism/1-verdant-table-pack.7e5d3766e15e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Verdant Table, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-herbalism/1-verdant-table-plain.6801dbc10b14-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: flowers, azaleas and spore blossoms close to an enchanting table you use count as bookshelves, every couple of plants as one, up to a cap. Its offers come out higher in level and in cost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `plantsPerShelf` | `2` | Plants that make up one bookshelf. |
| `maximumShelvesByLevel` | `10, 13, 15` | Most bookshelves the garden counts as at levels 1, 2 and 3. |
| `radius` | `3` | Blocks around the table searched for plants. |

### Fortune Seeds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fortune Seeds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-herbalism/2-fortune-seeds.d43fb301d466-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fortune Seeds, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-herbalism/2-fortune-seeds-pack.b3926fe4249e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fortune Seeds, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-herbalism/2-fortune-seeds-plain.58816b6e6b55-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Pick up a book with Fortune and click it onto a stack of seeds, carrots, potatoes or nether wart to mark the stack, using up the book. Crops you plant from it drop extra items the first time you harvest them, as if broken with Fortune. A melon or pumpkin keeps the Fortune of the stem it grew from.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fortuneByLevel` | `1, 2, 3` | Highest Fortune the seeds carry at levels 1, 2 and 3. |
| `seedsPerBookByLevel` | `32, 48, 64` | Most seeds one book covers at levels 1, 2 and 3. |

### Rooted Runes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rooted Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-herbalism/3-rooted-runes.56af54ff6850-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rooted Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-herbalism/3-rooted-runes.8f8a22713f26-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rooted Runes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-herbalism/3-rooted-runes-pack.7a7c67b478f0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rooted Runes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-herbalism/3-rooted-runes-pack.481b8a76aa0c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rooted Runes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-herbalism/3-rooted-runes-plain.3442f6774ae3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rooted Runes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-herbalism/3-rooted-runes-plain.941339103816-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you hold a hoe with Efficiency or Fortune in your main hand, crops around you keep growing, a few random spots at a time. Each spot gains one growth stage for every two levels of Efficiency and Fortune on the hoe, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maximumStepsByLevel` | `1, 2, 3` | Most growth stages per spot at levels 1, 2 and 3. |
| `radius` | `6` | Blocks around you the hoe reaches. |
| `samples` | `16` | Spots tried each pulse. |

## Hunter {#hunter .pt-4 .pt-md-0}

Enchanting leading Hunter makes the **Feral Runesmith**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#herbalism "Verdant Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#kinetics "Kinetic Runesmith")

### Bane of the Trophy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bane of the Trophy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-hunter/1-bane-of-the-trophy.99aff4656b74-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bane of the Trophy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-hunter/1-bane-of-the-trophy-pack.2ee1d153161e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bane of the Trophy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-hunter/1-bane-of-the-trophy-plain.e112c0819e4e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Enchant a melee weapon at an enchanting table while holding a zombie, skeleton, wither skeleton, creeper or piglin head in your off hand. One head is used up and the weapon gets a bane: it deals extra damage to that kind of mob from then on. A weapon holds one bane.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.2, 0.35, 0.5` | Extra damage the bane deals to its kind of mob, by the level it was made at. |

### Trophy Reroll

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trophy Reroll" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-hunter/2-trophy-reroll.6868a9c57229-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trophy Reroll, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-hunter/2-trophy-reroll-pack.dd7930a00a60-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trophy Reroll, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-hunter/2-trophy-reroll-plain.003f69ea43b1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot.

Sneak and use an enchanting table to reroll for ordinary trophy materials. The table is ready again in two seconds. Named and special items are spared.

How to use: Sneak + right-click an enchanting table.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `costByLevel` | `3, 2, 1` | Items one reroll takes at levels 1, 2 and 3. |
| `tableCooldownTicks` | `40` | Ticks the enchanting table waits after a reroll, shared with Offer Reroll. |

### Siphon Focus

<div class="adapt-demo">
<video aria-label="First-person demonstration of Siphon Focus" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-hunter/3-siphon-focus.1d5e90392138-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Siphon Focus" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-hunter/3-siphon-focus.f51813f007ca-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Siphon Focus, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-hunter/3-siphon-focus-pack.b69761be1c91-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Siphon Focus, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-hunter/3-siphon-focus-pack.64cff2209759-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Siphon Focus, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-hunter/3-siphon-focus-plain.3b8dcf8b5d1f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Siphon Focus, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-hunter/3-siphon-focus-plain.96721e362bb4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each hit you land on the same mob wearing or holding enchanted gear adds a focus stack, and stacks reset when you switch targets or stop hitting for a few seconds. When you kill it, each stack raises the chance it drops one of its gear's enchantments as a book.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chancePerStackByLevel` | `0.12, 0.2, 0.25` | Book chance each focused hit adds at levels 1, 2 and 3. |
| `maximumChance` | `1` | Highest book chance focus can reach. |
| `decayMillis` | `4000` | Milliseconds between hits before the focus is lost. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Enchanting leading Kinetics makes the **Kinetic Runesmith**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#hunter "Feral Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#nether "Infernal Runesmith")

### Weighted Books

<div class="adapt-demo">
<video aria-label="First-person demonstration of Weighted Books" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/1-weighted-books.d1da7c01a67f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Weighted Books" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/1-weighted-books.a4809390973d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Weighted Books, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/1-weighted-books-pack.ea142b9cf83d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Weighted Books, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/1-weighted-books-pack.919181aeb021-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Weighted Books, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/1-weighted-books-plain.035504ca0669-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Weighted Books, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/1-weighted-books-plain.683579ec106c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Click books onto a mace: Feather Falling becomes Density, Knockback becomes Wind Burst and Protection becomes Breach, past their maximums at higher levels. Your mace can hold Density and Breach together; against players only the stronger one acts.

How to use: Click a Feather Falling, Knockback or Protection book onto a mace.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `densityBonusByLevel` | `0, 1, 2` | Levels added to a converted Feather Falling book's Density at levels 1, 2 and 3. |
| `windBurstBonusByLevel` | `0, 1, 2` | Levels added to a converted Knockback book's Wind Burst at levels 1, 2 and 3. |
| `breachBonusByLevel` | `0, 0, 1` | Levels added to a converted Protection book's Breach at levels 1, 2 and 3. |
| `pastVanillaMax` | `1` | Most levels past the vanilla maximum a converted enchantment may reach. |

### Gravity Well

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gravity Well" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/2-gravity-well.b1628ebae2b5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Gravity Well" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/2-gravity-well.174897866848-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Gravity Well, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/2-gravity-well-pack.fc734c6f3957-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Gravity Well, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/2-gravity-well-pack.489664d087be-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Gravity Well, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/2-gravity-well-plain.20e548dce2f3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Gravity Well, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/2-gravity-well-plain.fe8ab20f87cd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your mace smash pulls nearby mobs into the crater and holds them there; Density sets the pull range. At the top level held mobs also take part of the smash.

How to use: Smash with a Density mace.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusPerDensity` | `2` | Blocks of pull radius for each Density level on the mace. |
| `holdMillisByLevel` | `1000, 1500, 2000` | Milliseconds a pulled mob is held at levels 1, 2 and 3. |
| `perMobGapMillis` | `4000` | Milliseconds before the same mob can be pulled again. |
| `shareAtLevel` | `3` | Lowest level at which held mobs also take a share of the smash's Density bonus. |
| `densityShareAtTopLevel` | `0.2` | Share of the smash's Density bonus each held mob takes at that level. |
| `pullTicks` | `4` | Ticks the pull drags a mob to the crater before the hold begins. |
| `maxLift` | `0.4` | Most upward speed the pull gives a mob, in blocks per tick. |
| `fallbackRingMax` | `8` | Largest ring radius the plain particle fallback draws. |
| `maxTracked` | `1024` | Most mobs and players tracked before the oldest records are dropped. |

### Joust

<div class="adapt-demo">
<video aria-label="First-person demonstration of Joust" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/3-joust.0762c4bfbce5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Joust" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/3-joust.b38780371968-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Joust, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/3-joust-pack.5d9c582f231c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Joust, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/3-joust-pack.46d2bf40cc50-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Joust, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/3-joust-plain.11e3e0d69f3e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Joust, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/3-joust-plain.496548ea75ec-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

After a charging spear hit you keep your speed for a moment, and every creature you run through takes the spear's hit with its enchantments.

How to use: Hit with a spear at Lancer's speed and keep running.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `1000, 1500, 2000` | Milliseconds the joust lasts at levels 1, 2 and 3. |
| `targetsByLevel` | `4, 6, 8` | Most creatures one joust strikes at levels 1, 2 and 3. |
| `shareByLevel` | `0.6, 0.8, 1` | Share of the spear hit, Lancer bonus included, each creature takes at levels 1, 2 and 3. |
| `radius` | `1.5` | Blocks around the rider or mount a creature may be and still be struck. |
| `playerShare` | `0.5` | Share of the strike a player takes. |
| `maxPlayers` | `3` | Most players one joust strikes. |
| `minSpeed` | `0.12` | Horizontal speed in blocks per tick below which the joust ends; match Lancer's minimum speed. |
| `maxTicks` | `40` | Longest the path sweep runs, in ticks. |
| `pushSpeed` | `0.3` | Speed each struck creature is pushed along the path, in blocks per tick. |
| `pushLift` | `0.1` | Upward speed each struck creature is given. |

## Nether {#nether .pt-4 .pt-md-0}

Enchanting leading Nether makes the **Infernal Runesmith**. [Swap lead to Nether](/adapt/mutation-abilities/nether#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#kinetics "Kinetic Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#pickaxes "Deep Runesmith")

### Blackstone Library

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blackstone Library" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/1-blackstone-library.b12a5f311fc9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blackstone Library, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/1-blackstone-library-pack.9e57e8bae10c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blackstone Library, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/1-blackstone-library-plain.4f7898674025-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: nether bricks and blackstone close to an enchanting table you use count as bookshelves. With any around, its offers also tend to turn into Fire Aspect, Flame or Fire Protection when the item can take them, and at the top level these can go past their usual maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerShelf` | `1` | Nether stone blocks that make up one bookshelf. |
| `maximumShelves` | `15` | Most bookshelves nether stone counts as. |
| `leanByLevel` | `0.4, 0.65, 0.85` | Chance each offer turns into a fire enchantment at levels 1, 2 and 3. |
| `pastCapByLevel` | `0, 0, 1` | Levels past the usual maximum a fire offer may reach at levels 1, 2 and 3. |
| `radius` | `3` | Blocks around the table searched for nether stone. |

### Fireproof Bond

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fireproof Bond" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/2-fireproof-bond.8cbb3a285773-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fireproof Bond" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/2-fireproof-bond.e420eacb71dd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fireproof Bond, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/2-fireproof-bond-pack.3aeb535ded99-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Fireproof Bond, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/2-fireproof-bond-pack.fcd036a3d4ee-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fireproof Bond, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/2-fireproof-bond-plain.242e577d06e9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Fireproof Bond, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/2-fireproof-bond-plain.876c3be9a623-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

When you die in the Nether or to fire, your most enchanted drops never burn and float on lava until you come back for them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsByLevel` | `2, 4, 6` | Drops protected per qualifying death at levels 1, 2 and 3. |

### Hellfire Study

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellfire Study" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/3-hellfire-study.1f7197017193-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hellfire Study" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/3-hellfire-study.b4a993c3be07-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hellfire Study, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/3-hellfire-study-pack.6fd8fac5f818-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hellfire Study, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/3-hellfire-study-pack.b7eb7acd43b7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hellfire Study, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/3-hellfire-study-plain.0f793f02ee1f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hellfire Study, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/3-hellfire-study-plain.4b8a701bed04-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: experience you collect also charges the enchanted book in your main hand. When the charge fills, one of the book's enchantments rises a level, up to the vanilla maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerExperience` | `2` | Charge each point of experience gives before the level multiplier; 120 charge raises one enchantment a level. |
| `multiplierByLevel` | `2, 3, 4` | Multiplier on experience charge at levels 1, 2 and 3. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Enchanting leading Pickaxes makes the **Deep Runesmith**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#nether "Infernal Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#ranged "Far-Sighted Runesmith")

### Ore Fed Echo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ore Fed Echo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-pickaxe/1-ore-fed-echo.c43b428bae35-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ore Fed Echo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-pickaxe/1-ore-fed-echo.b6250239a69c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ore Fed Echo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-pickaxe/1-ore-fed-echo-pack.85b645133747-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ore Fed Echo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-pickaxe/1-ore-fed-echo-pack.c98530551a8a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ore Fed Echo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-pickaxe/1-ore-fed-echo-plain.ab56826aeb6c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ore Fed Echo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-pickaxe/1-ore-fed-echo-plain.8166c3ed40ee-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you mine ore that drops experience while holding an enchanted book in your off hand, the book gains charge from it, and the orbs still drop. When the charge fills, one of the book's enchantments rises a level, up to the vanilla maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerExperience` | `2` | Charge each point of ore experience gives before the level multiplier; 120 charge raises one enchantment a level. |
| `oreMultiplierByLevel` | `2, 3, 4` | Multiplier on ore experience charge at levels 1, 2 and 3. |

### Salvaged Enchant

<div class="adapt-demo">
<video aria-label="First-person demonstration of Salvaged Enchant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-pickaxe/2-salvaged-enchant.657fe4ec6856-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Salvaged Enchant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-pickaxe/2-salvaged-enchant.307c46f257ca-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Salvaged Enchant, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-pickaxe/2-salvaged-enchant-pack.e884ebe5cce4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Salvaged Enchant, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-pickaxe/2-salvaged-enchant-pack.2e4882674cf8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Salvaged Enchant, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-pickaxe/2-salvaged-enchant-plain.d5bf73b6c8c3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Salvaged Enchant, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-pickaxe/2-salvaged-enchant-plain.af53c6c42f86-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when one of your enchanted pickaxes breaks from wear, it may leave one of its enchantments, picked at random and never a curse, as an enchanted book at your feet. Eternal Pick keeps pickaxes from breaking, so the two do not combine.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.75, 0.9, 1` | Chance a breaking pickaxe leaves a book, at levels 1, 2 and 3. |

### Lapis Seam

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lapis Seam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-pickaxe/3-lapis-seam.770148bc284a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lapis Seam, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-pickaxe/3-lapis-seam-pack.23f8d8953693-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lapis Seam, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-pickaxe/3-lapis-seam-plain.33f32345828f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Mined lapis pays twice. Enchanting returns the stones you spend and some experience until your mined supply runs out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `savedByLevel` | `1, 2, 3` | Most mined lapis one enchant hands back, at levels 1, 2 and 3. |
| `experienceByLevel` | `2, 4, 6` | Experience points returned for each mined lapis used at the table. |
| `maximumStored` | `256` | Most mined lapis remembered at once. |

## Ranged {#ranged .pt-4 .pt-md-0}

Enchanting leading Ranged makes the **Far-Sighted Runesmith**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#pickaxes "Deep Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#rift "Rifted Runesmith")

### Book Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Book Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-ranged/1-book-shot.2d6b105115d4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Book Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-ranged/1-book-shot-pack.7ad9899badf1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Book Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-ranged/1-book-shot-plain.b1e513ee04a0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while an enchanted book is in your off hand, your bow and crossbow shots borrow its weapon enchantments. Sharpness adds damage like Power, Fire Aspect sets the target on fire, Knockback pushes it back and Looting may add extra drops. The book is not used up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lentByLevel` | `1, 2, 3` | Enchantments the book lends at levels 1, 2 and 3. |
| `levelCapByLevel` | `2, 4, 10` | Highest level a lent enchantment works at, at levels 1, 2 and 3. |
| `powerPerLevel` | `0.25` | Damage share each lent Power level adds, as vanilla Power counts it. |
| `flameTicks` | `100` | Ticks a lent Flame sets the target burning. |
| `punchPerLevel` | `0.5` | Knockback speed each lent Punch level adds. |
| `lootingChance` | `0.5` | Chance each lent Looting level adds one more drop. |
| `launchers` | `"*"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"*"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |

### Distant Mending

<div class="adapt-demo">
<video aria-label="First-person demonstration of Distant Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-ranged/2-distant-mending.b058afa361b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Distant Mending, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-ranged/2-distant-mending-pack.34fe5ad86992-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Distant Mending, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-ranged/2-distant-mending-plain.95a510386cd8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when your shot kills a mob far from you while you hold a damaged bow or crossbow with Mending, the kill's experience repairs that weapon first, at a better rate than vanilla Mending. Only what is left over drops as orbs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairPerExperience` | `2` | Durability one point of experience repairs before the level multiplier, as vanilla Mending does. |
| `repairMultiplierByLevel` | `2, 3, 4` | Repair multiplier at levels 1, 2 and 3. |
| `rangeByLevel` | `16, 12, 8` | Blocks a kill must be from you at levels 1, 2 and 3. |

### Orb Charged Draw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Orb Charged Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-ranged/3-orb-charged-draw.2564d3e4139d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Orb Charged Draw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-ranged/3-orb-charged-draw-pack.07e6e7fc0b50-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Orb Charged Draw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-ranged/3-orb-charged-draw-plain.7931dfd17241-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when your shot kills a mob, its experience comes straight to you instead of dropping, and every few points of it store an orb of bonus damage for your next shot, up to a cap. Your next bow or crossbow shot spends all stored orbs, hit or miss.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `experiencePerOrb` | `3` | Experience counted as one orb. |
| `damagePerOrb` | `1` | Damage each stored orb adds to the next shot. |
| `maximumOrbsByLevel` | `4, 6, 8` | Most orbs stored for the next shot at levels 1, 2 and 3. |
| `launchers` | `"*"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"*"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |

## Rift {#rift .pt-4 .pt-md-0}

Enchanting leading Rift makes the **Rifted Runesmith**. [Swap lead to Rift](/adapt/mutation-abilities/rift#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#ranged "Far-Sighted Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#seaborne "Tidal Runesmith")

### Rift Rend

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Rend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/1-rift-rend.2fccf236dd5f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rift Rend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/1-rift-rend.cf5423ce7580-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rift Rend, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/1-rift-rend-pack.c6421cf56fb0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rift Rend, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/1-rift-rend-pack.2ed2b77cb2bb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rift Rend, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/1-rift-rend-plain.91aa6f21248e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rift Rend, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/1-rift-rend-plain.4b971c5f77ab-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Knockback and Punch hits blink mobs high into the air to fall; higher levels drop them onto other mobs and crush what they land beside. Never bosses or other players' animals.

How to use: Hit a mob with a Knockback weapon or a Punch arrow.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `liftByLevel` | `4, 6, 8` | Blocks straight up a hit mob is blinked at levels 1, 2 and 3, before the enchantment bonus. |
| `perEnchantLevel` | `2` | Blocks added to the lift for each Knockback or Punch level. |
| `nearestAtLevel` | `2` | Lowest level at which the mob reappears above the nearest other hostile mob. |
| `nearestRadius` | `6` | Blocks around the hit mob searched for another hostile mob to land on. |
| `landOnRadius` | `2.5` | Blocks from the other mob the lifted mob may land and still crush it. |
| `crushAtLevel` | `3` | Lowest level at which the landing also knocks down and hurts mobs beside it. |
| `crushRadius` | `2` | Blocks around the landing spot that the crush reaches. |
| `crushShare` | `0.5` | Share of the landing damage mobs beside the landing take. |
| `crushPush` | `0.8` | Downward speed the crush gives mobs beside the landing, in blocks per tick. |
| `gapMillis` | `3000` | Milliseconds before the same mob can be lifted again. |
| `landingWindowMillis` | `15000` | Milliseconds a lifted mob's fall still counts as the landing. |
| `bosses` | `"minecraft:ender_dragon", "minecraft:wither", "minecraft:warden", "minecraft:elder_guardian"` | Creature types never lifted. |
| `fallImmune` | `"minecraft:blaze", "minecraft:ghast", "minecraft:phantom", "minecraft:bat", "minecraft:vex", "minecraft:allay", "minecraft:bee", "minecraft:parrot", "minecraft:chicken"` | Creature types that take no fall damage and so are not lifted. |
| `maxTracked` | `1024` | Most lifted mobs and recent lifts remembered before the oldest are dropped. |

### Soulbound Rift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soulbound Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/2-soulbound-rift.0599228a7e33-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Soulbound Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/2-soulbound-rift.5906988fbde8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Soulbound Rift, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/2-soulbound-rift-pack.7cfc782f2ab8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Soulbound Rift, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/2-soulbound-rift-plain.7170d5801646-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 15 min, 10 min, 5 min at levels 1, 2 and 3.

When you die, up to 4, 8 or all of your enchanted items go into your ender chest instead of falling, for a level each, once every 15, 10 or 5 minutes. When a player kills you, only half are saved.

This ability is passive.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `900000, 600000, 300000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxItemsByLevel` | `4, 8, 41` | Most enchanted items saved per death at levels 1, 2 and 3. |
| `allItemsFrom` | `41` | Item count from which the stat line reads as everything. |
| `costPerItem` | `1` | Experience levels each saved item costs. |
| `droppedExpPerLevel` | `7` | Experience points a level counts for in the experience a death drops. |
| `pvpShare` | `0.5` | Share of the eligible items saved when a player caused the death. |
| `pvpWindowMillis` | `10000` | Milliseconds after a player last hurt you in which the death counts as player caused. |
| `glyphCap` | `6` | Most item glyph trails the death cue draws. |

### Pearl Strike

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pearl Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/3-pearl-strike.80aac2f2cd2c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pearl Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/3-pearl-strike.956105b76ede-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pearl Strike, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/3-pearl-strike-pack.59ead90dff08-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pearl Strike, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/3-pearl-strike-pack.95e7db70ec90-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pearl Strike, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/3-pearl-strike-plain.64f06a1acc50-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pearl Strike, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/3-pearl-strike-plain.cb2d20d1bc32-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

An ender pearl that hits a creature lands you behind it, and your next hit within 2 seconds deals two to three times your weapon's enchantment bonus. Against players the pearl lands as normal.

How to use: Throw an ender pearl at a creature.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `2, 2.5, 3` | Times the weapon's damage enchantment bonus the opening hit deals at levels 1, 2 and 3. |
| `playerMultiplier` | `1.5` | Most the opener multiplies the bonus against a player. |
| `windowMillis` | `2000` | Milliseconds after the pearl in which the opening hit counts. |
| `perTargetMillis` | `4000` | Milliseconds before the same creature can be struck this way again. |
| `behindBlocks` | `1.5` | Blocks behind the creature you land. |
| `critAtLevel` | `3` | Lowest level at which the opening hit is also a critical. |
| `critMultiplier` | `1.5` | Damage multiplier of the critical. |
| `maxTracked` | `1024` | Most creatures remembered as recently struck before the oldest are dropped. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Enchanting leading Seaborne makes the **Tidal Runesmith**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#rift "Rifted Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#stealth "Silent Runesmith")

### Drowned Library

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drowned Library" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-seaborne/1-drowned-library.8692ee473097-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Drowned Library, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-seaborne/1-drowned-library-pack.6d124f3d2939-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Drowned Library, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-seaborne/1-drowned-library-plain.ed63e1475121-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: an enchanting table with water right above it counts nearby prismarine, sea lanterns and conduits as bookshelves. Its offers also tend to turn into water enchantments that fit the item: Respiration, Depth Strider, Riptide, Loyalty, Luck of the Sea or Lure.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shelvesPerBlockByLevel` | `1, 1.5, 2` | Bookshelves each sea block counts as at levels 1, 2 and 3. |
| `weightByLevel` | `2, 3, 5` | How strongly offers lean to water enchantments at levels 1, 2 and 3; 2 means half the offers turn. |
| `maximumShelves` | `15` | Most bookshelves sea blocks count as. |
| `radius` | `3` | Blocks around the table searched for sea blocks. |

### Catch Echo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Catch Echo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-seaborne/2-catch-echo.44d7b68c7e1d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Catch Echo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-seaborne/2-catch-echo.70002cef3a18-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Catch Echo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-seaborne/2-catch-echo-pack.455d19baa15e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Catch Echo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-seaborne/2-catch-echo-pack.6c40ccd9a0f1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Catch Echo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-seaborne/2-catch-echo-plain.bece0b82de87-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Catch Echo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-seaborne/2-catch-echo-plain.6685e035060a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you reel in a catch while holding an enchanted book in your other hand, the catch's experience also charges the book. When the charge fills, one of the book's enchantments rises a level, up to the vanilla maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerExperience` | `2` | Charge each point of fishing experience gives before the level multiplier; 120 charge raises one enchantment a level. |
| `multiplierByLevel` | `2, 3, 4` | Multiplier on fishing experience charge at levels 1, 2 and 3. |

### Tide Binding

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tide Binding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-seaborne/3-tide-binding.be5eaebdb932-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tide Binding, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-seaborne/3-tide-binding-pack.fbf7704b36c4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tide Binding, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-seaborne/3-tide-binding-plain.0367b7aa4ae0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While standing in water with an anvil open, put a trident with Loyalty in the left slot and an item with Riptide in the right, then right-click the trident to move Riptide onto it, for experience levels. It works the other way round too, and at higher levels Riptide also joins Channeling.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `levelCost` | `5` | Levels a tide pairing always costs. |
| `extraCostByLevel` | `2, 1, 0` | Extra levels on top of the base cost at levels 1, 2 and 3. |
| `channelingLevel` | `2` | Level from which Riptide and Channeling may pair. |

## Stealth {#stealth .pt-4 .pt-md-0}

Enchanting leading Stealth makes the **Silent Runesmith**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#seaborne "Tidal Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#swords "Bladed Runesmith")

### Shadow Rune

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shadow Rune" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-stealth/1-shadow-rune.9f005c29c280-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shadow Rune, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-stealth/1-shadow-rune-pack.872cf387af88-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shadow Rune, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-stealth/1-shadow-rune-plain.63a62aa9abae-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Enchant leggings at an enchanting table while sneaking, and the top offer becomes Swift Sneak, at a higher level the more the offer costs. While you wear leggings with Swift Sneak, each of its levels also makes you sneak faster.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedPerLevelByLevel` | `0.2, 0.35, 0.5` | Sneak speed each worn Swift Sneak level adds at levels 1, 2 and 3. |

### Hidden Study

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hidden Study" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-stealth/2-hidden-study.67a2f1bc315d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hidden Study" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-stealth/2-hidden-study.b08a2639cb9f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hidden Study, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-stealth/2-hidden-study-pack.5748cb54e3e4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hidden Study, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-stealth/2-hidden-study-pack.fd5b4da818c3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hidden Study, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-stealth/2-hidden-study-plain.09a93f15f936-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hidden Study, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-stealth/2-hidden-study-plain.da6d7746895b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Mobs you kill soon after a sneaking strike they never saw pour their experience into an enchanted book in your hand or hotbar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerExperience` | `1` | Charge each point of experience gives before the level multiplier; 120 charge raises one enchantment a level. |
| `multiplierByLevel` | `2, 3, 4` | Multiplier on the experience of a hidden kill at levels 1, 2 and 3. |
| `openerWindowMillis` | `4000` | Milliseconds after an unseen strike in which the kill still counts. |

### Thorned Shadow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thorned Shadow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-stealth/3-thorned-shadow.f31aa0a8f5c6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thorned Shadow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-stealth/3-thorned-shadow.cd3f2b156538-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Thorned Shadow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-stealth/3-thorned-shadow-pack.cee64f37cfa6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Thorned Shadow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-stealth/3-thorned-shadow-pack.a94ff4ad200b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Thorned Shadow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-stealth/3-thorned-shadow-plain.4840fbaf8f42-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Thorned Shadow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-stealth/3-thorned-shadow-plain.85cc03836083-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

A mob that hits you while you sneak pays for it: your Thorns bite at extra strength, it goes blind and loses track of you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerThorns` | `1` | Damage one Thorns level deals before the multiplier. |
| `thornsMultiplierByLevel` | `2, 3, 4` | Thorns multiplier while sneaking at levels 1, 2 and 3. |
| `blindTicks` | `40` | Ticks the finder stays blind. |

## Swords {#swords .pt-4 .pt-md-0}

Enchanting leading Swords makes the **Bladed Runesmith**. [Swap lead to Swords](/adapt/mutation-abilities/swords#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#stealth "Silent Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#taming "Wild Runesmith")

### Blood Ink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Ink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-swords/1-blood-ink.aa6d1228cc92-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blood Ink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-swords/1-blood-ink-pack.84135d52dce9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blood Ink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-swords/1-blood-ink-plain.91b8903b72ba-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you kill a mob with a sword while holding an enchanted book in your off hand, the book gains charge, more for mobs with more maximum health. When the charge fills, one of the book's enchantments rises a level, up to the vanilla maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the victim's maximum health added as charge at levels 1, 2 and 3; 120 charge raises one enchantment a level. |

### Heirloom Ink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heirloom Ink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-swords/2-heirloom-ink.4f4560b670d2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Heirloom Ink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-swords/2-heirloom-ink-pack.a2abd566a0f7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Heirloom Ink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-swords/2-heirloom-ink-plain.bd1e67212764-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: anvil work on a sword that has banked damage from Heirloom Edge (a named sword that grows stronger with kills) costs fewer experience levels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `discountByLevel` | `0.4, 0.6, 0.8` | Share of the anvil cost taken away at levels 1, 2 and 3. |

### Rune Reader

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rune Reader" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-swords/3-rune-reader.2c8106a85160-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rune Reader" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-swords/3-rune-reader.3509460c06bf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rune Reader, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-swords/3-rune-reader-pack.cc9c28341670-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rune Reader, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-swords/3-rune-reader-pack.53dd3964b0da-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rune Reader, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-swords/3-rune-reader-plain.1663464fb8f6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rune Reader, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-swords/3-rune-reader-plain.9bad57fc4255-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you hit a target with a sword while it is the only hostile mob or player near you, your action bar lists the enchantments on its gear, and your hit ignores some of its armor's Protection.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ignoredByLevel` | `1, 2, 3` | Protection levels your sword ignores at levels 1, 2 and 3. |
| `protectionPerLevel` | `0.04` | Share of damage one Protection level takes away, as vanilla counts it. |
| `duelRadius` | `12` | Blocks around you checked for other enemies before a fight counts as a duel. |
| `readoutMillis` | `2000` | Milliseconds between gear readouts. |

## Taming {#taming .pt-4 .pt-md-0}

Enchanting leading Taming makes the **Wild Runesmith**. [Swap lead to Taming](/adapt/mutation-abilities/taming#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#swords "Bladed Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#tragoul "Sanguine Runesmith")

### Collar Binding

<div class="adapt-demo">
<video aria-label="First-person demonstration of Collar Binding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-taming/1-collar-binding.cf6ca46af324-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Collar Binding, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-taming/1-collar-binding-pack.20e879709cee-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Collar Binding, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-taming/1-collar-binding-plain.4e2f90289149-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Right-click your pet with an enchanted book in hand to bind the book's Protection, Sharpness and Thorns into its collar. Protection cuts the damage the pet takes, Sharpness adds to its attacks and Thorns hurts whatever attacks it. The whole book is used up, other enchantments included.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `booksByLevel` | `1, 2, 3` | Books one pet can take at levels 1, 2 and 3. |
| `protectionPerLevel` | `0.03` | Share of damage each Protection level cuts. |
| `maximumProtection` | `0.6` | Largest share of damage Protection can cut. |
| `bitePerLevel` | `0.5` | Bite damage each Sharpness level adds. |
| `thornsPerLevel` | `1` | Damage each Thorns level deals back to what attacks the pet. |

### Library Cat

<div class="adapt-demo">
<video aria-label="First-person demonstration of Library Cat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-taming/2-library-cat.48be7f972d6f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Library Cat, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-taming/2-library-cat-pack.133d25769de5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Library Cat, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-taming/2-library-cat-plain.5e4962d23180-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while a cat you tamed sits near an enchanting table you use, the table's offers come out as if more bookshelves stood around it, higher in level and in cost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `powerByLevel` | `3, 5, 8` | Bookshelf power the cat adds at levels 1, 2 and 3. |
| `radius` | `3` | Blocks from the table the cat may sit. |

### Bred Knowledge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bred Knowledge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-taming/3-bred-knowledge.63bfd8ff9e53-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bred Knowledge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-taming/3-bred-knowledge.3af95c7ed158-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bred Knowledge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-taming/3-bred-knowledge-pack.c6d00a453738-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bred Knowledge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-taming/3-bred-knowledge-pack.3d44119547f9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bred Knowledge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-taming/3-bred-knowledge-plain.c35c2bccb545-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bred Knowledge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-taming/3-bred-knowledge-plain.6726d9b7117a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you breed two animals while holding an enchanted book in either hand, the breeding experience also charges the book. When the charge fills, one of the book's enchantments rises a level, up to the vanilla maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerExperience` | `2` | Charge each point of breeding experience gives before the level multiplier; 120 charge raises one enchantment a level. |
| `multiplierByLevel` | `2, 3, 4` | Multiplier on breeding experience charge at levels 1, 2 and 3. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Enchanting leading TragOul makes the **Sanguine Runesmith**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#taming "Wild Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#unarmed "Iron-Fisted Runesmith")

### Blood Offer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Offer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/1-blood-offer.d4d21fe9c7ce-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blood Offer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/1-blood-offer-pack.08c48d9bf4db-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blood Offer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/1-blood-offer-plain.6f0f07e0b3ad-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Refund the levels spent at the enchanting table. Your Crimson Tide reserve pays first, then spare health down to one heart.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthPerLevelByLevel` | `3, 2.5, 2` | Stored blood or health paid for each level at levels 1, 2 and 3; 2 health is one heart. |
| `levelsByLevel` | `3, 3, 3` | Most levels one enchant can refund at levels 1, 2 and 3. |
| `healthKept` | `2` | Health always left after paying. |

### Pained Echo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pained Echo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/2-pained-echo.e179f62b2675-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pained Echo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/2-pained-echo.9f8c9a96acfb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pained Echo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/2-pained-echo-pack.08efd052fd4c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pained Echo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/2-pained-echo-pack.6d6149558a40-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pained Echo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/2-pained-echo-plain.e91af4c45ee4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pained Echo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/2-pained-echo-plain.75d69bd79f2a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

The health Will of Pain drains charges an enchanted book in your hand or hotbar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthPerChargeByLevel` | `2, 1.5, 1` | Health drained for one charge at levels 1, 2 and 3. |
| `echoPerCharge` | `5` | Echo of Knowledge points in one charge; 120 points raise one enchantment a level. |

### Thorn Binding

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thorn Binding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/3-thorn-binding.5e70b1c109c3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thorn Binding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/3-thorn-binding.f8c37cffb61b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Thorn Binding, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/3-thorn-binding-pack.31d387db2e94-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Thorn Binding, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/3-thorn-binding-pack.b9228110d6a4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Thorn Binding, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/3-thorn-binding-plain.6f511cf6302f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Thorn Binding, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/3-thorn-binding-plain.ad3164903eb2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a mob or player hits you while you wear armor with Thorns, it takes extra damage for every Thorns level you wear, on top of vanilla Thorns. Each Thorns piece also loses at most one durability point from that hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerThornsByLevel` | `0.75, 1.25, 1.75` | Extra damage for each Thorns level you wear, at levels 1, 2 and 3. |
| `wearWindowMillis` | `100` | Milliseconds after a hit in which Thorns wear on armor is cut back to one point. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Enchanting leading Unarmed makes the **Iron-Fisted Runesmith**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#tragoul "Sanguine Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#agility "Fleet Dredger")

### Knuckle Script

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knuckle Script" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/1-knuckle-script.306b1193b8a2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Knuckle Script" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/1-knuckle-script.72b163b1a7d6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Knuckle Script, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/1-knuckle-script-pack.0253d29a0ad2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Knuckle Script, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/1-knuckle-script-pack.253152d5d89f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Knuckle Script, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/1-knuckle-script-plain.29f7625dd62f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Knuckle Script, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/1-knuckle-script-plain.69ab80245235-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and right-click the air holding an enchanted book with Sharpness, Smite, Fire Aspect, Knockback or Looting to use up the book. For a while, your bare-hand punches then work as if your fist carried those enchantments.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durationMillisByLevel` | `300000, 600000, 1200000` | Milliseconds the ink lasts at levels 1, 2 and 3. |
| `lootingChance` | `0.5` | Chance each inked Looting level adds one more drop. |

### Thorny Knuckles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thorny Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/2-thorny-knuckles.92f4c95fd251-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thorny Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/2-thorny-knuckles.3c7f64cda450-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Thorny Knuckles, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/2-thorny-knuckles-pack.f6d035ca8785-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Thorny Knuckles, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/2-thorny-knuckles-pack.8c5c6e602234-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Thorny Knuckles, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/2-thorny-knuckles-plain.09ff79c02426-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Thorny Knuckles, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/2-thorny-knuckles-plain.d8f628b5f1f1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your bare-hand punches deal extra damage for each Thorns level on the armor you wear, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maximumThornsByLevel` | `1, 2, 3` | Highest Thorns level a punch uses at levels 1, 2 and 3. |
| `damagePerLevel` | `1` | Damage each Thorns level adds to a punch. |

### Hex Punch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hex Punch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/3-hex-punch.fa65d5c1597d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hex Punch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/3-hex-punch.e9c56f9e3552-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hex Punch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/3-hex-punch-pack.0437e2bc2d34-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hex Punch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/3-hex-punch-pack.412747faeb0a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hex Punch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/3-hex-punch-plain.50cb148f7f0d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hex Punch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/3-hex-punch-plain.1e2de9cac78e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Magic you grind off at a grindstone stays on your fist. Your next punches root what they hit; a lifted Curse of Vanishing hides the target and makes it forget you instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `punchesByLevel` | `5, 8, 12` | Hexed punches one grind gives at levels 1, 2 and 3. |
| `ticksByLevel` | `60, 80, 120` | Ticks each hex lasts at levels 1, 2 and 3. |
| `rootAmplifier` | `6` | Slowness amplifier Binding roots a target with. |

## Fuel

An upgrade that overcharges with Enchanting's Fuel takes 1 vanilla XP level. The settings are in `adaptations/adapt/enchanting/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `levels` | `1` | Vanilla XP levels taken per use. |

## See also

[← Discovery](/adapt/mutation-abilities/discovery) · [All mutations](/adapt/mutation-abilities) · [Excavation →](/adapt/mutation-abilities/excavation)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Enchanting upgrades](/adapt/upgrades/enchanting). Skill: [Enchanting](/adapt/19-skill-enchanting).
