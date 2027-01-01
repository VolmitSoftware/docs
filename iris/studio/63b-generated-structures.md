---
title: "Iris Studio: Generated structures"
description: "Make houses with rooms and furniture, then villages, castles, stone circles, dungeons and vaults that Iris arranges by your rules, and place them in the world"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, structures, buildings, villages, castles, dungeons"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A generated structure is a list of rules. You name the buildings, how many there are and what lies between them, and Iris plans a new village, castle or dungeon at every spot. [Structures](/iris/studio/63-structures) shows how to look at such a plan and where structures stand. [Wild builds](/iris/studio/56b-wild-builds#towns) turns the templates into a mushroom village, a pagoda city and a witch fort.

| Kind | What Iris makes |
|---|---|
| **Town** | Buildings along roads around a square, with fields and gardens. With a wall it becomes a walled town |
| **Compound** | Buildings inside a wall with towers and a gate: a fort, a castle, a monastery |
| **Site** | Objects in a ring, in a grid, along an avenue or scattered: a stone circle, a graveyard, a camp |
| **Dungeon** | Rooms and corridors below the ground, on one or more floors: a crypt, a prison, a mine |
| **Assembly** | Rooms you built yourself, joined door to door, on the ground, below it or both |

The structure and each of its buildings are files of their own. The tree on the left lists them under **Builds**, and shared parts under **Shared**:

| What | Its list | What it holds |
|---|---|---|
| The village, the castle, the dungeon | **Towns**, **Castles**, **Dungeons** and **Structures** | Which buildings, how many, roads, walls, themes |
| A house, a tower, a well, a standing stone | **Objects**, and **Building parts** as soon as a structure uses it | Size, walls, roof, rooms, furniture |
| The doorways of a saved room | With the saved room, on its tab **Design** | Where [other rooms join](/iris/studio/54b-doors) |
| A room, a theme, a field, a wall that several files share | **Shared settings** | One part of a structure or of a procedural object |

## Make a house

<div class="studio-demo">
<p><strong>A cottage from a template</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/structures/house-editor.webm" aria-label="Creating a cottage from the template, giving it more storeys and changing the roof of its oak theme" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the plus beside **Objects**.
2. Type `Hill cottage` under **Name**.
3. Click **Start with**, choose **Cottage** and click **Create**.
4. The house opens in the **Design** tab. It has eight variants, and the small pictures show them. Click one to look at it.
5. Click the pencil beside **Storeys**, type `2` under **Minimum value** and `3` under **Maximum value**, and click **Apply Storeys**.
6. Open the **Themes** tab. The cottage has the themes `oak` and `spruce`, and every variant is built in one of them.
7. Open **Materials** of `oak`, open the material with the role `roof`, and click its **Block** to choose another one.

These choices under **Start with** are buildings:

| Template | What you get |
|---|---|
| **Cottage** | A timber house with one or two floors, a living room, a kitchen and bedrooms, in oak or spruce. It fits the plot it gets |
| **Crooked house** | A timber house of two to four floors, with a rectangular, L or T plan, a steep roof and a chimney |
| **Domed tower** | An upright sandstone tower of three to five floors, round or octagonal, with a dome or an onion roof |
| **Mushroom house** | A round house under a red or brown mushroom cap |
| **Pagoda** | Three or four floors that narrow toward the top, each under a roof with curled corners |
| **Stone tower** | A round tower with a guard room below and beds above |
| **Branching manor** | A house with recursive side wings, an optional tower, a pantry that favors the kitchen and an age control |
| **Disassembling house** | A timber house with adjustable gaps between the floors |
| **Ruined house** | An old house of cobblestone and dark oak, with broken walls and roof, vines and moss |

A building without a template works too. Leave **Start with** on **Blank**, and in the **Design** tab click **Building** among the kinds of parts. [Building](/iris/studio/56-procedural#building) shows what each of its settings changes.

### Vary the lean, roof and furniture

Choose **Weighted** in **Params** for an uneven mix. **Straight share** starts at 20% and **Crooked share** at 25%. The remaining 55% get a slight lean. Move either slider to change the mix. For example, set the first to 40% and the second to 10% to give half the houses a slight lean. These are chances for each draw. A small batch can have a different mix.

Open **Graph** and select `crookedness` to see the same settings as **Pick** cutoffs. **Low** is the share of straight walls. **High** is the share of straight and slightly crooked walls together. The fixed lean buttons bypass the formula. The domed tower starts upright.

<div class="studio-demo">
<p><strong>Three wall angles on the same house</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/structures/lean-editor.webm" width="1280" height="800" aria-label="Changing the wall lean of a Crooked house, mixing variants and choosing a furniture layout" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Make a **Crooked house** or **Domed tower** and open **Design → Params**. Keep one variant selected while you try **Straight**, **Slight** and **Crooked** under **Wall lean**. A narrow plot can limit how far the walls move.
2. Choose **Mixed** to let Iris pick any of the three for each variant. For a street with only straight and slightly crooked houses, edit the range of `crookedness` below the buttons. Set the minimum to `0` and the maximum to `1`.
3. Under **Roof bend**, try **Level**, **Gentle**, **Bent** or **Vary roof** on the same house. **Level** sets `roof_bend` and `roof_tilt` to zero. The pitch stays the same. **Vary roof** chooses a bend of two to four blocks and a tilt of zero to two. Select the building in the list of parts and edit **Footprints**, **Roofs** and their **Pitch** on the tab **Part**. Keep one entry to use the same shape every time, or add several for Iris to choose from.
4. Under **Furniture placement**, choose **Wall**, **Middle** or **Far wall** for the main furniture in each room. **Vary by house** rolls one of the three for the whole variant. Iris leaves space for doors, stairs and a path through the room. Lower `room_size` to divide large floors into smaller rooms.
5. Under **Decor**, choose **Bare** to leave out optional furnishings. Loot chests can still appear. **Sparse**, **Furnished** and **Full** try to fit one, two or three main pieces per room. **Vary** picks a level for each variant. Edit the pieces under **Furniture** of a room, and exterior details under **Decorations** on the tab **Materials**.
6. Choose **Reroll roof** for another roof from the list or **Reroll decor** to refurnish the rooms. A reroll keeps fixed values and redraws variable ones in that group. The seed of the object stays the same and a roll can repeat. Use **Undo** to return to the previous draw.

The four templates with these controls start with **Roof salt** and **Furniture salt** set to 1 on the tab **Part** of the building. Each reroll advances the corresponding number on buildings with independent draws. To use either control on another house, set its salt to 1. The first change from zero can redraw the building. After that, roof choices draw separately from the floor count and window style. A roof that needs more space can still change how the building fits on the plot.
In the desktop app, click **Generate variants** and lower **Object layer** to inspect the rooms. The browser sketch shows the exterior.

![Domed tower with Straight selected in Params](https://media.volmitsoftware.com/iris-assets/studio/structures/domed-tower.webp)

The **Domed tower** starts straight. Its `roof_bend` moves the tip of the onion roof. The round dome stays centered. In the [built-in Domed buildings](/iris/46-overworld-structures#domed-places), the tower shafts use a separate param named `bow`.

The same shortcuts work on the built-in Crooked houses in the list **Building parts**. They edit ordinary params. A custom range can leave all the buttons in a row unselected. If you rename those params or replace the links to them, use the individual settings below.

### Grow and age a manor

<div class="studio-demo">
<p><strong>Follow one manor from its first house to a ruin</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/structures/manor-editor.webm" width="1280" height="800" aria-label="Changing Age on the same variant adds wings and later breaks the house apart." autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Click the plus beside **Objects** and start with **Branching manor**. Open **Params**. Move **Age** from 0 to 100% with the same variant selected. The slider writes `age` into the object, so moving it back restores the earlier stage. The template starts at 45%.

- At 20%, a wing grows from one or both sides. Each wing repeats the rule once. Edit **Depth** on its **Branches** part to change the number of repetitions. The wings share the main floor count minus one and draw their own windows and roofs.
- At 35%, the rear tower appears on the variants whose `tower` value is 1. The **Pick** settings give it a 65% chance. Use `sides` to set the number of wing chains and `floors` to change the main house.
- Above 50%, `damage` increases from 0 to 1. **Erode** starts at 60%, **Fracture** at 74% and **Collapse** at 82%. Change the **When** settings on the parts and modifiers to move these points. Moving **Age** clears a temporary **Decay** preview.

The parts have separate floor plans. Check their overlap, doors and stairs with **Generate variants** before placing a manor.

### Pull the floors apart

<div class="studio-demo">
<p><strong>Separate the house and put it back together</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/structures/disassembly-editor.webm" width="1280" height="800" aria-label="Floor gap separates the house into layers and returns them to the original position." autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Make a **Disassembling house** and open **Params**. **Floor gap** writes a gap of 0 to 12 blocks between successive sections. It starts at 3. Set it to 0 for a complete house. In the **Graph**, select **Explode**. Its **Span** is 5 to match the storey height. If you change that height, change **Span** and the bottom of the mask to match.

Both shortcuts control plain numbers. A range or a formula in place of the number leaves that control to the value editor.

### Rooms and furniture

Set **Beside** to the name of a room listed earlier to favor a doorway between the two. Give a kitchen a minimum of one, then give the pantry **Beside** `kitchen`. Both need to fit on the same floor.

Iris divides every floor into rooms and gives each one a use from your list, with its furniture. **Room size** says how large the rooms become.

![Two cottages cut open: the ground floor of one with a fireplace, and both floors of a larger one with six rooms](/iris-assets/procedural/building-rooms.png)

Click the building in the list of parts and scroll to **Rooms** on the right. The plus adds a room, and a click on a room opens it.

| A room | A piece of furniture |
|---|---|
| ![The settings of the living room: name, weight, least, most, smallest, largest, levels, entrance and hearth](https://media.volmitsoftware.com/iris-assets/studio/structures/room.webp) | ![The settings of a table: its place, count, row, chance and blocks](https://media.volmitsoftware.com/iris-assets/studio/structures/furniture.webp) |

| Room | What it does |
|---|---|
| **Weight** | How often it is chosen compared to the others |
| **Least**, **Most** | How many the building has at least and at most. 0 under **Most** sets no limit |
| **Smallest**, **Largest** | The floor space it needs and may have, in blocks. 0 under **Largest** sets no limit |
| **Levels** | On which floors it may be. Nothing chosen means every floor |
| **Entrance** | Whether the front door may lead into it |
| **Hearth** | Gives it a fireplace with a chimney through the roof. A building has one |
| **Furniture** | What stands in it |

| Furniture | What it does |
|---|---|
| **At** | Its spot: `WALL`, `CORNER`, `FAR_WALL` opposite the door, `MIDDLE`, `ROWS` for pews, `CEILING`, `HIGH_ON_WALL` or `FLOOR` |
| **Count** | How many of it. A range such as 0 to 2 differs from room to room |
| **Row** | How many stand side by side, for shelves and benches |
| **Chance** | How likely it is there at all |
| **When** | A condition, such as a certain theme or a certain value of a param |
| **Blocks** | The blocks it is made of |

Each block has a place, counted from the spot and seen from inside the room: **Right**, **Up** and **Out**, away from the wall. On the ceiling, **Up** counts downward. Then say what it is:

- **Role** and **Form** use the wood or stone of the theme. A table is a `FENCE` with a `PRESSURE_PLATE` on top. A seat can take a **Marker** that lays a [cushion](/iris/23c-markers#cushions-on-seats) on it.
- **Fixture** is any other block. Here you also give a chest its **Loot**, a spawner its **Spawner**, or a spot its **Marker** for villagers and guards.

[Rooms and furniture](/iris/17c-procedural-buildings#rooms-and-furniture) has every setting and a kitchen to copy.

> The sketch in the browser shows a building from the outside. It leaves out rooms and furniture. A room or a piece of furniture in a file of its own has a picture there. The [desktop app](/iris/studio/73-desktop-app) builds the real house, and the slider **Object layer** takes the upper floors off.
{.is-info}

### Themes

A theme is a set of materials with a name. Every building draws one, and a structure can draw one for all its buildings. In the **Themes** tab:

1. Click **Add theme** and give it a name.
2. Click the plus beside **Materials**. Type a **Role** and choose its **Block** or **Palette**.
3. Add the roles your building uses: `wall`, `floor`, `roof`, `frame`, `trim`, `foundation`, `door`. A role you leave out takes the block of a related one.
4. Set **Weight** if one theme should be rarer than the others.

[Materials of a building](/iris/17c-procedural-buildings#materials-of-a-building) lists all roles.

### Use a room or a theme in several houses

Turn it into a [shared setting](/iris/studio/41-edit-settings#shared-settings), a file of its own in the list **Shared settings**. When you change it, every house that uses it follows.

1. In the **Design** tab, click the two arrows beside the room and choose **Shared setting**.
2. Click **Create shared procedural room** at the bottom.
3. Type a name such as `Living room` and click **Create**. **Current settings** under **Start with** takes over the room as it is. The list of rooms then shows this name.
4. In another house, add a room, click the two arrows beside it, choose **Shared setting** and pick yours.

The arrow beside such a room opens its file. For a theme, click **All settings**, the second button beside its name in the **Themes** tab. It opens in **Settings**, where the same two arrows stand beside it. A structure takes the same shared themes under its own **Themes**.

You can also start with the shared setting. Click the plus beside **Shared settings** and choose **Procedural room**, **Procedural theme** or **Procedural furniture** under **Setting**. The picture on its page shows a room without its front walls, a small house in the theme, or one piece of furniture.

### Draw a building block by block

Some shapes are easier to draw than to describe, such as a keep that bends to one side, or a tower that has fallen over. The part **Drawing** is made of layers, from the ground up, and you see each layer from above.

1. In the **Design** tab of a procedural object, click **Add part**, the plus above the list of parts, and choose **Drawing**.
2. Click a symbol below the grid, then click a spot on the grid. Drag to draw a line.
3. Click **Add layer** for the next layer up. **Duplicate layer** starts it as a copy.
4. Click the plus behind the symbols, **Add symbol**, for another block. Give it a **Role** and a **Form**, such as `roof` and `STAIRS`, or a **Fixture**, such as a lantern.

![The settings of a drawing: the fourth layer of a crooked keep on the grid, with the symbols of its blocks below](https://media.volmitsoftware.com/iris-assets/structures/drawing-editor.webp)

| Name | What it does |
|---|---|
| **Pick symbol** | The next click on the grid chooses the symbol that is there |
| **Add layer**, **Duplicate layer**, **Remove layer** | Add an empty layer or a copy above the one you see, or take that one out |
| **Layer below**, **Layer**, **Layer above** | Go to another layer |
| **Erase** | Leaves the spots you click empty |
| **Change character** | The character that stands for the symbol in the file. Four characters such as `^>v<` stand for the four directions of one block |
| **Remove symbol** | Takes the symbol out, and its blocks out of every layer |
| **Clear** | Makes the symbol take away what earlier parts placed there |
| **Rows**, **Height**, **Right**, **Out** | The layer as text, how many blocks up it repeats, and how far it is moved |

The grid grows when you draw on its edge. A drawing uses the materials and themes of its object, like a house.

Every built part has **Mirror** and **Turn** at the end of the tab **Part**. **Mirror** swaps left and right.

A drawing that several objects use can be a **Procedural drawing** under **Shared settings**. Its **Design** tab has the same grid. [Draw a building by hand](/iris/17c-procedural-buildings#draw-a-building-by-hand) shows one as text.

## Make a village

<div class="studio-demo">
<p><strong>A hamlet with a barn</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/structures/town-editor.webm" aria-label="Creating a hamlet from the template, setting the number of buildings and adding at most two barns" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the plus beside **Towns**.
2. Type `Hamlet` under **Name**, click **Start with** and choose **Hamlet**.
3. Click **Create**. Studio makes the village and a procedural object for each of its buildings. The **Design** tab opens and shows them side by side. Below that, **Objects** has a picture of each.
4. Click the pencil beside **Count** and set how many buildings a village has.
5. Open **Buildings** and click the plus. The new entry starts with the first object of your project.
6. Open **Place** in the entry and click the name to choose another object, such as a barn.
7. Type `2` under **Max**, so no village has more than two of them.

A click on a picture opens that building.

| Template | List | What it makes |
|---|---|---|
| **Stone circle** | **Structures** | A ring of 9 to 14 standing stones around an altar |
| **Hamlet** | **Towns** | 8 to 12 cottages and a tower along two or three roads, with a well, lamps and wheat fields |
| **Border fort** | **Castles** | A tower, three to five spruce houses and a well inside a stone wall |
| **Crypt** | **Dungeons** | 6 to 8 rooms below the ground, with chests, pots and a skeleton spawner in the last room |
| **Sunken vaults** | **Structures** | 9 to 13 halls, crossings, stairs and cells far below the ground, with one treasure room |
| **Cloister** | **Structures** | A gatehouse with 7 to 11 covered walks, corners, cells and a chapel around it |
| **Keep over crypts** | **Structures** | A house or a tower on the surface with vaults below its cellar |

The last three are [assemblies](#assemblies). They bring their pieces as saved objects with doors.

### Start without a template

![The choices of Start with for a new structure: Blank site, Blank assembly and four templates](https://media.volmitsoftware.com/iris-assets/studio/structures/kinds.webp)

1. Click the plus beside **Towns**, **Castles** or **Dungeons**, and leave **Start with** on **Blank**. The plus beside **Structures** has **Blank site** for a stone circle, a graveyard or a camp, and **Blank assembly** for rooms you built yourself.
2. Type a name and click **Create**. The structure starts with a house or another object of your project, so Iris can plan it at once.
3. In the **Design** tab, open **Buildings**, **Main** or **Center** and choose your own object under **Place**. A dungeon needs none, because Iris builds its rooms from the theme. An assembly starts with an object of your pack that has [doors](/iris/studio/54b-doors), so set those first.

The row at the top of the **Structure** tab shows the kind: **Town**, **Compound** for a castle, **Site**, **Dungeon** or **Assembly**.

> A click on another kind in that row replaces the settings of the current one. Only **Themes**, **Decay** and **Blocks to next site** stay. **Undo** at the top right brings them back.
{.is-warning}

### Choose what stands in it

**Buildings**, **Main**, **Center**, **Furniture**, **Objects**, **Rooms**, **Passages**, **Pieces** and **Caps** are lists of the same form:

| Name | What it does | Default |
|---|---|---|
| **Place** | The objects to choose from. Several in one entry share its weight and limits | |
| **Weight** | How often this entry is chosen compared to the others. 5 beside 1 gives five cottages to one tower | 1 |
| **Min**, **Max** | How many there are at least and at most. Iris finds a place for the least number before anything else. 0 under **Max** sets no limit | 0 |
| **Zone** | Where it may stand, from the middle (0) to the edge (1). `0` and `0.3` keeps shops at the square, `0.5` and `1` puts a watchtower outside. In a dungeon and an assembly it runs from the way in to the last room | 0 and 1 |
| **Sink** | How many of its lowest layers go into the ground. Imported houses often need 1 | 0 |
| **Follow ground** | Lets every column of the piece go up and down with the land, like a street over a hill. Only the pieces of an assembly and the buildings of a town have it | **False** |

The fronts of all objects face south. The template buildings already do.

### Towns

Under **Layout → Environment**, add a shared param by name. Set **Low** for a constant, or choose **Noise**, **Seed** and **High** for a map. The site center supplies the sample. In a building entry, use **Zone** for the part of town and **District** for local overrides. For example, vary a house's `decor` from 1 to 3 by noise, then set it to 3 for buildings around the square. See [shared maps](/iris/21c-generated-structures#share-a-map-across-a-settlement).

![The Design tab of a hamlet with its buildings and settings](https://media.volmitsoftware.com/iris-assets/studio/structures/town.webp)

| Name | What it does |
|---|---|
| **Count** | How many buildings. About 5 make a hamlet and 35 a town |
| **Center**, **Square**, **Square surface** | What stands in the middle, how wide the square is and what it is paved with |
| **Roads**, **Road**, **Lane** | How many main roads leave the square, and how they and the lanes look: surface, width, steps, bridges |
| **Spacing**, **Setback** | Free blocks between two buildings, and between a building and its road |
| **Fields**, **Field count** | Fields, pens and orchards outside: ground, plants, water furrows, fence |
| **Gardens**, **Garden chance** | Gardens behind the houses, and how many houses have one |
| **Furniture**, **Furniture spacing** | Lamps, benches and signs along the roads |
| **Wall** | A wall around the town with towers, gates and a moat |

A walled town is larger. Raise **Radius in chunks** by two or three when you add a wall.

### Forts and castles

![The Design tab of a border fort with its buildings and settings](https://media.volmitsoftware.com/iris-assets/studio/structures/compound.webp)

| Name | What it does |
|---|---|
| **Outline** | `RECTANGLE`, `ROUNDED`, or `FITTED` to follow a hilltop |
| **Main**, **Main place** | The keep or the church, and whether it stands opposite the gate or on the highest ground |
| **Buildings**, **Count**, **Spacing** | The other buildings, how many, and the free blocks between them |
| **Wall** | Kind, height and thickness, battlements, towers with their roofs, gates and a moat. `PALISADE` under **Kind** makes a wall of timber |
| **Ward** | A second wall around the main building, with buildings of its own |
| **Cloister** | A garden with a covered walk, for a monastery |
| **Floor**, **Path**, **Path width** | What the yard and the paths to the doors are paved with |
| **Road** | How far the road runs on outside the gate |

### Stone circles, graveyards and camps

![The Design tab of a stone circle with its stones and settings](https://media.volmitsoftware.com/iris-assets/studio/structures/site.webp)

| Name | What it does |
|---|---|
| **Pattern** | `RING`, `GRID`, `AXIS` for two rows along an avenue, or `SCATTER` |
| **Objects**, **Center** | What is arranged, and what stands in the middle |
| **Count**, **Rings**, **Radius**, **Spacing** | How many, in how many rings, how wide, how far apart |
| **Facing** | Where the objects look |
| **Stray**, **Gaps** | How far an object may stand off its spot, and the share of the spots that stay empty. Both make a site look old |
| **Ground** | What the site does to the land: `FOLLOW` leaves it as it is around the objects, `SMOOTH` evens out bumps, `LEVEL` flattens the whole site, and `KEEP` leaves all of it as it is |
| **Max slope** | The steepest land it accepts, in blocks up per block along |
| **Shore** | How many dry blocks a site without **Objects** keeps between its **Center** and the water. Below 0 the object may reach that far into the water, like a stranded ship. It does nothing where the placement allows water |
| **Fence**, **Path**, **Floor** | What surrounds it, and what it is paved with |

#### Land that stays as it is

`KEEP` under **Ground** is for one huge thing that sticks in the land, such as a stone hand. Iris levels and fills nothing, and the plants grow right up to the object. It digs only where the object holds `minecraft:cave_air` and where a procedural object clears the inside of a box or a building, so rooms and shafts stay open.

![The choices of Ground: FOLLOW, SMOOTH, LEVEL and KEEP](https://media.volmitsoftware.com/iris-assets/studio/structures/ground-choices.webp)

The form then leaves out the settings that would change nothing: **Floor**, **Path**, **Path width**, **Steps**, **Fence**, **Retaining**, **Max cut**, **Terraces**, **Clearance** and **Shore**. **Path width** stays with the pattern `AXIS`, where it is the width of the avenue. A setting that the file already has stays in the form, so that you can remove it.

| `FOLLOW` | `KEEP` |
|---|---|
| ![The form of a site with one object in the middle and Ground FOLLOW, down to Fence](https://media.volmitsoftware.com/iris-assets/studio/structures/ground-follow.webp) | ![The same form with Ground KEEP, which ends after Max slope](https://media.volmitsoftware.com/iris-assets/studio/structures/ground-keep.webp) |

The buildings of a fort stand on ground of their own, so `KEEP` is not among the choices of a compound. [Land that stays as it is](/iris/21c-generated-structures#land-that-stays-as-it-is) in the Iris manual has an example as text.

### Dungeons

<div class="studio-demo">
<p><strong>Branch the dungeon route</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/structures/route-editor.webm" width="1280" height="800" aria-label="A library grows from the guard room and becomes the path to the vault." autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Open a crypt on **Design**. Click **Design route** for a required entrance, guard room and vault. Use the plus beside a room to add a branch. The plus on the last room extends the goal. Select a room to edit its **Chamber** and **Level**. Click **From** and choose an earlier room to move the connection. Rename a room with the pencil. Remove leaf rooms first.

Choose **Room graph**. The blue path follows the required connections from the first room to the last. Other lines are branches. Drag from an earlier room to a later one to replace the later room’s parent. Click a room to edit it or select it in the list and use **From**. Drag the background to pan, scroll to zoom and use **Fit route** to see the whole plan. **Show dungeon** returns to the preview.

To conceal a side room, select a branch with no rooms after it and set **Chamber → Secret** to **1**. Iris closes its doorway with a patch of rubble. The entrance, the last room and any room leading to another required room stay open.

Open **Encounters**. Set **Spawner budget** to the number of skeleton spawners to add. The preview gives deeper rooms more weight by the number of connections from the entrance. By default it counts only the path to the last room. **Include side rooms** also counts the named branches. The entrance and rooms from shared settings stay clear of these additions.

Review the proposed numbers and click **Add spawners**. This appends wall fixtures to the rooms in one edit. Existing furniture and the contents of the dungeon still apply. Change the mob under the room’s **Chamber → Furniture**. A fixture needs a free spot. **Undo** removes the additions together.

Set **Loops** to zero to prevent shortcuts. **Count** above the route length allows extra side rooms. On desktop, click **Assemble** and inspect each level. Every required connection must fit. **Random route** removes the required rooms. See [room connections](/iris/21c-generated-structures#require-rooms-and-connections) for the same thing as text.

![The Design tab of a crypt with its settings](https://media.volmitsoftware.com/iris-assets/studio/structures/dungeon.webp)

| Name | What it does |
|---|---|
| **Count**, **Levels** | How many rooms, on how many floors |
| **Branches**, **Loops** | How many rooms lie on side ways, and how many extra corridors join rooms |
| **Depth**, **Cover** | How deep the first floor lies, and how much rock stays above it |
| **Entrance** | `STAIRS`, `SHAFT` or `NONE`, and an object of yours over the way in, such as a mausoleum |
| **Corridors** | The kinds of corridors, such as a paved vault, a mine tunnel or an earthen burrow, with their width, height, doors and rails |
| **Chambers** | The kinds of rooms Iris builds, with their shape, size, ceiling, pillars and furniture. **Basin** gives a room a pool or a pit, **Gallery** a walk along its walls, and **Secret** hides it behind a wall |
| **Rooms**, **End**, **End chamber** | Rooms you built yourself, and the last room. A room with [doors](/iris/studio/54b-doors) is entered through any of them |
| **Passages** | Your own corridors, bends and stairs between the rooms, each with two doors or more |
| **Caps** | Pieces that close the doors nothing goes on from, such as a bricked-up arch |
| **Contents** | Chests, spawners and objects, for the rooms, the corridors or the last room |
| **Overgrowth**, **Lights** | Cobwebs and vines, and the share of the lamps that burn |

**Count** in **Contents** can be a curve from the entrance to the last room. Click the pencil beside it and choose **Curve** to put more chests at the far end.

### Assemblies

![The Design tab of the sunken vaults with the sketch of the whole and the settings](https://media.volmitsoftware.com/iris-assets/studio/structures/assembly.webp)

An assembly starts with one object and joins others to its doors, then to theirs. All of them are saved objects with [doors](/iris/studio/54b-doors). [Your own pieces](/iris/studio/63c-own-pieces) shows how to build them.

| Name | What it does | Default |
|---|---|---|
| **Start** | The first piece is one of these. An assembly without **Pieces** can start with an object that has no doors | |
| **Pieces** | What goes on from the doors. **Min** is binding here: a spot without room for it stays empty | |
| **Caps** | What closes the doors nothing goes on from. Without one, Iris walls them up | |
| **Count** | How many pieces, with the start and without the caps | 6 to 10, up to 256 |
| **Buried** | **True** puts the pieces below the ground. A piece with a **Sink** still stands on it, like the house of **Keep over crypts** | **False** |
| **Open corners** | How many of the four lowest corners of a buried start lie in a cave. With 1 to 3, the room opens into a cave, and spots without one stay empty | 0, up to 4 |
| **Depth** | How many blocks the floor of a buried start lies below the ground | 14 to 18, from 4 to 64 |
| **Cover** | How much ground stays above every buried piece | 3, from 1 to 32 |
| **Level land** | **True** levels the ground for the pieces on it. **False** moves no ground, and each piece takes its height from the one before | **True** |
| **Dig** | **True** clears the whole box of every piece. **False** clears its rooms only | **False** |

On the surface, the front door of the start stays open as the way in. Buried vaults have none, so give them a start that stands on the ground, or let players find them.

Themes and **Decay** do not change saved objects. Use **Block replacements** to swap their blocks. [Assemblies](/iris/21c-generated-structures#assemblies) in the Iris manual has the three templates as text, and the rules for the land they stand on.

### Settings of every kind

These stand at the end of the **Structure** tab:

| Name | What it does |
|---|---|
| **Themes** | One theme for the whole structure. Every procedural object in it follows, and so do walls and dungeon rooms |
| **Decay** | How ruined it is, from 0 to 1. A range such as 0 to 0.7 gives every village its own, from lived in to fallen in |
| **Blocks to next site** | How far its middle keeps from the middle of other structures that have this setting |
| **Radius in chunks** | How far it may reach from its start. 5 is enough for a hamlet, a walled town needs 8 or more |
| **Family** | What it looks like at a glance, for example `fort`. Iris keeps structures of one family apart. Empty means the name of its folder |
| **Loot** | Loot tables for the containers of all its objects |
| **Stands in for** | Structures of Minecraft or of a datapack, such as `minecraft:stronghold`. [Eyes of ender, maps and `/locate`](/iris/22-native-structures-datapacks#lead-eyes-of-ender-and-maps-to-your-own-structures) that look for one of them lead to this structure, and the game [spawns the mobs of the original](/iris/22-native-structures-datapacks#what-the-game-does-there) there |
| **Block replacements** | Swaps blocks in all its objects |

The [settings of generated structures](/iris/studio/settings/structure-layouts) list every value with its default and limits. [Generated structures](/iris/21c-generated-structures) shows finished examples as text.

### Who lives there

Villagers, guards and monsters come with the buildings. Give a room a piece of furniture with a **Fixture** that has a **Marker** or a **Spawner**. A [marker](/iris/studio/61-entities-loot) is a spot where a spawner file puts mobs or villagers. In a dungeon, use a **Fixture** with the block `spawner` under **Contents**.

## See the whole plan

The browser puts the buildings of a structure side by side and draws a picture of each below. The walls, rooms and corridors that Iris builds have pictures of their own. The pieces of an assembly are joined together. The slider **Decay** above the picture shows everything older, and the file stays as it is.

The [desktop app](/iris/studio/73-desktop-app) shows the plan itself in the same place, in blocks or from above, and plans it again after every change. [Go through the plan](/iris/studio/63-structures#go-through-the-plan) explains its buttons.

## Place it in the world

<div class="studio-demo">
<p><strong>A hamlet for a region</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/structures/place-editor.webm" aria-label="Adding a placement of the hamlet to a region and setting a smaller spacing" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open the structure and click **Placement** in its **Design** tab.
2. Click **Add placement** and choose where it belongs: the whole dimension, a region or a biome.
3. Type `16` under **Spacing in chunks**. The dots on the map are the places Iris tries first.
4. Click **View in 3D** to look at the land around a dot.

**Spacing in chunks** must be more than twice the **Radius in chunks**, or two of them want the same ground. [Settings of a placement](/iris/studio/63-structures#settings-of-a-placement) explains the others.

A village does not always stand right at its dot. Iris looks for dry and fairly level ground near it, and at other spots of the square if there is none. Only a square without any such ground stays empty.

To see one in the game, [export the project](/iris/studio/45-check-export#export) to your server and type:

```none
/iris goto structure hamlet
```

The command takes the name in small letters with `-` between the words, such as `old-mill` for **Old mill**. Iris takes you to the nearest one in new land. Land that exists already does not change.

## Change one that comes with Iris

The Standard Overworld has finished towns, castles, dungeons and more. They are built from the same settings, so they are good to learn from and to change.

1. Create a project from **Standard Overworld**.
2. Open the arrow beside **Towns** and click **Plains town**. Its **Design** tab shows the buildings of the town.
3. Change what you like. To keep the original, click the three dots beside its name first and then **Duplicate**.
4. Click a picture under **Objects** to change that building. The change reaches every structure that uses it, and its tab **Uses** lists them.

[Built-In Pack Structures](/iris/46-overworld-structures) lists all of them with the regions they stand in.

## When something is wrong

| What you see | What it means | What helps |
|---|---|---|
| **needs an object** in [Project issues](/iris/studio/45-check-export#project-issues) | An entry has an empty **Place** | Choose an object, or remove the entry |
| **needs objects or a center** | A site has nothing to arrange | Add an entry to **Objects** or **Center** |
| **door … leads to …, and no piece or cap has a door of that kind and size** | The way ends at this door in every plan | Add a piece with such a door, correct its **Kind** or size, or set **Leads to** to **Nothing** |
| **has no doors** | A piece of the assembly cannot be joined | [Set its doors](/iris/studio/54b-doors#set-a-door) |
| **needs a start under the ground** at **Open corners** | The start stands on the surface | Set **Buried** to **True** and the **Sink** of the start to 0 |
| **needs a sink of at least 1 in a buried assembly** at **Follow ground** | The piece lies under the ground and has none to follow | Give it a **Sink** |
| **has a door in its top or bottom and cannot follow the ground** | Its columns would come apart at that door | Switch **Follow ground** off, or take the door away |
| **does not go with ground KEEP** at **Path**, **Steps**, **Floor**, **Retaining** or **Fence** | It would be laid on the land, which `KEEP` leaves alone | Remove the setting, or choose another **Ground** |
| **… has doors, which do not go with ground KEEP** | Iris brings the ground to a door, and `KEEP` forbids that | Choose an object without [doors](/iris/studio/54b-doors), or another **Ground** |
| **KEEP only goes with a site** at **Ground** | A compound shapes the land its buildings stand on | Choose another **Ground** |
| **works only in an assembly and for the buildings of a town** at **Follow ground** | Everything else stands on level ground | Switch **Follow ground** off |
| **is SURFACE, and the biome lies only in caves** | The placement never starts | Set **Anchor** to `HEIGHT_BAND`, or move the placement to a biome on the surface |
| No dots on the map | The region or biome is not in this part of the world | Scroll on the map to see more of the world, or make **Spacing in chunks** smaller |
| `/iris goto structure` finds none | No spot nearby had level, dry ground and enough room | Smaller spacing, a smaller **Count**, or a flatter biome |
| An assembly is small, or there is none | Pieces do not fit at the doors, or one has no doors | Look at [what did not fit](/iris/studio/63-structures#what-did-not-fit) in the desktop app, or click [**Validate with Iris**](/iris/studio/45-check-export#validate-with-iris) there |
| Buildings are missing | The land or the radius had no room for all of them | Raise **Radius in chunks**, or lower **Count** |

You can export a pack with the message about `SURFACE`. The other messages in bold are errors. They have to be gone before you export, because Iris refuses such a pack.
