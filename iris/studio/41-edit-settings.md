---
title: "Iris Studio: Change settings"
description: "How the settings list works and how to use every kind of control in it"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, settings, beginner"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Everything in your dimension is a setting: how high the hills are, which block the ground is made of, how rare a biome is. Everything in your pack shows its settings in the same list, on its tab **Settings**, so once you know this page you can change any of them. You cannot break anything for good. **Undo** takes back every change.

To follow along, open the project from [Your first dimension](/iris/studio/10-first-dimension), click **Biomes** in the tree, then **Meadows**, and open the tab **Settings**.

## Read the list

![The settings of a biome with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/form.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Find a setting** | Shows only the settings whose name contains your text, also those [deep inside](#find-a-setting-that-sits-inside-others) others |
| 2 | **All** and **Set** | **All** shows every setting a biome can have, **Set** only those that this one has. The numbers count them |
| 3 | **Add property** | Adds a setting that is not in the file yet |
| 4 | The name | Click it to see [more about the setting](#see-more-about-a-setting) on the right. For a list, a choice, a color or a switch it does the same as a click on the value |
| 5 | The value | Click it to change it |
| 6 | The cross | Takes the setting out of the file, so Iris uses the [default](#defaults) |

The names are written as they are in the file: `landChance` is the chance of land. Rest the pointer on a line and a short text explains the setting, says what kind of value it takes and names its default. For the whole story of a setting, see the [settings reference](/iris/studio/80-settings).

## Change a value

<div class="studio-demo">
<p><strong>Change, check, add and remove a setting</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/settings-editor.webm" aria-label="Changing the rarity of a biome, seeing an error for a wrong number, then adding and removing a setting" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the value of `rarity`, type `2` and press `Enter`. The biome becomes more common. Rarity 2 means about half as often as rarity 1.
2. Type `0` and press `Enter`. The text **Minimum 1** appears, because the smallest rarity is 1. The file keeps the last good value.
3. Click the small arrow next to the message to get the last good value back.
4. Scroll down to **Available settings**. These are the settings the file does not mention.
5. Click **Add** next to `lockLayers`. The setting moves up into the list with its default value.
6. Click the cross next to `lockLayers`. The setting is gone from the file.

Studio saves each change at once and draws the preview on the right again. There is no save button to forget.

## Defaults

A setting that is not in the file still has a value: the default. The list shows it as **Default 7** or **Default false**.

| What you see | What it means |
|---|---|
| **Default …** | Iris uses this value as long as you do not set another one |
| **… · optional** | Nothing happens without it. An example is a list of extra trees |
| **Required** | Iris cannot do without it. Fill it in |

There are two ways back to a default:

- The cross takes the setting out of the file.
- **Use default** on the right writes the default value into the file. It is there for numbers and switches.

For the world both are the same. A file with only the settings you changed is easier to read, so the cross is the better habit.

## The controls

### Text

Click the field, type and press `Enter`. `Tab` or a click somewhere else saves as well. If the text is long, a button with two arrows opens **Edit text**, a larger field. **Set text** writes it.

### Number

![A number field while typing](https://media.volmitsoftware.com/iris-assets/studio/workspace/control-number.webp)

Type a number and press `Enter`, or click **Set**. Use a point for parts of a whole number, for example `0.5`. If Studio cannot use what you typed, it says why and leaves the file alone:

![A number field with an error next to it](https://media.volmitsoftware.com/iris-assets/studio/workspace/control-error.webp)

| Message | What to do |
|---|---|
| **Enter a valid integer** | Type a whole number, such as `3` |
| **Enter a valid number** | Type a number, such as `0.5` |
| **Minimum …**, **Maximum …** | Stay within the limit |
| **Use at least …** or **Use at most … characters** | Make the text longer or shorter |

### Slider

Many numbers also have a slider. Click the name of the setting, and the slider appears on the right.

<div class="studio-demo">
<p><strong>Try a number before you use it</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/slider-editor.webm" aria-label="Lowering landChance with the slider while two small maps show the difference, then applying it" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Dimension** in the tree and open **Settings**.
2. Click the name `landChance`. It sets how much of your world is land.
3. Drag the slider to the left. **Current** shows your world as it is, **Preview** as it would be.
4. Click **Apply value** to use the number, or **Discard** to leave everything as it was.

![The details of landChance](https://media.volmitsoftware.com/iris-assets/studio/workspace/details.webp)

The slider moves within a sensible part of the range. If it says **Suggested range**, a field accepts numbers beyond it. The buttons below the slider are good starting points. **Expand comparison** opens the two maps in a large size:

![Two maps side by side, the current one and the preview](https://media.volmitsoftware.com/iris-assets/studio/workspace/comparison.webp)

### Switch

A switch is **True** or **False**, which means on or off. Click the side you want.

![A switch in the settings of a biome](https://media.volmitsoftware.com/iris-assets/studio/workspace/control-switch.webp)

### Choice

An arrow at the end of a value means that you choose from a list. Click the value, type a part of what you want and click a line. The check mark shows the current choice.

![A list of choices, shortened to those with the word forest](https://media.volmitsoftware.com/iris-assets/studio/workspace/control-choice.webp)

Choices you used lately are at the top. Some lists let you type a value that is not in them. Then a button such as **Use my_value** appears. A value that Studio does not know gets the mark **Unknown**. This is fine for blocks and creatures of a mod, and a typing mistake otherwise.

### Color

![The color panel](https://media.volmitsoftware.com/iris-assets/studio/workspace/control-color.webp)

Drag **Red**, **Green** and **Blue**, click a color under **Swatches**, or type a code such as `#5C8737` into **Hex color**. Then click **Use color**. Many colors in a file, such as the one of a biome, are only for the map in Studio. The help text of the setting tells you if a color is also visible in the game.

### Block

![The top layer of a biome with one block, grass](https://media.volmitsoftware.com/iris-assets/studio/workspace/control-block.webp)

Click the value of `block` to choose another one. [Blocks and references](/iris/studio/42-blocks-references#choose-a-block) shows how.

### Noise style

Noise is a pattern of random numbers without hard jumps. Iris uses it to decide where hills, biomes and flowers go. Each style has a picture:

![The list of noise styles with a picture for each](https://media.volmitsoftware.com/iris-assets/studio/workspace/control-noise.webp)

Bright is a high number, dark a low one. In a style with large spots, a biome or a hill becomes large. In one with fine lines, it becomes thin and long. [Terrain shapes](/iris/studio/58-noise) goes further.

### List

A list holds several entries in an order. Click its name to open it.

![An open list with four entries](https://media.volmitsoftware.com/iris-assets/studio/workspace/control-list.webp)

The buttons are at the right end of each entry:

![The seven buttons of an entry](https://media.volmitsoftware.com/iris-assets/studio/workspace/list-buttons.webp)

| | Button | What it does |
|---|---|---|
| 1 | Arrow out of a box | Opens the file this entry points at. It is only there for entries that point at a file |
| 2 | Two arrows in a circle | [Changes the form](#another-form-for-the-same-setting) of the entry |
| 3 | Arrow up | Moves the entry up |
| 4 | Arrow down | Moves the entry down |
| 5 | Two sheets | Makes a copy right below |
| 6 | Sliders | Shows more about the entry on the right |
| 7 | Cross | Removes the entry |

<div class="studio-demo">
<p><strong>Work with a list</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/list-editor.webm" aria-label="Moving, copying and removing a layer of a biome, then adding one" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click `layers`. These are the layers of the ground, from the top down.
2. Click the arrow down of **Item 1**. The first two layers change places. The arrow up of **Item 2** brings them back.
3. Click the two sheets of **Item 1**. A copy appears as **Item 2**.
4. Click the cross of **Item 2** to remove the copy.
5. Click **Add item** at the top. A layer with starting values appears at the end.

The order matters in some lists. The first layer is the surface and the next one lies below it. Where the order does not matter, the help text says what decides instead, for example a weight.

### Settings inside a setting

A small arrow before a name means that more settings are inside. Click the name to open them.

![A setting with more settings inside](https://media.volmitsoftware.com/iris-assets/studio/workspace/control-object.webp)

| | Name | What it does |
|---|---|---|
| 1 | The outer setting | Click it again to close it |
| 2 | A setting inside | Works like any other |
| 3 | A setting inside that is not set | **Add** writes it into the file |

The line at the top shows where you are, for example **Layers 1 › Palette**, the palette of the first layer. **Add property** or **Add item** always adds at this place. The arrow in front goes up one level, and **Root** closes everything and goes back to the start.

### Another file

![Three regions in a list, each with a button that opens it](https://media.volmitsoftware.com/iris-assets/studio/workspace/control-reference.webp)

Some values name another entry of the pack. Click the name to choose a different one. The arrow out of a box opens the entry. [Blocks and references](/iris/studio/42-blocks-references#choose-something-else-in-the-pack) shows both.

### Range

A range has a smallest and a largest value, such as the height of your world. In the settings list these are two settings, `min` and `max`. On the tab **Design** they stand next to each other as two numbers.

![The height of a dimension with min and max](https://media.volmitsoftware.com/iris-assets/studio/workspace/control-range.webp)

### Expression

An expression is a formula that gives a number for each place in the world. In the tree they are under **Noise designs**. The tab **Design** shows the formula as boxes with lines between them, and the picture it makes.

![Two noises and a blend as boxes, with the land they make](https://media.volmitsoftware.com/iris-assets/studio/workspace/control-expression.webp)

The same design stands as text under **Formula** on the right. Change a box and the text follows. Change the text, click **Apply formula**, and the boxes follow. `x` and `y` are the position on the map in blocks: `x` to the east, `y` to the south. The [noise designer](/iris/studio/69-noise-designer) explains every box.

### Number that changes: curves

Procedural trees, rocks and buildings have numbers that do not have to be the same everywhere. A pencil next to such a number opens a panel for it. At the top you choose the form:

| Form | What it does | Example |
|---|---|---|
| **Constant** | Always the same number | `4` |
| **Range** or **Min and max** | A random number between two, drawn for each copy | 3 to 6 storeys |
| **Keyframes** | A line through points that you set | A trunk that is thick below and thin above |
| **Curve** | A ready-made line, such as `smooth` or `bell` | A slow start and a slow end |
| **Param** | Follows a number that you gave a name | A door that grows with the house |

![The panel for a number with a curve](https://media.volmitsoftware.com/iris-assets/studio/workspace/control-curve.webp)

The graph runs from the start (0, left) to the end (1, right). For a trunk that is from the ground to the top. With **Keyframes**, click the graph to add a point and drag a point to move it. **Position** and **Value** set it exactly, **Add midpoint** puts a point into the largest gap and **Reset points** starts over.

| Curve | Its form |
|---|---|
| `linear` | A straight line |
| `smooth` | Slow at both ends |
| `power` | Slow at first, then steep. **exponent** sets how steep |
| `sigmoid` | A sudden change around **mid**. **steepness** sets how sudden |
| `bell` | A bump at **mid**, as wide as **width** |
| `periodic` | Several narrow bumps. **periods** counts them, **sharpness** makes them narrower |
| `sine` | Waves. **periods** counts them |

**from** and **to** are the values at the start and the end. Click the button at the bottom that starts with **Apply** to use the number, or **Cancel**.

## See more about a setting

Click the name of a setting, or its sliders button, and the lower part of the right side shows its details. Depending on the setting you find there:

| Name | What it does |
|---|---|
| The place | Where the setting is, such as **Layers 1**. **Source** shows the same place the way the file writes it, `/layers/0`, where entries count from 0 |
| **Formats** | The forms this value can have |
| **Default** and **Use default** | The value Iris uses on its own |
| **Range**, **Minimum entries** | The limits |
| **Open** and a name | Opens the entry the value points at |
| **Edit build limits** | Changes the height of the world, its logical height and the sea level together, so that they fit. For a dimension |
| **Make shared setting**, **Inline copy** | See [Shared settings](#shared-settings) |
| **Select variant** | Picks one of the shapes that a procedural object makes |

In a narrow window the details open as a panel of their own, **Setting details**.

## Find a setting that sits inside others

**Find a setting** looks at everything in the file. The settings of the level you see come first. Below them, **Other levels** has the rest.

<div class="studio-demo">
<p><strong>Find a setting deep inside a file</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/nested-editor.webm" aria-label="Searching a biome for the word chance and jumping to one of the results" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Find a setting**, or press `Ctrl` + `F` (on a Mac `Command` + `F`).
2. Type `chance`.
3. Click **Set** to leave out what the file does not mention.
4. Click a line under **Other levels**. Studio goes to the setting and marks it.

With **All** the list also has settings that are not in the file. An arrow in front of a line leads to the place where you can add one. A plus in front of it creates the setting together with everything around it that is missing. One **Undo** removes all of it.

## Another form for the same setting

Some settings accept more than one kind of value. The entry of a region can be the name of a biome, or a name together with a weight. The button with two arrows in a circle opens **Value format**, where you choose. Studio keeps what fits and fills in the rest.

## Shared settings

A shared setting is a part of a file that got its own file, so that several files can use it. If ten biomes point at the same grass, you change the grass once and all ten follow. In the pack these files are in the folder `snippet`.

<div class="studio-demo">
<p><strong>Turn a layer into a shared setting</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/snippet-editor.webm" aria-label="Moving a ground layer of a biome into a shared setting" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open the list `layers` and click the sliders of **Item 1**.
2. Click **Make shared setting** on the right.
3. Type `Amber grass` into **Name**. **Start with** says **Current settings**, which is the layer you clicked.
4. Click **Create**. The entry shows the name of the shared setting.
5. In another biome, click the two arrows in a circle at a layer, choose **Shared setting** and pick **Amber grass**.

The tree lists all of them under **Shared settings**.

**Inline copy** does the opposite. It copies the content of the shared setting back into this file. From then on the two go their own ways. Use it when one biome should be different from the rest.

## Preview next to the settings

The small picture at the top right belongs to the entry you edit and changes with it. A biome shows a piece of land, a dimension a map, a palette its blocks. The buttons above it choose what you see, such as the layers of the ground, the height, the rivers or the land in 3D. Studio draws the picture quickly and leaves some things out. The [3D world](/iris/studio/51-world-3d) shows how the whole piece of land comes out.

## Design

**Design** next to **Settings** is a second way to change the same entry, and for most work the better one. It is made for the kind: a biome has the tabs **Geography**, **Materials** and **Water**, a procedural object shows its parts, a terrain shape its layers of noise, a castle its walls and towers. The picture beside it follows every change. The names are written as words there, **Land chance** in place of `landChance`. The [other pages of this guide](/iris/studio) explain each of these editors.

![The settings of a building on the tab Design](https://media.volmitsoftware.com/iris-assets/studio/workspace/design-form.webp)

The controls work as described above, with a few differences:

- A gray value is the default. The cross behind a value goes back to it.
- A switch that can stay open has three sides: its default, **True** and **False**.
- **Add** and **Defaults** open a group of settings that is not in the file yet.
- The pencil opens the [curve panel](#number-that-changes-curves).

## The text of the file

A pack is made of text files in the JSON format. **Source** shows you the text of the open file.

![The text of a biome file](https://media.volmitsoftware.com/iris-assets/studio/workspace/source.webp)

You can read, select and copy it there, but not type into it. That way a missing comma can never break a file. To edit the text itself, use a [linked folder](/iris/studio/73b-linked-folder#edit-the-files-in-vscode-or-zed) in the desktop app: Studio and your text editor then work on the same files. In the browser, export the project, change the file and open the ZIP again.
