---
title: "Iris Studio: Wild builds"
description: "Build a kraken, a sky island, a house in a giant hand, a witch tower and whole towns, step by step"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, objects, procedural, buildings, villages"
editor: markdown
dateCreated: 2026-12-30T12:00:00.000Z
---

Twelve builds to copy, take apart and change. Each one uses the ordinary parts of a [procedural object](/iris/studio/56-procedural), with bigger numbers and in odd places.

| | | |
|---|---|---|
| [![Kraken](https://media.volmitsoftware.com/iris-assets/studio/wild/kraken.webp)](#kraken) **[Kraken](#kraken)** | [![Sky island](https://media.volmitsoftware.com/iris-assets/studio/wild/sky-island.webp)](#sky-island) **[Sky island](#sky-island)** | [![Corkscrew tree](https://media.volmitsoftware.com/iris-assets/studio/wild/corkscrew-tree.webp)](#corkscrew-forest) **[Corkscrew tree](#corkscrew-forest)** |
| [![House in a hand](https://media.volmitsoftware.com/iris-assets/studio/wild/held-house.webp)](#house-in-a-giant-hand) **[House in a hand](#house-in-a-giant-hand)** | [![Hut on bird legs](https://media.volmitsoftware.com/iris-assets/studio/wild/bird-hut.webp)](#hut-on-bird-legs) **[Hut on bird legs](#hut-on-bird-legs)** | [![Witch tower](https://media.volmitsoftware.com/iris-assets/studio/wild/witch-tower.webp)](#witch-tower) **[Witch tower](#witch-tower)** |
| [![Mushroom manor](https://media.volmitsoftware.com/iris-assets/studio/wild/mushroom-manor.webp)](#mushroom-manor) **[Mushroom manor](#mushroom-manor)** | [![Tree home](https://media.volmitsoftware.com/iris-assets/studio/wild/tree-home.webp)](#homes-in-a-tree) **[Tree home](#homes-in-a-tree)** | [![Stacked homes](https://media.volmitsoftware.com/iris-assets/studio/wild/stacked-homes.webp)](#stacked-homes) **[Stacked homes](#stacked-homes)** |
| [![Toadstool village](https://media.volmitsoftware.com/iris-assets/studio/wild/toadstool-town.webp)](#toadstool-village) **[Toadstool village](#toadstool-village)** | [![Pagoda city](https://media.volmitsoftware.com/iris-assets/studio/wild/pagoda-city.webp)](#pagoda-city) **[Pagoda city](#pagoda-city)** | [![Witch fort](https://media.volmitsoftware.com/iris-assets/studio/wild/witch-fort.webp)](#witch-fort) **[Witch fort](#witch-fort)** |

[Download wild-builds.zip](https://media.volmitsoftware.com/iris-assets/packs/wild-builds.zip) to get all of them finished. Click **Open ZIP** on the start page of Studio. In the tree on the left, the towns are in the lists **Towns** and **Castles**. What stands in them is in **Building parts**, such as the kraken and the witch tower, and the rest is in **Objects**. These towns also have roads and fields of their own.

Most clips start with an object that has its [materials](/iris/studio/56-procedural#blocks-and-materials) and lacks its parts. To follow one, open the object in the download and remove the parts, or make a new one with **Blank** and give it the roles that the steps name.

## Objects

### Kraken

<div class="studio-demo">
<p><strong>A body, eight arms and two eyes</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wild/kraken-editor.webm" width="1280" height="800" aria-label="A blob becomes the body of a kraken, a ring of eight curling stems becomes its arms, and two glowing eyes are added" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Add part**, the plus above the list of parts, and choose **Blob**. An object without parts shows the kinds in the middle of the window, so there click **Blob**. Type `8` under **Radius**, `20` under **Height** and `3` under **Depth**. This is the body.
2. Click **Add part** again and choose **Cluster**. Set **Count** to `8`, **Radius** to `8` and **Layout** to `RING`.
3. Select the copy inside the cluster and click **Add child**, then **Stem**. Set **Length** to `34`, **Radius** to `2.2` and **Pitch** to `25`. All eight copies grow an arm.
4. Click the pencil beside **Taper**, choose **Keyframes**, click **Reset points** and **Apply Taper**. The arms run to a point.
5. Give **Bend** a range from `150` to `260`. The arms curl down, each by another amount.
6. Select the body and add a **Blob** as its child. Its **Role** is `eye`, its **Offset** X `6`, Y `-11`, Z `6`.
7. Add a smaller **Blob** with the role `pupil` to the eye. Set **At** to `0`, **Radius** to `1.3` and the offset to X `1`, Y `2`, Z `1`.
8. Click the three dots beside the eye, then **Duplicate**, and change X of the copy to `-6`.

### Sky island

<div class="studio-demo">
<p><strong>An island with a cottage and a tree</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wild/sky-island-editor.webm" width="1280" height="800" aria-label="A hanging rock gets a cover of grass, a cottage and a cherry tree, and new seeds give other islands" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Add a **Field**. Set **Radius** to `15` and **Height** to `-24`. A height below zero makes the rock hang down.
2. Click **Add** beside **Offset** and set Y to `34`.
3. Click **Add part** and choose **Blob**. Give it the role `grass`. Set **Radius** to `14`, **Height** to `1.5` and **Depth** to `1`, and lift it to Y `34` as well.
4. Keep the grass selected, click **Add child** and **Add object**, and choose `Hill cottage`. Move it to X `4`, Z `-3`.
5. Select the grass again and add the object `Cherry` at X `-8`, Z `3`.
6. Open the tab **Variants** and click **New seed**, the dice beside **Seed**, for another island. The rock, the cottage and the tree all change.

[Object](/iris/studio/56-procedural#object) explains how one object stands inside another. When you change `Hill cottage`, every island gets the new one.

### Corkscrew forest

<div class="studio-demo">
<p><strong>Two trunks around each other, then a forest of them</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wild/corkscrew-tree-editor.webm" width="1280" height="800" aria-label="A straight trunk is wound into a corkscrew, gets a second trunk that turns the other way, and is planted in a biome" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Select the trunk, a **Stem** with a **Length** of `44`. Set **Helix radius** to `4` and **Helix turns** to `2.5`.
2. Click **Add part** and add another **Stem** with the role `bark` and the same numbers, but `-2.5` under **Helix turns**. It winds around the first one.
3. Click **Place** above the preview and choose the biome.
4. Set **Chance per chunk** to `1` and **Density per chunk** to `2`, and click **Add placement**.
5. Click **3D world** in the tree.

## Homes

### House in a giant hand

<div class="studio-demo">
<p><strong>A hand that holds a house</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wild/held-house-editor.webm" width="1280" height="800" aria-label="A giant hand gets a cupped pose and a size of 34 blocks, then a cottage and a toadstool house stand in its palm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the plus beside **Objects**, type a name and choose **Giant hand** under **Start with**.
2. Select the hand, click the picture under **Hand** and choose `CUPPED`.
3. Give **Size** a range from `32` to `36`.
4. Click **Add child**, then **Child** at the top of the panel. **Fingertips** would put one on every finger.
5. Click **Add object** and choose `Hill cottage`.
6. To hold something else, open **Place** and choose another object, such as `Toadstool house`.

### Hut on bird legs

<div class="studio-demo">
<p><strong>Legs, knees and toes from stems</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wild/bird-hut-editor.webm" width="1280" height="800" aria-label="A crooked hut is lifted into the air and gets two bent legs with three toes each" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Select the hut and set its **Offset** Y to `18`.
2. Click **Add part** and add a **Stem** with the role `leg`. Set **Length** to `10`, **Radius** to `1.1`, **Pitch** to `62` and **Azimuth** to `180`. It leans back.
3. Add a **Stem** as its child with a **Length** of `10`, a **Radius** of `1.5`, a **Pitch** of `62` and an **Azimuth** of `0`. It starts at the knee and leans forward again.
4. Select the first stem and add **Branches**. Set **Count** to `3`, **Pitch** to `0` and **Azimuth** to `FAN`. Open **Along** and set **From** and **To** to `0`, so the toes start at the ground.
5. Select the first stem and set its **Offset** to X `-4`, Y `1`. Click the three dots beside it, then **Duplicate**, and change X of the copy to `4`.

### Witch tower

<div class="studio-demo">
<p><strong>From a plain house to a leaning tower</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wild/witch-tower-editor.webm" width="1280" height="800" aria-label="A plain house becomes a round tower of eight storeys with bays, a gallery and a tall crooked hat" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Select the building. Under **Footprints**, add **Round** and remove **Rectangle**.
2. Set **Storeys** to `8`, **Sway** to `2`, **Swell** to `0.4` and **Foot** to `3`. Every storey moves another way, and the top gets wider.
3. Set **Oriels** and **Galleries** to `1`.
4. Open **Roofs** and its first entry. Choose the shape `WITCH_HAT` and set **Pitch** to `3`, **Bend** to `10` and **Overhang** to `3`.
5. Set **Ribs** to `6`, **Twist** to `0.5` and **Turrets** to `3`. The ribs take the role `spot` and wind up to the tip.

### Mushroom manor

<div class="studio-demo">
<p><strong>A big mushroom with small ones around it</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wild/mushroom-manor-editor.webm" width="1280" height="800" aria-label="A small mushroom house grows to four storeys, and a ring of mounds with smaller toadstool houses is put around it" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Select the building and set **Width** and **Depth** to `25` and **Storeys** to `4`.
2. Click **Add part** and add a **Cluster** with the role `foundation`. Set **Count** to `5`, **Radius** to `20` and **Layout** to `RING`.
3. Select the copy inside it and set **Radius** to `7`, **Height** to `2` and **Depth** to `0`. These are the mounds.
4. Add the object `Toadstool house` as a child of the copy. All five mounds get one.
5. Set **Count** of the cluster to `9` and **Radius** to `34` for a wider ring.

### Homes in a tree

<div class="studio-demo">
<p><strong>Three cottages on decks</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wild/tree-home-editor.webm" width="1280" height="800" aria-label="Three round decks with cottages are put into a giant jungle tree, with spiral steps around the trunk" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Start with a large tree. This one is a **Colony** with a **Trunk radius** of `3.4`.
2. Click **Add part** and add a **Box** with the role `deck`. Set **Width** and **Depth** to `13`, **Height** to `1` and **Round** to **True**. Move it to X `-9`, Y `14`, Z `7`.
3. Add the object `Hill cottage` as a child of the deck.
4. Click the three dots beside the deck, then **Duplicate**, and move the copy to X `8`, Y `20`, Z `5`. The cottage comes along. Duplicate it once more and move that one to X `0`, Y `27`, Z `-8`.
5. Click **Add part** and add **Steps** with the role `deck`. Choose the shape `SPIRAL` and set **Height** to `28` and **Width** to `6`.

### Stacked homes

<div class="studio-demo">
<p><strong>Four houses on top of each other</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wild/stacked-homes-editor.webm" width="1280" height="800" aria-label="A timber house is duplicated three times, and each copy is lifted and turned by a quarter" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the three dots beside the house, then **Duplicate**.
2. Set **Offset** of the copy to X `3`, Y `11`, Z `-2` and **Turn** to `90`.
3. Do the same twice more, with X `-3`, Y `22`, Z `1` and `180`, then X `1`, Y `33`, Z `2` and `270`.
4. Click **Play build** to watch the houses go up.

## Towns

The [desktop app](/iris/studio/73-desktop-app) plans the whole town while you edit. The browser shows its buildings side by side.

### Toadstool village

<div class="studio-demo">
<p><strong>A hamlet turns into a mushroom village</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wild/toadstool-town-editor.webm" width="1280" height="800" aria-label="The buildings, the center and the lamps of a template hamlet are replaced by toadstool houses, a corkscrew tree and mushroom lamps" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the plus beside **Towns**, type a name and choose **Hamlet** under **Start with**.
2. Open **Buildings** and its first entry. Click the object under **Place** and choose `Toadstool house`.
3. Click **Reset Themes**, the cross beside **Themes**. A [theme](/iris/studio/63b-generated-structures#themes) paints all buildings in the same blocks. Without one they keep their own.
4. Do the same under **Center** with `Corkscrew tree` and under **Furniture** with `Mushroom lamp`.
5. Click **Next seed** for another village.

### Pagoda city

<div class="studio-demo">
<p><strong>A walled city with a great pagoda</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wild/pagoda-city-editor.webm" width="1280" height="800" aria-label="A hamlet gets pagodas, cherry trees, more than eighteen buildings, a wall and a moat" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Make another town from **Hamlet** and set **Radius in chunks** to `10`. These houses are 19 blocks wide, and the one in the middle 31.
2. Remove the themes.
3. Choose `Pagoda` under **Buildings**, `Great pagoda` under **Center** and `Cherry` under **Furniture**.
4. Give **Count** a range from `18` to `22`.
5. Click **Add** beside **Wall**, then **Add** beside **Moat** inside it.

### Witch fort

<div class="studio-demo">
<p><strong>A fort with a lava moat and a kraken</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wild/witch-fort-editor.webm" width="1280" height="800" aria-label="A border fort gets a witch tower, huts on bird legs, a kraken in the courtyard, a moat of lava and witch hats on its towers" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the plus beside **Castles**, type a name and choose **Border fort** under **Start with**.
2. Set **Radius in chunks** to `8` and remove the themes.
3. Choose `Witch tower` under **Main**, `Bird hut` under **Buildings** and `Kraken` under **Center**.
4. Open **Wall**, add a **Moat** and add **Fluid** to it. Open its **Palette** and the first entry, click the block and choose `lava`.
5. Open **Towers**, then **Roofs** and the first entry. Choose `WITCH_HAT` and set **Pitch** to `3` and **Bend** to `4`.

If the plan says **NO ROOM**, raise **Radius in chunks**. [Place it in the world](/iris/studio/63b-generated-structures#place-it-in-the-world) shows how to let the town appear.

## Make your own

| To get | Change |
|---|---|
| Something that floats | **Offset** Y of the part |
| A row, a ring or a pile of the same thing | A [Cluster](/iris/studio/56-procedural#cluster) around it |
| A house on, in or under something | **Add object** as a child of that part |
| A crooked wall or tower | **Lean**, **Sway** and **Swell** of the building |
| Every variant different | A range instead of one number |
| Another size with the right proportions | [Params](/iris/studio/56-procedural#params) that several numbers follow |
