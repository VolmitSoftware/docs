---
title: "Skill - Architect"
description: "Architect XP sources, adaptations, controls, and configuration"
published: true
date: 2026-12-23T03:54:40.105Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Architect gains XP from placing blocks, scaled by material value. Breaking blocks advances demolition challenges but awards no Architect XP. Brickbat hits on natural mobs pay a little. Adaptations cover glass drops, temporary floors, face fills, wireless redstone, elevators, rotation, scaffolds, hand refills, bridge protection, build guides, placement undo, a portable stonecutter, thrown blocks, and gravity turns onto walls and ceilings.

[Watch the Architect Masterwork walkthrough](/adapt/masterworks/architect) to see **Master Plan**, the 2 masteries, the capstone and each adaptation’s bonuses.

## How you earn Architect XP

Placing a block credits `blocks.placed` by one and `blocks.placed.value` by the block's value times `xpValueMultiplier`. Storage blocks are skipped and pay nothing. A placement above Y 128 also credits `architect.builds.high`. Each placement pays skill XP from `xpBase` plus the scaled block value, then multiplied by placement integrity and an adjacency bonus. A qualifying break credits `blocks.broken` and `architect.demolish.value` only. Placement and break provenance checks apply before their milestone counters: repeated replacements and player-placed block breaks provide no milestone credit.

**Reaching level 15**

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Reaching level 15" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/architect/level_up.8522906734c6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reaching level 15, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/architect/level_up-pack.824cd0cdd1b6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reaching level 15, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/architect/level_up-plain.46f7c1f2a725-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

## Adaptations

Every adaptation has an Enabled control at the bottom of its level screen. Personal choices are saved per player; the server can lock controls and restrict choices. Full, half and quarter settings only reduce the earned server value. Defaults retain ordinary behavior unless a shared gesture needs one adaptation to take priority.

Placements and breaks re-check `adapt.use` on every block.

### Silk-Touch Glass (`architect-glass`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silk-Touch Glass" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/glass.93885a1695c9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Silk-Touch Glass" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/glass.d37ee18e41b8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Silk-Touch Glass, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/glass-pack.678018491129-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Silk-Touch Glass, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/glass-plain.9d588b86c3c4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 0 knowledge

Breaking a block whose material name contains `GLASS`, except `TINTED_GLASS`, with an empty main hand or a non-tool drops the block. No adaptation-specific config keys.

Personal controls: Glass selection (All eligible glass/Clear glass and panes/Stained glass and panes).

| Key | Code default | What it does |
|-----|--------------|--------------|
| `masterworkChainBlocks` | `8` | Most joined glass blocks of the same type a masterworked lift takes with the one lifted. |

### Magic Foundation (`architect-foundation`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Magic Foundation" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/foundation.138349d60ab2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Magic Foundation" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/foundation.8eb30c4481d1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Magic Foundation, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/foundation-pack.4453f6a566fd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Magic Foundation, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/foundation-plain.fb1f51b5a607-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 1 knowledge, then 5 per level

Sneak places `TINTED_GLASS` underfoot and keeps spending the block budget on new positions while sneak is held. Release starts the cooldown. Creative and Spectator cannot activate it. Pistons, explosions, and manual breaks do not remove the blocks. A denied place check spends no budget.

Personal controls: Foundation control (Hold sneak/Tap sneak to start or stop); Require empty main hand (on/off); Foundation block lifetime (full/half/quarter). Duration limits each temporary block’s lifetime. Latched mode starts on a sneak press and stops on the next press; the block budget and cooldown still apply.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `duration` | `3000` | Milliseconds each temporary block survives before it is removed. |
| `minBlocks` | `9` | Block budget granted per activation at the lowest level. |
| `maxBlocks` | `35` | Block budget granted per activation at max level. |
| `cooldown` | `5000` | Milliseconds after releasing sneak before you can activate again. |

### Builder's Wand (`architect-placement`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Builder's Wand" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/placement.c45bafab6c6f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Builder's Wand" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/placement.d350e750998b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Builder's Wand, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/placement-pack.323dbf40cd35-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Builder's Wand, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/placement-plain.22641d1e327a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 4 knowledge

Sneak while aiming at the same block within 5 blocks, with a matching stack held, previews a flat-face fill. The preview updates as aim or position changes. Placing consumes one matching item per filled position, including the block that starts the fill. Containers are never targeted. Denied positions are skipped and consume nothing. Filled blocks count as player-placed, so breaking them pays no mining XP and never counts as a natural break.

Personal controls: Building control (Sneak to build/All eligible placements); Placement preview (on/off); Placement size (full/half/quarter); Block selection (All eligible blocks/Wood and planks/Stone and bricks/Glass). Wood includes planks, logs, wood, stems and hyphae; stone includes stone, brick and deepslate families; glass includes glass materials. Armed building stays active until its mode or Enabled control is changed.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `maxBlocks` | `20` | Most blocks one wand placement will fill. |
| `useDisplayEntities` | `true` | Draws the preview with owner-only block displays instead of particles. |
| `displayEntityViewRange` | `0.75` | View range applied to those preview display entities. |
| `masterworkAimReach` | `12` | How far a masterworked wand aims at a face, in blocks. |

### Redstone Remote (`architect-wireless-redstone`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Redstone Remote" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/wireless_redstone.5e19d900b9ae-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Redstone Remote" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/wireless_redstone.4140c972a158-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Redstone Remote, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/wireless_redstone-pack.d58632143dcb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Redstone Remote, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/wireless_redstone-plain.eae7a6d26dc1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 0 knowledge

Shapeless `REDSTONE_TORCH`, `TARGET`, and `ENDER_PEARL` craft a `BoundRedstoneTorch`. The adaptation is permanent and cannot be unlearned. Sneak-left-click binds a block. Right-click pulses it, then restores the previous state. A failed chunk load, target check, or schedule does not pulse and does not start cooldown. Every powered block, neighbour, and door half must pass an interaction check before the pulse.

Personal controls: Require sneak to activate (on/off).

| Key | Code default | What it does |
|-----|--------------|--------------|
| `cooldown` | `125` | Milliseconds between pulses, tracked in the bound torch's own item cooldown group. |

### Elevator (`architect-elevator`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Elevator" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/elevator.b6efc7919e62-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Elevator" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/elevator.a3da4179a5ca-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Elevator, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/elevator-pack.6a63efb6581f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Elevator, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/elevator-plain.ec5df3065fa0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 1 knowledge

Shaped recipe `XXX` / `XYX` / `XXX`, where X is any block in the vanilla `WOOL` tag and Y is `ENDER_PEARL`. A pair stacked in range links on its own. Jump on the lower block goes up. Sneak on the upper block goes down. The elevator block is found up to 2 blocks below the feet. The trip is refused without enough headroom, when the target is outside build height, or when protection denies you use of the target elevator. Advancement `challenge_architect_elevator_penthouse` is granted on a single trip of 50 blocks or more. With the defaults the maximum trip is 32 blocks, so it cannot be earned unless `baseDistance` or `multiplier` is raised.

Personal controls: Upward travel (on/off); Downward travel (on/off); Require sneak for ascent (on/off).

| Key | Code default | What it does |
|-----|--------------|--------------|
| `baseDistance` | `32` | Maximum vertical distance in blocks a linked elevator pair can span, before level and multiplier scaling. |
| `multiplier` | `1` | Extra scaling on that distance. Multiplied by the adaptation level. |
| `masterworkDistance` | `96` | How far above or below a masterworked player's new Elevator links to another, in blocks. |

### Smart Shape (`architect-smart-shape`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smart Shape" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/smart_shape.a0f831d1457a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Smart Shape" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/smart_shape.6d76ad55ac94-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Smart Shape, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/smart_shape-pack.d0f3685a5623-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Smart Shape, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/smart_shape-plain.c4ff844c0ab5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 3 knowledge

With an empty main hand, sneak-left-click steps facing or axis to the next orientation. Directional blocks walk a fixed 16-step compass order. Axis blocks walk X, then Y, then Z.

Personal controls: Block families (All eligible orientations/Facing blocks/Signs and rotating blocks/Axis blocks); Reverse rotation (on/off).

| Key | Code default | What it does |
|-----|--------------|--------------|
| `minXpPerRotate` | `0.4` | Floor on the skill XP paid for one rotation. |
| `xpPerOrientationOption` | `0.16` | Skill XP paid per orientation the block could take, so richer block states pay more. |
| `masterworkRunBlocks` | `16` | Most joined blocks in the same state a masterworked turn takes with the one turned. |

### Scaffolder (`architect-scaffolder`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scaffolder" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/scaffolder.4d5c017d42cd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Scaffolder" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/scaffolder.bb87723adb86-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Scaffolder, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/scaffolder-pack.20a69cd7bc78-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Scaffolder, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/scaffolder-pack.d0c5548c50bb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Scaffolder, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/scaffolder-plain.935b5d523216-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Scaffolder, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/scaffolder-plain.898cf231bc2b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 2 knowledge, then 4 per level

Sneak-placed blocks become scaffolds, expire, and return the placed item with its metadata. Shulker boxes retain their current contents; other containers return their contents as separate items. If the owner disconnects before receiving the refund, the items drop at the scaffold. Breaking one clears the mark instead. A scaffold whose material changed before expiry is left in place. A cake or other block eaten from since placement dissolves without a refund.

Personal controls: Scaffold control (Sneak-place/All eligible placements); Block selection (All eligible blocks/Wood and planks/Stone and bricks/Glass). Wood means planks, logs, wood, stems and hyphae; stone means materials whose names contain stone, brick or deepslate; glass means glass materials. The server material allowlist still applies. Selecting armed placement enables eligible placement without holding sneak.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `minDurationSeconds` | `5` | Seconds a scaffold survives at the lowest level. |
| `maxDurationSeconds` | `30` | Seconds a scaffold survives at max level. |
| `maxScaffoldsPerPlayer` | `24` | Live scaffolds one player can have at once. Placements past this are ignored. |
| `blockFilterMode` | `"OFF"` | Filter mode for which materials may be scaffolded: `OFF`, `BLACKLIST`, or `WHITELIST`. |
| `blockFilterMaterials` | `[]` | Material names the filter applies to, for example `TNT` or `SAND`. |
| `hungerExhaustionPerScaffold` | `0` | Exhaustion added per scaffolded block, where 4.0 drains half a hunger point. Zero disables the cost. |

### Supply Line (`architect-supply-line`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Supply Line" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/supply_line.ca434d34377d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Supply Line" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/supply_line.06db4610623f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Supply Line, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/supply_line-pack.83d469a7c3e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Supply Line, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/supply_line-plain.76c3293ebb82-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 2 knowledge, then 5 per level

When the placed stack was on its last item, the main hand or offhand refills from loose stacks, then bundles, then Adapt backpacks, then shulker boxes. Over the per-minute budget, the refill is refused and a dispenser-fail sound plays.

Personal controls: Loose inventory (on/off); Bundles (on/off); Shulker boxes (on/off); Backpacks (on/off); Use named containers (on/off). Reserved containers are named containers; turn their use off to keep those containers untouched.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `minRefillsPerMinute` | `4` | Hand refills allowed per minute at the lowest level. |
| `maxRefillsPerMinute` | `20` | Hand refills allowed per minute at max level. |
| `xpPerRefill` | `2` | Skill XP paid per successful refill. |

### Steady Hands (`architect-steady-hands`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steady Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/steady_hands.6b62db46bdf8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Steady Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/steady_hands.d13beae0a061-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Steady Hands, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/steady_hands-pack.c6bca40322d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Steady Hands, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/steady_hands-pack.0d8e653edfbc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Steady Hands, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/steady_hands-plain.f1c42fb07efd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Steady Hands, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/steady_hands-plain.15f97c7e8dbb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 2 knowledge, then 4 per level

A sneak-placement with air below grants full knockback resistance, full explosion knockback resistance, extra safe fall distance, and a short mining-speed boost for the grace window. Sneaking again during that window reapplies the knockback resistance. Releasing sneak removes it.

Personal controls: Knockback protection (on/off); Fall protection (on/off).

| Key | Code default | What it does |
|-----|--------------|--------------|
| `minShieldedBlocks` | `3` | Extra safe fall distance in blocks at the lowest level. |
| `maxShieldedBlocks` | `12` | Extra safe fall distance in blocks at max level. |
| `bridgeGraceMillis` | `4000` | How long the protections stay up after a bridge placement, in milliseconds. |
| `hasteDurationTicks` | `40` | Duration in ticks of the mining-speed boost per bridge placement. Zero skips the boost. |
| `hasteAmplifier` | `0` | Amplifier of that mining-speed boost. |

### Chalk Line (`architect-chalk-line`)

**Five blocks from one spot**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Five blocks from one spot" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/chalk_line-build.7c24db38114f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Five blocks from one spot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/chalk_line-build-pack.d6824663bc90-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Five blocks from one spot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/chalk_line-build-plain.9fee84fd2450-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chalk Line" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/chalk_line.5164494f8ef1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Chalk Line" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/chalk_line.6a3d3f3db34d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Chalk Line, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/chalk_line-pack.6df7ee27af10-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Chalk Line, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/chalk_line-plain.972d058a458c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

2 levels · 1 knowledge, then 3 per level

Chalk Line gives you two items, both crafted from the vanilla recipe book once you learn level 1. `S` is `STRING`, `T` is `STICK` and `P` is `PAPER`.

| Item | Required level | Shape |
|------|----------------|-------|
| Chalk Wand | 1 | `S` over `T` |
| Measuring Tape | 1 | `S` over `P` |

**Chalk Wand** draws all six shapes. Hold it and press swap hands (`F`) to cycle forward or sneak and press swap hands to go back. Left-click a block face to set the start, then right-click to finish. The action bar shows the mode and the finished dimensions. Switching modes keeps the points that the next shape can use. Only you can see the chalk marks. Sneak-click the air to clear them.

To build from one spot, use your inventory to put the wand in your off hand. Hold a plain building block in your main hand. Right-click a mark or its supporting face. Each click fills the next available point, so you can keep aiming at the same spot.

| Mode | Level | Points |
|------|-------|--------|
| Line | 1 | Start, end |
| Polyline | 1 | Start, then one vertex per right-click |
| Circle | 2 | Center face, radius. The circle lies flat on the clicked face's plane. |
| Arc | 2 | Start, a point it passes through, end |
| Sphere | 2 | Center, radius. Drawn as three rings round the center. |
| Cube | 2 | One corner, the opposite corner. Drawn as the box's twelve edges. |

**Measuring Tape.** Click a block, then a second block. The action bar shows the distance between their centers, the x, y and z differences, and the size and block count of the box they span, and a guide line joins them while you hold the tape. A third click starts a new measure. Right-click the air to read out the length or size of the chalk guide on a wand in your off hand or hotbar.

Chalk wands crafted before this change turn into the Chalk Wand in the matching mode, guide kept, the first time you hold them.

Personal controls: Guide color (Shape color/Aqua/Gold/Purple); Guide density (full/half/quarter).

| Key | Code default | What it does |
|-----|--------------|--------------|
| `maxSelectionDistance` | `96` | Furthest apart in blocks two control points may be. |
| `maxPolylineVertices` | `12` | Control vertices one polyline guide will store. |
| `maxCircleRadius` | `15` | Largest circle or sphere radius in blocks. |
| `maxArcRadius` | `64` | Largest computed radius in blocks for a three-point arc. |
| `maxGuideBlocks` | `96` | Block-display markers one guide may use. Guides that need more are refused. |
| `renderRangeBlocks` | `64` | Furthest distance in blocks at which a held wand still draws its guide. |
| `xpPerGuide` | `3` | Skill XP paid whenever a complete guide is drafted or extended. |
| `masterworkClickReach` | `48` | How far a masterworked Chalk Wand or Measuring Tape picks a block when the air is clicked, in blocks. |

### Mason's Eraser (`architect-demolition`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mason&#x27;s Eraser" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/demolition.dcfc3e96f767-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mason&#x27;s Eraser" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/demolition.1065e9dd6564-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mason&#x27;s Eraser, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/demolition-pack.8e7ef2c980fa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mason&#x27;s Eraser, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/demolition-plain.12efa517c7ab-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 2 knowledge, then 4 per level

Break a block you recently placed to take it back almost instantly. You get the item and its current contents, with no extra drops or experience. A shulker box keeps what is inside it when you break it. If you took diamonds out of the box, they stay out. Anything that does not fit in your inventory drops at your feet.

Making a path, tilling soil and stripping a log do not count as placing a block. Partly eaten cakes break normally.

Personal controls: Require sneaking (on/off); Block selection (All eligible blocks/Wood and planks/Stone and bricks/Glass). Wood includes planks, logs, wood, stems and hyphae; stone includes stone, brick and deepslate families; glass includes glass materials.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `minWindowSeconds` | `10` | Seconds a placement stays erasable at the lowest level. |
| `maxWindowSeconds` | `60` | Seconds a placement stays erasable at max level. |
| `maxTrackedPerPlayer` | `64` | Recent placements tracked per player. The oldest are dropped past this. |
| `xpPerDemolish` | `1` | Skill XP paid per erased block. |
| `masterworkChainBlocks` | `16` | Most touching fresh placements of the same block a masterworked erase takes with the one erased. |
| `siteStoresRowBlocks` | `64` | Site Stores Mastery: most touching fresh placements, of any block, an erase takes with the one erased. |

### Stonecutter Savant (`architect-stonecutter-savant`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stonecutter Savant" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/stonecutter_savant.bd5631c7e449-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stonecutter Savant" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/stonecutter_savant.2f285a6ce3d5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stonecutter Savant, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/stonecutter_savant-pack.2d4a20146971-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stonecutter Savant, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/stonecutter_savant-plain.ce820d31bacc-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 2 knowledge

With an empty main hand, sneak-left-click air or a block to open a stonecutter at the player's position when interaction is permitted.

Personal controls: Require stonecutter in offhand (on/off).

| Key | Code default | What it does |
|-----|--------------|--------------|
| `requireOffhand` | `false` | When true, the stonecutter must be held in the offhand rather than anywhere in the inventory. |
| `xpPerUse` | `2` | Skill XP paid per stonecutter opened. |

### Brickbat (`architect-brickbat`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brickbat" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/brickbat.40c5b86e48f9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brickbat" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/brickbat.b54d57cc06f4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brickbat, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/brickbat-pack.6bc144a479fc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Brickbat, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/brickbat-pack.18a6d65d22ad-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brickbat, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/brickbat-plain.c39fcf48cee8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Brickbat, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/brickbat-plain.6d05a0377997-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 6 knowledge for level 1, 42 in all

Hold a placeable block and punch a creature: instead of the punch, one block leaves the stack and flies at it. You can also swing at a creature you are aiming at within range (left-click in the air), which the server sees on every platform. Swinging at nothing throws nothing. The block tumbles on an arc with a dust trail, bursts with its own break particles and sound, deals damage to the creature it hits, and then drops where it landed as the same block item, so you can walk over and pick it back up. Glass, stained glass, panes and ice shatter and drop nothing, as they do when broken without Silk Touch. Blocks at `knockbackHeft` or heavier also shove the target.

Only plain blocks are thrown. Containers, shulker boxes, spawners and anything else with block contents, beds, doors, signs, banners, torches, rails, carpets, saplings, heads, TNT, scaffolding, ladders, plants, eggs, unbreakable blocks and tools never are, and a punch with them is an ordinary punch. Tamed animals are never targets. Players are hit only where PvP is allowed and mobs only where protection allows PvE. The thrown block never places or breaks anything. Creative players punch normally.

`heft = sqrt(min(50, hardness)) + log10(1 + blastResistance)`, so obsidian, ancient debris and anvils hit hard while wool, leaves and glass barely sting. Damage is `clamp(heft * (damageMultiplierBase + levelPercent * damageMultiplierFactor), minDamage, maxDamage)`. Each throw waits `(cooldownMillisBase + heft * cooldownMillisPerHeft) * (1 - levelPercent * cooldownLevelReduction)` milliseconds before the next, so heavy blocks throw slower. A punch during the wait lands as an ordinary punch.

| Block | Heft | Damage at level 5 | Wait at level 5 |
|-------|------|-------------------|-----------------|
| Obsidian | 10.2 | 12 (cap) | 2.0 s |
| Ancient debris | 8.6 | 12 (cap) | 1.8 s |
| Anvil | 5.3 | 8.0 | 1.2 s |
| Iron block | 3.1 | 4.6 | 0.9 s |
| Stone | 2.1 | 3.1 | 0.7 s |
| Wool | 1.1 | 1.7 | 0.6 s |
| Glass | 0.7 | 1.0 | 0.5 s |
| Leaves | 0.5 | 0.8 | 0.5 s |

Range is 9 blocks at level 1 and 28 at level 5. Each hit on a natural mob pays `xpPerHit`; players and farmed mobs pay nothing.

The flying block is a snowball carrying the item with a half-size block display riding it. Neither is ever saved: a quit, chunk unload or server stop returns the block to your inventory, a throw that flies out its time drops where it ended, and the block is written into your player data until it lands, so a crash returns it on your next join. Tagged leftovers are removed when their chunk loads.

No upgrade replaces Brickbat: a player who mutates Architect keeps it at level 1, free and without a power slot.

Personal controls: Throw at aimed targets (on/off).

| Key | Code default | What it does |
|-----|--------------|--------------|
| `rangeBase` | `4.25` | Range in blocks at level 0. |
| `rangeFactor` | `23.75` | Range in blocks added at full level. |
| `damageMultiplierBase` | `0.9` | Damage per point of heft at level 0. |
| `damageMultiplierFactor` | `0.6` | Damage per point of heft added at full level. |
| `minDamage` | `0.5` | Least damage any throw deals. |
| `maxDamage` | `12` | Most damage one throw deals. |
| `cooldownMillisBase` | `700` | Wait in milliseconds for a weightless block at level 0. |
| `cooldownMillisPerHeft` | `260` | Milliseconds added per point of heft. |
| `cooldownLevelReduction` | `0.4` | Share of the wait removed at full level. |
| `knockbackHeft` | `3` | Heft at which a throw starts to shove. |
| `knockbackPerHeft` | `0.06` | Knockback speed per point of heft. |
| `maxKnockback` | `0.6` | Most knockback speed a throw adds. |
| `throwSpeed` | `1.2` | Blocks per tick before the arc. Sets the flight time. |
| `hitPlayers` | `false` | Whether blocks may be thrown at other players where PvP is allowed. |
| `flightGraceTicks` | `20` | Extra ticks a miss may fly before it drops on its own. |
| `maxInFlight` | `64` | Most thrown blocks in the air on the server. |
| `xpPerHit` | `3` | Architect skill XP per hit on a natural mob. |

### Gravity Shift (`architect-gravity-shift`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gravity Shift" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/gravity_shift.e23be2d77d43-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Gravity Shift" src="https://media.volmitsoftware.com/adapt-assets/demos/architect/gravity_shift.5c1705fdfdc0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

3 levels · 6 knowledge for level 1, 20 in all

Modded servers only. Turn your own gravity onto a wall or the ceiling with Shift+Up, Shift+Down, Shift+Left and Shift+Right, which turn onto the wall ahead, behind, left or right. Two turns the same way reach the ceiling. Level 1 needs the face within `wallReach` blocks in the new down direction, level 2 within `wallReachLevel2` blocks, and level 3 needs no nearby face.

The turn toward the world floor returns you to world gravity at any level and needs no face. From the ceiling, turn onto a wall first.

Time off world gravity is limited to 20 seconds at level 1 and 45 at level 2, with no limit at level 3. The budget refills while you stand in world gravity, a warning plays with `warningSeconds` left, and an empty budget sends you home. Each shift costs `exhaustionPerShift` hunger exhaustion. You are also sent home when you fall `noFloorBlocks` blocks with nothing to land on, go `buildLimitMargin` blocks past the build limits, leave the world border, mount something, sleep, change worlds, die, or enter a world or region where the adaptation is not allowed. After returning, the next shift waits `cooldownMillis`. The first landing after a shift ignores 6, 12 or 24 blocks of fall by level.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `budgetSecondsLevel1` | `20` | Seconds off world gravity at level 1. |
| `budgetSecondsLevel2` | `45` | Seconds off world gravity at level 2. |
| `budgetSecondsLevel3` | `-1` | Seconds off world gravity at level 3. `-1` means no limit. |
| `refillRate` | `0.5` | Budget refilled per tick spent in world gravity, as a fraction of a tick. |
| `warningSeconds` | `3` | Seconds left when the warning plays. |
| `exhaustionPerShift` | `1.5` | Hunger exhaustion added by each shift. |
| `cooldownMillis` | `3000` | Milliseconds before the next shift after returning to world gravity. |
| `wallReach` | `3` | Blocks to the face a level 1 turn needs in the new down direction. |
| `wallReachLevel2` | `8` | Blocks to the face a level 2 turn needs in the new down direction. |
| `graceBlocksLevel1` | `6` | Fall distance in blocks ignored on the first landing after a shift at level 1. |
| `graceBlocksLevel2` | `12` | Fall distance ignored at level 2. |
| `graceBlocksLevel3` | `24` | Fall distance ignored at level 3. |
| `noFloorBlocks` | `64` | Blocks of fall off world gravity with nothing to land on before the player is sent home. |
| `buildLimitMargin` | `16` | Blocks past the build height limits before the player is sent home. |
| `easeTicks` | `8` | Ticks the camera and model take to turn. |
| `disabledWorlds` | `[]` | World names where every shift is refused. |

## Reference

### Skill configuration defaults

Written to `plugins/Adapt/skills/adapt/architect.toml` on first load.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `enabled` | `true` | Turns the whole Architect line off when false. |
| `skillColor` | `"&b"` | Legacy ampersand color code used for Architect in menus and text. |
| `xpMultiplier` | `1.0` | Scales every gameplay XP award of this skill before anti-farming rules and boosts. `2` doubles it, `0.5` halves it, `0` stops it. Orb and admin XP is not scaled. |
| `xpSources` | `{}` | Multiplier per XP source, on top of `xpMultiplier`; `0` stops a source. Source names: `place`, `general` for unlabelled XP, and the id of an adaptation or upgrade without `adapt:` for the XP it pays. Example: `[xpSources]` then `place = 0.0`. |
| `xpProtections` | all `"inherit"` | Per-skill overrides of the XP anti-farming rules: `all`, `freshness`, `novelty`, `earningLimits`, `placedBlocks`, `repeatBlocks`, `spawnedMobs`, `combatBudget`, `itemTransfer`, `upgradeXpCap`. Each is `"inherit"` (follow `xpProtections` in `adapt.toml`), `"on"` (apply for this skill even when the global switch is off) or `"off"`. A rule left at inherit takes `all`. `repeatBlocks` is the same-spot decay that pays less each time one block spot is mined again; `"off"` pays that skill full block XP at a stone generator. |
| `challengePlace1kReward` | `1750` | Skill XP paid for every Architect challenge. The larger tier of the demolish, value-placed, demolish-value, and high-build pairs pays double this. |
| `xpValueMultiplier` | `1.5` | Multiplier applied to a placed block's value before it is added to `blocks.placed.value` and folded into the XP payout. |
| `xpBase` | `3` | Flat skill XP added to the scaled block value before integrity and adjacency multipliers. |
| `masterworkPlanSide` | `16` | Longest side, in blocks, of a Chalk Line rectangle that Master Plan fills or turns. |
| `capstonePlanSide` | `24` | Capstone: longest side, in blocks, of a Chalk Line rectangle Master Plan fills or turns. |
| `highSteelRange` | `10` | High Steel Mastery: how far, in blocks, you may stand from your temporary scaffolds and foundations to keep them standing past their timer. |
| `highSteelCheckTicks` | `20` | High Steel Mastery: ticks between checks of whether you are still in range of a held temporary block. |
| `highSteelMaxHoldSeconds` | `300` | High Steel Mastery: most seconds one temporary scaffold or foundation stands past its timer, however close you stay. `0` turns the hold off. |

### Challenges

| Challenge | Threshold | Reward knob |
|---|---|---|
| `challenge_place_1k` | 1000 | `challengePlace1kReward` |
| `challenge_place_5k` | 5000 | `challengePlace1kReward` |
| `challenge_place_50k` | 50000 | `challengePlace1kReward` |
| `challenge_demolish_500` | 500 | `challengePlace1kReward` |
| `challenge_demolish_5k` | 5000 | `challengePlace1kReward` x 2 |
| `challenge_value_placed_10k` | 10000 | `challengePlace1kReward` |
| `challenge_value_placed_100k` | 100000 | `challengePlace1kReward` x 2 |
| `challenge_demolish_val_5k` | 5000 | `challengePlace1kReward` |
| `challenge_demolish_val_50k` | 50000 | `challengePlace1kReward` x 2 |
| `challenge_high_build_100` | 100 | `challengePlace1kReward` |
| `challenge_high_build_1k` | 1000 | `challengePlace1kReward` x 2 |

## See also

Catalog: [Skills](/adapt/10-skills-catalog). Rules: [Concepts](/adapt/02-concepts).

Upgrades after a mutation: [Architect upgrades](/adapt/upgrades/architect).
