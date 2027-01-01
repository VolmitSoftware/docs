---
title: "Iris Studio: Procedural objects"
description: "Grow trees, rocks, mushrooms, ruins and houses that all look different, with a picture of what each setting changes"
published: true
date: 2027-01-01T00:00:00.000Z
tags: "iris, iris-studio, objects, procedural, trees, buildings"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A procedural object is a plan and not a finished model: which parts it has, how large they may get and which blocks they use. Iris makes several variants from it, so a single file gives you a forest of different trees. You change it on its tab **Design** and watch it grow beside the settings.

You don't need a finished idea to begin. Start from a template, change one number, look at the picture, and go on from there. The buttons and panels are explained on [Procedural object editor](/iris/studio/55-object-designer). This page is about what you can grow with it. [Wild builds](/iris/studio/56b-wild-builds) puts the parts together into a kraken, a sky island and homes in a tree.

## Grow your first tree

<div class="studio-demo">
<p><strong>A tree from a template</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-template-editor.webm" aria-label="Branching oak is chosen from the templates, gets a name, a longer trunk and other leaves" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the plus beside **Trees** in the tree on the left.
2. Type `Blossom oak` in **Name**.
3. Click **Start with** and choose **Branching oak**. The list has the other [templates](#the-templates), too. **Blank** starts with no parts.
4. Click **Create**. The tree opens on its tab **Design**. The preview shows variant 0, and the row of small pictures below it shows the others.
5. Click a small picture to look at that variant.
6. Click **1 Stem · wood** in the list of parts. That is the trunk. Click the pencil beside **Length**, type `16` under **Maximum value** and `12` under **Minimum value**, and click **Apply Length**. Every trunk is between 12 and 16 blocks long.
7. Open the **Materials** tab, click the block of **crown**, search for `cherry_leaves` and click **Use block**.

The tree is part of your project from step 4 on, but it doesn't stand anywhere yet. [Put it in a biome](#put-it-in-a-biome) does that.

## The templates

A new object can start from one of these. The list is in **Start with** when you make one. The plus beside **Trees** has the trees, and the plus beside **Objects** has everything else. **Plants and rocks** offers those that stand in nature. Each makes six variants.

| | | |
|---|---|---|
| ![Branching oak](https://media.volmitsoftware.com/iris-assets/studio/blocks/template-branching-oak.webp) **Branching oak** | ![Tall spruce](https://media.volmitsoftware.com/iris-assets/studio/blocks/template-tall-spruce.webp) **Tall spruce** | ![Willow](https://media.volmitsoftware.com/iris-assets/studio/blocks/template-willow.webp) **Willow** |
| ![Palm](https://media.volmitsoftware.com/iris-assets/studio/blocks/template-palm.webp) **Palm** | ![Mangrove](https://media.volmitsoftware.com/iris-assets/studio/blocks/template-mangrove.webp) **Mangrove** | ![Jungle giant](https://media.volmitsoftware.com/iris-assets/studio/blocks/template-jungle-giant.webp) **Jungle giant** |
| ![Bush](https://media.volmitsoftware.com/iris-assets/studio/blocks/template-bush.webp) **Bush** | ![Boulder](https://media.volmitsoftware.com/iris-assets/studio/blocks/template-boulder.webp) **Boulder** | ![Crystal fan](https://media.volmitsoftware.com/iris-assets/studio/blocks/template-crystal-fan.webp) **Crystal fan** |
| ![Stalactite](https://media.volmitsoftware.com/iris-assets/studio/blocks/template-stalactite.webp) **Stalactite** | ![Stone arch](https://media.volmitsoftware.com/iris-assets/studio/blocks/template-stone-arch.webp) **Stone arch** | ![Basalt spires](https://media.volmitsoftware.com/iris-assets/studio/blocks/template-basalt-spires.webp) **Basalt spires** |
| ![Giant mushroom](https://media.volmitsoftware.com/iris-assets/studio/blocks/template-giant-mushroom.webp) **Giant mushroom** | ![Giant hand](https://media.volmitsoftware.com/iris-assets/studio/blocks/template-giant-hand.webp) **Giant hand** | ![Cupped hand](https://media.volmitsoftware.com/iris-assets/studio/blocks/template-cupped-hand.webp) **Cupped hand** |
| ![Almost touching hands](https://media.volmitsoftware.com/iris-assets/studio/blocks/template-almost-touching-hands.webp) **Almost touching hands** | ![Umbrella tree](https://media.volmitsoftware.com/iris-assets/studio/blocks/template-umbrella-tree.webp) **Umbrella tree** | ![Balloon tree](https://media.volmitsoftware.com/iris-assets/studio/blocks/template-balloon-tree.webp) **Balloon tree** |

![A copper roof above a row of fitted windows](https://media.volmitsoftware.com/iris-assets/studio/blocks/template-fitted-gallery.webp)

Choose **Fitted gallery** to repeat windows along a wall. **Span** controls the half width, **Bay** the space per window and **Damp** the threshold for moss. In [the editor](/iris/studio/55-object-designer#find-what-made-a-block) you can inspect one of the copies.

Choose **Umbrella tree** for a flat crown with a wind bias. Change `size` to adjust the radius and the linked height together. Choose **Balloon tree** for a rounded crown on a swaying trunk. The trunk starts with a radius of 0.9 blocks so the wood stays connected along the curve. The `fullness` value ranges from 6 to 11 and controls **Inflate** on the leaves. Higher values can open gaps in the crown.

The building templates are **Cottage**, **Crooked house**, **Domed tower**, **Mushroom house**, **Pagoda**, **Stone tower**, **Ruined house**, [**Branching manor** and **Disassembling house**](/iris/studio/63b-generated-structures#grow-and-age-a-manor). The Overworld and Rolling hills projects also bring finished houses in the list **Building parts**. Click the three dots beside one and then **Duplicate** to get a copy you can change.

Start from **Crooked house** to [vary the lean, roof and furniture](/iris/studio/63b-generated-structures#vary-the-lean-roof-and-furniture). **Domed tower** has the same shortcuts under **Params** and starts with upright walls.

## Seeds and variants

Click **Variant gallery**, the grid beside **Sketch**, to choose among up to twelve pictures per page. If the object has at least two independent params, choose **Favorite** on two sketches. **Breed copy** starts a new file with independent values taken in turn from each parent. The copy keeps calculations that depend on earlier values. A third favorite replaces the oldest. Favorites belong to the open object.

**Check 100 seeds** on the tab **Variants** starts at the preview seed and checks sketch 0 at each consecutive seed. Select a flagged seed to inspect empty, clipped or disconnected shapes. The test follows shared block faces. Floating roofs and separate branches may be intentional. It uses approximate noise and cannot verify doors or player access. **Stop checks** keeps the results so far.

A variant is one finished object. When Iris places the object, it picks one of the variants for each spot, and the placement can turn it and flip it. The variants are always the same ones, on every server, because they all come from its seed: a number that decides everything that is left to chance.

<div class="studio-demo">
<p><strong>More variants, another seed and Mutate</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-variants-editor.webm" aria-label="A tree gets twelve variants, another seed is tried and kept, and Mutate changes its amounts" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the small pictures below the preview. The arrows beside **Sketch** show the next four.
2. Open the **Variants** tab and type `12` under **Variants**.
3. Type any number under **Preview seed**, such as `77`. All twelve change. Click **Use seed** to keep them, or **Reset preview** to go back.
4. Click **Trunk** under **Mutation locks**, so the trunk keeps its length.
5. Click **Mutate**. Every other amount in the object moves up or down by as much as 20%. Click it again for another try.
6. Press `Ctrl` + `Z` to undo a try you don't like.

| Name | What it does | Default | What changes |
|------|--------------|---------|--------------|
| **Variants** | How many different models Iris makes | 6, from 1 to 64 | More gives more variety in the world |
| **Seed** | The number all variants are made from. The dice beside it, **New seed**, writes a random one | 1337. A template has its own | Another number gives another set, with the same settings |
| **Preview seed** | A seed to try. The object keeps its own until you click **Use seed**. The plus tries the next number | the seed | Only the preview |
| **Mutation locks** | The amounts **Mutate** must leave alone | none | One button for each kind of amount the object has |
| **Mutate** | Changes all amounts that are not locked by up to 20% | | A relative of your object with other proportions |
| **Unlock all** | Clears the locks | | |

> Sizes, choices and themes are spread evenly over the variants. Twelve variants of a trunk of 4 to 12 blocks include short, middle and tall ones, and you will not get twelve short ones by bad luck.
{.is-info}

Below the buttons are the settings of the whole object.

| Name | What it does | Default | What changes |
|------|--------------|---------|--------------|
| **Joined** | Adds a block wherever two blocks would touch only at an edge or corner | off | Thin leaning shapes have no gaps. Every part can have its own answer |
| **Leaf decay** | Gives leaves the distance to the nearest wood that Minecraft needs | on | On, leaves fall when a player cuts the tree. Leaves more than 6 blocks from wood stay. Off, all leaves stay forever |
| **Waterlogged** | Fills every block that can hold water with it | off | Needed for coral, which dies when it is dry |
| **Sink** | Buries this share of the height | 0, from 0 to 1 | 0.15 sinks a boulder a little, so it seems to have lain there for a long time |
| **Root role** | The material whose lowest layer has to touch the ground | none | Set it to the wood of a tree, so it never hovers on a slope |
| **Canopy role** | The material that gives way to wood and buildings that are already there | none | Set it to the leaves, so a tree doesn't grow into a house |
| **Root extension** | How far roots may reach down to find ground | 4, from 0 to 16 | Raise it for steep land |

## Put it in a biome

<div class="studio-demo">
<p><strong>A forest of your own trees</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-place-editor.webm" aria-label="The tree is placed in a biome twice per chunk and the forest appears in the 3D world" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Place** above the preview.
2. Choose a biome, for example **Rolling hills**. **All** under **Variants** uses every variant. The number beside it, such as **#0**, uses only the variant you are looking at.
3. Type `1` under **Chance per chunk** and `2` under **Density per chunk**. That gives two trees in every chunk, a square of 16 by 16 blocks.
4. Look at the result on the piece of land, then click **Add placement**.
5. Click **3D world** in the tree. This biome has most of the first piece of land. Scroll to come closer.

Everything about the placement, from chance to steep ground and water, is on [Objects](/iris/studio/54-objects#place-an-object-in-a-biome). The tab **Uses** lists where the object is used. The end of the **Materials** tab says how many blocks of each kind the variant has. Click a block there to highlight it in the preview.

A procedural object can also go into a region, into the lists of a [structure](/iris/studio/63b-generated-structures#choose-what-stands-in-it), and into other objects as an **Object** part.

## How an object is built

A procedural object is a tree of parts. The first parts stand on the ground. A part you add to another one as a child grows from it: from the tip of a stem, from the palm of a hand, or from the top of anything else. That is all there is to a tree: a stem, branches on the stem, and a clump of leaves on each branch.

A part has one shape. These are the shapes in the **Add part** panel.

| Shape | What it makes | Good for |
|-------|---------------|----------|
| [**Stem**](#stem) | A line with a thickness | Trunks, branches, spikes, arches, vines |
| [**Blob**](#blob) | A rounded body | Clumps of leaves, mushroom caps, domes |
| [**Branches**](#branches) | Copies of a part along its parent | Branches, twigs, thorns |
| [**Cluster**](#cluster) | Copies of a part around a spot, in rows or over a surface | Crystals, columns, fence posts, shelf mushrooms |
| [**Colony**](#colony) | A trunk whose branches look for free space | Whole trees, roots, coral |
| [**Hand**](#hand) | A hand on an arm, in any pose | Giants in the hills, claws out of the ground, a hand that holds a tree |
| [**Field**](#field) | A body cut from noise | Boulders, cliffs, layered and hollow rock |
| [**Object**](#object) | Another procedural object, or a saved one | A camp on a boulder, a group of rocks |
| [**Box**](#box) | A square or round block, solid or hollow | Plinths, pyramids, rooms |
| [**Wall**](#wall) | A straight wall | Gates, ruins, town walls |
| [**Roof**](#roof) | A roof over its parent | Huts, shrines, towers |
| [**Steps**](#steps) | Stairs, straight or winding | The way up to anything |
| [**Building**](#building) | A whole house or tower | Villages |
| [**Blocks**](#blocks) | Single blocks where you want them | Signposts, benches, lamps |
| [**Drawing**](/iris/studio/63b-generated-structures#draw-a-building-block-by-block) | Layers that you draw from above | A keep that bends to one side, a tower that has fallen over |
| [**Alternatives**](#alternatives) | One of several parts, drawn for each variant | Objects that differ in more than size |
| **Group** | Nothing of its own. It holds other parts | Moving several parts together |
| **Shared setting** | A part that is saved as a file of its own | One part shared by many objects, see [Shared settings](/iris/studio/41-edit-settings#shared-settings) |

Later parts are placed over earlier ones. To change the order, drag a part [up or down in the list](/iris/studio/55-object-designer#move-parts-in-the-list), or choose **Move up** or **Move down** in its menu, the three dots.

### Settings every part has

You find them under **Part** at the end of the **Parts** tab. **Role** is at the top.

| Name | What it does | Default | What changes |
|------|--------------|---------|--------------|
| **Role** | Which material the part is made of | the parent's, or the first material | See [Blocks and materials](#blocks-and-materials) |
| **Offset** | Moves the part by **X** (east), **Y** (up) and **Z** (south) blocks | none | Its children move with it |
| **At** | Where on its parent it sits, from 0 at the foot to 1 at the tip | the tip or the top | 0.5 puts it halfway up |
| **Mode** | What happens where another part already is | `ADD` | `ADD` replaces the blocks, `FILL` only takes empty space, `CARVE` cuts a hole |
| **Density** | The share of its blocks that are placed | 1 | Lower thins it out, such as sparse leaves |
| **Pattern** | How the density is spread | `RANDOM` | `RANDOM` leaves out single blocks, `PATCHES` whole patches |
| **Scale** | The size of those patches in blocks | 3 | Higher makes larger holes. Only for `PATCHES` |
| **Falloff** | Thins the part toward its edge | 0 | 1 thins it evenly, 2 and more keep a dense middle |
| **Joined** | Closes gaps at edges and corners | as parent | For thin shapes that lean |
| **Chance** | The chance that the part grows at all, with everything on it | 1 | 0.5 leaves it out of half the variants |
| **Enabled** | Includes this part and its children | On |
| **Salt** | Changes this part's rolls independently | 0 |
| **When** | Grows it only when a condition holds | none | See [Params](#params) and [Themes](#themes) |
| **Turn** | Turns a box, wall, roof, steps, building or blocks clockwise | 0 | 90, 180 or 270. Its children don't turn with it |
| **Anchor** | A name for this spot | none | A structure leads its path to the spot named `entrance` |

| **Mode**: `ADD`, `FILL`, `CARVE` | **Density** 1, 0.5, 0.15 |
|---|---|
| ![An orange ball over the edge of a box three times: in front of it, only outside it, and as a hole](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-part-mode.webp) | ![A ball of leaves three times, with fewer and fewer blocks](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-part-density.webp) |

| **Pattern** `RANDOM`, `PATCHES` with **Scale** 3 and 7 | **Falloff** 0, 1, 3 |
|---|---|
| ![Half a ball of leaves as speckle, in small patches and in large patches](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-part-pattern.webp) | ![A ball of leaves that gets thinner toward its edge](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-part-falloff.webp) |

| **At** 0, 0.5, 1 | **Joined** off, on |
|---|---|
| ![Leaves at the foot, the middle and the tip of a trunk](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-part-at.webp) | ![A leaning trunk whose blocks touch at the corners, and one without gaps](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-part-joined.webp) |

![Five trunks in a row, some with a crown of leaves and some without](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-part-chance.webp)

Five trunks with a crown that has a **Chance** of 0.5.

### Numbers

Behind almost every number is a pencil. It opens the other ways to write it: a range that is drawn again for every copy, a curve, or a param that several numbers share. How the panel works is on [Procedural object editor](/iris/studio/55-object-designer#numbers-ranges-and-curves).

Angles are in degrees. For directions, 0 is south, 90 east, 180 north and 270 west. For **Pitch**, 90 is straight up, 0 level and -90 straight down. The front of an object looks south, and the placement turns the whole object.

## Stem

A line of blocks that grows from its spot. It is the part you will use most.

| Name | What it does | Default | What changes |
|------|--------------|---------|--------------|
| **Length** | Length in blocks | 8 (a stem you add has 5) | Up to 256 |
| **Length scale** | The length as a share of the parent stem | 0, which means off | 0.5 makes every branch half as long as what it grows from |
| **Radius** | Thickness at the foot | 0.5, one block wide | 1 is about 3 blocks wide |
| **Taper** | Multiplies the radius along the stem | 1 | With keyframes from 1 to 0 it ends in a point |
| **Section** | The outline when cut across | `ROUND` | `SQUARE`, `DIAMOND` or `HEX` |
| **Pitch** | Which way it grows, up or down | the parent's direction, up for a first part | 90 is up, 0 level, -90 down |
| **Azimuth** | The compass direction it grows in when **Pitch** is set | the parent's direction | |
| **Facing** | The direction it leans and bends toward | away from the middle, or random | |
| **Lean** | Degrees it leans over by its tip | 0 | A slight curve to one side |
| **Lean curve** | How the lean builds up from foot to tip | even | |
| **Bend** | Degrees it turns by its tip | 0 | 90 ends level, 180 comes down again as an arch |
| **Bend curve** | How the bend builds up from foot to tip | even | |
| **Droop** | How far it sags, as a share of its length | 0 | 0.2 lowers the tip by a fifth of the length |
| **Sway** | Blocks it wanders sideways by chance | 0 | Every variant wanders another way |
| **Wave** | Blocks it swings from side to side | 0 | A regular S shape |
| **Wave periods** | How many times it swings | 1 | |
| **Helix radius** | Winds it like a corkscrew this wide | 0, which means off | Keyframes make it wide at the foot and narrow at the tip |
| **Helix turns** | How often it goes round | 1 | |
| **Roughness** | How uneven the surface is | 0, from 0 to 1 | Needs a radius of 2 or more to be seen |
| **Jitter** | The share of surface blocks that are knocked off | 0, from 0 to 1 | |

| **Length** 4, 8, 14 | **Radius** 0.5, 1, 2.5 |
|---|---|
| ![Three trunks of different length](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-stem-length.webp) | ![Three trunks of different thickness](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-stem-radius.webp) |

| **Taper** 1, from 1 to 0, wide foot | **Section** `ROUND`, `SQUARE`, `DIAMOND`, `HEX` |
|---|---|
| ![A cylinder, a spike, and a trunk with a wide foot](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-stem-taper.webp) | ![Four short columns with different outlines](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-stem-section.webp) |

| **Pitch** 90, 45, 0 | **Lean** 0, 25, 60 |
|---|---|
| ![A stem that stands, one at an angle and one that lies](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-stem-pitch.webp) | ![Three stems that lean more and more](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-stem-lean.webp) |

| **Bend** 0, 90, 180 | **Droop** 0, 0.2, 0.5 |
|---|---|
| ![A straight stem, a quarter circle and an arch](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-stem-bend.webp) | ![Three branches that sag more and more](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-stem-droop.webp) |

| **Sway** 0, 2, 5 | **Wave** 0, then 2 with 1 and with 3 **Wave periods** |
|---|---|
| ![A straight stem and two that wander](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-stem-sway.webp) | ![A straight stem, one swing and three swings](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-stem-wave.webp) |

| **Helix radius** 2.5 with 1 and with 3 **Helix turns**, then from 4 to 0 | **Roughness** 0, 0.5, 1 |
|---|---|
| ![Two corkscrews of the same width, and one that starts wide and ends in the middle](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-stem-helix.webp) | ![Three thick rock columns with an uneven surface](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-stem-roughness.webp) |

![Three thick rock columns, the last with many blocks missing](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-stem-jitter.webp)

**Jitter** 0, 0.3 and 0.8.

## Blob

A rounded body with its spot in the middle.

| Name | What it does | Default | What changes |
|------|--------------|---------|--------------|
| **Radius** | How far it reaches sideways | 2 | Up to 96 |
| **Height** | Blocks above the middle | as radius | Lower is flatter, higher is an egg |
| **Depth** | Blocks below the middle | as height | 0 cuts it off flat, for a dome |
| **Stretch x** | Stretches it east to west | 1 | 0.1 makes a thin fan, 2 doubles it |
| **Stretch z** | Stretches it north to south | 1 | |
| **Profile** | Its width from bottom (0) to top (1) | ellipsoid, a ball | Keyframes make cones, cylinders and your own outlines |
| **Section** | The outline seen from above | `ROUND` | `SQUARE`, `DIAMOND` or `HEX` |
| **Shell** | Hollows it out and leaves a wall this thick | 0, solid | 1 for a mushroom cap |
| **Open** | Leaves out the floor of the shell | off | Needs **Shell** |
| **Roughness** | How lumpy the surface is | 0, from 0 to 1 | |
| **Jitter** | The share of surface blocks that are knocked off | 0, from 0 to 1 | |

| **Radius** 2, 4, 6 | **Height** 1.5, as radius, 7 |
|---|---|
| ![Three balls of rock](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-blob-radius.webp) | ![A flat, a round and a tall body](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-blob-height.webp) |

| **Depth** 0, 2, as height | **Stretch x** and **Stretch z**: 1, x 0.3, z 0.3, both 1.6 |
|---|---|
| ![A dome, a body with a flat underside and a ball](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-blob-depth.webp) | ![A ball, two thin discs that stand at right angles, and a wide body](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-blob-stretch.webp) |

| **Profile** unset, 1 to 0, 1 to 1, your own | **Section** `ROUND`, `SQUARE`, `DIAMOND`, `HEX` |
|---|---|
| ![A ball, a cone, a cylinder and a shape that is widest near the top](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-blob-profile.webp) | ![Four flat columns with different outlines](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-blob-section.webp) |

| **Shell** 0, 1, 3, and 1 with **Open**, cut open from the side | **Roughness** 0, 0.5, 1 |
|---|---|
| ![Four red caps cut open: solid, with a thin wall, with a thick wall, and with a thin wall but no floor](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-blob-shell.webp) | ![Three boulders, the last one lumpy](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-blob-roughness.webp) |

## Branches

Grows copies of a part along its parent, so it needs a stem to grow from. The part that is copied appears below it in the list as **Copy**. Select that to change how each branch looks, and give it children for leaves.

| Name | What it does | Default | What changes |
|------|--------------|---------|--------------|
| **Count** | How many copies grow | 4 | Up to 256 |
| **Chance** | Rolls for every block along the parent instead of using **Count** | none | A curve puts more branches in one place |
| **Along** | The stretch of the parent they grow from, **From** and **To** | 0 to 1 (branches you add have 0.45 to 1) | 1 to 1 grows them all at the tip |
| **Azimuth** | Which way they point | `RANDOM` (branches you add have `GOLDEN`) | See the pictures |
| **Azimuth offset** | Turns all of them further around | 0 | |
| **Whorl** | How many make one ring | 4 | Only for `WHORL` |
| **Fan** | Degrees between two copies | 40 | Only for `FAN` |
| **Pitch** | The angle they grow at | 0, level (branches you add have 25) | Higher points up, below 0 hangs down |
| **Relative** | Measures the directions from the parent instead of the compass | off | On for twigs and forks on a leaning branch |
| **Depth** | How many times branching repeats | 1, up to 6 | 2 grows branches on the branches. The number of blocks grows fast |

| **Count** 4, 8, 18 | **Along** 0 to 1, 0.6 to 1, 1 to 1 |
|---|---|
| ![Three bare trees with more and more branches](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-branches-count.webp) | ![Branches over the whole trunk, on its upper part and at the tip](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-branches-along.webp) |

| **Azimuth** `RANDOM`, `GOLDEN`, `ALTERNATE` | **Azimuth** `WHORL`, `EVEN`, `FAN` |
|---|---|
| ![Branches in any direction, in a spiral, and left and right in turn](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-branches-azimuth.webp) | ![Branches in rings, spread evenly, and spread like a hand](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-branches-azimuth-2.webp) |

| **Pitch** -35, 0, 50 | **Depth** 1, 2, 3 |
|---|---|
| ![Hanging, level and rising branches](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-branches-pitch.webp) | ![Branches, branches with twigs, and a dense network](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-branches-depth.webp) |

![Three trees: branches of one length, long ones below, and long ones above](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-branches-curve.webp)

The **Length** of the copied stem as 4, as keyframes from 6 to 1, and from 1 to 6. In a part that is copied by branches, a curve runs along the parent. That is how a spruce gets long branches below and short ones above.

## Cluster

With **Layout** set to `BAYS`, the cluster fits a row of copies into twice the **Radius**. **Margin** reserves space at each end and defaults to 0. **Spacing** gives the minimum width of each bay and defaults to one block here. The copies face the same way. This layout calculates the count. With a radius of 10, margin of 1 and spacing of 6, three copies fit.

Places copies of a part around a spot.

| Name | What it does | Default | What changes |
|------|--------------|---------|--------------|
| **Count** | How many copies | 5 (a cluster you add has 4) | Up to 256 |
| **Radius** | How far from the middle they stand | 2 (a cluster you add has 3) | |
| **Layout** | How they are arranged | `RANDOM` | See the pictures |
| **Facing** | The direction of a `LINE`, of the first copy of a `RING`, or of the rows of a `GRID` | random | |
| **Rows** | How many rows a `GRID` has | as many as columns | |
| **Spacing** | Blocks between the copies of a `GRID`, or the least distance for `SURFACE` | fills the radius | |
| **On** | The material a `SURFACE` cluster covers | everything placed so far | |
| **Face** | Which sides of it: `ANY`, `UP`, `DOWN` or `SIDE` | `ANY` | |
| **Tilt** | Degrees each copy tilts away from the middle | 0 | 25 to 50 opens a fan of crystals |

| **Layout** `RANDOM`, `RING`, `LINE` | **Layout** `GOLDEN`, `GRID` |
|---|---|
| ![Nine pegs on a plate: scattered, in a circle and in a row](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-cluster-layout.webp) | ![Nine pegs spread evenly over a circle, and in rows](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-cluster-layout-2.webp) |

| **Count** 4, 9, 24 | **Radius** 2, 4, 6 |
|---|---|
| ![More and more pegs on a plate](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-cluster-count.webp) | ![Rings of pegs that get wider](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-cluster-radius.webp) |

| **Tilt** 0, 25, 55 | **Layout** `SURFACE` with **Face** `UP`, `SIDE`, `ANY` |
|---|---|
| ![A ring of crystals that opens like a flower](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-cluster-tilt.webp) | ![Red pegs on the top of a wooden block, on its sides, and all over it](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-cluster-surface.webp) |

![Nine pegs in a grid with wider and wider gaps](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-cluster-spacing.webp)

A `GRID` with a **Spacing** of 2, 4 and 6.

## Colony

**Avoidance** steers branches away from earlier parts of the same object. **Sunlight** favors open sky above the crown targets. Both range from 0 to 1 and start at 0. A wall must come before the colony to influence its branches. Leave extra space for thick branches and leaves.

<div class="studio-demo">
<p><strong>Draw the outline of a crown</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/crown-profile-editor.webm" width="1280" height="800" aria-label="Drawing one side of a crown changes the radius of the tree at each height." autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Select the colony part. Draw from the base to the tip on either side of **Crown profile**. The center line is the axis. The other two guides mark the chosen radius. Release to grow the tree. A stroke replaces the sampled heights it covers. **Use crown shape** removes the custom curve.

**Bias** steers new branches. Start with X 0.25 for growth toward the east or Y 0.2 for growth toward light above the crown. **Avoid** places a center relative to the tree base. **Clearance** sets the radius that targets and new branch points avoid. Trunks and leaf clumps can still cross it.

A trunk that splits into branches, which search for free space inside a crown. No two variants look alike, and it is the quickest way to a natural tree: one colony with a blob of leaves on its branch tips. The part that grows at the tips is its **Limb tips** child.

| Name | What it does | Default | What changes |
|------|--------------|---------|--------------|
| **Radius** | How far the crown reaches | 6, up to 96 | |
| **Height** | How tall the crown is | 8, up to 256 | The trunk comes on top of this |
| **Crown** | The form of the crown | `ROUND` | See the pictures |
| **Profile** | Your own form, from the near end (0) to the far end (1) | the form of the crown | Used instead of **Crown** |
| **Hollow** | How much of the middle stays bare | 0, from 0 to 1 | High values give long bare branches with leaves only outside |
| **Flatten** | Squeezes the crown into a fan | 0, from 0 to 1 | 0.9 is a sea fan |
| **Sweep** | Blocks the crown sits off to one side | 0 | A tree bent by the wind |
| **Trunk** | Blocks of trunk below the crown | 4 | |
| **Trunk radius** | Thickness of the trunk at its foot | 0.5, one block | |
| **Taper** | How thick branches stay when they split | 2, from 1 to 8 | Low values thin out fast, 4 and more keep heavy limbs |
| **Points** | How many spots the branches grow toward | 80, up to 2000 | More gives more and finer branches |
| **Spacing** | How close a branch gets to a spot before it is done with it | 2 | Higher leaves wider gaps |
| **Reach** | How far away a branch notices a spot | any distance | Lower makes branches wander |
| **Droop** | How strongly branches hang | 0, from -2 to 2 | 1 pulls them down like a willow, below 0 turns them up |
| **Gnarl** | How crooked the wood is | 0.15, from 0 to 1 | |
| **Pitch** | The direction it grows in | up | -90 makes roots |
| **Azimuth** | The compass direction when **Pitch** is set | its facing | |
| **Facing** | The direction of **Sweep**, and the one a fan lies along | random | |

| **Crown** `ROUND`, `DOME`, `CONE`, `VASE` | **Crown** `COLUMN`, `UMBRELLA`, `TIERS` |
|---|---|
| ![Four trees with a round, a domed, a pointed and a vase-shaped crown](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-colony-crown.webp) | ![Three trees whose crown is a cylinder, an umbrella and a stack of layers](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-colony-crown-2.webp) |

| **Radius** 4, 6, 9 | **Height** 5, 9, 15 |
|---|---|
| ![Three trees that get wider](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-colony-radius.webp) | ![Three trees that get taller](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-colony-height.webp) |

| **Trunk** 1, 5, 11 | **Trunk radius** 0.5, 1.2, 2.2 |
|---|---|
| ![A bush, a tree and a tree with a long trunk](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-colony-trunk.webp) | ![Three bare trees with a thicker and thicker trunk](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-colony-trunkradius.webp) |

| **Points** 15, 80, 350 | **Flatten** 0, 0.5, 0.9, seen at an angle |
|---|---|
| ![Three bare trees with few, some and very many twigs](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-colony-points.webp) | ![A round crown, a flatter one and a fan](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-colony-flatten.webp) |

| **Hollow** 0, 0.5, 0.9 | **Taper** 1, 2, 6 |
|---|---|
| ![Three bare trees whose crown is full, has few branches in the middle, and has none there](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-colony-hollow.webp) | ![Three trees with the same trunk, and with thin, middle and heavy limbs](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-colony-taper.webp) |

| **Spacing** 1, 2, 4 | **Reach** any distance, 6, 3 |
|---|---|
| ![Three bare trees with dense, open and very open twigs](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-colony-spacing.webp) | ![A full crown, an open one, and a few branches that wander](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-colony-reach.webp) |

| **Sweep** 0, 4, 9 | **Droop** -1, 0, 1.2 |
|---|---|
| ![Three trees that lean further to one side](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-colony-sweep.webp) | ![Branches that rise, spread and hang](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-colony-droop.webp) |

![A straight trunk, a slightly crooked one and a very crooked one](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-colony-gnarl.webp)

**Gnarl** 0, 0.3 and 1.

Roots, leaf decay, and trees that grow from the player's saplings are on [Procedural trees](/iris/17b-procedural-trees).

## Hand

A hand on an arm. The pose sets all of its angles, and every setting you change replaces one of them. [Make Hands and Arms](/iris/procedural/10-hands-and-arms) builds four of them step by step.

The picture at the top opens the list of poses. Each is drawn with the settings of your hand, so you see what it will look like before you pick it.

| `OPEN`, `REACHING`, `GRASPING`, `FIST` | `POINTING`, `CLAW`, `BECKONING`, `LIMP` |
|---|---|
| ![A raised hand, one that reaches out, one that closes and a fist](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-pose.webp) | ![A pointing hand, a claw, a beckoning hand and one that hangs from its wrist](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-pose-2.webp) |

| `CRAWLING`, `DIGGING`, `BURIED`, `WAVING` | `WARDING`, `CUPPED`, `HOLDING`, `AWAKENING` |
|---|---|
| ![A hand on its fingertips, one that pulls itself up, fingers in the ground and a tilted hand](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-pose-3.webp) | ![A palm held out, a hollow palm, a hand with raised fingers and a limp hand with one finger half raised](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-pose-4.webp) |

![Two flat hands against each other, and two arms whose first fingers almost touch](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-pose-5.webp)

`PRAYING` and `CREATING` are pairs.

| Name | What it does | Default | What changes |
|------|--------------|---------|--------------|
| **Into** and **Blend** | A second pose, and how far the hand is on the way to it | none | `0` to `0.7` in one object gives a row of hands that close more and more |
| **Side** | `LEFT`, `RIGHT` or `EITHER` | `EITHER` | |
| **Size** | Blocks from the wrist to the longest fingertip | 12, from 2 to 128 | The arm and the fingers grow with it |
| **Facing** | The direction the palm looks to | away from the middle, or random | |
| **Fingers** | Fingers beside the thumb | 4, up to 8 | |
| **Length**, **Thickness** | Length of the fingers, and thickness of fingers and arm | 1 | 2 is twice the usual |
| **Bend** | How far the fingers tip forward at the knuckles, in degrees | from the pose | 90 points them straight out of the palm |
| **Curl** | How far the fingers roll in | from the pose | 0 is straight, 1 is a fist |
| **Spread** | Degrees between one finger and the next | from the pose | |
| **Claws** | Length of the nails | from the pose | 0 leaves them out, 1 makes long claws |
| **Missing**, **Broken** | The chance that a finger is not there, or ends in a stump | 0 | |
| **Palm** | **Width**, **Length** and **Thickness** of the palm, and **Web**, how far up skin joins the fingers | 1, and 0.1 for **Web** | |
| **Cup** | How hollow the palm is | from the pose | Above 0.25 its edge rises, so that it can hold water |
| **Wrist** | Degrees the hand bends at the wrist | from the pose | 90 lets it hang, below 0 bends it back |
| **Tilt**, **Twist** | Degrees the hand bends sideways, and turns around the arm | from the pose | 180 of **Twist** shows its back |
| **Arm** | **Length** in hands, **Thickness**, how many **Elbows**, and how far the sinews wind around it | 1.5 long, 1 elbow | |
| **Elbow**, **Lean** | Degrees the arm bends at the elbow, and leans from its foot | from the pose | |
| **Buried** | How much of the arm is under the ground | from the pose | 1 leaves the hand, 2 only the fingers |
| **Flesh** | From bare bones to a full arm | 0.5, from 0 to 1 | |
| **Joints** | How far knuckles and elbows stand out | 1, from 0 to 2 | |
| **Sinews** | How thick the sinews on the arm and the back of the hand are | 0.5, from 0 to 2 | |
| **Gnarl** | How crooked it is | 0.3, from 0 to 1 | 0 keeps every joint as the pose has it |
| **Roughness** | Furrows in the surface | 0.4, from 0 to 1 | |
| **Pair** and **Other pose** | A second hand: `PALMS`, `EDGES`, `TIPS` or `CROSSED`, and its own pose | from the pose | |
| **Gap** | Empty blocks between the two hands | 0, more for `TIPS` | |
| **Apart** | How far apart the two arms stand, in hands | what fits | The elbows bend until the hands meet |
| **Arm role**, **Palm role**, **Finger role**, **Joint role**, **Sinew role**, **Nail role** | Another material for one piece of the hand | the material of the part | Decorations and clusters can ask for these pieces, too |
| **Pool role**, **Fall role** | What fills a hollow palm, and what runs over its edge down to the ground | none | For water, `water` and `water[level=8]` |

The buttons **Thumb**, **Finger 1**, **Finger 2** and so on stand below the settings of the fingers. Each opens settings for that finger alone, and the bin beside them takes them away again. Finger 1 is the one beside the thumb.

The panel of **Add child** has two places on a hand: **Child** grows out of the palm, and **Fingertips** puts the new part on the tip of every finger.

| **Blend** 0, 0.35, 0.7, 1 from `OPEN` into `FIST` | **Size** 8, 16, 30 |
|---|---|
| ![A hand that closes in four steps](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-blend.webp) | ![A small, a middle and a large hand](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-size.webp) |

| **Fingers** 2, 4, 6 | **Length** 0.6, 1, 1.6 |
|---|---|
| ![Hands with two, four and six fingers beside the thumb](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-fingers.webp) | ![Hands with short, usual and long fingers](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-length.webp) |

| **Thickness** 0.7, 1, 1.5 | **Spread** 0, 10, 22 |
|---|---|
| ![A thin, a usual and a thick arm](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-thickness.webp) | ![Fingers side by side, apart and wide apart](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-spread.webp) |

| **Bend** 0, 40, 85, from the side | **Curl** 0, 0.4, 1 |
|---|---|
| ![Fingers that tip forward more and more](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-bend.webp) | ![Fingers that roll in more and more](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-curl.webp) |

| **Claws** 0, 0.5, 1.5 | A whole hand, **Broken** 0.6, **Missing** 0.6 |
|---|---|
| ![A claw without nails, with short and with long ones](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-claws.webp) | ![A whole hand, one with stumps and one with few fingers](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-broken.webp) |

| **Wrist** -60, 0, 80 | **Twist** 0, 90, 180 |
|---|---|
| ![A hand bent back, a straight one and one that hangs](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-wrist.webp) | ![A palm, the edge of a hand and its back](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-twist.webp) |

| **Elbow** 0, 45, 100 | **Elbows** 1 and 3 on a long arm |
|---|---|
| ![A straight arm, a bent one and one bent over](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-elbow.webp) | ![An arm with one bend and one that curves](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-elbows.webp) |

| **Buried** 0, 0.6, 1.5 | **Flesh** 0, 0.5, 1 |
|---|---|
| ![A claw on an arm, on half an arm and only its fingers](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-buried.webp) | ![A bony arm, a usual one and a full one](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-flesh.webp) |

| **Joints** 0, 1, 2 | **Sinews** 0, 0.5, 1.6, from behind |
|---|---|
| ![Straight fingers, usual ones and ones with thick knuckles](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-joints.webp) | ![The back of a hand without sinews, with thin and with thick ones](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-sinews.webp) |

| **Gnarl** 0, 0.3, 1 | **Roughness** 0, 0.4, 1 |
|---|---|
| ![A straight hand, a natural one and a crooked one](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-gnarl.webp) | ![A smooth arm, a furrowed one and a very furrowed one](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-roughness.webp) |

| **Web** 0, 0.5, 1 | **Cup** 0, 0.6, 1 with a **Pool role** and a **Fall role** |
|---|---|
| ![Hands with no, half and full webs between the fingers](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-web.webp) | ![A flat palm and two hollow ones with water that runs over](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-cup.webp) |

![Two palms against each other, two cupped hands side by side and two crossed arms](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-hand-pair.webp)

**Pair** `PALMS`, `EDGES` and `CROSSED`.

## Field

A solid body that noise has worn down. Noise is a smooth random pattern, see [Concepts](/iris/studio/01-concepts#noise). It is the part for natural rock, and nothing it leaves hangs in the air.

| Name | What it does | Default | What changes |
|------|--------------|---------|--------------|
| **Radius** | How far it reaches from its middle | 6, up to 96 | |
| **Height** | How tall it is | 8 | Below 0 it hangs down, for a cave ceiling |
| **Profile** | Its width from the foot (0) to the top (1) | a boulder | Wide at the top makes a rock mushroom |
| **Stretch** | How many times longer than wide it is | 1, up to 8 | A ridge or a wall of rock |
| **Facing** | The direction it is stretched and leans in | random | |
| **Lean** | Blocks its top sits off to one side | 0 | |
| **Erosion** | How ragged it is | 0.4, from 0 to 1 | 0 is smooth, 1 has gullies and overhangs |
| **Scale** | How far apart bumps and gullies are | 5 | Low is crumbly, high is lumpy |
| **Ledges** | How far hard layers stick out | 0, from 0 to 1 | |
| **Layer** | How thick each layer is | 2 to 3 | Needs **Ledges** |
| **Dip** | How steeply the layers tilt | 0, up to 80 degrees | Needs **Ledges** |
| **Holes** | How much of the surface has round pockets | 0, from 0 to 1 | 1 is a honeycomb |
| **Hole size** | How wide each pocket is | 3 | Needs **Holes** |
| **Shell** | Hollows it out and leaves a wall this thick | 0, solid | |
| **Terraces** | Cuts the slopes into steps this high | 0, smooth | |
| **Facets** | How many flat faces it has | 0, up to 24 | For crystals and angular rocks. 0 leaves it round |
| **Cracks** | How many cracks split it | 0, up to 12 | A piece behind a crack may sink a little |
| **Undercut** | How far its foot is cut back | 0, from 0 to 1 | It then overhangs all around |

| Size: 3 by 5, 6 by 8, 6 by 18 | **Profile** unset, 1 to 0.1, narrow with a wide top |
|---|---|
| ![A small, a middle and a tall rock](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-field-size.webp) | ![A boulder, a cone and a rock mushroom](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-field-profile.webp) |

| **Erosion** 0, 0.4, 1 | **Scale** 2, 5, 12 |
|---|---|
| ![A smooth rock, a worn one and a ragged one](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-field-erosion.webp) | ![A rock with small, middle and large bumps](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-field-scale.webp) |

| **Ledges** 0, 0.5, 1 | **Layer** 1, 2 to 3, 5 |
|---|---|
| ![A rock whose hard layers stick out more and more](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-field-ledges.webp) | ![A rock with thin, middle and thick layers](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-field-layer.webp) |

| **Dip** 0, 20, 50 | **Holes** 0, 0.4, 1, on a wall of rock |
|---|---|
| ![A rock with level, tilted and steep layers](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-field-dip.webp) | ![A smooth wall of rock, one with some pockets and one full of them](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-field-holes.webp) |

| **Hole size** 2, 4, 6 | **Shell** 0 and 2, cut open |
|---|---|
| ![A wall of rock with small, middle and large pockets](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-field-holesize.webp) | ![A solid rock and a hollow one, cut open](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-field-shell.webp) |

| **Terraces** 0, 2, 4 | **Facets** 0, 6, 14 |
|---|---|
| ![A smooth cone and two with steps](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-field-terraces.webp) | ![A round rock, a rough-cut one and one with many faces](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-field-facets.webp) |

| **Cracks** 0, 2, 6 | **Undercut** 0, 0.5, 1 |
|---|---|
| ![A whole rock, one with two cracks and one that has broken apart](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-field-cracks.webp) | ![A round rock whose foot gets narrower and narrower](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-field-undercut.webp) |

| **Stretch** 1, 2, 4 | **Lean** 0, 4, 10 |
|---|---|
| ![A round rock and two that get longer](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-field-stretch.webp) | ![A rock that leans further and further](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-field-lean.webp) |

## Object

If you pick a procedural object, you can set a different value for each of its params under **Instance inputs**, for this copy alone. See [Link to another object](/iris/studio/55-object-designer#link-to-another-object).

Puts another object of your pack into this one, a procedural or a saved one. It keeps its own blocks. In a cluster it makes groups: three boulders in a ring, or tents around a fire.

| Name | What it does | Default | What changes |
|------|--------------|---------|--------------|
| **Place** | The objects to choose from | the one you picked | With several, each copy draws one |
| **Facing** | The direction its front looks, in quarter turns | away from the middle, or as drawn | |
| **Mirror** | Whether it may be flipped left to right | `NONE` | `RANDOM` flips half of the copies |

## Box

A square or round body with straight sides. What you add to it as a child stands on top.

| Name | What it does | Default | What changes |
|------|--------------|---------|--------------|
| **Width** | Blocks from side to side | 5, up to 64 | |
| **Height** | Blocks from bottom to top | 4, up to 64 | |
| **Depth** | Blocks from front to back | 5, up to 64 | |
| **Round** | Round instead of square | off | |
| **Taper** | Blocks each side leans in for every block up | 0 | 0.25 is a sturdy plinth, 1 a pyramid |
| **Walls** | Makes it hollow, with walls this thick | none, solid | |
| **Floor** | Whether a hollow box has a floor, made of the role `floor` | on | |
| **Lid** | Closes a hollow box at the top | off | |
| **Form** | What its blocks are cut to | `FULL` | `SLAB`, `FENCE`, `WALL` and others |

| Width, height, depth: 5, 4, 5, then 9, 4, 5, then 5, 10, 5 | **Round** off, on |
|---|---|
| ![A small, a wide and a tall box](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-box-size.webp) | ![A square and a round box](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-box-round.webp) |

| **Taper** 0, 0.25, 1 | Solid, **Walls** 1, with **Lid**, **Walls** 2 without **Floor** |
|---|---|
| ![A box, a plinth and a pyramid](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-box-taper.webp) | ![A solid box, an open one, a closed one and one with thick walls](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-box-walls.webp) |

## Wall

A straight wall that runs from side to side.

| Name | What it does | Default | What changes |
|------|--------------|---------|--------------|
| **Length** | Blocks from end to end | 9, up to 64 | |
| **Height** | Blocks from bottom to top, without battlements | 4, up to 64 | |
| **Thickness** | Blocks from front to back | 1 | 3 or more leaves a walk behind battlements |
| **Openings** | Gates and windows | none | Each has **Count** (1), **Width** (1), **Height** (2), **Sill** (1 block of wall below it, 0 for a doorway), **Shape** (`SQUARE`, `ARCHED`, `POINTED` or `ROUND`) and **Filled** with the role `window` |
| **Battlements** | Puts battlements on top | off | |
| **Coping** | Covers the top with a ledge of the role `trim` | off | |
| **Pillars** | Blocks from one pillar in front of the wall to the next | none | |
| **Sloped** | Lets the pillars slope back to the wall | off | |
| **Broken** | How much of the top has crumbled | 0, from 0 to 1 | |

| Plain, **Coping**, **Battlements** | **Pillars** none, 5, 5 with **Sloped** |
|---|---|
| ![A wall with a plain top, with a ledge and with battlements](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-wall-top.webp) | ![A plain wall, one with pillars and one with sloping pillars](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-wall-pillars.webp) |

| **Openings**: an arched gate, three slits, two windows of 3 by 3 | **Broken** 0, 0.4, 1 |
|---|---|
| ![A wall with a gate, one with narrow slits and one with large windows](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-wall-openings.webp) | ![A whole wall, a damaged one and a ruin](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-wall-broken.webp) |

## Roof

Covers the part you add it to, for example a box. Its edges use the role `trim` and the walls under its ends the role `gable`.

| Name | What it does | Default | What changes |
|------|--------------|---------|--------------|
| **Width**, **Depth** | Its size | that of its parent | Set them for a roof that stands alone |
| **Shape** | The kind of roof | `GABLE` | See the pictures |
| **Round** | For a round plan | off | Only for `CONE`, `DOME` and `FLAT` |
| **Ridge** | Which way the ridge runs | `LONG`, along the longer walls | `SIDEWAYS` or `FRONT_TO_BACK` |
| **Pitch** | Blocks it rises for every block inward | 1, from 0.25 to 4 | 0.5 is shallow, 2 a spire |
| **Overhang** | Blocks it reaches past the walls | 1, up to 3 | |
| **Flare** | Width of a flatter strip along the edge | 0 | The eaves swing outward |
| **Parapet** | Height of the edge of a `FLAT` roof | 1, up to 9 | 0 leaves it out |
| **Battlements** | Battlements on that edge | off | |

| **Shape** `GABLE`, `HIP`, `GAMBREL`, `SHED` | **Shape** `FLAT`, `CONE`, `DOME` |
|---|---|
| ![Four boxes with different sloped roofs](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-roof-shape.webp) | ![A flat roof, a pointed one and a dome](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-roof-shape-2.webp) |

| **Pitch** 0.5, 1, 2 | **Overhang** 0, 1, 3 |
|---|---|
| ![A shallow, a normal and a steep roof](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-roof-pitch.webp) | ![A roof that reaches further and further past the walls](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-roof-overhang.webp) |

| **Ridge** `LONG`, `SIDEWAYS`, `FRONT_TO_BACK` | **Flare** 0, 3 |
|---|---|
| ![Three roofs whose ridge runs along the long side, sideways and to the back](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-roof-ridge.webp) | ![A steep roof, and one whose edge swings outward](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-roof-flare.webp) |

![A flat roof without an edge, with a high edge and with battlements](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-roof-parapet.webp)

A `FLAT` roof with a **Parapet** of 0, of 2, and of 1 with **Battlements**.

## Steps

| Name | What it does | Default | What changes |
|------|--------------|---------|--------------|
| **Shape** | Straight or winding | `STRAIGHT` | `SPIRAL` turns around a post |
| **Height** | Blocks they climb | 5, up to 64 | |
| **Width** | Blocks across. For `SPIRAL`, from the post to the outside | 2 | |
| **Solid** | Fills the space below straight steps | on | |
| **Railing** | Railings on both sides of straight steps, of the role `fence` | off | |

![Solid steps, steps without a base, steps with railings, and a spiral](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-steps.webp)

As they come, with **Solid** off, with **Railing** on, and as `SPIRAL`.

## Blocks

Single blocks around the spot, for things no shape makes. You see each entry from its front, which looks south.

| Name | What it does | Default |
|------|--------------|---------|
| **Right**, **Up**, **Out** | Its position. **Out** is toward the front, and numbers below 0 go left, down and back | 0 |
| **Fixture** | A block of its own, with loot, a spawner, a marker or the text of a sign | none |
| **Role** | The material it is cut from when it has no fixture | the part's role |
| **Form** | What it is cut to: `STAIRS`, `SLAB`, `FENCE`, `DOOR` and others | `FULL` |
| **Turn** | Degrees it is turned clockwise | 0 |
| **Upper** | Puts a slab, stair or trapdoor in the upper half | off |

![A lamp post, a bench, and two barrels with a flower pot](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-blocks.webp)

What a fixture can hold is listed under [Loot, spawners, signs and markers](/iris/17-procedural-objects#loot-spawners-signs-and-markers).

## Building

A whole house or tower with walls, floors, stairs, rooms, windows, doors, a roof and furniture. You give it a size and lists to draw from, and every variant is another building.

| Name | What it does | Default | What changes |
|------|--------------|---------|--------------|
| **Width**, **Depth** | Its size, with eaves and porch | 11, from 5 to 64 | |
| **Footprints** | The outlines to draw from | a rectangle | An outline that doesn't fit becomes a rectangle |
| **Storeys** | Floors above the ground | 1, up to 12 | |
| **Wing storeys** | Floors of the side wings | random, like the main wing or one less | More than the main wing makes towers |
| **Storey height** | Blocks from floor to floor | 4, from 4 to 9 | |
| **Basement** | The chance of a basement | 0 | |
| **Raised** | Blocks the ground floor stands above the ground | 0, up to 3 | |
| **Jetty** | Lets the upper floors reach out over the front | 0 or 1 | |
| **Taper** | Blocks each side steps in from floor to floor | 0, up to 1 | |
| **Crown** | Lets the top floor reach out all around | 0 or 1 | |
| **Turret** | The chance of a slim tower for the stairs | 0 | Such a building has no taper or crown |
| **Lean to** | The chance of a low room under a sloping roof at one side | 0 | |
| **Frames** | What stands out of the walls. Each building draws one | plain walls | Corner posts, half-timbering and others |
| **Bay** | Blocks of wall between two posts | 3 | Each bay has room for one window |
| **Beam ends** | Lets the floor beams stick out | off | |
| **Windows**, **Doors** | The kinds to draw from | one by two blocks, a single door | |
| **Roofs**, **Wing roofs** | The roofs to draw from, with the settings of [Roof](#roof) | a gable roof | |
| **Open roof** | Leaves out the top ceiling | off | |
| **Dormers** | The chance of windows built out of the roof | 0 | |
| **Balcony** | The chance of a balcony over the door | 0 | |
| **Room size** | Blocks of floor per room | 16 | Larger floors are split into more rooms |
| **Rooms** | The rooms to draw from, with their furniture | none, bare rooms | |

| **Footprints** `RECTANGLE`, `L`, `T`, `U` | **Footprints** `COURTYARD`, `OCTAGON`, `ROUND` |
|---|---|
| ![Four houses with different outlines](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-building-footprints.webp) | ![A house around a court, an eight-sided and a round tower](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-building-footprints-2.webp) |

| Size: 7 by 7, 11 by 11, 19 by 11 | **Storeys** 1, 2, 4 |
|---|---|
| ![Three houses that get larger](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-building-size.webp) | ![Three houses that get taller](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-building-storeys.webp) |

| **Storey height** 4, 6, 9 | **Wing storeys** 1, 2, 4 |
|---|---|
| ![Three houses with two floors and higher and higher rooms](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-building-storeyheight.webp) | ![Three houses whose side wings are lower, equal and higher](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-building-wingstoreys.webp) |

| **Raised** 0, 1, 3 | **Jetty** 0, 1 |
|---|---|
| ![Three houses on a higher and higher base](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-building-raised.webp) | ![A straight house, and one whose upper floors reach out](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-building-jetty.webp) |

| **Taper** 0, 0.5, 1 | **Crown** 0, 1 |
|---|---|
| ![A house with straight walls, and two that get narrower toward the top](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-building-taper.webp) | ![A round tower, and one with a wider top floor](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-building-crown.webp) |

| **Turret** 0, 1 | **Bay** 2, 3, 5 |
|---|---|
| ![A house without and with a slim tower](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-building-turret.webp) | ![Three houses with fewer and fewer posts and windows](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-building-bay.webp) |

![Four houses with a gable, a hip, a gambrel and a flat roof](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-building-roofs.webp)

**Roofs** with the **Shape** `GABLE`, `HIP`, `GAMBREL` and `FLAT`.

Windows, doors, rooms and furniture have settings of their own. [Procedural buildings](/iris/17c-procedural-buildings) lists them, with a cottage to copy.

> The sketch in the browser shows a building from the outside. It leaves out rooms and furniture. In the desktop app, or in a [browser linked to it](/iris/studio/73-desktop-app#share-the-preview-with-the-browser), **Generate variants** builds the whole house with Iris.
{.is-info}

## Alternatives

**Alternatives** holds several options, and each variant grows one of them. Select it and use **Add child** with **Option** to add another. Every option has a **Weight**: 2 is drawn twice as often as 1. An option that holds only an empty group grows nothing.

## Bend a tree or pull a house apart

For floor separation open **Graph**, click **Modifier** and choose **Explode**. Set **Span** to one storey in blocks. **Gap** opens the space between floors. Set **Pivot Y** to the first floor. Add a second modifier, **Collapse**, to let blocks fall onto the first support underneath. Add a **When** condition on decay to start the collapse at a chosen age. Drag **Decay** to preview the stages. **Reset decay** returns to the value of the object.

For a twisted tower, choose **Twist**, set **Span** to its height and adjust **Degrees**. Set **Bottom** under **Mask** to leave the entrance alone. A roof-only mask can follow a different bend. Strong deformations can break stairs and separate neighbors. Inspect the result at several heights.

Open **Graph**. A part sets the outline. A warp then moves blocks of the whole object. Try these starting shapes with **Bypass warp** and **Enable warp** to see how much the noise changes them.

| Shape | Parts | Warp |
|---|---|---|
| Umbrella tree | Choose **Umbrella** for the crown of a [Colony](#colony), or put a [Blob](#blob) with radius 9, height 4 and depth 0 on a stem | Set **Shift X** to 3, **Shift Z** to 1 and **Base fade** to 10 so the crown moves more than the trunk |
| Balloon tree | Put a blob with radius 5, height 7 and depth 6 on a thin [Stem](#stem). Give the blob its own leaf or wool material | Start with **Shift X** at 1 and **Shift Y** and **Shift Z** at 0. Raise **Zoom** under **Noise** for a gentler curve |
| A house coming apart | Build a [house](#building) with two storeys. Give it a second independent roof or wall part if you want to move that piece with **Offset** | Set **Shift X** to 8, **Shift Y** and **Shift Z** to 0 and **Base fade** to 8. Reduce **Zoom** to separate rows near the roof. [Wear](#wear) breaks away blocks and adds rubble |

To make several stages of the same shape, add a [param](#params) for the distance and choose it with the pencil beside **X** under **Ranges and params**. Change that one value to try each stage. Each variant is a static object. For a clean gap between whole floors, put each floor in its own part and change its **Offset**.

See [Edit the object graph](/iris/studio/55-object-designer#edit-the-object-graph) for connections, previews and noise designs, and [Warp an object with noise](/iris/17-procedural-objects#warp-an-object-with-noise) for a complete example.

## Blocks and materials

Parts don't name blocks. They name a role, such as `wood` or `leaves`, and the **Materials** tab says which blocks that role has. Change the role `wood` once, and every trunk and branch follows.

1. Open the **Materials** tab.
2. Click the block beside **Block** and choose another one in the [block picker](/iris/studio/53-palettes#choose-a-block).
3. To give a part a material of its own, click **Add role**, type a name and choose its block. Then select the part and choose the name under **Role**.

The pencil beside a role renames it everywhere in the object. The button next to it, **All settings**, opens the rest of its settings, and the bin removes it.

| Name | What it does | Default | What changes |
|------|--------------|---------|--------------|
| **Takes** | Uses another role of the theme instead of its own | its own | See [Themes](#themes) |
| **Block** | The block | `stone` | Logs turn along the stem they belong to |
| **Palette** | Several blocks mixed by noise, used instead of **Block** | none | See below |
| **Bands** | The palette moves on every so many blocks of height | 0, which means off | Layers of rock |
| **Smooth** | Rounds stepped edges with stairs and slabs of the same material | off | |
| **Forms** | Other blocks for stairs, slabs, fences, doors and so on | found by the name of the block | Set them when the block has none of its own |
| **Rules** | Swaps some of the blocks for others | none | See below |

### Mix blocks with a palette

A palette here works as in [Materials](/iris/studio/53-palettes): each block has a weight, a noise style lays the pattern, and the zoom sets its size.

The style `STATIC` scatters the blocks, and others such as `SIMPLEX` make soft areas. For **Bands**, use a wide style such as `SIMPLEX`, so each layer is one block.

> The sketch in the browser mixes the blocks by weight only. The pattern of the noise, **Bands** and **Smooth** show in the desktop app and in the world.
{.is-info}

### Swap blocks with rules

A rule replaces some of the blocks of a material: moss on top of a rock, snow on its peak, mushrooms among the bark. The first rule that fits a block wins.

| Name | Which blocks it swaps | Default |
|------|-----------------------|---------|
| **Block**, **Palette**, **Bands** | What it puts there. `air` leaves a hole | |
| **Enabled** | Bypass a rule to skip its test | On |
| **Site** | Highest in a column (`SKY`), open top under cover (`SHELTER`), open on both horizontal axes (`CORNER`), bottom layer (`BASE`) or enclosed on all faces (`BURIED`) | `ANY` |
| **Field**, **Threshold** | Columns where the noise value reaches the threshold | No field, 0.5 |
| **Chance** | This share. A curve runs from the bottom of the object to its top | 1 |
| **Pattern**, **Scale** | Single blocks, or patches of about this size | `RANDOM`, 3 |
| **Height** | Those between two heights of the object, from 0 to 1 | all |
| **Along** | Those between two spots of their own part, from its foot to its tip | all |
| **Face** | Those open to the air: `UP`, `DOWN`, `SIDE` or `ANY` | all |

| **Face** `UP`, `SIDE`, `DOWN`, `ANY` | **Height** 0 to 0.3, 0.4 to 0.6, 0.8 to 1 |
|---|---|
| ![Moss on the top, the sides, the underside and all over a stone](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-rule-face.webp) | ![Snow at the foot, around the middle and on the peak of a rock](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-rule-height.webp) |

![Moss on four stone blocks: a little, half, half in patches, and less toward the top](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-rule-pattern.webp)

**Chance** 0.15, 0.5, 0.5 with `PATCHES`, and a curve from 1 to 0.

### Decorations

**Decorations** at the end of the **Materials** tab puts blocks against the finished object: vines on a crown, ferns around a boulder, lanterns under a branch.

| Name | What it does | Default | What changes |
|------|--------------|---------|--------------|
| **Block**, **Palette** | What to place | `vine` | |
| **Takes** | The role of a theme's material to place instead | none | |
| **On** | The roles it is placed on | every block | |
| **At** | Where on them | `SIDE` | `ABOVE`, `BELOW` and `SIDE` are every block that is open on that side. `TOP` and `BOTTOM` are the highest and lowest block of each column only. `TIPS` is the end of every stem, `GROUND` the ground around the object |
| **Chance** | The chance for each spot | 0.3 | |
| **Pattern**, **Scale** | Single blocks or patches | `RANDOM`, 3 | |
| **Length** | Blocks a strand hangs down | 1 | For `SIDE`, `BELOW` and `BOTTOM` |
| **Radius** | How far `GROUND` spreads around the object | 3 | |
| **Max** | The most of them on one object | 0, no limit | 1 for a single chest |
| **Loot**, **Spawner**, **Marker** | What the block holds | none | |
| **When** | Places it only when a condition holds | none | |

| **At** `ABOVE`, `BELOW`, `SIDE` | **At** `TOP`, `BOTTOM`, `TIPS` |
|---|---|
| ![Two stone discs on a stem three times: gold on every top, under every bottom, and on every side](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-decoration-spots.webp) | ![The same discs: gold on the upper disc only, under the lower disc only, and at the tip of the stem](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-decoration-spots-2.webp) |

![Gold blocks spread on the ground around a stone shape](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-decoration-ground.webp)

**At** as `GROUND`, with a **Radius** of 4 and a **Chance** of 0.35.

| **Length** 1, 4, 3 to 11 | **Chance** 0.1, 0.4, 1 |
|---|---|
| ![Vines on a ball of leaves that get longer](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-decoration-length.webp) | ![Moss carpet on a stone, a little, more and everywhere](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-decoration-chance.webp) |

## Params

A value node is a param with an optional **Formula**. Click **Value** in the **Graph** for calculations, weighted choices and switches. The number on each node comes from the current sketch. [Connect a number to several settings](/iris/studio/55-object-designer#connect-a-number-to-several-settings) shows how to use it. See the [operations and inputs](/iris/17-procedural-objects#params-choices-and-themes) for B, C, Low and High.

A param is a number with a name that several settings share. Say the trunk and the crown should grow together: make a param `size`, use it for the length of the trunk, and use it times 0.6 for the radius of the crown. A tall tree then always has a wide crown.

1. Open the **Params** tab, click **Add param** and keep the name `size`.
2. Click the pencil beside **Value**, choose **Range** and type `6` and `14`.
3. Select the trunk in the list of parts, click the pencil beside **Length**, choose **Param** and click **size**.
4. Do the same for the **Radius** of the crown, and type `0.6` under **Times**.

| Name | What it does | Default |
|------|--------------|---------|
| **Name** | The name the numbers use. Rename it with the pencil, and all of them follow | `size` |
| **Value** | The number, drawn once for each variant | 1 |
| **Whole** | Rounds it to a whole number | off |

![The Params tab with a param named height](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-params.webp)

A part with a **When** can ask for a param: with **Min** 10, it only grows in variants where the number is at least 10. Objects in a generated structure get the size of their plot as the params `width` and `depth`, and objects in a cave the free height as `room`.

## Themes

A theme is a set of materials that belong together. Each variant draws one theme, and its materials replace those with the same role.

![An object with three themes: variants in gray stone, sandstone and nether brick](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-themes.webp)

1. Open the **Themes** tab, click **Add theme** and type a name, such as `desert`.
2. Add an entry under **Materials** for each role the theme changes, with the same role name and another block.
3. Add a second theme. The variants differ in color.

| Name | What it does | Default |
|------|--------------|---------|
| **Name** | A name that **When** can ask for | `theme` |
| **Weight** | How often it is drawn compared to the others | 1 |
| **Materials** | Its blocks, one entry for each role | none |
| **Params** | Values it sets for params, such as another roof | none |

A generated structure can give all its buildings the same theme, so a village looks like one place.

## Wear

**Wear** at the end of the **Themes** tab turns an object into a ruin. Walls crumble from the top, roofs fall in, and rubble collects on the ground.

| **Decay** 0 | **Decay** 0.3 |
|---|---|
| ![A whole house](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-decay-0.webp) | ![The house with a damaged roof](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-decay-30.webp) |

| **Decay** 0.6 | **Decay** 0.9 |
|---|---|
| ![The house without a roof and with broken walls](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-decay-60.webp) | ![The foundations of the house](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-decay-90.webp) |

| Name | What it does | Default | What changes |
|------|--------------|---------|--------------|
| **Decay** | How far gone it is, from 0 to 1 | 0 | A range gives every variant its own |
| **Keep** | Roles that don't wear away | none | They still fall when nothing holds them |
| **Rubble** | The share of fallen blocks that stays on the ground | 0.3 | |
| **Overgrowth** | Decorations that grow over it | none | The more decay, the more of them |

The **Decay** slider below the preview only changes the picture. It shows how any object looks as a ruin, also one without **Wear**. The cross beside it returns to the value of the object.

Every setting of a procedural object, with its limits, is also listed in the [reference](/iris/studio/settings/procedural). The JSON behind it is explained on [Procedural objects](/iris/17-procedural-objects).
