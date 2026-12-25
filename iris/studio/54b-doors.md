---
title: "Iris Studio: Doors"
description: "Mark the doorways and the markers of your own rooms and houses, so that Iris can join them and bring their creatures along"
published: true
date: 2026-12-25T18:00:00.000Z
tags: "iris, iris-studio, objects, doors, structures, dungeons"
editor: markdown
dateCreated: 2026-12-25T00:00:00.000Z
---

A door tells Iris where the way into an object is. With doors on your halls, stairs and rooms, Iris joins them wall to wall into [assemblies and dungeons](/iris/studio/63b-generated-structures#assemblies). In a town, the path to a house leads to its front door.

Trees, rocks and camps need no doors. [Your own pieces](/iris/studio/63c-own-pieces) shows the whole way from a build in Minecraft to a finished structure.

## Set a door

<div class="studio-demo">
<p><strong>A doorway with one click</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/structures/doors-set-editor.webm" aria-label="Clicking Add door and then the opening in a wall, after which a glass door of the same size stands in it" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open the object in **Pack** and click its tab **Design**.
2. Turn the picture with the right mouse button until you see the wall.
3. Click **Add door** above the picture. The line beside it says **Click a side**.
4. Click the opening. Studio measures it and puts a door of the same size there. In a closed wall you get a door 1 wide and 2 high. A click on the roof or the floor makes a door that leads up or down.
5. Repeat it for every way into the room.

If the place is hard to reach, click **North**, **East**, **South**, **West**, **Up** or **Down** instead. The door then stands in the middle of that side. **Cancel** or `Esc` ends without a door.

Studio shows a door as colored glass with a carpet in front of it. The carpet lies on the outside and points the way out.

| Color | Meaning |
|---|---|
| Lime | A door |
| Light blue | A [marker](#set-a-marker) |
| Yellow | The door or marker you have chosen |
| Red | A door or marker with a [problem](#when-a-door-or-marker-is-red) |

## Change a door

Click a door in the picture or in the list.

![An object with its doors and ten numbered places](https://media.volmitsoftware.com/iris-assets/studio/structures/doors.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Doors** | Shows or hides the glass |
| 2 | **Add door** | Adds one |
| 3 | A door | Click it to choose it |
| 4 | The list | Every door with its side, its size and its kind. Behind the arrow › stand the kinds it leads to |
| 5 | **North**, **East**, **South**, **West**, **Up**, **Down** | The side it leads out of. A click moves the door to the middle of another side |
| 6 | **X**, **Y**, **Z** | The lowest block of the opening at its western end, or at its northern end on the east and west sides. In a roof or a floor, its north-western corner. Counted from the lowest north-western corner of the object, which is 0, 0, 0 |
| 7 | **Width**, **Height**, **Kind** | The size of the opening from 1 to 32 blocks, and the [kind](#which-doors-join). In a roof or a floor, **Length** stands in place of **Height** and runs from north to south |
| 8 | **Leads to** | The kinds of door that may join here. **Own kind** takes doors of the same kind, **Nothing** ends the way here, and **Add kind** names others. To keep the kind of the door itself, add it as well. A click on a kind takes it away |
| 9 | **Turns freely** | Only in a roof or a floor. When it is off, the next piece keeps its front on the same side as this one |
| 10 | **Cuts an opening** | When it is off, Iris leaves the blocks of the doorway as you built them |

**Move** waits for a click on another side and puts the door there. **Delete door** takes it away.

South is the front of an object. Paths lead there, and the main entrance of a building belongs on that side.

## Which doors join

A new piece joins a door when one of its doors has the same width and height, and a kind that the first door leads to. At first every door leads to its own kind. Iris turns the second object until both doors face each other.

- Give all doorways between your rooms one size, for example 3 by 3.
- **Kind** is `door` at first. Type another word to keep ways apart: a sewer with doors of the kind `sewer` never opens into a hall.
- With **Leads to**, one side can be stricter than the other. A street that leads to `street` and `house` gets houses, and a house whose door leads to **Nothing** ends there.
- A door in a roof joins one in a floor. Use such doors for ladders, shafts and towers with several floors.
- Give the front door of a house a kind of its own, such as `front`. No room is then built against it.
- Set the doors of stairs at different heights. They lead Iris to another level.
- A side without a door stays closed.

You can save the doorways open or walled up, because Iris opens the ones it uses and closes the others. [How doors join](/iris/21c-generated-structures#how-doors-join) in the Iris manual has every rule.

## Set a marker

A marker names the creatures that appear on a block of the object: guards in a gatehouse, a smith at his anvil. The object brings its markers along wherever it is placed.

<div class="studio-demo">
<p><strong>A marker on the floor of a hall</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/structures/markers-set-editor.webm" aria-label="Lowering the slider Y until the floor of a hall shows, clicking Add marker and a block of the floor, and choosing a marker in the list, after which the block turns to glass. A second marker needs only the click" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. If a roof hides the floor, drag the slider **Y** at the right edge of the picture down until you see it.
2. Click **Add marker** above the picture. The line beside it says **Click a block**.
3. Click the block the creatures stand on.
4. Choose a marker in the list that opens, or create a new one there. Studio shows the block as glass.

The next marker of the object starts with the same choice. **Marker** changes it, and the arrow beside it opens the file of the marker, where you choose its [spawners](/iris/23c-markers).

**X**, **Y** and **Z** count from the lowest north-western corner. **Move** waits for a click on another block, and **Delete marker** takes the marker away. **Markers** above the picture shows or hides them.

## When a door or marker is red

The list says what is wrong with it, and [Project issues](/iris/studio/45-check-export#project-issues) shows the same.

| Message | What to do |
|---|---|
| **Lies outside the object, which is …** | Correct **X**, **Y** or **Z**, or the size. This happens after you replace the object with a smaller or larger one |
| **Overlaps door …** | Move one of the two |
| **Cannot have the kind 'none' …** | Type another **Kind**. The word is taken for doors that lead to nothing |
| **Leads to 'none', which is nowhere, and to other kinds** | Take one of them out of **Leads to** |
| **Is on no block of the object** | Move the marker to a block |
| **Is on the same block as marker …** | Move one of the two. For several kinds of creatures, add spawners to one marker |
| **Needs …** with the name of an object | The object of these doors is not in the pack. Bring it back, or delete the file under **Pack → Doors**, which lists such files |

[Project issues](/iris/studio/45-check-export#project-issues) also names doors that lead nowhere because no piece of the assembly fits them.

## The file

Doors and markers of `objects/keep/hall.iob` share the file `doors/keep/hall.json`. It belongs to the object, so the lists and the search show only the object.

Studio makes it with the first of them and deletes it with the last one. It goes along when you rename, copy or delete the object, and when you [save a structure as a template](/iris/studio/63c-own-pieces#keep-the-set-as-a-template). All settings are in the [reference](/iris/studio/settings/doors).

In **Views → Objects**, an open object shows its doors, its markers and the list without the buttons that change them.
