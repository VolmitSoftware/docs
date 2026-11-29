---
title: "GUI Customization"
description: "Change Adapt menu size, icons, ordering, and resource-pack models"
published: true
date: 2026-11-28T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---

Menu settings are `[gui]` in `plugins/Adapt/adapt.toml`, plus root `guiShowAllSkills` and `customModels`. A valid save refreshes open menus.

Material names are trimmed, stripped of any namespace before `:`, uppercased, and spaces become underscores. `AIR` and legacy materials are refused. An unknown material keeps the built-in icon.

`models.toml` overrides a material icon when `customModels` is true and the entry names a real model. A generated placeholder does not.

`skillOrder` and `adaptationOrder` pin listed registry names first. Matching is case-insensitive. Blank entries are skipped. A repeated name keeps its first position. Several differently cased keys for one skill are concatenated. Unknown names are ignored. Disabled entries can be ordered and are not drawn. Order does not change who can use a skill. A skill that groups its adaptations in rows, such as [Golemancy](/adapt/34-skill-golemancy#adaptations), applies `adaptationOrder` inside each row, and adaptations the skill does not place in a row follow in a final row.

Every chest menu has a header bar with the menu's subject in the middle, up to four body rows, and a footer bar with Back, Previous, the page count, Next, Settings and the menu's action in fixed places. `skillsGuiRows` of `0` sizes each page from the cards on that page. `3` through `6` fix the height, counting the header and footer. `/adapt configure` edits `skillsGuiRows`. Icon and order maps are read-only there.

`guiShowAllSkills` false lists skills with XP, knowledge, or a learned adaptation. True lists every enabled skill the player may use, without writing an empty skill line. `/adapt debug mode` shows every skill and adaptation and treats use permission as granted.

## Reference

### Keys

```toml
guiShowAllSkills = false

[gui]
skillsGuiRows = 0
skillOrder = []

[gui.skillIcons]

[gui.adaptationIcons]

[gui.adaptationOrder]

[gui.darkModePreference]
playerEditable = true
defaultValue = "LIGHT"
allowedValues = ["LIGHT", "DARK"]
```

| Key | Default | What it does |
|---|---|---|
| `guiShowAllSkills` | `false` | `true` lists every enabled, permitted skill in the skills menu instead of only skills with progress |
| `gui.skillsGuiRows` | `0` | Skills menu height in rows, header and footer included. `0` auto-sizes per page |
| `gui.skillIcons` | empty | Skill registry name to Bukkit material name |
| `gui.adaptationIcons` | empty | Adaptation registry name to Bukkit material name |
| `gui.skillOrder` | empty | Skill registry names pinned to the front of the skills menu, in this order |
| `gui.adaptationOrder` | empty | Skill registry name to that skill's ordered adaptation registry names |
| `gui.darkModePreference.playerEditable` | `true` | Lets players change their **Dark mode** preference. `false` holds everyone at `defaultValue` and keeps their saved choices |
| `gui.darkModePreference.defaultValue` | `LIGHT` | The paper of players who have not chosen, and of everyone while it is locked: `LIGHT` or `DARK` |
| `gui.darkModePreference.allowedValues` | `["LIGHT", "DARK"]` | The values players may choose; must include `defaultValue`. A single value locks the preference |

**Dark mode** draws the book on dark paper: the client mod's pages, HUD and toasts, and the resource pack's pages, tooltips and corner HUD. Chest menus keep the client's own look. The preference is personal: `playerSettingsEnabled = false` does not lock it. An invalid `darkModePreference` falls back to the defaults above.

`guiBackButton` (default `true`) shows Back in the footer. `customModels` (default `true`) enables `models.toml`. Both are root keys in `adapt.toml`.

### skillsGuiRows values

| Value | Behavior |
|---|---|
| `0` | Auto-size to the page's contents |
| `3` to `6` | Fixed height, always that many rows |
| `1` or `2` | Raised to `3` with a warning, the header and footer need rows of their own |
| `< 0` | Treated as `0` (auto) with a warning |
| `> 6` | Clamped to `6` with a warning |

### Skills menu layout

Seven skills per row, each row centred, between the header and footer bars. Six rows maximum. Previous and Next step one page. The header shows your level, power and knowledge. Settings in the footer opens the player's own **Aesthetic effects** and **Dark mode** switches; Back returns to the skills.

### Icon precedence

```
models.toml (when it actually overrides, and customModels = true)
  > gui.skillIcons / gui.adaptationIcons
  > built-in icon
```

### models.toml format

`plugins/Adapt/models.toml` uses dotted-path tables holding `material`, `model`, `modelKey`, and optional `headTexture`. Skill and adaptation entries are keyed by the full id, such as `adapt:stealth` or `adapt:stealth/shadowmeld`, quoted because ids contain `:` and `/`:

```toml
[skill."adapt:stealth"]
material = "PHANTOM_MEMBRANE"
model = 0
modelKey = "minecraft:empty"

[adaptation."adapt:stealth/shadowmeld".icon]
material = "BLACK_DYE"
model = 14
modelKey = "minecraft:empty"

[adaptation."adapt:stealth/shadowmeld".level-2]
material = "BLACK_DYE"
model = 15
modelKey = "minecraft:empty"
```

| Path | Used for |
|---|---|
| `skill.<id>` | The skill card in the skills menu |
| `adaptation.<id>.icon` | The adaptation entry in a skill's list |
| `adaptation.<id>.level-<n>` | The level-`n` button in an adaptation's window |
| `snippets.gui.level.<n>` | Fallback level button when the adaptation defines none |
| `items.experience-orb` | Newly created experience orbs |
| `items.knowledge-orb` | Newly created knowledge orbs |
| `gui.navigation.back` | Back buttons |
| `gui.navigation.<role>` | Navigation controls: `first`, `previous`, `next`, `last`, `page`, or `disabled`; the config editor also uses `page-info` and `empty` |
| `gui.confirmation.<role>` | Confirmation screens: `message`, `confirm`, or `cancel` |
| `gui.preferences.reset` | Personal settings reset buttons |
| `gui.preferences.adaptation.<id>.<preference>.<state>` | Adaptation control choices, including entries in a toggle submenu; state is the lowercase enum value or `locked` |
| `gui.preferences.adaptation.<id>.<group>.group` | Settings-row button that opens a toggle submenu, such as Growth Aura's `growables` |
| `gui.preferences.skill.<id>.enabled.<state>` | Skill enable control; state is `on`, `off`, or `locked` |
| `gui.background.<role>` | Menu background: `header-even`, `header-odd`, `separator`, `body-even`, or `body-odd` |
| `gui.golemancy.background` | Solid black background for Golemancy menus, including release confirmation |
| `gui.golemancy.slots.rune_empty` | Empty rune slots in golem and Bone Lattice menus; magenta panes |
| `gui.golemancy.slots.rune_locked` | Locked rune slots; black panes with unlock requirements |
| `gui.golemancy.slots.equipment_empty` | Empty bone golem equipment slots; cyan panes |
| `gui.golemancy.slots.core_empty` | Empty second-core slot; orange pane |
| `gui.golemancy.masterwork_empty` | Empty Masterwork slot; yellow pane |
| `gui.golemancy.slots.filter_empty` | Empty node filter slots; lime panes |
| `gui.golemancy.slots.filter_locked` | Locked node filter slots; black panes |
| `gui.golemancy.fetch.amount_available` | Unselected Fetch Items amounts; white panes |
| `gui.golemancy.fetch.amount_selected` | Selected Fetch Items amount; lime pane with an enchantment glint |

`model` is a custom model data number, `0` meaning none. `modelKey` is an item-model namespaced key, defaulting to `minecraft:empty`.

For a textured head, set `material = "PLAYER_HEAD"` and `headTexture` to the base64-encoded Minecraft texture property. Omit `headTexture` for the normal material appearance. Overrides require `customModels = true`; omitted entries use the built-in appearance.

```toml
[items.experience-orb]
material = "EXPERIENCE_BOTTLE"
model = 71

[items.knowledge-orb]
material = "PLAYER_HEAD"

[gui.preferences.reset]
material = "COMPASS"
```

Right-click an orb to receive its stored reward. A successful use consumes one orb, including in Creative mode, without placing or throwing its base item. Existing orbs retain their appearance and remain usable after their model configuration changes. Newly created orbs use the current configuration. Orb names and lore are configured through [Localization](/adapt/07-localization).

### Example

```toml
guiShowAllSkills = false

[gui]
skillsGuiRows = 4
skillOrder = ["stealth", "axes", "hunter"]

[gui.skillIcons]
stealth = "PHANTOM_MEMBRANE"
"axes" = "netherite axe"

[gui.adaptationIcons]
stealth-shadowmeld = "minecraft:black_dye"

[gui.adaptationOrder]
stealth = ["stealth-shadowmeld", "stealth-cutpurse"]
```

### Player preference controls

Settings open from the Settings button in the footer of an adaptation's menu or a skill's menu, as a menu of their own under the same header; Back returns to the levels or the skill. Every adaptation includes Enabled; a skill's settings hold a skill-wide Enabled control and Reset. Turning a skill off preserves each adaptation's individual settings.

Click a preference to update its item in the current window. Left-click advances and right-click reverses through permitted unlocked values. Names and lore show the effective value; red/lime panes indicate Off/On, and gray items indicate unavailable or server-controlled choices. Dependent controls appear only when applicable: Blink's Reactive direction is hidden below level 2 and in Manual mode. Changing activation adds or removes it in its reserved slot; other controls and Reset keep their positions, and its saved direction is retained while hidden. Reset clears the choices for that screen: resetting a skill does not reset its child adaptations. Large sets of controls have their own row pagination, separate from the level page.

Some adaptations group related on/off controls behind one settings-row button, such as Growth Aura's Growables. The button shows how many entries are enabled; clicking it opens a submenu with one item per entry. Click an entry to toggle it: enabled entries show their item with an enchantment glint, disabled entries show the plain item, and gray panes mark entries the server controls or has made unavailable. Back, or Escape when `escClosesAllGuis = false`, returns to the adaptation's level screen.

Accepted changes and resets play a quiet click for the viewing player. Locked or unavailable choices play a low note, and preference-page navigation plays a page-turn sound. These sounds honor the player's **Aesthetic effects** preference, the skill or adaptation's `showSounds`, and `effects.aestheticSounds`. Controls continue to work when sounds are disabled. After a skill registry reload, reopen its menu before changing preferences. Controls retained from the previous registry ignore clicks.

Set `playerSettingsEnabled = false` in `adapt.toml` to hide all skill/adaptation settings rows, including enable switches and reset buttons, and force their server defaults. Learning and unlearning controls remain available. Individual control policies live in the corresponding skill or adaptation configuration under `playerPreferences`; see [configuration](/adapt/01-installation-configuration#player-preferences). Blink's controls and unlocks are listed in [Rift](/adapt/27-skill-rift#rift-blink-rift-blink).

## Language editor

The language editor uses 36 entries across the first four rows. The bottom row is Back, Previous, Search or Clear Search, Next, and Close. Skill and adaptation messages use the same icons as the gameplay menus. Other groups use the shared category icons.
