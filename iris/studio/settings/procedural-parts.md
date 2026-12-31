---
title: "Settings: Parts of a procedural object"
description: "Stems, branches, blobs, materials and the other parts of a procedural object"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, procedural-parts"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A [procedural object](/iris/studio/settings/procedural) is made of parts, and each part has one shape: a stem, a blob, branches and so on. Here are all of these shapes, and the materials, themes and decorations that go with them.

How it works in the world is on [Procedural Objects](/iris/17-procedural-objects).

## Part {#proceduralpart}

One piece of a procedural object. Set at most one shape, or choose between alternatives; children grow from this part.

Used on the pages [Procedural objects](/iris/studio/settings/procedural), [Parts of a procedural object](/iris/studio/settings/procedural-parts).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Role**<br>`role`{#proceduralpart-role} | The role of the blocks this part places, matching a material's role, such as wood or leaves. Unset, it takes its parent's role. | A name from `materials.role` | As the part it belongs to |
| **Enabled**<br>`enabled`{#proceduralpart-enabled} | Turn off this part and its children while keeping their settings. | `true` or `false` | `true` |
| **Salt**<br>`salt`{#proceduralpart-salt} | Reroll this part and its children without changing the other branches. | Whole number | `0` |
| **At**<br>`at`{#proceduralpart-at} | Where on its parent this part sits, from the base (0) to the tip (1). Unset, it sits at the tip of a stem, the top of a blob or in the palm of a hand. A copy slides there from its place in the layout, and one on a colony or a hand slides back along its branch or finger. | [Number, range or curve](/iris/studio/settings/values#numbers) | `1` |
| **Offset**<br>`offset`{#proceduralpart-offset} | Moves this part from where it sits, in blocks. | [Shift](#partoffset) | Not set |
| **Mode**<br>`mode`{#proceduralpart-mode} | How this part's blocks combine with the blocks earlier parts placed. | `ADD`, `FILL` or `CARVE`, see [what they do](#values-partmode) | `ADD` |
| **Density**<br>`density`{#proceduralpart-density} | The fraction of this part's blocks that are placed, for sparse leaves or eroded carving. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `1` |
| **Pattern**<br>`pattern`{#proceduralpart-pattern} | How the density is spread over the blocks. | `RANDOM` or `PATCHES`, see [what they do](#values-partpattern) | `RANDOM` |
| **Scale**<br>`scale`{#proceduralpart-scale} | The size of the patches in blocks for the `PATCHES` pattern. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 or more | `3` |
| **Falloff**<br>`falloff`{#proceduralpart-falloff} | Thins the blocks toward the edge of the shape: 1 thins evenly, 2 keeps a dense core. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 or more | `0` |
| **Joined**<br>`joined`{#proceduralpart-joined} | If true a block is added wherever a block of this part would meet another only at an edge or corner, so a thin leaning stem has no gaps. Leaves, plants, chains and pointed dripstone stay as they are, and so do buildings and placed objects. If false its blocks may float, so checking the pack does not warn about them. Unset, it takes its parent's, and a part at the base takes that of the object. | `true` or `false` | As the part it belongs to |
| **Stem**<br>`stem`{#proceduralpart-stem} | A line that grows from here: a trunk, branch, spire, stalk or shard. | [Stem](#partstem) | Not set |
| **Blob**<br>`blob`{#proceduralpart-blob} | A rounded volume: a leaf crown, boulder, cap or coral head. | [Blob](#partblob) | Not set |
| **Branches**<br>`branches`{#proceduralpart-branches} | Copies of a part grown out of this part's parent along its length. | [Branches](#partbranches) | Not set |
| **Cluster**<br>`cluster`{#proceduralpart-cluster} | Copies of a part placed around this spot. | [Cluster](#partcluster) | Not set |
| **Colony**<br>`colony`{#proceduralpart-colony} | Branches that grow toward free space inside a crown. | [Colony](#partcolony) | Not set |
| **Hand**<br>`hand`{#proceduralpart-hand} | A hand on an arm, or two that meet, held in a pose. | [Hand](#parthand) | Not set |
| **Field**<br>`field`{#proceduralpart-field} | A solid cut from noise. | [Rock from noise](#partfield) | Not set |
| **Object**<br>`object`{#proceduralpart-object} | Another object placed here. | [Object as a part](#partobject) | Not set |
| **Box**<br>`box`{#proceduralpart-box} | A square block of material, solid or hollow. | [Box](/iris/studio/settings/procedural-buildings#partbox) | Not set |
| **Wall**<br>`wall`{#proceduralpart-wall} | A straight wall. | [Wall](/iris/studio/settings/procedural-buildings#partwall) | Not set |
| **Roof**<br>`roof`{#proceduralpart-roof} | A roof over the parent, or over its own width and depth. | [Roof](/iris/studio/settings/procedural-buildings#partroof) | Not set |
| **Steps**<br>`steps`{#proceduralpart-steps} | Steps up from here, straight or winding. | [Steps](/iris/studio/settings/procedural-buildings#partsteps) | Not set |
| **Building**<br>`building`{#proceduralpart-building} | A whole building. | [Building](/iris/studio/settings/procedural-buildings#partbuilding) | Not set |
| **Blocks**<br>`blocks`{#proceduralpart-blocks} | Single blocks around this spot, such as a bench, a lamp or a market stall. Its front is to the south. | List. Each entry: [block of a piece of furniture](/iris/studio/settings/procedural-buildings#furnitureblock) | Empty |
| **Drawing**<br>`drawing`{#proceduralpart-drawing} | Blocks drawn layer by layer, for a house or a piece no other shape gives. Its front is to the south. | [Drawing](/iris/studio/settings/procedural-buildings#partdrawing) | Not set |
| **Turn**<br>`turn`{#proceduralpart-turn} | Degrees a box, wall, roof, steps, building, set of blocks or drawing is turned clockwise, seen from above. What grows from it is not turned. | Whole number: `0`, `90`, `180` or `270` | `0` |
| **Mirror**<br>`mirror`{#proceduralpart-mirror} | If true a box, wall, roof, steps, building, set of blocks or drawing is drawn the other way round, left for right, before it is turned. What grows from it is not. | `true` or `false` | `false` |
| **Choose**<br>`choose`{#proceduralpart-choose} | Alternatives, one of which grows here instead of this part's own shape. | List. Each entry: [alternative](#proceduralchoice) | Empty |
| **Chance**<br>`chance`{#proceduralpart-chance} | The chance this part grows at all, with everything on it. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `1` |
| **When**<br>`when`{#proceduralpart-when} | What has to hold for this part to grow. | [Condition](#proceduralcondition) | Not set |
| **Anchor**<br>`anchor`{#proceduralpart-anchor} | Names this spot for whatever places the object, such as entrance for where a path arrives from the front, the south. | Text | Empty |
| **Children**<br>`children`{#proceduralpart-children} | The parts that grow from this one. | List. Each entry: [part](#proceduralpart) | Empty |

## Shift {#partoffset}

A shift in blocks along each axis. Each axis takes a number or a \[min, max\] range.

Used by [Colony: Bias](#partcolony-bias), [Colony: Avoid](#partcolony-avoid), [Part: Offset](#proceduralpart-offset).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **X**<br>`x`{#partoffset-x} | Blocks east (negative is west). | [Number, range or curve](/iris/studio/settings/values#numbers) | `0` |
| **Y**<br>`y`{#partoffset-y} | Blocks up (negative is down). | [Number, range or curve](/iris/studio/settings/values#numbers) | `0` |
| **Z**<br>`z`{#partoffset-z} | Blocks south (negative is north). | [Number, range or curve](/iris/studio/settings/values#numbers) | `0` |

## Stem {#partstem}

A line that grows from where the part sits: a trunk, branch, spire, stalk, root or shard. Values given as a curve run over where the stem sits on its parent, except taper, lean curve, bend curve and helix radius, which run from the stem's base (0) to its tip (1).

Used by [Part: Stem](#proceduralpart-stem).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Length**<br>`length`{#partstem-length} | How long the stem grows, in blocks. | [Number, range or curve](/iris/studio/settings/values#numbers) | `8` |
| **Length scale**<br>`lengthScale`{#partstem-lengthScale} | If above 0, the stem is this fraction of its parent stem's length instead, for branches that shrink as they split. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 or more | `0` |
| **Radius**<br>`radius`{#partstem-radius} | The radius at the base in blocks. 0.5 is one block wide. | [Number, range or curve](/iris/studio/settings/values#numbers) | `0.5` |
| **Taper**<br>`taper`{#partstem-taper} | A multiplier on the radius from the base (0) to the tip (1), such as \[\[0, 1\], \[1, 0\]\] to taper to a point. | [Number, range or curve](/iris/studio/settings/values#numbers) | `1` |
| **Section**<br>`section`{#partstem-section} | The cross-section of the stem. | `ROUND`, `SQUARE`, `DIAMOND` or `HEX`, see [what they do](#values-partsection) | `ROUND` |
| **Pitch**<br>`pitch`{#partstem-pitch} | The angle in degrees above the horizon the stem grows toward: 90 is straight up, -90 straight down. Unset, it carries on its parent's direction (up for a root part). | [Number, range or curve](/iris/studio/settings/values#numbers) | As the part it belongs to |
| **Azimuth**<br>`azimuth`{#partstem-azimuth} | The compass direction in degrees the stem grows toward when pitch is set. Unset, it keeps its parent's direction, or grows toward its facing. | [Number, range or curve](/iris/studio/settings/values#numbers) | As the part it belongs to |
| **Facing**<br>`facing`{#partstem-facing} | The compass direction in degrees the stem leans and bends toward. Unset, it leans away from the center of its cluster or branch, or a random way. | [Number, range or curve](/iris/studio/settings/values#numbers) | Outward |
| **Lean**<br>`lean`{#partstem-lean} | How far the stem leans, in degrees from its direction, by the time it reaches its tip. | [Number, range or curve](/iris/studio/settings/values#numbers) | `0` |
| **Lean curve**<br>`leanCurve`{#partstem-leanCurve} | How the lean builds up from base (0) to tip (1), from 0 to 1. | [Number, range or curve](/iris/studio/settings/values#numbers) | `{"shape": "linear"}` |
| **Bend**<br>`bend`{#partstem-bend} | How far the stem turns, in degrees, by its tip: 90 turns an upright stem sideways, 180 brings it back down like an arch. | [Number, range or curve](/iris/studio/settings/values#numbers) | `0` |
| **Bend curve**<br>`bendCurve`{#partstem-bendCurve} | How the bend builds up from base (0) to tip (1), from 0 to 1. | [Number, range or curve](/iris/studio/settings/values#numbers) | `{"shape": "linear"}` |
| **Droop**<br>`droop`{#partstem-droop} | How much the stem sags under its own weight, as a fraction of its length: 0.2 drops the tip a fifth of the length. | [Number, range or curve](/iris/studio/settings/values#numbers) | `0` |
| **Sway**<br>`sway`{#partstem-sway} | How far the stem wanders sideways at random, in blocks. | [Number, range or curve](/iris/studio/settings/values#numbers) | `0` |
| **Wave**<br>`wave`{#partstem-wave} | How far the stem waves from side to side, in blocks. | [Number, range or curve](/iris/studio/settings/values#numbers) | `0` |
| **Wave periods**<br>`wavePeriods`{#partstem-wavePeriods} | How many full waves the stem makes over its length. | [Number, range or curve](/iris/studio/settings/values#numbers) | `1` |
| **Helix radius**<br>`helixRadius`{#partstem-helixRadius} | The radius in blocks of a corkscrew the stem winds around, from base (0) to tip (1). It starts on the facing side, so copies facing apart wind as a double helix. | [Number, range or curve](/iris/studio/settings/values#numbers) | `0` |
| **Helix turns**<br>`helixTurns`{#partstem-helixTurns} | How many full turns the corkscrew makes over the stem's length. | [Number, range or curve](/iris/studio/settings/values#numbers) | `1` |
| **Roughness**<br>`roughness`{#partstem-roughness} | How rough the surface is, from 0 (smooth) to 1 (heavily pitted). | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |
| **Jitter**<br>`jitter`{#partstem-jitter} | How many blocks along the surface are knocked off at random, from 0 to 1. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |

## Blob {#partblob}

A rounded volume centered where the part sits: a leaf crown, boulder, cap, coral head or base. Values given as a curve run over where the blob sits on its parent.

Used by [Part: Blob](#proceduralpart-blob).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Radius**<br>`radius`{#partblob-radius} | The horizontal radius in blocks. | [Number, range or curve](/iris/studio/settings/values#numbers) | `2` |
| **Height**<br>`height`{#partblob-height} | How far the blob reaches above its center, in blocks. Unset, it matches the radius. | [Number, range or curve](/iris/studio/settings/values#numbers) | As [`radius`](#partblob-radius) |
| **Depth**<br>`depth`{#partblob-depth} | How far the blob reaches below its center, in blocks. Unset, it matches the height; 0 makes a dome. | [Number, range or curve](/iris/studio/settings/values#numbers) | As [`height`](#partblob-height) |
| **Stretch X**<br>`stretchX`{#partblob-stretchX} | Stretches the blob along east-west; 0.1 flattens it into a north-south fan. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 or more | `1` |
| **Stretch Z**<br>`stretchZ`{#partblob-stretchZ} | Stretches the blob along north-south; 0.1 flattens it into an east-west fan. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 or more | `1` |
| **Profile**<br>`profile`{#partblob-profile} | A multiplier on the radius from the bottom (0) to the top (1) of the blob. Unset, the blob is an ellipsoid; \[\[0, 1\], \[1, 0\]\] makes a cone, \[\[0, 1\], \[1, 1\]\] a cylinder. | [Number, range or curve](/iris/studio/settings/values#numbers) | Ellipsoid |
| **Section**<br>`section`{#partblob-section} | The horizontal cross-section of the blob. | `ROUND`, `SQUARE`, `DIAMOND` or `HEX`, see [what they do](#values-partsection) | `ROUND` |
| **Shell**<br>`shell`{#partblob-shell} | If above 0, the blob is hollow, keeping only the blocks this many blocks or fewer from its surface. | [Number, range or curve](/iris/studio/settings/values#numbers) | `0` |
| **Open**<br>`open`{#partblob-open} | If true the shell has no floor: only the surface above and around counts, like a mushroom cap. | `true` or `false` | `false` |
| **Roughness**<br>`roughness`{#partblob-roughness} | How lumpy the surface is, from 0 (smooth) to 1 (very lumpy). | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |
| **Jitter**<br>`jitter`{#partblob-jitter} | How many blocks along the surface are knocked off at random, from 0 to 1. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |

## Branches {#partbranches}

Grows copies of a part out of its parent: branches off a trunk, arms off a coral stalk, forks at a tip. Values given as a curve run from the parent's base (0) to its tip (1).

Used by [Part: Branches](#proceduralpart-branches).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Part**<br>`part`{#partbranches-part} | The part each copy is made of. | [Part](#proceduralpart) | **Required** |
| **Count**<br>`count`{#partbranches-count} | How many copies grow. Ignored when chance is set. | [Number, range or curve](/iris/studio/settings/values#numbers) | `4` |
| **Chance**<br>`chance`{#partbranches-chance} | If set, every block along the parent rolls this chance to grow a copy, such as `{"shape": "power", "exponent": 2}` for more toward the top. | [Number, range or curve](/iris/studio/settings/values#numbers) | Not set |
| **Along**<br>`along`{#partbranches-along} | The stretch of the parent copies grow from; from 1 to 1 grows them all at the tip. | [Stretch of a part](#proceduralspan) | The defaults of [Stretch of a part](#proceduralspan) |
| **Azimuth**<br>`azimuth`{#partbranches-azimuth} | Which way around the parent each copy points. | `RANDOM`, `GOLDEN`, `ALTERNATE`, `WHORL`, `EVEN` or `FAN`, see [what they do](#values-branchazimuth) | `RANDOM` |
| **Azimuth offset**<br>`azimuthOffset`{#partbranches-azimuthOffset} | Turns every copy this many degrees further around the parent. | [Number, range or curve](/iris/studio/settings/values#numbers) | `0` |
| **Whorl**<br>`whorl`{#partbranches-whorl} | How many copies make a ring for the `WHORL` azimuth. | Whole number, 1 or more | `4` |
| **Fan**<br>`fan`{#partbranches-fan} | The degrees between copies for the `FAN` azimuth. | [Number, range or curve](/iris/studio/settings/values#numbers) | `40` |
| **Pitch**<br>`pitch`{#partbranches-pitch} | The angle in degrees above the horizon each copy grows toward; negative droops. With relative set, the angle is added to the parent's own. | [Number, range or curve](/iris/studio/settings/values#numbers) | `0` |
| **Relative**<br>`relative`{#partbranches-relative} | If true the copies point relative to the parent's direction instead of the compass, as forks and twigs do. | `true` or `false` | `false` |
| **Depth**<br>`depth`{#partbranches-depth} | How many times branching repeats: 2 grows copies off the copies too, and so on. | Whole number, 1 to 6 | `1` |

## Stretch of a part {#proceduralspan}

A stretch between two points from 0 to 1, such as from the base (0) to the tip (1) of a part.

Used by [Swap within a material: Height](#materialrule-height), [Swap within a material: Along](#materialrule-along), [Branches: Along](#partbranches-along), [Condition: Decay](#proceduralcondition-decay).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **From**<br>`from`{#proceduralspan-from} | Where the stretch starts. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |
| **To**<br>`to`{#proceduralspan-to} | Where the stretch ends. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `1` |

## Cluster {#partcluster}

Places copies of a part around a center: columns in a causeway, peaks on an iceberg, shards on a crystal. Each copy leans away from the center unless its stem says otherwise.

Used by [Part: Cluster](#proceduralpart-cluster).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Part**<br>`part`{#partcluster-part} | The part each copy is made of. | [Part](#proceduralpart) | **Required** |
| **Count**<br>`count`{#partcluster-count} | How many copies to place. `BAYS` fits the count from spacing instead. `SURFACE` places fewer when there is no room for more. | [Number, range or curve](/iris/studio/settings/values#numbers) | `5` |
| **Radius**<br>`radius`{#partcluster-radius} | How far sideways from the center copies are placed, in blocks. Unset, 2, or for `SURFACE` as far as the role reaches. | [Number, range or curve](/iris/studio/settings/values#numbers) | `2` |
| **Layout**<br>`layout`{#partcluster-layout} | How the copies are laid out. | One of [7 values](#values-clusterlayout) | `RANDOM` |
| **Facing**<br>`facing`{#partcluster-facing} | The compass direction in degrees a `LINE` runs, the first copy of a `RING` or `GOLDEN` layout sits, or the front of a `GRID` or `BAYS` row looks. Unset, any direction. | [Number, range or curve](/iris/studio/settings/values#numbers), -360 to 360 | Random |
| **Rows**<br>`rows`{#partcluster-rows} | How many rows a `GRID` has. Unset, as many as it has columns. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 256 | Fitted |
| **Spacing**<br>`spacing`{#partcluster-spacing} | Minimum bay width for `BAYS` (one block if unset), blocks between the copies of a `GRID`, or the least between any two for `SURFACE`. Unset, a `GRID` fills the radius. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 256 | Fitted |
| **Margin**<br>`margin`{#partcluster-margin} | Blocks to reserve at each end of a `BAYS` row for posts or corner trim. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 256 | `0` |
| **On**<br>`on`{#partcluster-on} | The role `SURFACE` covers. Unset, everything placed so far. | A name from `materials.role` | Not set |
| **Face**<br>`face`{#partcluster-face} | The faces `SURFACE` covers. | `ANY`, `UP`, `DOWN` or `SIDE`, see [what they do](#values-ruleface) | `ANY` |
| **Tilt**<br>`tilt`{#partcluster-tilt} | How far each copy tilts away from the center, in degrees from straight up, or for `SURFACE` from straight out. A range gives each copy its own tilt; a curve runs from the center (0) to the edge (1). | [Number, range or curve](/iris/studio/settings/values#numbers) | `0` |

## Colony {#partcolony}

Branches that grow toward free space inside a crown, splitting where space opens up. For trees, roots, vines and coral: it grows up unless pitch points it down or sideways.

Used by [Part: Colony](#proceduralpart-colony).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Radius**<br>`radius`{#partcolony-radius} | How far the crown reaches from its middle, in blocks. | [Number, range or curve](/iris/studio/settings/values#numbers), 0.5 to 96 | `6` |
| **Height**<br>`height`{#partcolony-height} | How tall the crown is, in blocks, measured the way the colony grows. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 256 | `8` |
| **Bias**<br>`bias`{#partcolony-bias} | Steer branch growth at each step. Try X 0.25 for wind from the west or Y 0.2 for growth toward the light. | [Shift](#partoffset) | Not set |
| **Avoidance**<br>`avoidance`{#partcolony-avoidance} | Steer branches away from occupied blocks of earlier parts. A positive value also excludes occupied targets and new branch centers. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |
| **Sunlight**<br>`sunlight`{#partcolony-sunlight} | Prefer crown targets under open sky in the object. At 1 only targets above earlier parts in their column attract branches. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |
| **Avoid**<br>`avoid`{#partcolony-avoid} | Center of a space the crown grows around, in blocks relative to the tree base. | [Shift](#partoffset) | Not set |
| **Clearance**<br>`clearance`{#partcolony-clearance} | Radius to keep clear of branch tips and their targets. Zero switches avoidance off. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 256 | `0` |
| **Crown**<br>`crown`{#partcolony-crown} | The form of the crown. | One of [7 values](#values-colonycrown) | `ROUND` |
| **Profile**<br>`profile`{#partcolony-profile} | The width of the crown from its near end (0) to its far end (1), as a fraction of the radius. Set, it is used instead of the crown's form. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 2 | As [`crown`](#partcolony-crown) |
| **Hollow**<br>`hollow`{#partcolony-hollow} | How much of the crown's middle stays free of twigs, from 0 to 1, for long bare branches that only fill out at the edge. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |
| **Flatten**<br>`flatten`{#partcolony-flatten} | Squeezes the crown into a fan, from 0 (round) to 1 (flat). | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |
| **Sweep**<br>`sweep`{#partcolony-sweep} | How far the crown sits off to one side, in blocks, like a tree bent by wind. | [Number, range or curve](/iris/studio/settings/values#numbers), -256 to 256 | `0` |
| **Trunk**<br>`trunk`{#partcolony-trunk} | How far the trunk grows before the crown starts, in blocks. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 256 | `4` |
| **Trunk radius**<br>`trunkRadius`{#partcolony-trunkRadius} | The radius of the trunk at its base, in blocks. 0.5 is one block wide. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 256 | `0.5` |
| **Taper**<br>`taper`{#partcolony-taper} | How thick branches stay as they split. At 1 a branch carrying half the tree is half as thick as the trunk; 2 is like most trees, 4 keeps even small limbs heavy. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 8 | `2` |
| **Points**<br>`points`{#partcolony-points} | How many spots in the crown the branches grow toward. More gives more and finer branches. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 2000 | `80` |
| **Spacing**<br>`spacing`{#partcolony-spacing} | How close a branch gets to such a spot before it is done with it, in blocks. More leaves wider gaps between branches. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 256 | `2` |
| **Reach**<br>`reach`{#partcolony-reach} | How far away a branch notices such a spot, in blocks. Less makes it wander more. Unset, any distance. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 256 | Not set |
| **Droop**<br>`droop`{#partcolony-droop} | How strongly branches hang, from the trunk (0) to the edge of the crown (1). 1 pulls them well down, below 0 turns them up. | [Number, range or curve](/iris/studio/settings/values#numbers), -2 to 2 | `0` |
| **Gnarl**<br>`gnarl`{#partcolony-gnarl} | How crooked the trunk and branches are, from 0 to 1. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0.15` |
| **Pitch**<br>`pitch`{#partcolony-pitch} | The angle in degrees above the horizon the colony grows toward: 90 is straight up, -90 straight down, 0 sideways. Unset, it carries on its parent's direction (up for a root part). | [Number, range or curve](/iris/studio/settings/values#numbers), -90 to 90 | As the part it belongs to |
| **Azimuth**<br>`azimuth`{#partcolony-azimuth} | The compass direction in degrees the colony grows toward when pitch is set. Unset, its facing. | [Number, range or curve](/iris/studio/settings/values#numbers), -360 to 360 | As [`facing`](#partcolony-facing) |
| **Facing**<br>`facing`{#partcolony-facing} | The compass direction in degrees the sweep goes and a fan lies along. Unset, away from the center of its cluster or branch, or a random way. | [Number, range or curve](/iris/studio/settings/values#numbers), -360 to 360 | Outward |
| **Part**<br>`part`{#partcolony-part} | The part that grows at the tip of every branch, such as a clump of leaves. Values given as a curve run from the near end of the crown (0) to its far end (1). | [Part](#proceduralpart) | Not set |

## Hand {#parthand}

A hand on an arm that grows from here, held in a pose. Its own settings change what the pose sets. Values given as a curve run over where the hand sits on its parent, except those of the fingers, which run from the finger beside the thumb (0) to the last one (1), and elbow, which runs from the first elbow to the last.

Used by [Part: Hand](#proceduralpart-hand).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Pose**<br>`pose`{#parthand-pose} | How the hand is held. | One of [18 values](#values-handpose) | `OPEN` |
| **Into**<br>`into`{#parthand-into} | A second pose, for a hand somewhere between the two. | One of [18 values](#values-handpose) | Not set |
| **Blend**<br>`blend`{#parthand-blend} | How far the hand is from its pose toward the second one, from 0 to 1. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |
| **Side**<br>`side`{#parthand-side} | Whether it is a left or a right hand. In a pair it is the first hand, and the other one mirrors it. | `EITHER`, `LEFT` or `RIGHT`, see [what they do](#values-handside) | `EITHER` |
| **Pair**<br>`pair`{#parthand-pair} | Whether two hands grow here, and how they meet. Unset, two for poses that need them, such as `PRAYING`. | `NONE`, `PALMS`, `EDGES`, `TIPS` or `CROSSED`, see [what they do](#values-handpair) | As [`pose`](#parthand-pose) |
| **Other pose**<br>`otherPose`{#parthand-otherPose} | How the second hand of a pair is held. | One of [18 values](#values-handpose) | As [`pose`](#parthand-pose) |
| **Gap**<br>`gap`{#parthand-gap} | How many empty blocks lie between the two hands of a pair. Unset, none, and a few between two fingertips. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 256 | As [`pair`](#parthand-pair) |
| **Apart**<br>`apart`{#parthand-apart} | How far apart the arms of a pair start, as a multiple of the size of a hand. Unset, as far as suits the pose. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 8 | Fitted |
| **Size**<br>`size`{#parthand-size} | How long the hand is from the wrist to the tip of the longest finger when it is stretched, in blocks. The arm, the palm and the fingers are measured by it. | [Number, range or curve](/iris/studio/settings/values#numbers), 2 to 128 | `12` |
| **Size scale**<br>`sizeScale`{#parthand-sizeScale} | If above 0, the hand is this fraction of its parent's length instead, for hands that grow from arms. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |
| **Fingers**<br>`fingers`{#parthand-fingers} | How many fingers the hand has beside the thumb. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 8 | `4` |
| **Length**<br>`length`{#parthand-length} | How long the fingers are, as a multiple of what they usually are. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 4 | `1` |
| **Thickness**<br>`thickness`{#parthand-thickness} | How thick the fingers and the arm are, as a multiple of what they usually are. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 4 | `1` |
| **Bend**<br>`bend`{#parthand-bend} | How far the fingers bend at the knuckles, in degrees: 90 points them out of the palm, below 0 bends them back. | [Number, range or curve](/iris/studio/settings/values#numbers), -360 to 360 | As [`pose`](#parthand-pose) |
| **Curl**<br>`curl`{#parthand-curl} | How far the fingers roll in, from 0 (straight) to 1 (as in a fist). | [Number, range or curve](/iris/studio/settings/values#numbers), -1 to 1.5 | As [`pose`](#parthand-pose) |
| **Spread**<br>`spread`{#parthand-spread} | The angle between one finger and the next, in degrees. | [Number, range or curve](/iris/studio/settings/values#numbers), -90 to 90 | As [`pose`](#parthand-pose) |
| **Thumb**<br>`thumb`{#parthand-thumb} | The thumb. | [Thumb of a hand](#handthumb) | The defaults of [Thumb of a hand](#handthumb) |
| **Each**<br>`each`{#parthand-each} | Single fingers that differ from the others. | List. Each entry: [finger of a hand](#handfinger) | Empty |
| **Missing**<br>`missing`{#parthand-missing} | The chance that a finger is not there. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |
| **Broken**<br>`broken`{#parthand-broken} | The chance that a finger is broken off, with a stump of bone left. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |
| **Claws**<br>`claws`{#parthand-claws} | How long the nails are: 0 is none, 0.2 short nails, 1 long claws. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 4 | As [`pose`](#parthand-pose) |
| **Palm**<br>`palm`{#parthand-palm} | The palm. | [Palm of a hand](#handpalm) | The defaults of [Palm of a hand](#handpalm) |
| **Cup**<br>`cup`{#parthand-cup} | How hollow the palm is, from 0 (flat) to 1 (a bowl). | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | As [`pose`](#parthand-pose) |
| **Wrist**<br>`wrist`{#parthand-wrist} | How far the hand bends at the wrist, in degrees: 90 lets it hang toward the palm, -90 bends it back. | [Number, range or curve](/iris/studio/settings/values#numbers), -360 to 360 | As [`pose`](#parthand-pose) |
| **Tilt**<br>`tilt`{#parthand-tilt} | How far the hand bends sideways at the wrist, in degrees toward the thumb. Below 0 it bends the other way. | [Number, range or curve](/iris/studio/settings/values#numbers), -360 to 360 | As [`pose`](#parthand-pose) |
| **Twist**<br>`twist`{#parthand-twist} | How far the forearm turns the hand about itself, in degrees: 180 shows the back of the hand where the palm was. | [Number, range or curve](/iris/studio/settings/values#numbers), -360 to 360 | As [`pose`](#parthand-pose) |
| **Arm**<br>`arm`{#parthand-arm} | The arm. | [Arm of a hand](#handarm) | The defaults of [Arm of a hand](#handarm) |
| **Elbow**<br>`elbow`{#parthand-elbow} | How far the arm bends at its elbow, in degrees, toward the side the palm looks to. Below 0 it bends the other way. | [Number, range or curve](/iris/studio/settings/values#numbers), -360 to 360 | As [`pose`](#parthand-pose) |
| **Lean**<br>`lean`{#parthand-lean} | How far the arm leans from the start, in degrees, toward the side the palm looks to. | [Number, range or curve](/iris/studio/settings/values#numbers), -360 to 360 | As [`pose`](#parthand-pose) |
| **Buried**<br>`buried`{#parthand-buried} | How much of the arm lies before the spot it grows from, such as under the ground: 0 is none, 1 all of it up to the wrist, 2 the hand up to the knuckles. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 2.8 | As [`pose`](#parthand-pose) |
| **Flesh**<br>`flesh`{#parthand-flesh} | How much there is around the bones, from 0 (bare bones) to 1 (a full arm and a thick palm). | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0.5` |
| **Joints**<br>`joints`{#parthand-joints} | How far the joints stand out, from 0 to 2. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 2 | `1` |
| **Sinews**<br>`sinews`{#parthand-sinews} | How thick the sinews are that wind up the arm and run over the back of the hand to the fingers, from 0 (none) to 2. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 2 | `0.5` |
| **Gnarl**<br>`gnarl`{#parthand-gnarl} | How crooked the hand is, from 0 to 1: how far each joint strays from its pose and how much the fingers differ. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0.3` |
| **Roughness**<br>`roughness`{#parthand-roughness} | How furrowed the surface is, from 0 (smooth) to 1. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0.4` |
| **Pitch**<br>`pitch`{#parthand-pitch} | The angle in degrees above the horizon the arm grows toward: 90 is straight up, -90 straight down. Unset, it carries on its parent's direction (up for a root part). | [Number, range or curve](/iris/studio/settings/values#numbers), -90 to 90 | As the part it belongs to |
| **Azimuth**<br>`azimuth`{#parthand-azimuth} | The compass direction in degrees the arm grows toward when pitch is set. Unset, its facing. | [Number, range or curve](/iris/studio/settings/values#numbers), -360 to 360 | As [`facing`](#parthand-facing) |
| **Facing**<br>`facing`{#parthand-facing} | The compass direction in degrees the palm looks to and the arm bends toward. Unset, away from the center of its cluster or branch, or a random way. | [Number, range or curve](/iris/studio/settings/values#numbers), -360 to 360 | Outward |
| **Arm role**<br>`armRole`{#parthand-armRole} | The role of the arm. Unset, the part's own. | A name from `materials.role` | As the part it belongs to |
| **Palm role**<br>`palmRole`{#parthand-palmRole} | The role of the inside of the hand. Unset, the part's own. | A name from `materials.role` | As the part it belongs to |
| **Finger role**<br>`fingerRole`{#parthand-fingerRole} | The role of the fingers. Unset, the part's own. | A name from `materials.role` | As the part it belongs to |
| **Joint role**<br>`jointRole`{#parthand-jointRole} | The role of the knuckles, the elbows and the bone in broken fingers. Unset, the part's own. | A name from `materials.role` | As the part it belongs to |
| **Sinew role**<br>`sinewRole`{#parthand-sinewRole} | The role of the sinews. Unset, the part's own. | A name from `materials.role` | As the part it belongs to |
| **Nail role**<br>`nailRole`{#parthand-nailRole} | The role of the nails. Unset, the part's own. | A name from `materials.role` | As the part it belongs to |
| **Pool role**<br>`poolRole`{#parthand-poolRole} | The role of what fills the hollow of the hand as far up as it holds, such as water. Unset, it stays empty. | A name from `materials.role` | Not set |
| **Fall role**<br>`fallRole`{#parthand-fallRole} | The role of what runs over the edge of a filled hand and falls to the ground, such as falling water. Unset, nothing runs over. | A name from `materials.role` | Not set |
| **Part**<br>`part`{#parthand-part} | The part that grows at the tip of every finger. Its at slides it back along the finger, and values given as a curve run from the thumb (0) to the last finger (1). | [Part](#proceduralpart) | Not set |

## Thumb of a hand {#handthumb}

The thumb of a hand.

Used by [Hand: Thumb](#parthand-thumb).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Length**<br>`length`{#handthumb-length} | How long it is, as a multiple of what it usually is. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 4 | `1` |
| **Thickness**<br>`thickness`{#handthumb-thickness} | How thick it is, as a multiple of what it usually is. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 4 | `1` |
| **Spread**<br>`spread`{#handthumb-spread} | How far it stands off the hand, in degrees. | [Number, range or curve](/iris/studio/settings/values#numbers), -360 to 360 | As [`pose`](#parthand-pose) |
| **Bend**<br>`bend`{#handthumb-bend} | How far it reaches across the palm, in degrees. | [Number, range or curve](/iris/studio/settings/values#numbers), -360 to 360 | As [`pose`](#parthand-pose) |
| **Curl**<br>`curl`{#handthumb-curl} | How far it rolls in, from 0 (straight) to 1. | [Number, range or curve](/iris/studio/settings/values#numbers), -1 to 1.5 | As [`pose`](#parthand-pose) |
| **Missing**<br>`missing`{#handthumb-missing} | The chance that it is not there. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |
| **Broken**<br>`broken`{#handthumb-broken} | The chance that it is broken off, with a stump of bone left. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |

## Finger of a hand {#handfinger}

One finger. What is not set is as for the other fingers.

Used by [Hand: Each](#parthand-each).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Finger**<br>`finger`{#handfinger-finger} | Which finger it is: 1 is the one beside the thumb. | Whole number, 1 to 8 | `1` |
| **Length**<br>`length`{#handfinger-length} | How long it is, as a multiple of what it usually is. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 4 | As [`hand`](#proceduralpart-hand) |
| **Thickness**<br>`thickness`{#handfinger-thickness} | How thick it is, as a multiple of what it usually is. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 4 | As [`hand`](#proceduralpart-hand) |
| **Spread**<br>`spread`{#handfinger-spread} | How far it stands off the middle of the hand toward the thumb, in degrees. | [Number, range or curve](/iris/studio/settings/values#numbers), -360 to 360 | As [`hand`](#proceduralpart-hand) |
| **Bend**<br>`bend`{#handfinger-bend} | How far it bends at the knuckle, in degrees. | [Number, range or curve](/iris/studio/settings/values#numbers), -360 to 360 | As [`hand`](#proceduralpart-hand) |
| **Curl**<br>`curl`{#handfinger-curl} | How far it rolls in, from 0 (straight) to 1. | [Number, range or curve](/iris/studio/settings/values#numbers), -1 to 1.5 | As [`hand`](#proceduralpart-hand) |
| **Missing**<br>`missing`{#handfinger-missing} | The chance that it is not there. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | As [`hand`](#proceduralpart-hand) |
| **Broken**<br>`broken`{#handfinger-broken} | The chance that it is broken off, with a stump of bone left. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | As [`hand`](#proceduralpart-hand) |

## Palm of a hand {#handpalm}

The palm of a hand.

Used by [Hand: Palm](#parthand-palm).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Width**<br>`width`{#handpalm-width} | How wide the palm is, as a multiple of what it usually is. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 4 | `1` |
| **Length**<br>`length`{#handpalm-length} | How long the palm is, as a multiple of what it usually is. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 4 | `1` |
| **Thickness**<br>`thickness`{#handpalm-thickness} | How thick the palm is, as a multiple of what it usually is. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 4 | `1` |
| **Web**<br>`web`{#handpalm-web} | How far up the fingers are joined by skin, from 0 to 1. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0.1` |

## Arm of a hand {#handarm}

The arm of a hand.

Used by [Hand: Arm](#parthand-arm).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Length**<br>`length`{#handarm-length} | How long the arm is, as a multiple of the size of the hand. 0 leaves only the hand. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 8 | `1.5` |
| **Thickness**<br>`thickness`{#handarm-thickness} | How thick the arm is, as a multiple of what it usually is. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 4 | `1` |
| **Elbows**<br>`elbows`{#handarm-elbows} | How many elbows it has. More than one bend to and fro. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 6 | `1` |
| **Winding**<br>`winding`{#handarm-winding} | How many times the sinews, or the two bones of a bare arm, wind around it. | [Number, range or curve](/iris/studio/settings/values#numbers), -8 to 8 | `0.4` |
| **Sway**<br>`sway`{#handarm-sway} | How crooked it grows, from 0 to 1. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0.3` |

## Rock from noise {#partfield}

A solid cut from noise, standing on its spot. For eroded rock, layered cliffs, honeycomb and hollow masses. Nothing it leaves floats.

Used by [Part: Field](#proceduralpart-field).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Radius**<br>`radius`{#partfield-radius} | How far it reaches from its middle, in blocks. | [Number, range or curve](/iris/studio/settings/values#numbers), 0.5 to 96 | `6` |
| **Height**<br>`height`{#partfield-height} | How tall it is, in blocks. Below 0 it hangs down from its spot instead. | [Number, range or curve](/iris/studio/settings/values#numbers), -256 to 256 | `8` |
| **Profile**<br>`profile`{#partfield-profile} | Its width from its base (0) to its top (1), as a fraction of the radius. Unset, a boulder. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 2 | Boulder |
| **Stretch**<br>`stretch`{#partfield-stretch} | How many times longer it is along its facing than across it. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 8 | `1` |
| **Facing**<br>`facing`{#partfield-facing} | The compass direction in degrees it is stretched and leans toward. Unset, away from the center of its cluster or branch, or a random way. | [Number, range or curve](/iris/studio/settings/values#numbers), -360 to 360 | Outward |
| **Lean**<br>`lean`{#partfield-lean} | How far its top sits off to one side, in blocks. | [Number, range or curve](/iris/studio/settings/values#numbers), -256 to 256 | `0` |
| **Erosion**<br>`erosion`{#partfield-erosion} | How deep weather has cut into it, from 0 (smooth) to 1 (ragged, with overhangs and gullies). | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0.4` |
| **Scale**<br>`scale`{#partfield-scale} | How far apart the bumps and gullies of erosion are, in blocks. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 256 | `5` |
| **Ledges**<br>`ledges`{#partfield-ledges} | How far hard rock layers stand out over soft ones, from 0 to 1. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |
| **Layer**<br>`layer`{#partfield-layer} | How thick each rock layer is, in blocks, when it has ledges. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 256 | `[2, 3]` |
| **Dip**<br>`dip`{#partfield-dip} | How steeply the rock layers tilt, in degrees. | [Number, range or curve](/iris/studio/settings/values#numbers), -80 to 80 | `0` |
| **Holes**<br>`holes`{#partfield-holes} | How much of its surface has round pockets, from 0 to 1. 1 is a honeycomb. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |
| **Hole size**<br>`holeSize`{#partfield-holeSize} | How wide each pocket is, in blocks. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 256 | `3` |
| **Shell**<br>`shell`{#partfield-shell} | Hollows it out, leaving a wall this many blocks thick. 0 keeps it solid. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 256 | `0` |
| **Terraces**<br>`terraces`{#partfield-terraces} | Steps its slopes into terraces this many blocks high. 0 or 1 leaves them smooth. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 256 | `0` |
| **Facets**<br>`facets`{#partfield-facets} | How many flat faces it has, for angular boulders and crystals. 0 leaves it round. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 24 | `0` |
| **Cracks**<br>`cracks`{#partfield-cracks} | How many cracks split it. The piece beyond a crack may have sunk a little. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 12 | `0` |
| **Undercut**<br>`undercut`{#partfield-undercut} | How far its foot is cut back so it overhangs, from 0 to 1. The side it rests on stays flat. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |

## Object as a part {#partobject}

Another object placed as a part, standing on its spot: a procedural object or a saved one. It keeps its own blocks; give the part a role of its own to decorate them.

Used by [Part: Object](#proceduralpart-object).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Place**<br>`place`{#partobject-place} | The objects to choose from. | List. Each entry: name of an object in `objects`, or of a [procedural object](/iris/studio/settings/procedural) with `procedural/` before it | **Required** |
| **Inputs**<br>`inputs`{#partobject-inputs} | Set named params of the linked procedural object for this instance. Unlisted params keep their own rolls. | List. Each entry: [linked procedural object input](#instanceinput) | Empty |
| **Facing**<br>`facing`{#partobject-facing} | The compass direction in degrees its front looks, to the nearest quarter turn. 0 is south, the way objects are drawn. Unset, away from the center of its cluster or branch, or as drawn. | [Number, range or curve](/iris/studio/settings/values#numbers), -360 to 360 | Outward |
| **Mirror**<br>`mirror`{#partobject-mirror} | Whether it may be flipped left to right. | `NONE` or `RANDOM`, see [what they do](/iris/studio/settings/object-placement#values-objectmirror) | `NONE` |

## Linked procedural object input {#instanceinput}

One input of an embedded generator.

Used by [Object as a part: Inputs](#partobject-inputs).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Name**<br>`name`{#instanceinput-name} | Name declared by the linked procedural object. | Text | **Required** |
| **Value**<br>`value`{#instanceinput-value} | A number, range or reference to a parent param. | [Number, range or curve](/iris/studio/settings/values#numbers) | **Required.** Starts as `1` |

## Alternative {#proceduralchoice}

One of the alternatives a part chooses from.

Used by [Part: Choose](#proceduralpart-choose).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Part**<br>`part`{#proceduralchoice-part} | The part that grows when this alternative is chosen, where the choosing part sits. Without shapes or children it leaves the spot empty. | [Part](#proceduralpart) | **Required** |
| **Weight**<br>`weight`{#proceduralchoice-weight} | How often this alternative is chosen compared to the others. | Whole number, 1 to 1000 | `1` |

## Condition {#proceduralcondition}

When something is there. Everything that is set has to hold.

Used by [Roof: When](/iris/studio/settings/procedural-buildings#partroof-when), [Furniture: When](/iris/studio/settings/procedural-buildings#roomfurniture-when), [Decoration: When](#proceduraldecoration-when), [Block with contents: When](#proceduralfixture-when), [Part: When](#proceduralpart-when), [Change the shape of an object: When](#proceduralwarp-when).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Param**<br>`param`{#proceduralcondition-param} | The param whose value is checked against min and max. | A name from `params.name` | Empty |
| **Min**<br>`min`{#proceduralcondition-min} | The lowest value of the param, included. | Number | Not set |
| **Max**<br>`max`{#proceduralcondition-max} | The highest value of the param, included. | Number | Not set |
| **Theme**<br>`theme`{#proceduralcondition-theme} | The theme that has to be drawn. | A name from `themes.name` | Empty |
| **Decay**<br>`decay`{#proceduralcondition-decay} | How worn the object has to be, from 0 (intact) to 1 (only foundations). A "from" of 0.3 is only met by ruins. | [Stretch of a part](#proceduralspan) | Not set |

## Material {#proceduralmaterial}

The blocks of one role. Logs are turned along the part they belong to, and leaves get decay distances.

Used by [Procedural objects: Materials](/iris/studio/settings/procedural#materials), [Theme: Materials](#proceduraltheme-materials).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Role**<br>`role`{#proceduralmaterial-role} | The role the parts refer to, such as wood, leaves, rock or cap. | Text | **Required.** Starts as `main` |
| **Takes**<br>`takes`{#proceduralmaterial-takes} | The role of the theme's material it takes instead of the one for its own role, such as a theme's stone for the walls of a tower among timber houses. | A name from `themes.materials.role`, or another name | Empty |
| **Block**<br>`block`{#proceduralmaterial-block} | The block. Ignored when palette is set. | [Block](/iris/studio/80-settings#block) | `minecraft:stone` |
| **Palette**<br>`palette`{#proceduralmaterial-palette} | A noise palette mixing several blocks. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Bands**<br>`bands`{#proceduralmaterial-bands} | If above 0, the palette changes every this many blocks of height, for strata. | Whole number, 0 or more | `0` |
| **Smooth**<br>`smooth`{#proceduralmaterial-smooth} | If true stepped edges are rounded off with stairs and slabs of the same material. | `true` or `false` | `false` |
| **Forms**<br>`forms`{#proceduralmaterial-forms} | Blocks used for this material's stairs, slabs, fences and doors instead of the ones named after its block. | [Cut blocks of a material](/iris/studio/settings/procedural-buildings#materialforms) | Not set |
| **Rules**<br>`rules`{#proceduralmaterial-rules} | Swaps for blocks that meet conditions; the first rule that applies wins. | List. Each entry: [swap within a material](#materialrule) | Empty |

## Swap within a material {#materialrule}

Swaps a material's block where its conditions hold, such as moss on top faces or a cap on the highest blocks. Use `minecraft:air` to erode blocks away.

Used by [Material: Rules](#proceduralmaterial-rules).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#materialrule-enabled} | Turn off to skip this rule and keep its position in the list. | `true` or `false` | `true` |
| **Block**<br>`block`{#materialrule-block} | The block to swap in. Ignored when palette is set. | [Block](/iris/studio/80-settings#block) | Not set |
| **Palette**<br>`palette`{#materialrule-palette} | A noise palette to swap in. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Bands**<br>`bands`{#materialrule-bands} | If above 0, the palette changes every this many blocks of height, for strata. | Whole number, 0 or more | `0` |
| **Chance**<br>`chance`{#materialrule-chance} | The chance a block that meets the conditions is swapped. A curve runs from the bottom (0) to the top (1) of the object. | [Number, range or curve](/iris/studio/settings/values#numbers) | `1` |
| **Pattern**<br>`pattern`{#materialrule-pattern} | How the chance is spread over the blocks. | `RANDOM` or `PATCHES`, see [what they do](#values-partpattern) | `RANDOM` |
| **Scale**<br>`scale`{#materialrule-scale} | The size of the patches in blocks for the `PATCHES` pattern. | Number, 1 or more | `3` |
| **Height**<br>`height`{#materialrule-height} | Only swaps blocks within this stretch of the object's height, from the bottom (0) to the top (1). | [Stretch of a part](#proceduralspan) | Not set |
| **Along**<br>`along`{#materialrule-along} | Only swaps blocks within this stretch of their own part, from its base (0) to its tip (1). | [Stretch of a part](#proceduralspan) | Not set |
| **Face**<br>`face`{#materialrule-face} | Only swaps blocks open to the air on this side. | `ANY`, `UP`, `DOWN` or `SIDE`, see [what they do](#values-ruleface) | Not set |
| **Site**<br>`site`{#materialrule-site} | Only swap blocks in this part of the shape. | `ANY`, `SKY`, `SHELTER`, `CORNER`, `BASE` or `BURIED`, see [what they do](#values-materialsite) | `ANY` |
| **Field**<br>`field`{#materialrule-field} | Optional noise in object columns, such as a moisture or weathering map. | [Noise style](/iris/studio/settings/noise#generatorstyle) | Not set |
| **Threshold**<br>`threshold`{#materialrule-threshold} | Only columns at or above this sample pass when a field is set. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0.5` |

## Decoration {#proceduraldecoration}

Blocks placed against the finished object, such as vines, moss, fruit or lanterns. Vines and lichen attach to the block they touch.

Used by [Procedural objects: Decorations](/iris/studio/settings/procedural#decorations), [Wear: Overgrowth](#proceduralwear-overgrowth), [Dungeon: Overgrowth](/iris/studio/settings/structure-layouts#dungeonlayout-overgrowth).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Block**<br>`block`{#proceduraldecoration-block} | The block to place. Ignored when palette is set. | [Block](/iris/studio/80-settings#block) | `minecraft:vine` |
| **Palette**<br>`palette`{#proceduraldecoration-palette} | A noise palette to place. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Takes**<br>`takes`{#proceduraldecoration-takes} | The role of a theme's material to place instead, such as climbers that are vines in one theme and air in another. Themes without it leave the block as it is. | A name from `themes.materials.role`, or another name | Empty |
| **On**<br>`on`{#proceduraldecoration-on} | The roles to decorate. Empty decorates every block. | List. Each entry: a name from `materials.role` | Empty |
| **At**<br>`at`{#proceduraldecoration-at} | Where on those blocks to place it. | One of [7 values](#values-decorationspot) | `SIDE` |
| **Chance**<br>`chance`{#proceduraldecoration-chance} | The chance each spot gets one. | Number, 0 to 1 | `0.3` |
| **Pattern**<br>`pattern`{#proceduraldecoration-pattern} | How the chance is spread over the spots. | `RANDOM` or `PATCHES`, see [what they do](#values-partpattern) | `RANDOM` |
| **Scale**<br>`scale`{#proceduraldecoration-scale} | The size of the patches in blocks for the `PATCHES` pattern. | Number, 1 or more | `3` |
| **Length**<br>`length`{#proceduraldecoration-length} | How many blocks long a strand hangs down for `SIDE`, `BELOW` and `BOTTOM`. Vines need a whole block beside them to start from and can hang on below it. Lichen and ladders stop where that block ends. | [Number, range or curve](/iris/studio/settings/values#numbers) | `1` |
| **Radius**<br>`radius`{#proceduraldecoration-radius} | How far from where the object stands `GROUND` decorations spread, in blocks. | [Number, range or curve](/iris/studio/settings/values#numbers) | `3` |
| **Max**<br>`max`{#proceduraldecoration-max} | The most of these one object gets, on spots picked at random. 0 sets no limit. | Whole number, 0 to 4096 | `0` |
| **Loot**<br>`loot`{#proceduraldecoration-loot} | Loot tables when the block is a container, from this pack or the game such as `minecraft:chests/simple_dungeon`. One is rolled. | List. Each entry: name of a file in [`loot`](/iris/studio/settings/loot) or [loot table](/iris/studio/80-settings#loot-table) | Empty |
| **Spawner**<br>`spawner`{#proceduraldecoration-spawner} | The entity a spawner makes, such as `minecraft:zombie`. | [Entity type](/iris/studio/80-settings#entity-type) | Empty |
| **Marker**<br>`marker`{#proceduraldecoration-marker} | The marker placed on each block, whose spawners bring villagers or mobs. | Name of a file in [`markers`](/iris/studio/settings/markers) | Empty |
| **When**<br>`when`{#proceduraldecoration-when} | What has to hold for it to be placed. | [Condition](#proceduralcondition) | Not set |

## Block with contents {#proceduralfixture}

A block with something in it: a chest with loot, a spawner, a sign, or a block mobs spawn on.

Used by [Symbol of a drawing: Fixture](/iris/studio/settings/procedural-buildings#drawingsymbol-fixture), [Block of a piece of furniture: Fixture](/iris/studio/settings/procedural-buildings#furnitureblock-fixture).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Block**<br>`block`{#proceduralfixture-block} | The block. | [Block](/iris/studio/80-settings#block) | `minecraft:chest` |
| **Loot**<br>`loot`{#proceduralfixture-loot} | Loot tables for a container, from this pack or the game such as `minecraft:chests/simple_dungeon`. One is rolled. | List. Each entry: name of a file in [`loot`](/iris/studio/settings/loot) or [loot table](/iris/studio/80-settings#loot-table) | Empty |
| **Spawner**<br>`spawner`{#proceduralfixture-spawner} | The entity a spawner makes, such as `minecraft:zombie`. | [Entity type](/iris/studio/80-settings#entity-type) | Empty |
| **Marker**<br>`marker`{#proceduralfixture-marker} | The marker placed on this block, whose spawners bring villagers or mobs. | Name of a file in [`markers`](/iris/studio/settings/markers) | Empty |
| **Sign**<br>`sign`{#proceduralfixture-sign} | The lines written on a sign. | List of texts | Empty |
| **When**<br>`when`{#proceduralfixture-when} | What has to hold for the block to have its contents. Otherwise it is a plain block. | [Condition](#proceduralcondition) | Not set |

## Param {#proceduralparam}

A number with a name. It is rolled once for each version of the object, and every part can use it as `{"param": "name", "times": 0.5, "plus": 1}`, so that sizes that belong together stay in proportion. A structure can set it too.

Used by [Procedural objects: Params](/iris/studio/settings/procedural#params), [Theme: Params](#proceduraltheme-params).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Name**<br>`name`{#proceduralparam-name} | The name part values use. A structure sets width and depth to fit the plot, and a cave placement sets room to the free height. | Text | **Required** |
| **Value**<br>`value`{#proceduralparam-value} | The value, rolled once per variant when nothing else sets it. | [Number, range or curve](/iris/studio/settings/values#numbers) | `1` |
| **Whole**<br>`whole`{#proceduralparam-whole} | If true the value is a whole number, as sizes in blocks and numbered kinds are. | `true` or `false` | `false` |
| **Formula**<br>`formula`{#proceduralparam-formula} | Optional calculation or weighted choice, applied before rounding the result. | [Calculate a value](#proceduralformula) | Not set |

## Calculate a value {#proceduralformula}

Combine the main value with other inputs, or draw a weighted outcome.

Used by [Param: Formula](#proceduralparam-formula).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#proceduralformula-enabled} | When off, pass the main value through without the operation. | `true` or `false` | `true` |
| **Operation**<br>`operation`{#proceduralformula-operation} | Calculation to make with the value, B and C. | One of [14 values](#values-paramoperation) | `VALUE` |
| **B**<br>`b`{#proceduralformula-b} | Second input, or the curve to sample for Curve. | [Number, range or curve](/iris/studio/settings/values#numbers) | `1` |
| **C**<br>`c`{#proceduralformula-c} | Third input, such as the mix for Blend or the last choice for Pick. | [Number, range or curve](/iris/studio/settings/values#numbers) | `2` |
| **Low**<br>`low`{#proceduralformula-low} | Start of the input interval, switch threshold or end of the first probability share. | Number | `0.2` |
| **High**<br>`high`{#proceduralformula-high} | End of the input interval or end of the second probability share. | Number | `0.75` |
| **Salt**<br>`salt`{#proceduralformula-salt} | Change this number to reroll this param independently of the others. | Whole number | `0` |

## Theme {#proceduraltheme}

Materials that go together. One theme is drawn per variant, and its materials replace the object's materials of the same roles. A structure may give every building in it the same theme.

Used by [Procedural objects: Themes](/iris/studio/settings/procedural#themes), [Layout: Themes](/iris/studio/settings/structure-layouts#structurelayout-themes).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Materials**<br>`materials`{#proceduraltheme-materials} | The materials, one per role. | List. Each entry: [material](#proceduralmaterial) | **Required** |
| **Name**<br>`name`{#proceduraltheme-name} | A name conditions can check for. | Text | Empty |
| **Weight**<br>`weight`{#proceduraltheme-weight} | How often this theme is drawn compared to the others. | Whole number, 1 to 1000 | `1` |
| **Params**<br>`params`{#proceduraltheme-params} | Values the theme gives to params of the object, such as one that picks the kind of roof. A param the object does not have is left out, and one the structure sets stays as set. | List. Each entry: [param](#proceduralparam) | Empty |

## Change the shape of an object {#proceduralwarp}

Changes the shape before materials, wear and decoration. Each operation receives the blocks left by the previous one.

Used by [Procedural objects: Warps](/iris/studio/settings/procedural#warps).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#proceduralwarp-enabled} | Turn off to see the object without this warp and keep its settings. | `true` or `false` | `true` |
| **Noise**<br>`noise`{#proceduralwarp-noise} | Noise in object coordinates. A smaller zoom makes tighter ripples. A style can use an expression or a fracture of its own. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "SIMPLEX", "zoom": 0.4}` |
| **X**<br>`x`{#proceduralwarp-x} | Farthest a row moves east or west, in blocks. | [Number, range or curve](/iris/studio/settings/values#numbers), -32 to 32 | `3` |
| **Y**<br>`y`{#proceduralwarp-y} | Farthest a column moves up or down. Columns with the roots of a grounded tree stay at their height. | [Number, range or curve](/iris/studio/settings/values#numbers), -32 to 32 | `0` |
| **Z**<br>`z`{#proceduralwarp-z} | Farthest a row moves north or south, in blocks. | [Number, range or curve](/iris/studio/settings/values#numbers), -32 to 32 | `3` |
| **Fade**<br>`fade`{#proceduralwarp-fade} | Blocks above the origin where sideways movement reaches full strength. Below that it fades to zero at the base. Zero moves the base too. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 256 | `5` |
| **Mode**<br>`mode`{#proceduralwarp-mode} | What to do with the selected blocks. | One of [20 values](#values-warpmode) | `NOISE` |
| **Amount**<br>`amount`{#proceduralwarp-amount} | Degrees of twist, percent of taper or inflation, or a distance in blocks. Cut and copy counts use up to 32 steps. | [Number, range or curve](/iris/studio/settings/values#numbers), -180 to 180 | `4` |
| **Span**<br>`span`{#proceduralwarp-span} | Height of a bend or twist, radius of influence, fragment size, or spacing between copies. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 256 | `16` |
| **Pivot X**<br>`pivotX`{#proceduralwarp-pivotX} | East position of the pivot in blocks. | Whole number, -256 to 256 | `0` |
| **Pivot Y**<br>`pivotY`{#proceduralwarp-pivotY} | Height of the pivot in blocks. | Whole number, -256 to 256 | `0` |
| **Pivot Z**<br>`pivotZ`{#proceduralwarp-pivotZ} | South position of the pivot in blocks. | Whole number, -256 to 256 | `0` |
| **Mask**<br>`mask`{#proceduralwarp-mask} | Which blocks to change. Without a mask the whole object is selected. | [Select blocks for a modifier](#warpmask) | Not set |
| **When**<br>`when`{#proceduralwarp-when} | Limit this operation to particular variants, themes or ages. | [Condition](#proceduralcondition) | Not set |
| **Salt**<br>`salt`{#proceduralwarp-salt} | Changes the noise and range rolls for this stage without changing the seed of the object. | Whole number | `0` |

## Select blocks for a modifier {#warpmask}

Only blocks that pass every selection move. Tests use the object as it enters this stage.

Used by [Change the shape of an object: Mask](#proceduralwarp-mask).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **On**<br>`on`{#warpmask-on} | Which roles the operation affects. Leave empty for all roles. | List. Each entry: a name from `materials.role`, or another name | Empty |
| **Region**<br>`region`{#warpmask-region} | Limit the selection by the shape of the object. | One of [9 values](#values-warpregion) | `ALL` |
| **Bottom**<br>`bottom`{#warpmask-bottom} | Lowest layer relative to the origin, included. | Whole number | `-256` |
| **Top**<br>`top`{#warpmask-top} | Highest layer relative to the origin, included. | Whole number | `256` |
| **Threshold**<br>`threshold`{#warpmask-threshold} | Select columns where this stage's noise meets or exceeds this value. Zero ignores noise. | Number, 0 to 1 | `0` |
| **Stencil**<br>`stencil`{#warpmask-stencil} | Painted rows. Use 1 to include a cell and 0 to exclude it. The grid fits the incoming silhouette, left to right and top to bottom. Empty selects the whole silhouette. | List of texts | Empty |
| **Overhead**<br>`overhead`{#warpmask-overhead} | Project the painted rows down from above, north to south, instead of through the front from top to bottom. | `true` or `false` | `false` |
| **Protect access**<br>`protectAccess`{#warpmask-protectAccess} | Keep foundations, floors, stairs, doors, furniture, anchors and cleared rooms in place. Prevent this stage from filling their passageways, even when inverted. | `true` or `false` | `false` |
| **Invert**<br>`invert`{#warpmask-invert} | Select everything outside the combined mask instead. | `true` or `false` | `false` |

## Wear {#proceduralwear}

How time has worn the object down. Blocks fall away from the top and the open edges, whatever is left hanging drops, and part of it piles up as rubble.

Used by [Procedural objects: Wear](/iris/studio/settings/procedural#wear).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Decay**<br>`decay`{#proceduralwear-decay} | How far gone it is, from 0 (intact) to 1 (only foundations). A structure placing this object may set it instead. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |
| **Keep**<br>`keep`{#proceduralwear-keep} | Roles that never wear away by themselves, such as foundations. They still fall when nothing holds them up any more. | List. Each entry: a name from `materials.role` | Empty |
| **Rubble**<br>`rubble`{#proceduralwear-rubble} | The share of fallen blocks that lies around as rubble, from 0 to 1. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0.3` |
| **Overgrowth**<br>`overgrowth`{#proceduralwear-overgrowth} | What grows over the worn parts. Its chance is scaled by the decay. A spawner only goes where a floor or roof is left over it. | List. Each entry: [decoration](#proceduraldecoration) | Empty |

## Values to choose from {#choices}

### Branches, Azimuth {#values-branchazimuth}

Used by [Branches: Azimuth](#partbranches-azimuth).

| Value | What it does |
|---|---|
| `RANDOM` | Any direction. |
| `GOLDEN` | Each branch turns the golden angle (about 137.5 degrees) from the last, so none line up. |
| `ALTERNATE` | Each branch points opposite the last. |
| `WHORL` | Branches come in rings of 'whorl' evenly spaced branches. |
| `EVEN` | All branches are spread evenly around the parent. |
| `FAN` | Branches fan out side by side around the parent's own direction, 'fan' degrees apart. |

### Cluster, Layout {#values-clusterlayout}

Used by [Cluster: Layout](#partcluster-layout).

| Value | What it does |
|---|---|
| `RANDOM` | Anywhere inside the radius. |
| `RING` | Evenly spaced on a circle of the radius. |
| `LINE` | In a row across the radius. |
| `GOLDEN` | A sunflower spiral filling the radius evenly. |
| `GRID` | In rows and columns. |
| `SURFACE` | Over the open faces of a role earlier parts placed, each copy growing straight out of its face, such as fungi on a log. |
| `BAYS` | Divide twice the radius into equal bays after leaving a margin at each end. One copy faces forward in the center of each bay. |

### Colony, Crown {#values-colonycrown}

Used by [Colony: Crown](#partcolony-crown).

| Value | What it does |
|---|---|
| `ROUND` | A ball. |
| `DOME` | Widest at the near end, rounded at the far end. |
| `CONE` | Widest at the near end, narrowing to a point. |
| `VASE` | Narrow at the near end, opening up toward the far end. |
| `COLUMN` | As wide all the way. |
| `UMBRELLA` | A flat layer at the far end, over bare branches. |
| `TIERS` | Three flat layers with gaps between them, like a cedar. |

### Decoration, At {#values-decorationspot}

Used by [Decoration: At](#proceduraldecoration-at).

| Value | What it does |
|---|---|
| `ABOVE` | On every block that is open above. |
| `BELOW` | Under every block that is open below; set length for hanging strands. |
| `SIDE` | Against every open horizontal side; set length for hanging strands. |
| `TOP` | On the highest block of each column. |
| `BOTTOM` | Under the lowest block of each column; set length for hanging strands. |
| `TIPS` | Just past the end of every stem. |
| `GROUND` | On the ground around where the object stands, out to the radius. |

### Hand, Pair {#values-handpair}

Used by [Hand: Pair](#parthand-pair).

| Value | What it does |
|---|---|
| `NONE` | One hand only. |
| `PALMS` | Palm against palm. |
| `EDGES` | Side by side, the edges of the hands together. |
| `TIPS` | Two arms facing each other, the first fingertips at the same height. |
| `CROSSED` | The arms crossed below the wrists. |

### Hand, Pose {#values-handpose}

Used by [Hand: Pose](#parthand-pose), [Hand: Into](#parthand-into), [Hand: Other pose](#parthand-otherPose).

| Value | What it does |
|---|---|
| `OPEN` | Raised with the fingers stretched and spread. |
| `REACHING` | Stretched out toward something, the fingers a little bent. |
| `GRASPING` | Closing around something. |
| `FIST` | Closed, the thumb beside the fingers. |
| `POINTING` | The first finger stretched, the others closed. |
| `CLAW` | Spread, with the fingertips hooked and long claws. |
| `BECKONING` | The palm turned back, the first finger hooked to call somebody over. |
| `LIMP` | Hanging over from the wrist. |
| `CRAWLING` | The arm bent over, gripping the ground with the fingertips. |
| `DIGGING` | Only the hand out of the ground, pulling itself up by its fingertips. |
| `BURIED` | Only the fingers out of the ground. |
| `WAVING` | Open and tilted to one side. |
| `WARDING` | The wrist bent back and the palm held out flat to stop somebody. |
| `CUPPED` | The palm up and the fingers closed to a bowl. |
| `PRAYING` | Two flat hands, palm against palm. |
| `HOLDING` | The palm up on a straight arm, the fingers around what lies in it. |
| `CREATING` | Two arms that almost touch: this one points firmly at the other, which is held as in `AWAKENING`. |
| `AWAKENING` | The wrist hanging and the first finger half raised, as if just waking. |

### Hand, Side {#values-handside}

Used by [Hand: Side](#parthand-side).

| Value | What it does |
|---|---|
| `EITHER` | One of the two at random. |
| `LEFT` | A left hand. |
| `RIGHT` | A right hand. |

### Swap within a material, Site {#values-materialsite}

Used by [Swap within a material: Site](#materialrule-site).

| Value | What it does |
|---|---|
| `ANY` | Anywhere in the object. |
| `SKY` | Highest block of each column. |
| `SHELTER` | An open top with another block higher in the column. |
| `CORNER` | At least one open side on each horizontal axis. |
| `BASE` | On the lowest layer of the object. |
| `BURIED` | Surrounded on all six faces. |

### Calculate a value, Operation {#values-paramoperation}

Used by [Calculate a value: Operation](#proceduralformula-operation).

| Value | What it does |
|---|---|
| `VALUE` | Use the value itself. |
| `ADD` | Add B to the value. |
| `SUBTRACT` | Subtract B from the value. |
| `MULTIPLY` | Multiply the value by B. |
| `DIVIDE` | Divide the value by B. Zero gives zero. |
| `MIN` | Keep the smaller of the value and B. |
| `MAX` | Keep the larger of the value and B. |
| `CLAMP` | Keep the value between B and C. |
| `BLEND` | Blend the value into B by C, from zero to one. |
| `REMAP` | Map the interval from Low to High onto the interval from B to C. |
| `SWITCH` | Use B when the value is at least Low, otherwise C. |
| `PICK` | Pick the value, B or C using Low and High as cumulative probabilities. |
| `CURVE` | Sample the curve in B at the value, from zero to one. |
| `TRIANGLE` | Roll between the value and B with a preference for the middle. |

### Part, Mode {#values-partmode}

Used by [Part: Mode](#proceduralpart-mode).

| Value | What it does |
|---|---|
| `ADD` | Places blocks, replacing whatever earlier parts put there. |
| `FILL` | Places blocks only where nothing is yet, like leaves around wood. |
| `CARVE` | Removes the blocks earlier parts put inside this part's shape. |

### Swap within a material, Pattern {#values-partpattern}

Used by [Swap within a material: Pattern](#materialrule-pattern), [Decoration: Pattern](#proceduraldecoration-pattern), [Part: Pattern](#proceduralpart-pattern).

| Value | What it does |
|---|---|
| `RANDOM` | Every block rolls on its own, for an even speckle. |
| `PATCHES` | Smooth noise decides, so blocks come in patches the size of the scale. |

### Blob, Section {#values-partsection}

Used by [Blob: Section](#partblob-section), [Stem: Section](#partstem-section).

| Value | What it does |
|---|---|
| `ROUND` | A circle. |
| `SQUARE` | A square, like a vanilla trunk. |
| `DIAMOND` | A diamond (a square turned 45 degrees). |
| `HEX` | A hexagon, like a basalt column. |

### Swap within a material, Face {#values-ruleface}

Used by [Swap within a material: Face](#materialrule-face), [Cluster: Face](#partcluster-face).

| Value | What it does |
|---|---|
| `ANY` | Any side open to the air. |
| `UP` | Open above. |
| `DOWN` | Open below. |
| `SIDE` | Open on a horizontal side. |

### Change the shape of an object, Mode {#values-warpmode}

Used by [Change the shape of an object: Mode](#proceduralwarp-mode).

| Value | What it does |
|---|---|
| `NOISE` | Moves whole rows and columns with a noise field. |
| `BEND` | Bows the object toward X with a quadratic profile. |
| `TWIST` | Turns successive layers about the vertical axis in degrees. |
| `SHEAR` | Slides each layer toward X in proportion to its height. |
| `TAPER` | Pulls the sides inward by a percentage of their radius at the top. |
| `INFLATE` | Pushes the sides outward, most at the middle of the rise. |
| `EXPLODE` | Moves horizontal slices apart vertically. |
| `COLLAPSE` | Drops each selected block onto the support below it, stopping at Pivot Y or after Amount blocks. |
| `FRACTURE` | Breaks the shape into chunks and pushes them away from the pivot. |
| `ATTRACT` | Pulls blocks toward the pivot within the given reach. |
| `REPEL` | Pushes blocks away from the pivot within the given reach. |
| `LATTICE` | Moves a local control point in X, Y and Z with a soft falloff. |
| `HOLLOW` | Leaves a shell as thick as the amount. |
| `INSET` | Removes exposed layers from all sides. |
| `BEVEL` | Cuts away exposed edges and corners. |
| `ERODE` | Wears away exposed blocks above the noise threshold. |
| `EXTRUDE` | Extends selected blocks upward or downward by the amount. |
| `MIRROR` | Fills the reflected half across the pivot on X. |
| `REPEAT` | Repeats selected blocks at intervals along X. |
| `SUBDIVIDE` | Opens seams between tiles in the horizontal plane. |

### Select blocks for a modifier, Region {#values-warpregion}

Used by [Select blocks for a modifier: Region](#warpmask-region).

| Value | What it does |
|---|---|
| `ALL` | Every block. |
| `SURFACE` | Blocks with a face open to air. |
| `EDGES` | Blocks exposed on at least two axes. |
| `CORNERS` | Blocks exposed on all three axes. |
| `TOP` | Blocks open to the sky or an empty space above. |
| `BOTTOM` | Blocks with space underneath. |
| `INTERIOR` | Blocks surrounded on all six sides. |
| `CONNECTED` | Only the face-connected piece touching the pivot. |
| `SPHERE` | Blocks inside the sphere around the pivot. |
