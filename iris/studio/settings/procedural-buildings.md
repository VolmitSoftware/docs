---
title: "Settings: Buildings in a procedural object"
description: "Walls, roofs, rooms and furniture of a procedural object"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, procedural-buildings"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

These parts of a [procedural object](/iris/studio/settings/procedural) make buildings: a whole house with rooms, or a single wall, roof or flight of steps.

How it works in the world is on [Procedural Buildings](/iris/17c-procedural-buildings).

## Building {#partbuilding}

A whole building: walls, floors, rooms, stairs, windows, doors, a roof and furniture. Its front faces south. It paints with the material roles wall, upper, gable, inner, foundation, trim, frame, floor, roof, steps, chimney, door, shutter, furniture, fence, window and light; a role without a material takes a related one, so wall, trim, floor and roof are enough.

Used by [Part: Building](/iris/studio/settings/procedural-parts#proceduralpart-building).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Width**<br>`width`{#partbuilding-width} | Blocks from side to side, with everything that sticks out, such as the eaves. | [Number, range or curve](/iris/studio/settings/values#numbers), 5 to 64 | `11` |
| **Depth**<br>`depth`{#partbuilding-depth} | Blocks from front to back, with everything that sticks out, such as the eaves and the porch. | [Number, range or curve](/iris/studio/settings/values#numbers), 5 to 64 | `11` |
| **Footprints**<br>`footprints`{#partbuilding-footprints} | The outlines to draw from. Empty makes a rectangle. | List. Each entry: one of [7 values](#values-buildingfootprint) | Empty |
| **Storeys**<br>`storeys`{#partbuilding-storeys} | How many floors it has above the ground. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 12 | `1` |
| **Wing storeys**<br>`wingStoreys`{#partbuilding-wingStoreys} | How many floors the side wings of an L, T, U or courtyard have. More than the main wing makes them towers. Unset, some are one floor lower. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 12 | Random |
| **Storey height**<br>`storeyHeight`{#partbuilding-storeyHeight} | Blocks from one floor to the next, the floor included. | [Number, range or curve](/iris/studio/settings/values#numbers), 4 to 9 | `4` |
| **Basement**<br>`basement`{#partbuilding-basement} | The chance of a basement. | Number, 0 to 1 | `0` |
| **Raised**<br>`raised`{#partbuilding-raised} | Blocks the ground floor is raised above the ground, on its foundation. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 3 | `0` |
| **Jetty**<br>`jetty`{#partbuilding-jetty} | Blocks the upper floors reach out over the front. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |
| **Taper**<br>`taper`{#partbuilding-taper} | Blocks each side steps in from one floor to the next, on a building of one piece. 0.5 steps in every second floor. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |
| **Crown**<br>`crown`{#partbuilding-crown} | Blocks the top floor reaches out all around on a building of one piece, carried by stones. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |
| **Lean**<br>`lean`{#partbuilding-lean} | Blocks the walls lean over to one side on every floor, sloping block by block. The plot needs that much room beside a ground floor of 7; with less they lean less. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 3 | `0` |
| **Lean side**<br>`leanSide`{#partbuilding-leanSide} | The side it leans over to. Unset, each building draws left or right, or forward on a plot much deeper than wide. | `EAST`, `WEST`, `NORTH` or `SOUTH`, see [what they do](#values-leanside) | Random |
| **Sway**<br>`sway`{#partbuilding-sway} | Blocks each floor is pushed off the middle, each to another side, so the building bends about as it rises. The plot needs that much room on every side. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 2 | `0` |
| **Swell**<br>`swell`{#partbuilding-swell} | Blocks the walls move out on every side for each floor, little below and more towards the top, like a trumpet. The top gets at most twice as wide as the ground floor. Not for a U or a courtyard. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 2 | `0` |
| **Foot**<br>`foot`{#partbuilding-foot} | Blocks the walls spread out where they meet the ground, like roots. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 4 | `0` |
| **Skirt**<br>`skirt`{#partbuilding-skirt} | Blocks a small roof reaches out from the walls at every upper floor. Its corners sweep up like those of the main roof. A building with these has no balcony. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 3 | `0` |
| **Oriels**<br>`oriels`{#partbuilding-oriels} | The chance of bay windows: large windows that stand one or two blocks out of a wall, over each other on one or more floors, on a base or on carved stones and with a small roof. The plot needs a block or two of room for them. Not together with a skirt. | Number, 0 to 1 | `0` |
| **Galleries**<br>`galleries`{#partbuilding-galleries} | The chance that a round balcony with a railing runs all the way around a `ROUND` or `OCTAGON` building at one or two of its floors, on a thick stone that narrows towards the wall. It needs two floors and a plot 13 or more wide, 17 for rooms of some size. Not together with a skirt. | Number, 0 to 1 | `0` |
| **Turret**<br>`turret`{#partbuilding-turret} | The chance of a slim turret for the stairs, a floor taller than the rest, against a building of one piece. A building with a turret has no taper or crown, and one that leans, sways or swells has none of the three. | Number, 0 to 1 | `0` |
| **Lean to**<br>`leanTo`{#partbuilding-leanTo} | The chance of a low room under a sloping roof against a building of one piece that does not lean, sway or swell. | Number, 0 to 1 | `0` |
| **Frames**<br>`frames`{#partbuilding-frames} | What may stand out of the walls. Each building draws one; empty leaves the walls plain. | List. Each entry: one of [7 values](#values-buildingframe) | Empty |
| **Bay**<br>`bay`{#partbuilding-bay} | Blocks of wall between two posts. Windows sit in the middle of each. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 9 | `3` |
| **Beam ends**<br>`beamEnds`{#partbuilding-beamEnds} | If true the ends of the floor beams stick out of the front and back walls. | `true` or `false` | `false` |
| **Chimneys**<br>`chimneys`{#partbuilding-chimneys} | The kinds of chimneys it may have over a room with a fireplace. Empty gives a plain one. | List. Each entry: [chimney](#buildingchimney) | Empty |
| **Mixed windows**<br>`mixedWindows`{#partbuilding-mixedWindows} | If true every bay draws its own kind of window from the list, at its own height above the floor, so that no two need to be alike. | `true` or `false` | `false` |
| **Slanted windows**<br>`slantedWindows`{#partbuilding-slantedWindows} | The chance that each slanted part of the walls of a `ROUND` or `OCTAGON` building has a window, one block of glass wide. | Number, 0 to 1 | `0` |
| **Windows**<br>`windows`{#partbuilding-windows} | The kinds of windows it may have. Each building draws one for all its windows, or one for each with [`mixedWindows`](#partbuilding-mixedWindows). | List. Each entry: [windows](#buildingwindows) | Empty |
| **Doors**<br>`doors`{#partbuilding-doors} | The front doors it may have. Each building draws one. | List. Each entry: [front door](#buildingdoor) | Empty |
| **Roofs**<br>`roofs`{#partbuilding-roofs} | The roofs it may have, over the building's own width and depth. Each building draws one; empty makes a gable roof. | List. Each entry: [roof](#partroof) | Empty |
| **Wing roofs**<br>`wingRoofs`{#partbuilding-wingRoofs} | The roofs turrets, and side wings that end higher or lower than the main wing, may have. Empty makes them like the main one. | List. Each entry: [roof](#partroof) | Empty |
| **Roof salt**<br>`roofSalt`{#partbuilding-roofSalt} | A nonzero number gives the main and wing roofs their own random draws. Change it to redraw the roofs. Zero uses the building's draws. | Whole number | `0` |
| **Open roof**<br>`openRoof`{#partbuilding-openRoof} | If true the top floor is open to the roof, with beams across. | `true` or `false` | `false` |
| **Dormers**<br>`dormers`{#partbuilding-dormers} | The chance a sloped roof has windows built out of it. | Number, 0 to 1 | `0` |
| **Attic**<br>`attic`{#partbuilding-attic} | The chance that the space under a `GABLE`, `GAMBREL`, `HIP` or `MANSARD` roof is a floor of its own, with rooms for upper floors. The roof has to leave 4 blocks under its ridge. | Number, 0 to 1 | `0` |
| **Balcony**<br>`balcony`{#partbuilding-balcony} | The chance of a balcony over the front door. | Number, 0 to 1 | `0` |
| **Room size**<br>`roomSize`{#partbuilding-roomSize} | Blocks of floor a room should have. Larger floors are split into rooms of about this size. | [Number, range or curve](/iris/studio/settings/values#numbers), 6 to 4096 | `16` |
| **Rooms**<br>`rooms`{#partbuilding-rooms} | The rooms to pick from. Empty leaves them bare. | List. Each entry: [room](#buildingroom) | Empty |
| **Furniture salt**<br>`furnitureSalt`{#partbuilding-furnitureSalt} | A nonzero number gives furniture placement its own random draws. Change it to refurnish the rooms. Zero uses the building's draws. | Whole number | `0` |

## Chimney {#buildingchimney}

The chimney over the fireplace of a building. It uses the chimney role.

Used by [Building: Chimneys](#partbuilding-chimneys).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Width**<br>`width`{#buildingchimney-width} | Blocks from side to side. From 2 on it is a stack of stone two or more blocks deep that stands on a wider foot on the ground, and 3 smokes. Where the plot has no room for it the chimney is narrower. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 3 | `1` |
| **Rise**<br>`rise`{#buildingchimney-rise} | Blocks it stands above the roof around it. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 12 | `2` |
| **Crooked**<br>`crooked`{#buildingchimney-crooked} | If true it steps to the side once or twice on its way up. It rises 3 blocks above the roof or more then. | `true` or `false` | `false` |
| **Pots**<br>`pots`{#buildingchimney-pots} | If true pots stand on top of it, some taller than others. | `true` or `false` | `false` |

## Windows {#buildingwindows}

The windows of a building. Each sits in the middle of its bay, above the ones below it.

Used by [Building: Windows](#partbuilding-windows).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Width**<br>`width`{#buildingwindows-width} | Blocks from side to side, held to what the bay has room for. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 9 | `1` |
| **Height**<br>`height`{#buildingwindows-height} | Blocks from bottom to top, held to the height of the floor. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 9 | `2` |
| **Chance**<br>`chance`{#buildingwindows-chance} | The chance a bay has a window. | Number, 0 to 1 | `0.9` |
| **Sills**<br>`sills`{#buildingwindows-sills} | If true a sill sticks out below each window. | `true` or `false` | `true` |
| **Lintels**<br>`lintels`{#buildingwindows-lintels} | If true a beam of the trim role lies in the wall above each window. | `true` or `false` | `false` |
| **Surrounds**<br>`surrounds`{#buildingwindows-surrounds} | If true the wall all around each window is of the trim role. | `true` or `false` | `false` |
| **Shape**<br>`shape`{#buildingwindows-shape} | The outline of the glass. A window too small for it takes the nearest one that fits. | `SQUARE`, `ARCHED`, `POINTED` or `ROUND`, see [what they do](#values-openingshape) | `SQUARE` |
| **Shutters**<br>`shutters`{#buildingwindows-shutters} | The chance a building has shutters beside its windows. | Number, 0 to 1 | `0` |
| **Boxes**<br>`boxes`{#buildingwindows-boxes} | The chance a window has a box of plants instead of a sill. | Number, 0 to 1 | `0` |

## Front door {#buildingdoor}

The front door of a building. It uses the door role.

Used by [Building: Doors](#partbuilding-doors).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Width**<br>`width`{#buildingdoor-width} | Blocks from side to side. 2 is a double door, 3 a barn door that stands open. | Whole number, 1 to 3 | `1` |
| **Open**<br>`open`{#buildingdoor-open} | If true the doorway stands open, without a door in it. | `true` or `false` | `false` |
| **Shape**<br>`shape`{#buildingdoor-shape} | The outline of the doorway. `ARCHED` rounds off double doors. `ROUND` and `POINTED` set the door into a wider ring of stairs and fill the rest with the door role; where the wall is too short for that the doorway is `SQUARE`. | `SQUARE`, `ARCHED`, `POINTED` or `ROUND`, see [what they do](#values-openingshape) | `SQUARE` |
| **Surround**<br>`surround`{#buildingdoor-surround} | If true a ring of the foundation role stands out from the wall around the doorway. | `true` or `false` | `false` |
| **Porch**<br>`porch`{#buildingdoor-porch} | What shelters it. | `NONE`, `CANOPY` or `PORCH`, see [what they do](#values-buildingporch) | `NONE` |
| **Light**<br>`light`{#buildingdoor-light} | If true a light hangs beside it. | `true` or `false` | `true` |

## Roof {#partroof}

A roof over the part it grows from, or over its own width and depth. It paints with the roles roof, trim for its edges and gable for the walls under its ends.

Used by [Building: Roofs](#partbuilding-roofs), [Building: Wing roofs](#partbuilding-wingRoofs), [Part: Roof](/iris/studio/settings/procedural-parts#proceduralpart-roof), [Towers: Roofs](/iris/studio/settings/structure-layouts#walltowers-roofs).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Width**<br>`width`{#partroof-width} | Blocks from side to side. Unset, it covers its parent. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 64 | As the part it belongs to |
| **Depth**<br>`depth`{#partroof-depth} | Blocks from front to back. Unset, it covers its parent. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 64 | As the part it belongs to |
| **Shape**<br>`shape`{#partroof-shape} | The shape. | One of [11 values](#values-roofshape) | `GABLE` |
| **Round**<br>`round`{#partroof-round} | If true it covers a round plan, such as a round box. Every shape but `GABLE`, `HIP`, `GAMBREL` and `SHED` can. | `true` or `false` | `false` |
| **Ridge**<br>`ridge`{#partroof-ridge} | Which way the ridge of a gable, gambrel or shed roof runs. | `LONG`, `SIDEWAYS` or `FRONT_TO_BACK`, see [what they do](#values-roofridge) | `LONG` |
| **Pitch**<br>`pitch`{#partroof-pitch} | Blocks it rises for every block inward: 0.5 is shallow, 1 is one stair per block, 2 is steep. | [Number, range or curve](/iris/studio/settings/values#numbers), 0.25 to 4 | `1` |
| **Overhang**<br>`overhang`{#partroof-overhang} | Blocks it reaches past the walls. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 3 | `1` |
| **Flare**<br>`flare`{#partroof-flare} | Blocks from the edge over which it rises at half the pitch, so the eaves flare out. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 64 | `0` |
| **Parapet**<br>`parapet`{#partroof-parapet} | Blocks the parapet of a flat roof stands above the deck. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 9 | `1` |
| **Battlements**<br>`battlements`{#partroof-battlements} | If true the parapet of a flat roof has battlements. | `true` or `false` | `false` |
| **Bend**<br>`bend`{#partroof-bend} | Blocks the tip of a witch hat, cone or onion hangs over to a side, or the ridge of a gable, hip, gambrel or mansard roof leans over. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 12 | `0` |
| **Tilt**<br>`tilt`{#partroof-tilt} | Blocks one end of the ridge of a gable, hip, gambrel or mansard roof is higher than the other. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 8 | `0` |
| **Bulge**<br>`bulge`{#partroof-bulge} | Blocks an onion or a mushroom swells past its edge. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 6 | `2` |
| **Sweep**<br>`sweep`{#partroof-sweep} | Blocks the corners of the eaves curl up on a gable, hip, gambrel, mansard or shed roof. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 4 | `0` |
| **Sag**<br>`sag`{#partroof-sag} | Blocks the middle of the ridge of a gable, hip or gambrel roof hangs below its ends. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 4 | `0` |
| **Spots**<br>`spots`{#partroof-spots} | How much of a mushroom is covered in spots of the role spot. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | `0` |
| **Finial**<br>`finial`{#partroof-finial} | Blocks the posts on its tip, the ends of its ridge or the corners of its flat top are tall. They paint with the role finial. Unset, a dome or a steep roof ends in one block of the role trim. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 8 | Fitted |
| **Crest**<br>`crest`{#partroof-crest} | If true a railing of the role finial runs along the ridge or around the flat top. | `true` or `false` | `false` |
| **Lanterns**<br>`lanterns`{#partroof-lanterns} | If true a light of the role light hangs under every corner of the eaves of a gable, hip, gambrel, mansard or shed roof. | `true` or `false` | `false` |
| **Ribs**<br>`ribs`{#partroof-ribs} | Stripes of the role spot that run from the edge of a dome, onion, cone or witch hat to its tip. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 24 | `0` |
| **Twist**<br>`twist`{#partroof-twist} | Turns the stripes make on their way up. 0 runs them straight, 0.5 half around. | [Number, range or curve](/iris/studio/settings/values#numbers), -2 to 2 | `0` |
| **Turrets**<br>`turrets`{#partroof-turrets} | How many small turrets with pointed caps stand on the brim of a witch hat or cone. A roof less than about 7 blocks wide has no room for them. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 4 | `0` |
| **When**<br>`when`{#partroof-when} | What has to hold for a building to draw it among its roofs. A roof that is a part of its own has the part's "when" instead. | [Condition](/iris/studio/settings/procedural-parts#proceduralcondition) | Not set |

## Room {#buildingroom}

A kind of room, with what stands in it.

Used by [Building: Rooms](#partbuilding-rooms).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Name**<br>`name`{#buildingroom-name} | What it is, such as kitchen or bedroom. | Text | Empty |
| **Weight**<br>`weight`{#buildingroom-weight} | How often it is picked compared to the others that fit. | Whole number, 1 to 1000 | `1` |
| **Least**<br>`least`{#buildingroom-least} | How many a building gets, in its larger rooms, before others are picked. Where there are too few rooms, one is cut off from a large one. | Whole number, 0 to 256 | `0` |
| **Most**<br>`most`{#buildingroom-most} | The most a building has while another kind fits; 0 for no limit. Rooms left over take the kind with the highest most, then the highest weight. | Whole number, 0 to 256 | `0` |
| **Smallest**<br>`smallest`{#buildingroom-smallest} | The smallest floor it fits on, in blocks. | Whole number, 1 to 4096 | `4` |
| **Largest**<br>`largest`{#buildingroom-largest} | The largest floor it fits on, in blocks; 0 for any. | Whole number, 0 to 4096 | `0` |
| **Levels**<br>`levels`{#buildingroom-levels} | The floors it may be on. Empty allows all of them. | List. Each entry: `GROUND`, `UPPER` or `BASEMENT`, see [what they do](#values-roomlevel) | Empty |
| **Entrance**<br>`entrance`{#buildingroom-entrance} | If true the front door may open into it. | `true` or `false` | `true` |
| **Hearth**<br>`hearth`{#buildingroom-hearth} | If true it has a fireplace, with a chimney through the roof. A building has one. | `true` or `false` | `false` |
| **Furniture**<br>`furniture`{#buildingroom-furniture} | What stands in it. Pieces named first are placed first. | List. Each entry: [furniture](#roomfurniture) | Empty |
| **Beside**<br>`beside`{#buildingroom-beside} | Prefer a room with an interior door to this named kind. Put required rooms first, for example kitchen before pantry. | Text | Empty |

## Furniture {#roomfurniture}

A piece of furniture. It is left out where it would block a door, the stairs or the only way through a room.

Used by [Room: Furniture](#buildingroom-furniture), [Contents of a dungeon: Furniture](/iris/studio/settings/structure-layouts#dungeoncontent-furniture), [Room of a dungeon: Furniture](/iris/studio/settings/structure-layouts#dungeonroom-furniture).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Blocks**<br>`blocks`{#roomfurniture-blocks} | Its blocks. | List. Each entry: [block of a piece of furniture](#furnitureblock) | **Required** |
| **At**<br>`at`{#roomfurniture-at} | Where in the room it goes. | One of [8 values](#values-furniturespot) | `WALL` |
| **Count**<br>`count`{#roomfurniture-count} | How many the room gets, as far as there is space. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 64 | `1` |
| **Row**<br>`row`{#roomfurniture-row} | How many stand side by side, such as a row of shelves. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 64 | `1` |
| **Chance**<br>`chance`{#roomfurniture-chance} | The chance the room has it. | Number, 0 to 1 | `1` |
| **When**<br>`when`{#roomfurniture-when} | What has to hold for the room to have it. | [Condition](/iris/studio/settings/procedural-parts#proceduralcondition) | Not set |

## Block of a piece of furniture {#furnitureblock}

One block of a piece, placed as seen when looking at its front from the room, or from the south outdoors. Set a fixture for a block of its own, or a role to cut one from a material.

Used by [Furniture: Blocks](#roomfurniture-blocks), [Part: Blocks](/iris/studio/settings/procedural-parts#proceduralpart-blocks).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Right**<br>`right`{#furnitureblock-right} | Blocks to the right of the piece's spot; negative is to the left. | Whole number, -64 to 64 | `0` |
| **Up**<br>`up`{#furnitureblock-up} | Blocks above the floor or the ground. Under the ceiling, blocks below it. | Whole number, -64 to 64 | `0` |
| **Out**<br>`out`{#furnitureblock-out} | Blocks out from the wall, or toward the front. | Whole number, -64 to 64 | `0` |
| **Fixture**<br>`fixture`{#furnitureblock-fixture} | The block, with what it holds. A bed brings its other half. A direction written on the block counts with its front to the south and turns with the piece. | [Block with contents](/iris/studio/settings/procedural-parts#proceduralfixture) | Not set |
| **Role**<br>`role`{#furnitureblock-role} | The material role the block is cut from when it has no fixture. Unset, it is furniture in a room and the part's own role outdoors. | Text | Empty |
| **Form**<br>`form`{#furnitureblock-form} | What it is cut to when it has no fixture. | One of [13 values](#values-blockform) | `FULL` |
| **Turn**<br>`turn`{#furnitureblock-turn} | Degrees it is turned clockwise from facing the front. | Whole number: `0`, `90`, `180` or `270` | `0` |
| **Upper**<br>`upper`{#furnitureblock-upper} | If true a slab, stair or trapdoor takes the upper half of its spot. | `true` or `false` | `false` |
| **Marker**<br>`marker`{#furnitureblock-marker} | The marker placed on it when it has no fixture, such as one that lays a cushion on a chair. | Name of a file in [`markers`](/iris/studio/settings/markers) | Empty |

## Cut blocks of a material {#materialforms}

The cut blocks of a material, for a block whose stairs, slabs or doors should be of something else. Iris finds the ones left out by the block's name.

Used by [Material: Forms](/iris/studio/settings/procedural-parts#proceduralmaterial-forms).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Stairs**<br>`stairs`{#materialforms-stairs} | The stairs. | [Block](/iris/studio/80-settings#block) | Empty |
| **Slab**<br>`slab`{#materialforms-slab} | The slab. | [Block](/iris/studio/80-settings#block) | Empty |
| **Wall**<br>`wall`{#materialforms-wall} | The wall post. | [Block](/iris/studio/80-settings#block) | Empty |
| **Fence**<br>`fence`{#materialforms-fence} | The fence. | [Block](/iris/studio/80-settings#block) | Empty |
| **Gate**<br>`gate`{#materialforms-gate} | The fence gate. | [Block](/iris/studio/80-settings#block) | Empty |
| **Pane**<br>`pane`{#materialforms-pane} | The glass pane or bars. | [Block](/iris/studio/80-settings#block) | Empty |
| **Door**<br>`door`{#materialforms-door} | The door. | [Block](/iris/studio/80-settings#block) | Empty |
| **Trapdoor**<br>`trapdoor`{#materialforms-trapdoor} | The trapdoor. | [Block](/iris/studio/80-settings#block) | Empty |
| **Button**<br>`button`{#materialforms-button} | The button. | [Block](/iris/studio/80-settings#block) | Empty |
| **Pressure plate**<br>`pressurePlate`{#materialforms-pressurePlate} | The pressure plate. | [Block](/iris/studio/80-settings#block) | Empty |
| **Carpet**<br>`carpet`{#materialforms-carpet} | The carpet. | [Block](/iris/studio/80-settings#block) | Empty |

## Box {#partbox}

A square or round block of material, such as a floor, a plinth, a stepped pyramid or a hollow room. The front and whatever stands on it follow its box.

Used by [Part: Box](/iris/studio/settings/procedural-parts#proceduralpart-box).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Width**<br>`width`{#partbox-width} | Blocks from side to side. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 64 | `5` |
| **Height**<br>`height`{#partbox-height} | Blocks from bottom to top. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 64 | `4` |
| **Depth**<br>`depth`{#partbox-depth} | Blocks from front to back. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 64 | `5` |
| **Round**<br>`round`{#partbox-round} | If true it is round instead of square. | `true` or `false` | `false` |
| **Taper**<br>`taper`{#partbox-taper} | Blocks each side leans in for every block up: 0.25 is a sturdy plinth, 1 a pyramid. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 64 | `0` |
| **Walls**<br>`walls`{#partbox-walls} | How thick the walls are when it is hollow. Unset, it is solid. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 64 | Not set |
| **Floor**<br>`floor`{#partbox-floor} | If true a hollow box has a floor of the floor role. | `true` or `false` | `true` |
| **Lid**<br>`lid`{#partbox-lid} | If true a hollow box is closed at the top. | `true` or `false` | `false` |
| **Form**<br>`form`{#partbox-form} | What its blocks are cut to, such as fences around a pen. | One of [13 values](#values-blockform) | `FULL` |

## Drawing {#partdrawing}

Blocks drawn layer by layer as rows of characters, like a floor plan for every height. It stands centered on its spot like a box, and its front is to the south.

Used by [Part: Drawing](/iris/studio/settings/procedural-parts#proceduralpart-drawing).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Legend**<br>`legend`{#partdrawing-legend} | What the characters in the rows stand for. | List. Each entry: [symbol of a drawing](#drawingsymbol) | **Required** |
| **Layers**<br>`layers`{#partdrawing-layers} | The layers from the bottom to the top. | List. Each entry: [layer of a drawing](#drawinglayer) | **Required** |

## Symbol of a drawing {#drawingsymbol}

What a character in the rows of a drawing stands for. Set a fixture for a block of its own, or a role to cut one from a material.

Used by [Drawing: Legend](#partdrawing-legend).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Symbol**<br>`symbol`{#drawingsymbol-symbol} | The character in the rows, anything but a space. Four characters, such as ^>v<, stand for the block turned by 0, 90, 180 and 270 degrees. | Text | **Required** |
| **Clear**<br>`clear`{#drawingsymbol-clear} | If true it takes away what earlier parts placed there, such as the inside of a room. Below the ground the object stands on, the position is dug out. | `true` or `false` | `false` |
| **Fixture**<br>`fixture`{#drawingsymbol-fixture} | The block, with what it holds. A bed brings its other half. A direction written on the block counts with its front to the south and turns with the drawing. | [Block with contents](/iris/studio/settings/procedural-parts#proceduralfixture) | Not set |
| **Role**<br>`role`{#drawingsymbol-role} | The material role the block is cut from when it has no fixture. Unset, it is the part's own role. | Text | Empty |
| **Form**<br>`form`{#drawingsymbol-form} | What it is cut to when it has no fixture. | One of [13 values](#values-blockform) | `FULL` |
| **Turn**<br>`turn`{#drawingsymbol-turn} | Degrees it is turned clockwise from facing the front. Stairs and beds have their back to the first row at 0. Set it on a whole block to lay a log down; unset, logs stand. | Whole number: `0`, `90`, `180` or `270` | Not set |
| **Upper**<br>`upper`{#drawingsymbol-upper} | If true a slab, stair or trapdoor takes the upper half of its spot. | `true` or `false` | `false` |
| **Marker**<br>`marker`{#drawingsymbol-marker} | The marker placed on it when it has no fixture, such as one that lays a cushion on a chair. | Name of a file in [`markers`](/iris/studio/settings/markers) | Empty |

## Layer of a drawing {#drawinglayer}

One layer of a drawing, or several alike on top of each other. A layer without rows leaves its height as it is.

Used by [Drawing: Layers](#partdrawing-layers).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Rows**<br>`rows`{#drawinglayer-rows} | The layer seen from above: the first row is the back, the last the front, the south. Each character is one block, from left to right. A space changes nothing there. | List of texts | Empty |
| **Height**<br>`height`{#drawinglayer-height} | Blocks up the rows repeat for. | Whole number, 1 to 128 | `1` |
| **Right**<br>`right`{#drawinglayer-right} | Empty columns left of the rows, so they need not be written as spaces. | Whole number, 0 to 128 | `0` |
| **Out**<br>`out`{#drawinglayer-out} | Empty rows behind the first one, so they need not be written. | Whole number, 0 to 128 | `0` |

## Steps {#partsteps}

Steps up from this spot, straight or winding. They paint with the part's own role, and railings with the fence role.

Used by [Part: Steps](/iris/studio/settings/procedural-parts#proceduralpart-steps).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Shape**<br>`shape`{#partsteps-shape} | Straight or winding. | `STRAIGHT` or `SPIRAL`, see [what they do](#values-stepsshape) | `STRAIGHT` |
| **Height**<br>`height`{#partsteps-height} | Blocks it climbs. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 64 | `5` |
| **Width**<br>`width`{#partsteps-width} | Blocks from side to side. For winding steps, blocks from the post to the outside. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 64 | `2` |
| **Solid**<br>`solid`{#partsteps-solid} | If true straight steps stand on solid blocks down to the ground. | `true` or `false` | `true` |
| **Railing**<br>`railing`{#partsteps-railing} | If true straight steps have a railing on both sides. | `true` or `false` | `false` |

## Wall {#partwall}

A straight wall running from side to side, with openings, pillars, battlements or a broken top. Its front faces south.

Used by [Part: Wall](/iris/studio/settings/procedural-parts#proceduralpart-wall).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Length**<br>`length`{#partwall-length} | Blocks from end to end. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 64 | `9` |
| **Height**<br>`height`{#partwall-height} | Blocks from bottom to top, without battlements. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 64 | `4` |
| **Thickness**<br>`thickness`{#partwall-thickness} | Blocks from front to back. Battlements on a wall three or more blocks thick leave a walk behind them. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 64 | `1` |
| **Openings**<br>`openings`{#partwall-openings} | The openings through it. | List. Each entry: [openings in a wall](#wallgaps) | Empty |
| **Battlements**<br>`battlements`{#partwall-battlements} | If true the top has battlements. | `true` or `false` | `false` |
| **Coping**<br>`coping`{#partwall-coping} | If true a ledge of the trim role covers the top. | `true` or `false` | `false` |
| **Pillars**<br>`pillars`{#partwall-pillars} | Blocks from one pillar in front of the wall to the next. Unset, it has none. | [Number, range or curve](/iris/studio/settings/values#numbers), 2 to 64 | Not set |
| **Sloped**<br>`sloped`{#partwall-sloped} | If true the pillars slope back to the wall below its top, like buttresses. | `true` or `false` | `false` |
| **Broken**<br>`broken`{#partwall-broken} | How much of the top has crumbled away. | Number, 0 to 1 | `0` |

## Openings in a wall {#wallgaps}

Openings at even distances along a wall, such as a gate, a row of windows or arrow slits.

Used by [Wall: Openings](#partwall-openings).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Count**<br>`count`{#wallgaps-count} | How many there are, as far as they fit. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 64 | `1` |
| **Width**<br>`width`{#wallgaps-width} | Blocks from side to side. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 64 | `1` |
| **Height**<br>`height`{#wallgaps-height} | Blocks from bottom to top. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 64 | `2` |
| **Sill**<br>`sill`{#wallgaps-sill} | Blocks of wall under each. 0 makes a doorway. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 64 | `1` |
| **Shape**<br>`shape`{#wallgaps-shape} | The outline of each. | `SQUARE`, `ARCHED`, `POINTED` or `ROUND`, see [what they do](#values-openingshape) | `SQUARE` |
| **Filled**<br>`filled`{#wallgaps-filled} | If true it is filled with the window role: panes or bars. | `true` or `false` | `false` |

## Values to choose from {#choices}

### Symbol of a drawing, Form {#values-blockform}

Used by [Symbol of a drawing: Form](#drawingsymbol-form), [Block of a piece of furniture: Form](#furnitureblock-form), [Box: Form](#partbox-form).

| Value | What it does |
|---|---|
| `FULL` | The block as the material names it. |
| `WHOLE` | The block that fills its whole space, for a material that names a glass pane. |
| `STAIRS` | Stairs. |
| `SLAB` | A slab. |
| `WALL` | A wall post, or a fence for wood. |
| `FENCE` | A fence, or a wall post for stone. |
| `FENCE_GATE` | A fence gate. |
| `PANE` | A glass pane or bars. |
| `DOOR` | Half of a door. |
| `TRAPDOOR` | A trapdoor. |
| `BUTTON` | A button. |
| `PRESSURE_PLATE` | A pressure plate. |
| `CARPET` | A carpet, or a slab for what has none. |

### Building, Footprints {#values-buildingfootprint}

Used by [Building: Footprints](#partbuilding-footprints).

| Value | What it does |
|---|---|
| `RECTANGLE` | One block of rooms. |
| `L` | A main wing at the back with one wing coming forward at a corner. Needs about 10 by 10 blocks. |
| `T` | A main wing with one wing out of its middle, to the front or the back. Needs about 13 blocks of width. |
| `U` | A main wing at the back with a wing coming forward at each side. Needs about 15 blocks of width. |
| `COURTYARD` | Four wings around an open court. Needs about 15 by 15 blocks. |
| `OCTAGON` | An eight-sided tower. |
| `ROUND` | A round tower. |

### Building, Frames {#values-buildingframe}

Used by [Building: Frames](#partbuilding-frames).

| Value | What it does |
|---|---|
| `NONE` | Plain walls. |
| `CORNERS` | Posts of the frame role at the corners, with a band around every floor. |
| `COURSES` | Ledges of the trim role around every second floor, with a flat band around the others. Suits tall towers of any outline. |
| `TIMBER` | Posts between every bay, beams around every floor and braces: half-timbering. |
| `QUOINS` | Long and short corner stones of the trim role in turn, with a ledge around every floor and under the eaves. |
| `PILASTERS` | Shallow columns in front of the wall between every bay. |
| `BUTTRESSES` | Sloped supports against the wall between every bay, like a church. |

### Front door, Porch {#values-buildingporch}

Used by [Front door: Porch](#buildingdoor-porch).

| Value | What it does |
|---|---|
| `NONE` | Nothing but a step. |
| `CANOPY` | A small roof over the door. |
| `PORCH` | A roof on two posts, two blocks deep. |

### Furniture, At {#values-furniturespot}

Used by [Furniture: At](#roomfurniture-at), [Contents of a dungeon: At](/iris/studio/settings/structure-layouts#dungeoncontent-at).

| Value | What it does |
|---|---|
| `WALL` | With its back to a wall. |
| `CORNER` | In a corner, with its back to a wall. |
| `FAR_WALL` | With its back to the wall opposite the door, in the middle of it first, such as an altar or a throne. |
| `MIDDLE` | Away from the walls. |
| `ROWS` | In rows across the room that face away from the door, with a way through the middle, such as pews. Its count is the number of rows. |
| `CEILING` | Hanging from the ceiling, over the middle first. |
| `HIGH_ON_WALL` | On the wall at head height, where nobody bumps into it. |
| `FLOOR` | Flat on the floor, such as a rug people walk over. |

### Building, Lean side {#values-leanside}

Used by [Building: Lean side](#partbuilding-leanSide).

| Value | What it does |
|---|---|
| `EAST` | To the right for someone who looks at the front door. |
| `WEST` | To the left for someone who looks at the front door. |
| `NORTH` | Back, away from the front door. |
| `SOUTH` | Forward, over the front door. |

### Front door, Shape {#values-openingshape}

Used by [Front door: Shape](#buildingdoor-shape), [Windows: Shape](#buildingwindows-shape), [Openings in a wall: Shape](#wallgaps-shape).

| Value | What it does |
|---|---|
| `SQUARE` | Straight corners. |
| `ARCHED` | The two top corners rounded off by stairs, from two blocks wide on. |
| `POINTED` | Narrowing to a tip of stairs, like the windows of a church. Needs three blocks from side to side and from bottom to top, a wide one more; smaller ones are `ARCHED`. |
| `ROUND` | All corners closed by stairs, so that it reads as a circle. Needs three blocks from side to side and from bottom to top; smaller ones are `ARCHED`. |

### Roof, Ridge {#values-roofridge}

Used by [Roof: Ridge](#partroof-ridge).

| Value | What it does |
|---|---|
| `LONG` | Along the longer walls. |
| `SIDEWAYS` | From side to side, so the front has an eave. |
| `FRONT_TO_BACK` | From front to back, so the front has a gable. |

### Roof, Shape {#values-roofshape}

Used by [Roof: Shape](#partroof-shape).

| Value | What it does |
|---|---|
| `GABLE` | Two slopes that meet in a ridge, with a wall under each end. |
| `HIP` | A slope on every side. |
| `GAMBREL` | Two slopes that start steep and flatten toward the ridge, like a barn. |
| `MANSARD` | Steep sides that sweep out at the eaves, around a flat top. |
| `SHED` | One slope, from low at the front to high at the back. |
| `FLAT` | A flat deck behind a parapet. |
| `CONE` | A pointed roof over a round tower. Over square walls it is a pyramid. |
| `DOME` | A dome. |
| `WITCH_HAT` | A broad brim around a steep cone that curves inward to a long tip. |
| `ONION` | A dome that swells past the walls and draws in to a needle. |
| `MUSHROOM` | The cap of a toadstool, with its rim curled down and gills under it. |

### Room, Levels {#values-roomlevel}

Used by [Room: Levels](#buildingroom-levels).

| Value | What it does |
|---|---|
| `GROUND` | The ground floor. |
| `UPPER` | Any floor above the ground floor. |
| `BASEMENT` | Below the ground. |

### Steps, Shape {#values-stepsshape}

Used by [Steps: Shape](#partsteps-shape).

| Value | What it does |
|---|---|
| `STRAIGHT` | A straight flight that climbs from the front to the back. |
| `SPIRAL` | Around a post in the middle, up through the space it stands in. |
