---
title: "Iris Studio: Keyboard and mouse"
description: "Every key and every mouse movement that Iris Studio understands"
published: true
date: 2027-01-01T00:00:00.000Z
tags: "iris, iris-studio, shortcuts, keyboard, mouse"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

You can do everything in Studio with the mouse. The keys on this page are faster ways to the same places. Press `/` in an open project to see the most important ones on the screen.

<div class="studio-demo">
<p><strong>Move through a project with the keyboard</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/keys-editor.webm" aria-label="Changing the layer of the map and opening the 3D world with single keys, going back to the map and opening a biome with the search" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Press `3`. The map shows the height of the land.
2. Press `S`. The shading goes away. Press it again to get it back.
3. Press `5`. The land appears in 3D.
4. Press `M` to go back to the map.
5. Press `Ctrl` + `K` (on a Mac `Command` + `K`), type `meadows` and press `Enter`. The biome opens.

> Single keys do nothing while the cursor is in a field, for example in the search above the tree. Click somewhere else first, such as an empty spot in the toolbar. They also rest while a panel is open, so press `Esc` to close it.
{.is-info}

On a Mac, use `Command` wherever this page says `Ctrl`. Both work.

![The list of shortcuts in Studio](https://media.volmitsoftware.com/iris-assets/studio/workspace/shortcut-list.webp)

## The whole project

| Keys | What happens |
|---|---|
| `Ctrl` + `K` | Goes to [Search](/iris/studio/43-search-history#search-everywhere) above the tree, also from another field |
| `Ctrl` + `Z` | Undo |
| `Ctrl` + `Shift` + `Z`, or `Ctrl` + `Y` | Redo |
| `Ctrl` + `S` | Opens **Export**. Your draft saves itself, so this is the way to a file on your computer |
| `Ctrl` + `E` | Opens the dimension |
| `Ctrl` + `F` | Goes to **Find a setting** in the entry you have open |
| `Delete` or `Backspace` | [Deletes](/iris/studio/40-workspace#delete-an-entry) the entry you have open, or the objects you marked in the grid. A panel asks first: `Enter` deletes, `Esc` cancels |
| `/` | Opens the list of shortcuts |
| `Esc` | Closes what is on top. See [Escape](#escape) |
| Back and forward buttons of the mouse | Go to the place you visited before, and forward again |

## Open a page

| Key | Page |
|---|---|
| `M` | Map |
| `5` | 3D world |
| `N` | Noise styles |
| `I` | Image maps |
| `C` | Caves |
| `O` | Objects |
| `J` | Structures |
| `F9` | Iris checks |

These keys open the map with one of its layers:

| Key | Layer | Key | Layer |
|---|---|---|---|
| `1` | Biomes | `7` | Sea |
| `2` | Regions | `8` | Caves |
| `3` | Height | `F6` | Object load |
| `4` | Rivers | `F7` | Decorator load |
| `6` | Land | `F8` | Layer load |

On some laptops the `F` keys control the brightness or the sound. Hold `Fn` with them there.

## On the map

| Keys or mouse | What happens |
|---|---|
| `R` | Draws the map again |
| `G` | Grid on or off |
| `S` | Shading on or off |
| `B` | Borders on or off |
| `W` | Water on or off |
| Scroll | Zooms toward the pointer |
| Drag with the middle button | Moves the map |
| Arrow keys | Move the map a little |
| `Shift` + arrow keys | Move the map four times as far |
| Click | Chooses the place and shows what is there |
| Drag with the left button | Measures an area |
| Right-click | Clears the measured area |

## 3D views

This is for the **3D world** and for every other picture of land.

| Keys or mouse | What happens |
|---|---|
| Scroll | Comes closer or moves away |
| Drag with the left button | Moves the picture |
| Drag with the right button | Turns the land |
| Arrow keys | Move the picture. `Shift` makes the steps four times as large |

Pictures of a single object work the same way. A double-click on one puts it back to its first position.

## The rulers around a 3D view

The three bars cut the land open. **X** and **Z** cut it from the sides, **Y** from above and below. Click a bar first, then use the keys.

| Keys or mouse | What happens |
|---|---|
| Drag an end | Moves this end of the cut |
| Drag with the middle button | Moves both ends together |
| Arrow keys | Move the end one block |
| `Shift` + arrow keys | Move the end eight blocks |
| `Home`, `End` | Jump to the lowest or highest position |
| `Space` | Switches to the other end |

## Walk around

**Walk around** and **Pick starting block** below a 3D view put you on the ground.

| Keys or mouse | What happens |
|---|---|
| `W` or up arrow | Forward |
| `S` or down arrow | Backward |
| `A`, `D` | Step to the left or right |
| Left and right arrow | Turn |
| Drag | Look around |
| `Shift` | Run while you hold it |
| `Space` | Jump |
| `Esc` | Stop walking |

## Search

| Keys | What happens |
|---|---|
| Up and down arrow | Choose a line |
| `Enter` | Opens it, or the first line if you have not chosen one |
| `Esc` | Clears the search |

## Lists to choose from

This is for every panel with a **Search choices** field, such as the list of biomes.

| Keys | What happens |
|---|---|
| Any text | Shortens the list to what matches |
| Up and down arrow | Move by one line |
| `Page Up`, `Page Down` | Move by one page |
| `Home`, `End` | First or last line |
| `Enter` | Take the marked line |
| `Esc` | Close without a change |

## Settings and tabs

| Keys or mouse | What happens |
|---|---|
| `Enter` in a field | Writes the value |
| `Tab` | Writes the value and goes on to the next control |
| `Esc` under **Settings** | Clears **Find a setting**, then goes up one level |
| Middle-click on a tab | Closes it |
| Right-click on a tab | Opens the menu with **Close other tabs** and more |
| Drag the line between two areas | Changes their width |

## Terrain shapes and noise styles

| Keys or mouse | What happens |
|---|---|
| Scroll | Zoom |
| Drag with the left button, or arrow keys | Move the picture |
| Drag with the right button | Turns the relief in **3D** |
| Click in **2D** | Shows the value at this point |
| Drag with the left button while **Measure area** is on | Measures a part of the picture. Move it with the middle button then, and clear the area with a right-click |

## Parts of a procedural object

This is for the selected part in the [list of parts](/iris/studio/55-object-designer#move-parts-in-the-list) of a procedural object.

| Keys or mouse | What happens |
|---|---|
| `Ctrl` + up or down arrow | Moves the part up or down among its neighbors |
| `Ctrl` + right arrow | Puts it onto the neighbor above it, after the parts that grow there |
| `Ctrl` + left arrow | Takes it out of its parent and puts it after that one |
| `Delete` or `Backspace` | Deletes it, with everything that grows from it |
| Drag a row of the list | Moves the part to another place or onto another part |
| Right-click on a row | Opens the menu of the part |

## Noise designer

This is for the [tree of blocks](/iris/studio/69-noise-designer) on the tab **Design** of a noise design.

| Keys | What happens |
|---|---|
| Arrow keys | Move the chosen block |
| `Ctrl` + `D` | Copies it |
| `Delete` | Removes it |

## Escape

`Esc` closes one thing at a time, in this order:

1. A part that you are dragging
2. An open panel
3. The block picker
4. The tree in a narrow window
5. The search above the tree, while the cursor is in it
6. The choice of a place for a [door](/iris/studio/54b-doors)
7. **Find a setting**, then one level of the open entry under **Settings**
8. The open noise style, back to all of them
9. A selection in the [grid of objects](/iris/studio/54-objects#the-object-grid)
10. A highlight or a chosen place on the map
11. A generation that is running
