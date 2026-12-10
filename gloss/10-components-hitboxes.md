---
title: "Components & Hitboxes"
description: "Build menu buttons, toggles, forms, lists, tabs, and their click areas"
published: true
date: 2026-12-05T00:00:00.000Z
tags: "gloss"
editor: markdown
dateCreated: 2026-08-19T00:00:00.000Z
---

The `components` array holds buttons, decorations, toggles, sliders, input fields, lists, and tabs. See [Hologram Menus](/gloss/09-menus), [Icons](/gloss/11-icons) and [Actions](/gloss/12-actions).

Hologram interaction entities count against the `HOLOGRAM` limits in `[visibility]` and require the hologram to be visible to that viewer. A refused or culled hitbox cannot receive clicks and retries on the next interaction refresh. Menu and panel clicks also require their visible menu group to be admitted.

## The component entry

| Key | Type | Required | Notes |
|---|---|---|---|
| `id` | string | yes | Identifier within this menu. Used as the key for API icon updates and click handlers, and in click and error log lines |
| `offset` | `vector3` | yes | Offset from the menu center |
| `data` | object | yes | The type-discriminated component body |
| `show` | boolean or expression | no | Defaults to `true`; combines with menu and panel visibility |
| `motion` | object | no | Moves and resizes the component without respawning it. See [Motion](#motion) |

`vector3` is always a three-element JSON array of numbers, `[x, y, z]`. The object form is not accepted. A missing `offset` or `data` value is reported when the menu opens.

`show` controls component visibility. A hidden component has no visible icon and no active click target, and returns when its condition passes during a session tick. See [Show conditions](/gloss/13-expressions-placeholders#show-conditions).

Component offsets use menu-relative axes: positive X moves to the viewer's right, positive Y up, and positive Z away from the viewer. Personal menus scale them by `[menus] uiScale`; panels multiply their own scale by `uiScale`. Only component offsets, icon geometry and hitbox geometry scale. The menu-level `offset` does not.

Duplicate ids do not reject the file. Gloss keeps the first component, logs each later duplicate, and the dropped one neither renders nor receives clicks.

### The `data` discriminator

`data.type` is exact and case-sensitive. A missing, non-string or unrecognised value rejects the menu file with `Missing type`, `Type must be a string` or `Unknown type: <value>`.

| `type` | Clickable |
|---|---|
| `button` | yes |
| `decoration` | no |
| `toggle` | yes |
| `slider` | yes |
| `field` | yes |
| `list` | Expands into template components |
| `tabs` | Expands into buttons |

Icons and actions use their own `type` fields inside `data`.

## Button

```json
{
  "id": "confirm",
  "offset": [0.5, 0.0, 0.0],
  "data": {
    "type": "button",
    "highlightModifier": 0.05,
    "hoverDurationTicks": 4,
    "hoverEasing": "ease_out_cubic",
    "icon": { "type": "text", "text": "&aConfirm" },
    "actions": [
      { "type": "command", "command": "say confirmed", "source": "player" }
    ]
  }
}
```

| Key | Type | Required | Default when absent |
|---|---|---|---|
| `highlightModifier` | number | no | `0.0` |
| `hoverDurationTicks` | integer from 0 to 40 | no | `4`; `0` is instant |
| `hoverEasing` | `linear`, `ease_out_cubic`, `ease_in_out_cubic` or `back_out` | no | `ease_out_cubic` |
| `icon` | icon object | yes in the schema | `null` |
| `actions` | array of action objects | yes in the schema | `null` |
| `hitbox` | hitbox object | no | `null`, meaning a fully automatic hitbox |

The `Required` column reflects the advisory `schema/gloss.schema.json`; a button decoded with no `hitbox` simply has a null one. `highlightModifier` must be finite and `hoverDurationTicks`, when present, must be 0 to 40, or the document is rejected.

An invalid action is dropped with a log line naming the menu and component, and the rest of the list still runs. A missing action list creates a button that does nothing. An icon that fails to resolve becomes the missing-icon checkerboard rather than dropping the component.

A button’s optional `tooltip` contains `delayTicks` (default 10, from 0 to 200), `lines`, optional shared display `style`, and optional `box`. It appears just above the button's icon, clear of any box on the icon or the tooltip, and in front of any panel behind it after the hover delay and disappears when the viewer looks away. The style and box fields follow the [icon contract](/gloss/11-icons#display-style-and-boxes).

A click runs matching actions in list order. `any` matches every supported click, and a `navigate` action stops the rest of that chain.

## Slider and field

<div class="gloss-demo" data-demo="menu-slider-editor">
<p><strong>Slider component authoring</strong> Browser editor. Silent capture. Browser editing and previews; game rendering is shown in the Minecraft client clips.</p>
<video src="https://media.volmitsoftware.com/gloss-assets/demos/menu-slider-editor.webm" aria-label="Slider component authoring, browser editor" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

<div class="gloss-demo" data-demo="menu-field-editor">
<p><strong>Field component authoring</strong> Browser editor. Silent capture. Browser editing and previews; game rendering is shown in the Minecraft client clips.</p>
<video src="https://media.volmitsoftware.com/gloss-assets/demos/menu-field-editor.webm" aria-label="Field component authoring, browser editor" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

A slider body uses `type: "slider"`, `var`, `min`, `max`, `step`, `width`, `label`, and optional
shared text `style`. `width` defines its horizontal click area in menu units and follows the menu
scale; it defaults to 2. The vertical click area follows the label. Left and right clicks step the
value within its bounds, and shift-clicks use five steps.

A field body uses `type: "field"`, `var`, `prompt` (`sign`, `anvil`, or `chat`), `label`, `initial`,
and optional text `style`. Clicking opens the chosen prompt and writes the answer into the session
variable. The current variable value seeds the prompt when present, otherwise `initial` is used.
The anvil uses `label` as its title and seeds the rename field. A sign seeds its four editable
lines and sends the label in chat. A chat prompt sends the label and a clickable suggestion for
its initial value.

## Lists and tabs

<div class="gloss-demo" data-demo="menu-list-editor">
<p><strong>Scoped list component authoring</strong> Browser editor. Silent capture. Browser editing and previews; game rendering is shown in the Minecraft client clips.</p>
<video src="https://media.volmitsoftware.com/gloss-assets/demos/menu-list-editor.webm" aria-label="Scoped list component authoring, browser editor" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

<div class="gloss-demo" data-demo="menu-tabs-editor">
<p><strong>Tabs component authoring</strong> Browser editor. Silent capture. Browser editing and previews; game rendering is shown in the Minecraft client clips.</p>
<video src="https://media.volmitsoftware.com/gloss-assets/demos/menu-tabs-editor.webm" aria-label="Tabs component authoring, browser editor" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

A list repeats a component `template` for values from its `source` expression. Its `var` binds the current entry for text, player head names, conditions, tooltips, and action text and expressions. `pageSize` defaults to `6`; `flow` defaults to three columns with horizontal spacing `1` and vertical spacing `0.5`.

```json
{
  "id": "woods",
  "offset": [0, 0, 0],
  "data": {
    "type": "list",
    "var": "wood",
    "source": "['Oak', 'Birch', 'Spruce']",
    "pageSize": 3,
    "flow": { "columns": 3, "spacingX": 1.2, "spacingY": 0.5 },
    "template": {
      "type": "button",
      "icon": { "type": "text", "text": "{{wood}}" },
      "actions": [{ "type": "message", "message": "Selected {{wood}}" }]
    }
  }
}
```

The optional `flow.x` and `flow.y` shift the grid from the list's component offset. The template is a component body, with its own `type`, rather than another entry with `id` and `offset`.

Tabs create a row of buttons that write the chosen tab `id` to a session variable. Their `spacing` defaults to `1`, and `style` uses the shared text-display style:

```json
{
  "id": "categories",
  "offset": [0, 0.8, 0],
  "data": {
    "type": "tabs",
    "var": "category",
    "tabs": [
      { "id": "tools", "label": "Tools" },
      { "id": "blocks", "label": "Blocks" }
    ],
    "spacing": 1.2
  }
}
```

Use `show: "session.category == 'tools'"` on another component to show it for that tab. Variable names for lists and tabs must match `[a-z][a-z0-9_]*`; tab ids must be unique within the row.

## Decoration

```json
{
  "id": "title",
  "offset": [0.0, 0.6, 0.0],
  "data": {
    "type": "decoration",
    "icon": { "type": "textImage", "path": "logo.png" }
  }
}
```

| Key | Type | Required | Default when absent |
|---|---|---|---|
| `icon` | icon object | yes in the schema | `null` |

A decoration is not clickable and has no hitbox or hover effect. Animated images and dynamic text still update.

## Toggle

<div class="gloss-demo" data-demo="menu-toggle-editor">
<p><strong>Toggle component authoring</strong> Browser editor. Silent capture. Browser editing and previews; game rendering is shown in the Minecraft client clips.</p>
<video src="https://media.volmitsoftware.com/gloss-assets/demos/menu-toggle-editor.webm" aria-label="Toggle component authoring, browser editor" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

```json
{
  "id": "flight",
  "offset": [-0.5, 0.0, 0.0],
  "data": {
    "type": "toggle",
    "highlightModifier": 0.05,
    "hoverDurationTicks": 6,
    "hoverEasing": "ease_in_out_cubic",
    "condition": "%player_gamemode%",
    "expectedValue": "CREATIVE",
    "trueIcon": { "type": "text", "text": "&aOn" },
    "falseIcon": { "type": "text", "text": "&cOff" },
    "hitbox": { "width": 0.8, "height": 0.3 },
    "trueActions": [{ "type": "command", "command": "gamemode creative", "source": "server" }],
    "falseActions": [{ "type": "command", "command": "gamemode survival", "source": "server" }]
  }
}
```

| Key | Type | Required | Default when absent |
|---|---|---|---|
| `highlightModifier` | number | no | `0.0` |
| `hoverDurationTicks` | integer from 0 to 40 | no | `4`; `0` is instant |
| `hoverEasing` | `linear`, `ease_out_cubic`, `ease_in_out_cubic` or `back_out` | no | `ease_out_cubic` |
| `condition` | string | yes in the schema | `null` |
| `expectedValue` | string | yes in the schema | `null` |
| `trueActions` | array of action objects | yes in the schema | `null` |
| `falseActions` | array of action objects | yes in the schema | `null` |
| `trueIcon` | icon object | yes in the schema | `null` |
| `falseIcon` | icon object | yes in the schema | `null` |
| `hitbox` | hitbox object | no | `null`, meaning the active icon supplies the automatic plane |

An explicit `hitbox` gives both states one stable click plane even when the true and false icons differ in size. Without one, each state uses its active icon's automatic geometry.

Toggle state is per player and lasts only for the open session; reopening the menu evaluates the initial state again. `condition` and `expectedValue` are text with the same expressions as the component's icons, including `args.*`, session values and list entries, plus PlaceholderAPI against the viewing player. They are compared case-insensitively. It is never re-evaluated on tick, so an external change to the underlying placeholder does not update an open toggle.

> Omitting `condition` prevents the menu from opening. Omitting only `expectedValue` starts the toggle in the false state.
{.is-warning}

`trueActions` and `trueIcon` belong to the state being **entered**, not the one being left: clicking a toggle that is currently false runs `trueActions` and shows `trueIcon`. Switching state replaces the icon and updates the click area. If a matching `navigate` action runs, the toggle does not change state.

## Motion

`motion` moves and resizes a component's existing displays instead of deleting and respawning them. Gloss reads each value on every session tick, sends only what changed, and the player's client eases the change. The click area follows the component.

| Key | Type | Default | Notes |
|---|---|---|---|
| `x`, `y`, `z` | number or expression | `0` | Added to `offset` on that axis, in menu blocks before `uiScale` |
| `scale` | number or expression | `1` | Multiplies the icon's size and click area. Values below `0.001` use `0.001` |
| `ticks` | whole number or expression | `3` | How long the client takes to ease to a new value. `0` jumps at once. A number must be 0 through 59; an expression's result is rounded and held to that range |

```json
{
  "id": "slider",
  "offset": [0, 1, 0],
  "motion": {
    "x": "3 * sin(time.seconds)",
    "scale": "session.selected == 1 ? 1.2 : 1",
    "ticks": 1
  },
  "data": { "type": "decoration", "icon": { "type": "item", "item": "minecraft:diamond" } }
}
```

Expressions see the same values as the component's `show`, including list and tab entry values. An invalid expression or an out-of-range `ticks` number rejects the file when it loads. If an expression fails while the menu is open, Gloss logs the stack once and the component stays where it is until the expression works again.

Each update moves the icon `1/ticks` of the remaining distance per client tick. A one-off change with a large `ticks` is a smooth glide. A value that changes every tick trails its target by about `(ticks - 1)` ticks of travel, so use `1` for continuous movement. Use an expression to jump while an icon is too small to see, such as `"abs(session.pos) > 30 ? 0 : 1"`.

Entity icons ignore `scale`, and their click area keeps its size. Menus built through the Java API have no `motion`. Position easing also applies when the whole menu moves, such as with `followPlayer`.

## The hitbox system

Buttons and toggles use a rectangular hitbox, sized from the icon unless the component supplies a `hitbox` object.

| Key | Type | Required | Default when absent |
|---|---|---|---|
| `width` | number | no. Required if `height` is present | `null`, meaning automatic sizing from the icon |
| `height` | number | no. Required if `width` is present | `null`, meaning automatic sizing from the icon |
| `offset` | `vector3` | no | `null`, treated as `[0, 0, 0]` |
| `anchor` | `"button"` or `"menu"` | no | `null`, treated as `button` |

`width` and `height` are blocks at scale 1, multiplied by the live effective scale when the plane is built. `offset` is likewise a pre-scale value on the same menu-relative axes. A hitbox with only `offset` or `anchor` keeps automatic dimensions and moves the click area.

```json
{
  "hitbox": {
    "width": 0.6,
    "height": 0.25,
    "offset": [0.0, -0.1, 0.0],
    "anchor": "button"
  }
}
```

Invalid hitbox values reject the file:

| Condition | Message |
|---|---|
| Exactly one of `width` / `height` supplied | `Button hitbox width and height must be supplied together.` |
| `width` non-finite or `<= 0` | `Button hitbox width must be finite and greater than zero.` |
| `height` non-finite or `<= 0` | `Button hitbox height must be finite and greater than zero.` |
| Any component of `offset` non-finite | `Button hitbox offset must contain only finite values.` |

### Anchor

| Value | Origin the `offset` is measured from |
|---|---|
| `button` | The center of the collision plane the icon produced at this component's location. Moves with the component |
| `menu` | The menu origin resolved through the session's current anchor, facing and offset. Independent of where the icon is drawn |

### Automatic sizing

Without a `hitbox`, or with one that has no `width`, the plane's size and center are measured from the icon: text icons from the glyph width of their widest line and their line count, image icons from their rows and columns, item, block and custom-item icons from a fixed square centered on the drawn icon, and entity icons from their declared `width` and `height`.

Automatic dimensions are multiplied by the icon's `style.scaleX` and `style.scaleY`. **An explicitly sized hitbox is not.** Only the effective session scale applies to it. Entity icons have no display style, so their planes use the declared `width` and `height`, defaulting to `1` and bounded to `(0, 64]`.

## Hover highlighting

`highlightModifier` sets how far the icon moves along its plane normal when a player looks at it, over `hoverDurationTicks` and shaped by `hoverEasing`. The click area does not move. Hover selection is visual only and is not required for a click.

## Click routing

Gloss accepts uncancelled main-hand clicks:

| Main-hand input | Bukkit `Action` | Trigger |
|---|---|---|
| Left click, not sneaking | `LEFT_CLICK_AIR`, `LEFT_CLICK_BLOCK` | `left_click` |
| Right click, not sneaking | `RIGHT_CLICK_AIR`, `RIGHT_CLICK_BLOCK` | `right_click` |
| Left click, sneaking | `LEFT_CLICK_AIR`, `LEFT_CLICK_BLOCK` | `shift_left_click` |
| Right click, sneaking | `RIGHT_CLICK_AIR`, `RIGHT_CLICK_BLOCK` | `shift_right_click` |

A right click with an empty main hand that hits no block sends nothing to the server, so it cannot reach a component; left clicks and right clicks while holding an item always can.

Off-hand and physical interactions are ignored. Solid blocks between the player and the component block the click; passable blocks, fluids and entities do not. An accepted menu click does not also perform the vanilla interaction.

## Debug overlays

Two `gloss.toml` settings draw debug particles. Both default to `false` and apply on reload.

| Key | What it draws |
|---|---|
| `[debug] hitbox` | For every clickable component of every open session: the outline of its collision plane in small blue dots a quarter block apart, corners included, plus three red dots from the plane center out along the normal for 0.6 blocks. Dots refresh every 5 ticks |
| `[debug] position` | For every open session: the menu center in yellow, and each component's resolved location in orange, every 5 ticks |

Debug overlays cover personal menus only, and everyone nearby can see their particles, so leave them off during normal use. Without `[debug] hitbox` the only feedback that a component is selected is its `highlightModifier` displacement. Menu particle layers are a separate feature; see [Particle Layers](/gloss/25-particle-layers).
