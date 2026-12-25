---
title: "Iris Studio: Doors"
description: "Mark the doorways of your own rooms and houses, so that Iris can join them to others"
published: true
date: 2026-12-25T12:00:00.000Z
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
3. Click **Add door** above the picture. The line beside it says **Click a wall**.
4. Click the opening. Studio measures it and puts a door of the same size there. In a closed wall you get a door 1 wide and 2 high.
5. Repeat it for every way into the room.

If the wall is hard to reach, click **North**, **East**, **South** or **West** instead. The door then stands in the middle of that side. **Cancel** or `Esc` ends without a door.

Studio shows a door as colored glass with a carpet in front of it. The carpet lies on the outside and points the way out.

| Color | Meaning |
|---|---|
| Lime | A door |
| Yellow | The door you have chosen |
| Red | A door with a [problem](#when-a-door-is-red) |

## Change a door

Click a door in the picture or in the list.

![An object with its doors and seven numbered places](https://media.volmitsoftware.com/iris-assets/studio/structures/doors.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Doors** | Shows or hides the glass |
| 2 | **Add door** | Adds one |
| 3 | A door | Click it to choose it |
| 4 | The list | Every door with its side, its width and height, and its kind |
| 5 | **North**, **East**, **South**, **West** | The side it leads out of. A click moves the door to the middle of another side |
| 6 | **X**, **Y**, **Z** | The lowest block of the opening at its western end, or at its northern end on the east and west sides. Counted from the lowest north-western corner of the object, which is 0, 0, 0 |
| 7 | **Width**, **Height**, **Kind** | The size of the opening from 1 to 32 blocks, and the [kind](#which-doors-join) |

**Move** waits for a click on another wall and puts the door there. **Delete door** takes it away.

South is the front of an object. Paths lead there, and the main entrance of a building belongs on that side.

## Which doors join

Two doors join when their width, their height and their **Kind** are the same. Iris turns the second object until both doors face each other.

- Give all doorways between your rooms one size, for example 3 by 3.
- **Kind** is `door` at first. Type another word to keep ways apart: a sewer with doors of the kind `sewer` never opens into a hall.
- Give the front door of a house a kind of its own, such as `front`. No room is then built against it.
- Set the doors of stairs at different heights. They lead Iris to another level.
- A side without a door stays closed.

You can save the doorways open or walled up, because Iris opens the ones it uses and closes the others. [How doors join](/iris/21c-generated-structures#how-doors-join) in the Iris manual has every rule.

## When a door is red

The list says what is wrong with it, and [Project issues](/iris/studio/45-check-export#project-issues) shows the same.

| Message | What to do |
|---|---|
| **Lies outside the object, which is …** | Correct **X**, **Y** or **Z**, or the size. This happens after you replace the object with a smaller or larger one |
| **Overlaps door …** | Move one of the two |
| **Needs a door** | The file has no door in it. Add one or delete the file |
| **Needs …** with the name of an object | The object of these doors is not in the pack. Bring it back, or delete the file under **Pack → Doors**, which lists such files |

## The file

The doors of `objects/keep/hall.iob` are in `doors/keep/hall.json`. The file belongs to the object, so the lists and the search show only the object.

Studio makes the file with the first door and deletes it with the last one. It goes along when you rename, copy or delete the object, and when you [save a structure as a template](/iris/studio/63c-own-pieces#keep-the-set-as-a-template). All settings are in the [reference](/iris/studio/settings/doors).

In **Views → Objects**, an open object shows its doors and the list without the buttons that change them.
