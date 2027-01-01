---
title: "Iris Studio: Noise designer"
description: "Put noises on a canvas, connect them with operations and use the result as the ground of a biome"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, noise, expression, generator, terrain"
editor: markdown
dateCreated: 2026-12-24T23:45:00.000Z
---

In the noise designer you build your own [noise](/iris/studio/01-concepts#noise). You put patterns on a canvas as small boxes, draw lines between them, and see at once what comes out. One box holds soft hills, another holds rough ground, a third mixes them.

What you make here is called a *noise design*. The designer is its tab **Design**. Click **Noise designs** in the tree to see all of yours, then click one to open it.

![A design with seven nodes, its picture and the settings of one node](https://media.volmitsoftware.com/iris-assets/studio/generators/designer.webp)

If you have never worked with noise, read [What noise is](/iris/studio/58-noise#what-noise-is) first. It takes two minutes. Here you only need this much: noise is a picture of numbers, 0 is low ground, 1 is high ground.

## From an empty canvas to hills in a biome

<div class="studio-demo">
<p><strong>Mix two noises</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/designer-first-editor.webm" aria-label="Making a new noise design, adding SIMPLEX and CLOUDS, setting the amount of the blend and turning the result into a relief" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the plus beside **Noise designs** in the tree. Type `Hills` in **Name** and click **Create**. The design opens and offers six [finished mixes](#start-from-a-mix). This time you build your own.
2. Click **Add noise**. Type `simplex` in **Search choices** and click **SIMPLEX**. A box called *simplex* appears, with a line to the box *Result*.
3. Type `5` in **Zoom** and press `Enter`. The hills are five times as wide.
4. Click **Add noise** again and choose **CLOUDS**, a style with finer detail. The designer puts a *Blend* between the two noises.
5. Drag the slider **Amount** to `0.2`. The result is now four parts hills and one part rough ground.
6. Click **clouds** in the settings on the right, type `0.6` in **Zoom** and press `Enter`. The rough ground gets finer.
7. Click **3D** above the large picture. You see wide hills with small bumps.

Now try an operation:

8. Click the box *Blend* on the canvas, then **Add operation**. Every entry of the list shows what it makes of your hills.
9. Choose **Steps** and type `8` in **Count**. The hills turn into terraces.
10. Click **Undo** at the top right twice to have the soft hills back.

The hills are finished. Next they go into the world:

<div class="studio-demo">
<p><strong>Give the hills to a biome</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/designer-biome-editor.webm" aria-label="Using a design as terrain shape, adding it to a biome with a band from 4 to 70 and turning the land in 3D" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

11. Click **Use as terrain shape**. The name of the design stands in **Name** already. Click **Create**. The new [terrain shape](/iris/studio/01-concepts#generator) opens.
12. Click **Biomes** in the tree and open the biome that gets this ground.
13. Click **Add terrain shape** below **Terrain offsets** and choose **Hills**.
14. Type `4` in **Min** and `70` in **Max**, and press `Enter` after each. The ground of the biome now lies between 4 and 70 blocks above sea level, and the picture beside it is your land.

Changes to the design reach the biome by themselves. The terrain shape only points to the design, so you never have to do steps 11 to 14 again for the same hills.

> A biome can have several terrain bands, and their heights add up. If the land is higher than you expect, open the biome and look at its **Terrain offsets** on the tab **Design**.
{.is-info}

## Start from a mix

An empty design shows six finished mixes as land. Click one to put its boxes on the canvas, then change what you like.

| Mix | The land | Change this first |
|---|---|---|
| **Hills with detail** | Wide hills with small bumps | **Amount** of *Blend*. More of it makes the ground rougher |
| **Mountain ranges** | Long, bent mountain chains with rough foothills between them | **Strength** of *Warp*. With 0 the chains are straighter |
| **Mesas** | Level shelves at different heights, with slopes between them | **Zoom** of *mesas*. A higher number makes the shelves wider |
| **Canyons** | Stepped high ground cut by deep channels | **Zoom** of *cut*. A higher number moves the canyons farther apart and makes them wider |
| **Islands** | Mountains with soft shores in a flat sea | **From** of *Smooth step*. A higher number leaves less land |
| **Karst towers** | Groups of steep towers on rolling ground | **Zoom** of *towers*. A lower number makes them thinner and closer |

![The six mixes as relief pictures](https://media.volmitsoftware.com/iris-assets/studio/generators/designer-mixes.webp)

The panel **New noise design** has more to begin with. These are formulas without any chance in them, so they look the same everywhere and with every seed:

| **Start with** | What you get |
|---|---|
| **Blank** | The empty design with the six mixes |
| **Rings** | Round waves around the middle of the world |
| **Ripples** | Even bumps in rows |
| **Ridges** | Long wavy crests side by side |
| **Terraces** | Even hills cut into steps |
| **Island** | One round island in the middle of the world, with a radius of 195 blocks |

## The screen

| Name on screen | What it does |
|---|---|
| **Add noise** | Opens the list of noise styles. The new noise is mixed into the selected node, or into the result |
| **Add operation** | Opens the list of operations. The new operation goes behind the selected node, or before the result. Numbers and positions stand at the end of the list |
| **Arrange** | Puts all boxes in order, from left to right. It stays on until you move a box yourself |
| **Zoom out**, **Zoom in** | Change the size of the boxes on the canvas |
| **Show all nodes** | Moves the canvas so that every box is visible |
| **Use as terrain shape** | Puts the design into the world. See [below](#use-as-terrain-shape) |
| The canvas | Your boxes and lines |
| **Result** | The large picture of what comes out at the end |
| The settings on the right | The selected node. When nothing is selected they show the result, the formula and the preview |

Drag the line between the canvas and the picture to give one of them more room.

## Nodes and lines

Each box on the canvas is a *node*. A line always goes from the right side of one node to the left side of another. The dot on the right gives the value out. The dots on the left take a value in, and are called *inputs*. An input without a line has a number instead. A dot with a filled circle has a line, an empty circle has a number.

Each node shows a small picture of its own output. If the picture at the end looks wrong, follow the pictures from left to right until you find the node where it starts.

<div class="studio-demo">
<p><strong>Connect nodes</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/designer-connect-editor.webm" aria-label="Pulling a line from a noise to the amount of a blend, pulling a line into the empty canvas and choosing an operation, and dropping a line to remove it" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

| What you want | With the mouse |
|---|---|
| Connect two nodes | Drag from the dot on the right of one node to an input of the other |
| Add the next operation | Drag from the dot on the right into the empty canvas. The list shows only what fits |
| Add a noise for an input | Drag from the input into the empty canvas |
| Take a line off | Drag its end away from the input and drop it on the empty canvas |
| Move a line to another input | Drag its end to the other input |
| Move a node | Drag the box |
| Move the canvas | Drag the empty canvas |
| Zoom the canvas | Scroll |

One noise can go to several inputs. All of them then use the same hills, so a mountain and the snow on it stay in the same place.

A circle is not possible. If a line would lead a node back into itself, the line is not made and a message tells you why.

## The selected node

Click a node to select it. The settings on the right belong to it.

| Name on screen | What it does |
|---|---|
| The two numbers under the name | The smallest and the largest value that this node gives |
| **Solo** | Shows this node alone in the large picture. Click it again, or press `Escape`, for the result |
| **Duplicate** | Makes a copy with the same settings. A copied noise is the same pattern until you give it another seed |
| **Delete** | Removes the node. The line that came in goes on to the next node, so the design stays whole |
| **Operation** | Changes what the node does and keeps its lines |
| **Connect ...** | Chooses what goes into this input: a node of the design, a new noise, a number or a position |
| **Insert before ...** | Puts an operation into the line before this input |
| **Disconnect ...** | Takes the line off. The input has its number again |
| **Goes to** | The nodes that use this one. Click one to select it |

### A noise

| Name on screen | What it does | Start with | What changes |
|---|---|---|---|
| **Name** | The name in the formula | Made from the style | Only the name. It cannot contain spaces |
| The style button | The pattern. See [Choose a style](/iris/studio/58-noise#choose-a-style) | | Another pattern |
| **Noise design**, **Image map** | Uses another design or an [image map](/iris/studio/59-image-maps) in place of a style | | The node shows its picture, for an image map only in the [desktop app](/iris/studio/73-desktop-app). **Open** and its name takes you there, **Noise style** goes back to a style |
| **Zoom** | The width of the pattern | 1 | 2 makes hills twice as wide, 0.5 half as wide |
| **Octaves** | Adds smaller copies of the pattern on top | 1, from 1 to 16 | More octaves make the ground rougher. See [Octaves](/iris/studio/58-noise#octaves) |
| **Exponent** | Bends the values | 1 | Above 1 there is more low ground, below 1 more high ground |
| **Seed** | Which part of the endless pattern you get | A new number for each noise | Other hills of the same kind. The button **Another seed** picks a free number |
| **Cells** | Cuts the pattern into cells with one value each | 0 (off) | Higher numbers make smaller cells |
| **Cell zoom** | The width of the cells | 1 | Appears when **Cells** is above 0 |
| **All settings** | Opens the noise in the **Settings** tab | | There you find the rest, such as a warp that belongs to the noise |

> Two noises with the same style and the same seed are the same picture. Mixing them does nothing. **Add noise** always takes a new seed.
{.is-info}

## All operations

The pictures in **Add operation** are made from your own design, so you can choose by eye. The groups below have the same names as in the list.

### Mix

| Node | What it gives | Use it for |
|---|---|---|
| **Add** | A plus B | Putting small hills on top of large ones. The result can go above 1 |
| **Subtract** | A minus B | Cutting valleys into land |
| **Multiply** | A times B | Keeping hills only where B is high |
| **Divide** | A divided by B | Making a value smaller by a fixed number |
| **Average** | The middle of A and B | An equal mix that stays between 0 and 1 |
| **Minimum** | The lower one of A and B | Flattening peaks, joining valleys |
| **Maximum** | The higher one of A and B | Letting mountains stand out of a plain |
| **Blend** | A when **Amount** is 0, B when it is 1, a mix between them | Going from one landscape to another. Connect a wide noise to **Amount**, and one part of the world gets A, another part B |

### Shape

| Node | What it does | Inputs besides the value |
|---|---|---|
| **Power** | Pushes middle values down, or up when the exponent is below 1 | **Exponent**, starts with 2 |
| **Invert** | Turns high into low | |
| **Clamp** | Cuts off what is too low or too high | **Lowest** 0, **Highest** 1 |
| **Threshold** | Gives one value above a level and another below it. The edge is a cliff | **Level** 0.5, **Above** 1, **Below** 0 |
| **Smooth step** | Like *Threshold*, with a soft slope between two levels. Good for shores | **From** 0.3, **To** 0.7 |
| **Fit** | Stretches the range from **Lowest** to **Highest** to 0 to 1 | **Lowest** 0, **Highest** 1 |
| **Stretch** | Moves one range to another | **From low** 0, **From high** 1, **To low** 0.2, **To high** 0.8 |
| **Ridge** | Makes a crest where the value is 0.5, and valleys on both sides | |
| **Absolute** | Makes negative values positive | |
| **Steps** | Cuts slopes into flat levels | **Count** 5 |
| **Sine wave** | Repeats up and down as the value rises. Makes contour lines and bands | **Waves** 3 |
| **Negative** | Turns 0.3 into -0.3 | |

### Position

| Node | What it does | Inputs |
|---|---|---|
| **Warp** | Bends a noise. Other noises say how far each place is moved | **Pattern**: the noise to bend. **Shift X**, **Shift Z**: the noises that move it. **Strength** 60: the farthest shift in blocks is half of it |
| **Sample at** | Reads a noise at one position | **Pattern**, **X**, **Z** |
| **Sample at (3 axes)** | The same with three coordinates. The list has it only when the file already contains such a noise | **Pattern**, **First**, **Second**, **Third** |

When you insert **Warp** into a line, the designer adds two noises for the shift. Only a noise can go into **Pattern**, because the designer has to ask it for other places.

### Compare

These nodes answer a question with 1 for yes and 0 for no.

| Node | Gives 1 when |
|---|---|
| **Greater than**, **At least** | The value is above **Other**, or equal to it for *At least* |
| **Less than**, **At most** | The value is below **Other**, or equal to it for *At most* |
| **Equal**, **Not equal** | Both are the same, or are not |
| **And** | Neither of them is 0 |
| **Or** | At least one of them is not 0 |
| **If** | This one is different: it gives **Then** when **Condition** is not 0, and **Else** when it is 0 |

### Math

| Node | What it gives |
|---|---|
| **Remainder** | What is left after dividing by **Divisor**. Makes saw teeth |
| **sin**, **cos**, **tan** | The wave functions, for an angle in radians |
| **asin**, **acos**, **atan**, **atan2** | The angle that belongs to a value. **atan2** takes two values |
| **sinh**, **cosh**, **tanh** | The hyperbolic functions |
| **sqrt** | The square root |
| **exp**, **ln**, **log** | e to the power of the value, the natural logarithm, the logarithm to base 10 |
| **sign** | -1, 0 or 1 |
| **floor**, **ceil**, **round** | The whole number below, above or next to the value |
| **rad**, **deg** | Degrees to radians and back |
| **sigmoid** | e to the power of the value times **Slope**. In Iris it has no upper end, so use *Smooth step* for a soft step |

### Source

These nodes have no inputs.

| Node | What it gives |
|---|---|
| **Number** | One value with a name. Connect it to several inputs to change all of them with one slider |
| **Position X**, **Position Z** | How far east and how far south the place is, in blocks. Use them for a shape at a fixed place, such as one island |
| **Engine value** | A number of the running world, such as its lowest height |
| **Engine stream** | A value of the running world for each place, such as the slope |

*Engine value* and *Engine stream* take their numbers from a running world, so they have no small picture. The node says **Needs a world**, and so does every node after it. The large picture says **No preview** then, in the browser and in the desktop app. The design works in the world all the same.

A noise that reads an [image map](/iris/studio/59-image-maps) has no small picture either. Its large picture comes from Iris: in the [desktop app](/iris/studio/73-desktop-app) at once, and in a browser connected with it after a click on **Sample with Iris**.

## The result

| Name on screen | What it does |
|---|---|
| **Terrain**, **Signed**, **Grayscale** | The colors of all pictures. They never change the world |
| **2D**, **3D** | A flat picture or a relief you can turn with the right mouse button |
| **Fit range** | Stretches the colors from the smallest to the largest value in view. The noise stays the same |
| **Measure area** | Drag over a part of the picture to read only its values |
| **Reset view** | Back to the middle of the world |
| **Save noise image** | Downloads the picture |
| **Sample with Iris** | Asks Iris for the picture of a design that reads an [image map](/iris/studio/59-image-maps). It is there in a browser with a [connected desktop app](/iris/studio/73-desktop-app) |
| **Enlarge the result**, **Show the nodes** | Gives the picture the whole height, and brings the canvas back |

The chart and the numbers below the picture are explained under [Read the picture](/iris/studio/58-noise#read-the-picture).

### Outside 0 to 1

The pictures only have colors for values from 0 to 1, and a terrain band puts 0 at its minimum and 1 at its maximum. A value outside keeps going: 1.5 in a band from 0 to 60 puts the ground 90 blocks up. That is rarely what you want, so **Outside 0 to 1** stands above the picture when it happens.

<div class="studio-demo">
<p><strong>Bring a result back into range</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/designer-fit-editor.webm" aria-label="Adding two noises, reading the warning and clicking Fit to 0-1" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Click **Fit to 0-1**. The designer adds a **Fit** node at the end with the right numbers. The form of the land stays, only its height changes.

### Preview

Click the empty canvas to see these settings.

| Name on screen | What it does | Start with and limits |
|---|---|---|
| **Seed** | The world seed for the pictures. **Next sample** beside it picks another one | 1337 |
| **Span** | How many blocks fit into the width of the picture | 1024, from 4 to 65536 |
| **Center X**, **Center Z** | The block in the middle | 0, 0 |
| **3D height** | How tall the relief is drawn. The world does not change | 0.45, from 0.01 to 1.08 |

The tab [**Uses**](/iris/studio/64-pack-references) names the terrain shapes that use this design.

## Use as terrain shape

A biome takes its ground from terrain shapes. **Use as terrain shape** makes one that has your design as its only layer. When one uses the design already, the button opens it. When several do, you choose one. The way back is **Edit noise design** in the **Layer** tab of the terrain shape.

## The formula

Under the settings of the result stands the same design as text:

```none
simplex * (1 - 0.2) + clouds * 0.2
```

That text is what Iris reads. The designer is only another way to look at it, so every noise design of a pack opens on the canvas, also one that somebody wrote by hand. Change the boxes and the text follows. Change the text in **Formula** and click **Apply formula**, and the boxes follow. If the text has a mistake, a message stands below it and the boxes stay as they are. **Cancel** brings the old text back.

<div class="studio-demo">
<p><strong>Make an island with a formula</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/noise-expression-editor.webm" aria-label="Making a new noise design, typing a formula for a round island and applying it" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

A formula is the shortest way to an exact form. This one makes a round island in the middle of the world with a radius of 240 blocks:

```none
max(0, 1 - sqrt(x*x + y*y) / 240)
```

1. Click the plus beside **Noise designs** and make a design with the name `Island`.
2. Type the formula into **Formula** on the right and click **Apply formula**. The boxes appear, and the picture shows a light spot in the middle.
3. Click the box *Divide* on the canvas and type `400` in **B**. The island grows.

In the formula `x` is the position to the east and `y` is the position to the south. The words `x`, `y`, `z`, `pi` and `euler` are taken and cannot be the name of a noise. On the canvas these are *Position X* and *Position Z*.

A few things to know:

- A formula with comments (`/* ... */`) opens as text, because a canvas has no place for them.
- Nodes without a way to the result are not part of the pack. Studio remembers them on this device.
- The places of the boxes are remembered on this device too. On another computer the designer arranges them itself.
- When one operation goes to several inputs, its part of the formula is written once for each of them. A noise is not repeated. If a formula gets longer than Studio can read, the last change is not made and a message says so.

## With the keyboard

| Key | What it does |
|---|---|
| `Tab`, `Shift Tab` | Go from node to node |
| `Enter` | Selects the node |
| Arrow keys | Move the selected node. Without a selection they move the canvas |
| `Shift` and arrow keys | Move in larger steps |
| `Ctrl D` (`Cmd D`) | Copies the selected node |
| `Delete` | Removes the selected node. With an input selected it takes the line off |
| `Escape` | Clears the selection, then leaves **Solo**, then the large picture |
| `Ctrl Z` (`Cmd Z`) | Undo. With `Shift` it is redo |

Lines need no mouse: **Connect ...** in the settings does the same.

## On a phone

A narrow screen shows a list of the nodes in place of the canvas, with the result above it. The list starts at the result and ends with the noises. Tap a node for its settings and **All nodes** to go back.

## Next

- [Terrain shapes](/iris/studio/58-noise): layers, soft borders between biomes and cliffs, which belong to the terrain shape
- [Image maps](/iris/studio/59-image-maps): land after your own drawing
- [Expressions in Iris](/iris/14-generators-noise#expressions): the file format and all functions
