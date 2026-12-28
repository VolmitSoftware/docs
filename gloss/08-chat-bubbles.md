---
title: "Chat Bubbles"
description: "Show a player's chat above their head"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "gloss"
editor: markdown
dateCreated: 2026-08-19T00:00:00.000Z
---

Gloss can show chat above the player who sent it.

Styles are schema 5, in `bubbles/<id>.json`. A [paired web editor](/gloss/18-web-editor#pairing) lists them under Chat as Bubble styles.

A player who cannot see the speaker does not see their bubble. Vanish works.

The reloadable `[temporaryDisplays] maxActiveBubbles` setting limits concurrent bubbles across all senders. Per-style limits and per-viewer visibility budgets also apply; see [Configuration](/gloss/02-configuration).

## Style documents

<div class="gloss-demo" data-demo="bubble-style-editor">
<p><strong>Bubble style authoring</strong> Browser editor. Silent capture. Browser editing and previews; game rendering is shown in the Minecraft client clips.</p>
<video src="https://media.volmitsoftware.com/gloss-assets/demos/bubble-style-editor.webm" aria-label="Bubble style authoring, browser editor" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Each JSON file in `plugins/Gloss/bubbles/` defines one bubble style. Gloss restores a missing `default.json` while chat bubbles are enabled.

`plugins/Gloss/bubbles/default.json` by default:

```json
{
  "schemaVersion": 5,
  "revision": 1,
  "prefix": "&7",
  "style": {"billboard": "center", "seeThrough": true},
  "box": {"enabled": false},
  "offset": [0, 0.3, 0],
  "wordWrapChars": 32,
  "maxAliveMs": 5000,
  "followPlayer": true,
  "hideOwn": true,
  "motion": {
    "translation": {
      "x": "0",
      "y": "10 * pow(clamp((ageMs - lifetimeMs + 2000) / 2000, 0, 1), 16)",
      "z": "0"
    },
    "scale": {"x": "1", "y": "1", "z": "1"},
    "rotation": {"x": "0", "y": "0", "z": "0"},
    "opacity": "1"
  },
  "shimmer": {
    "spawn": true,
    "flyAway": true,
    "color": "#ffffff",
    "width": 3,
    "durationMs": 700,
    "spawnDelayMs": 400,
    "flyAwayLeadMs": 700
  },
  "particleLayers": []
}
```

| Key | Default when absent | Clamp / notes |
|---|---|---|
| `schemaVersion` | required | Must be `5`. Any other version is silently ignored |
| `revision` | required | `1` to `9007199254740991` |
| `format` | `"{message}"` | Bubble text template, with `{message}` inserting literal player chat |
| `stackDistance` | `0.26` | Vertical stack spacing in blocks, clamped to `0.05`..`2` |
| `maxPerSender` | `4` | Maximum live bubbles per speaker, clamped to `1`..`64` |
| `overflow` | `"replace-oldest"` | At `maxPerSender`, replace the oldest bubbles until the new one fits; `"reject-new"` keeps existing bubbles and omits the new message |
| `blacklistWorlds` | `[]` | Exact, case-sensitive world names where this style produces no bubbles |
| `prefix` | `"&7"` | Configured text prepended to the already-formatted chat message. `null` or absent becomes `"&7"`. An explicit `""` stays empty |
| `offset` | `[0.0, 0.3, 0.0]` | Literal `[x, y, z]` added to the speaker's eye position before stack and motion translation. There is no hidden base lift. The full offset remains applied while a bubble follows its speaker |
| `wordWrapChars` | `0` clamped to `8` | Visible characters per wrapped row. Color and format codes do not consume the width. Clamped to `8`..`128` |
| `maxAliveMs` | `0` clamped to `500` | Milliseconds a bubble lives. Clamped to `500`..`60000` |
| `followPlayer` | `false` | When true the bubble tracks the speaker. When false it stays where it spawned |
| `hideOwn` | `false` | When true the speaker cannot see their own bubbles |
| `refresh` | normal temporary-display cadence | Optional `contentTicks`, `visibilityTicks`, and `motionTicks`, each `1`..`1200`; see below |
| `motion` | default late-fly motion shown above | Expression-driven translation, scale, rotation and opacity over the bubble lifetime; see below |
| `shimmer` | default shine shown above | One solid white three-glyph wave crosses the complete wrapped message after a short delay, then crosses it again during fly-away; see below |
| `select` | absent | Auto-match rules, see below. Absent means the style never auto-matches |
| `style` | center, see-through, unit XYZ scale | Full shared display settings, including line width, opacity, background, brightness, glow and alignment |
| `box` | disabled | Shared measured panel and complete perimeter settings |
| `particleLayers` | `[]` | Up to 64 layers attached to the one multiline temporary hologram |

Write `followPlayer` and `hideOwn` explicitly. An omitted value is `false`, not the default shown above. Put bubble movement in `motion`; `shimmer.flyAway` only controls the shine pass. The [shared style and box settings](/gloss/11-icons#display-style-and-boxes) apply unchanged.

Bubble presentation, spacing, world exclusions, and per-speaker limits are configured in each style document. Optional `refresh.contentTicks` controls dynamic text reevaluation, `refresh.visibilityTicks` controls viewer condition checks, and `refresh.motionTicks` controls sampling of the speaker position and lifetime motion. Omitted fields use the normal cadence. Intervals take effect on the next temporary-display update, whose base interval is `[holograms] temporaryUpdateIntervalTicks`. Shimmer, named animation playback, particle emission, and expiry retain their own clocks.

## Visibility

A bubble style accepts `show`, defaulting to `true`. After style selection, it gates each viewer
while the bubble lives and combines with `hideOwn`, world restrictions, and other viewer rules.
False hides the bubble; it does not select a different style. Use [Show conditions](/gloss/13-expressions-placeholders#show-conditions) for expressions.

## The `select` block

```json
"select": {
  "priority": 10,
  "when": "subject.world == 'survival' && oneOf(subject.group, ['vip', 'admin'])"
}
```

| Key | Notes |
|---|---|
| `priority` | Integer, default `0`. Higher wins |
| `when` | Required boolean condition evaluated with the speaker as `subject`; see [Expressions & Placeholders](/gloss/13-expressions-placeholders) |

The condition can use the speaker, world, permissions, groups, regions, PlaceholderAPI, time, and supported metrics.

## Style resolution

For each chat message Gloss resolves one style, in this order:

1. The player's saved choice, when the file exists and the player has `gloss.bubbles.style.<id>`.
2. The matching `select` block with the highest priority. Ties use the lexicographically smallest style ID.
3. The style named `default`.
4. The built-in default values shown above.

A style without `select` is opt-in only unless its ID is `default`. Use `"when": "true"` for a server-wide automatic style.

Gloss selects the style once per message. Changes apply to new bubbles, not ones already visible.

## From message to bubbles

The bubble keeps the formatting and emoji already allowed in chat, with or without the channel engine. It does not grant color formatting or emoji that the sender lacks permission to use.

Wrapping counts visible characters, the prefix included, and keeps color and decoration state. One message uses one multiline display. Older messages move upward to make room for newer ones.

`prefix` takes expressions, PlaceholderAPI, emoji, legacy colors and MiniMessage. A closed tag styles only the label, an open one carries into the message:

- `"prefix": "<gold>[Chat]</gold> "` colors the label
- `"prefix": "<gold>"` colors the whole message

The bubble lives for `maxAliveMs`. Player chat is never interpreted as Gloss code.

Particle layers can follow the bubble or target a line, prefix span, or local geometry. Chat text cannot create particle ranges. See [Particle Layers](/gloss/25-particle-layers).

Gloss keeps at most the selected style’s `maxPerSender` bubbles per speaker (default four) and 2,048 across the server. New bubbles above those limits are dropped or replace the speaker's oldest bubble.

## Shimmer

`shimmer` moves a colored band across the bubble text. It changes text color, not particles.

The band crosses the complete wrapped message. By default it runs shortly after spawn and again before expiry.

| Key | Default | Clamp / notes |
|---|---|---|
| `spawn` | `true` | Run one bounded pass after `spawnDelayMs` |
| `flyAway` | `true` | Run a second bounded pass beginning `flyAwayLeadMs` before expiry |
| `color` | `"#ffffff"` | Color applied to every lit glyph. Strict `#RRGGBB`; invalid values reject the style |
| `width` | `3` | Highlighted visible glyphs, clamped to `1`..`16` |
| `durationMs` | `700` | Milliseconds for one complete pass across the whole multiline block, clamped to `100`..`10000` |
| `spawnDelayMs` | `400` | Delay before the spawn pass starts, clamped to `0`..`60000` |
| `flyAwayLeadMs` | `700` | Departure starts this many milliseconds before expiry, clamped to `0`..`60000` |

A missing `shimmer` block uses the defaults above. Set both `spawn` and `flyAway` to `false` to
disable it.

## Motion

<div class="gloss-demo" data-demo="chat-bubbles-pov">
<p><strong>Chat bubbles</strong> Minecraft client. Silent capture.</p>
<video src="https://media.volmitsoftware.com/gloss-assets/demos/chat-bubbles-pov.webm" aria-label="Chat bubbles, first person" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

The base position is the speaker's eye plus `offset`. Newer messages push older ones upward by `stackDistance` per wrapped row. `followPlayer` controls whether that base follows the speaker.

`motion` contains four expression surfaces:

```json
"motion": {
  "translation": {"x": "0", "y": "4 * t", "z": "0"},
  "scale": {"x": "1 - 0.65 * t", "y": "1 - 0.65 * t", "z": "1"},
  "rotation": {"x": "0", "y": "0", "z": "360 * t"},
  "opacity": "1 - smoothstep(0.65, 1, t)"
}
```

`translation.x/y/z` add blocks to the base position, clamped to `-64`..`64`. `scale.x/y/z` are size multipliers clamped to `0`..`16`. `rotation.x/y/z` are degrees. `opacity` runs `0` to `1`. Each expression is limited to 512 characters. The available variables are:

| Variable | Value |
|---|---|
| `t` | Normalized lifetime progress from `0` at spawn to `1` at expiry |
| `remaining` | Normalized lifetime remaining, `1 - t` |
| `ageMs` | Milliseconds since this bubble spawned |
| `lifetimeMs` | Effective `maxAliveMs` |
| `stackIndex` | This message's zero-based position in the speaker's live bubble stack |
| `stackCount` | Number of live message bubbles for the speaker |
| `lineCount` | Number of wrapped text rows in this one display |
| `stackY` | Vertical stack lift already assigned to this message |
| `seed` | Stable per-bubble numeric seed for deterministic variation |
| `pi` | Mathematical π |

Motion uses the normal Gloss operators and math functions. Use `translation.y = "4 * t"` to rise, `opacity = "1 - t"` to fade, or `1 - t` on the scale axes to shrink.

Motion is re-evaluated every `[holograms] temporaryUpdateIntervalTicks` (default `2`), with interpolation in between.

## Commands and permissions

```
/gloss bubbles style <style>
/gloss bubbles style clear
/gloss bubbles reset [name=*]
```

`bubble` is an alias for `bubbles`. `style` is player-only and needs `gloss.bubbles.style`. `clear` removes the stored choice and returns the player to automatic selection.

> `/gloss bubbles style <id>` checks only `gloss.bubbles.style`. It does **not** check `gloss.bubbles.style.<id>`. That node is tested at resolution time. A player can store a choice they are not permitted to use. Their bubbles will silently fall back to automatic selection with no further message.
{.is-info}

`reset` needs `gloss.bubbles.reset` (op) and restores the included bubble styles.

> `/gloss bubbles reset` overwrites `bubbles/default.json`. Edits to that file are lost. Style ids you created yourself are never touched.
{.is-warning}

| Permission | Default | Grants |
|---|---|---|
| `gloss.bubbles.send` | `true` | This player's chat messages spawn bubbles |
| `gloss.bubbles.style` | `op` | `/gloss bubbles style` |
| `gloss.bubbles.style.<id>` | undeclared (op) | Actually using style `<id>` once chosen |
| `gloss.bubbles.reset` | `op` | `/gloss bubbles reset` |

`gloss.bubbles.style.<id>` is operator-only until a permission plugin grants it.

## Stored player choices

Player style choices save automatically to `plugins/Gloss/bubble-styles.json`. Delete it to return everyone to automatic selection.

## Turning bubbles off

`[features] chatBubbles = false` removes live bubbles and stops new ones from rendering. Style documents remain editable.

## Reference

Styles are schema 5. Changes apply live; an invalid file is logged and the last valid version
stays active. See [Data Files & Hot Reload](/gloss/03-data-files).

See also [Damage Indicators](/gloss/08b-damage-indicators) and [Drop Labels](/gloss/08c-drop-labels).

## Chat channels and mentions

<div class="gloss-demo" data-demo="chat-features-pov">
<p><strong>Chat channels and rich messages</strong> Minecraft client. Silent capture.</p>
<video src="https://media.volmitsoftware.com/gloss-assets/demos/chat-features-pov.webm" aria-label="Chat channels and rich messages, first person" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

<div class="gloss-demo" data-demo="chat-recipient-pov">
<p><strong>Recipient mentions and item hover</strong> Minecraft client. Silent capture.</p>
<video src="https://media.volmitsoftware.com/gloss-assets/demos/chat-recipient-pov.webm" aria-label="Recipient mentions and item hover, first person" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Channel messages apply enabled emoji tokens and triggers when the sender has `gloss.emoji.use`. Configured emoji formatting remains active; MiniMessage tags written by the sender stay literal. Links, held-item cards and mentions retain their own formatting.

<div class="gloss-demo" data-demo="channel-editor">
<p><strong>Chat channel authoring</strong> Browser editor. Silent capture. Browser editing and previews; game rendering is shown in the Minecraft client clips.</p>
<video src="https://media.volmitsoftware.com/gloss-assets/demos/channel-editor.webm" aria-label="Chat channel authoring, browser editor" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Enable `channels = true` under `[features]` in `gloss.toml` to use Gloss chat formatting and mentions. The switch applies on config reload, including when enabling channels after startup. Chat commands are registered at startup and become usable when channels are enabled. Channel documents use schema 2 under `channels/<id>.json`. In a [paired web editor](/gloss/18-web-editor#pairing), open the global channel under Chat; its **Player mentions** group sets whether mentions are enabled, the sender permission, the mention pattern, the tagged name style, the tagged message format, and the sound.

Type `@Alex` to mention the online player whose account name is Alex. Matching is case-insensitive and uses the whole name. The tagged recipient sees the highlighted message and hears one notification sound; other recipients see the ordinary channel format. Repeating the same mention in one message does not play multiple sounds. Only recipients allowed to hear the channel receive the notification.

```json
{
  "schemaVersion": 2,
  "revision": 1,
  "show": "true",
  "channel": { "name": "global", "default": true, "scope": "global", "permission": "" },
  "format": "{{ sender.name }}&7: {{ message }}",
  "mentions": {
    "enabled": true,
    "pattern": "@{name}",
    "render": "<gold><bold>@{{ mention.name }}</bold></gold>",
    "messageFormat": "<yellow>{{ sender.name }}: {{ message }}</yellow>",
    "sound": "minecraft:block.note_block.bell",
    "permission": "gloss.chat.mention"
  }
}
```

| Mention field | Meaning |
|---|---|
| `enabled` | Boolean; `false` disables mention highlighting and sound for this channel. Defaults to `true` |
| `pattern` | Literal pattern containing exactly one `{name}` token; defaults to `@{name}` |
| `render` | Style of the matched token. `mention.name` includes the recipient's selected nametag; `mention.username` is the typed account name |
| `messageFormat` | Complete message format used only for the tagged recipient. Supports `sender`, `viewer`, `channel`, `message`, and `card` like the ordinary format |
| `sound` | Minecraft sound key; defaults to `minecraft:block.note_block.bell`. An empty string makes mentions silent |
| `permission` | Permission the sender needs to notify someone; defaults to `gloss.chat.mention`, granted to players by default |

The enabled switch affects both the highlighted token and the full highlighted message. Typing a nametag prefix is not required: mentions still use the account name. Player-authored message text stays literal and cannot inject template expressions or MiniMessage tags.

### Channel fields

`channel.name` and up to eight `aliases` identify the channel. Names use lowercase letters, digits, underscores, and hyphens, starting with a letter or digit, up to 32 characters. `channel.default` makes a channel eligible for ordinary chat. `channel.priority` chooses among eligible default channels and clamps to `-1000` through `1000`.

`channel.scope` accepts `global`, `world`, `radius`, `permission`, or `direct`. Radius channels require a positive `channel.radius`, up to 512 blocks. A permission channel requires `channel.permission`; a blank permission on other scopes imposes no additional permission gate. `channel.cooldownTicks` adds a sender cooldown from 0 through 72000 ticks.

`format` is the ordinary message template. `card` contains up to 16 hover-text lines, inserted with `{{ card }}`. Up to 32 `variants`, each with `id`, `priority`, and `when`, can override `format`, `card`, `mentions`, `items`, `links`, `filters`, `filtering`, and `throttle`. The highest priority wins, with ID breaking ties. An omitted field inherits the base value; an explicit empty array clears that field. Nested objects replace their base object. Filters and throttle select in the sender’s scope; presentation fields select per reader. `mentions.messageFormat` controls the tagged recipient's message independently.

`items` has `enabled`, `token` (default `[item]`), `permission` (default `gloss.chat.item`), and `render` (default `[{{ item.name }}]{{ item.countSuffix }}`). The render template accepts colors and `item.name`, `item.id`, `item.amount`, and `item.countSuffix` substitutions. The suffix is ` xN` for stacks above one, otherwise empty. Item names remain literal text. Item links show the sender's held stack when the message is sent, including replacements within the same hotbar slot. On Paper, item-link messages use per-recipient system messages; ordinary chat retains the server's signed chat delivery.

`links` has `enabled` and `render`, with `link.host` and `link.url` substitutions. Link labels accept authored colors and resets; only the label opens the URL.

`filters` contains ordered RE2 `match` expressions and literal `replace` strings. Dollar signs and backslashes in replacements remain literal. Filtering applies before formatting; an empty result cancels the message. `throttle` provides `repeatWindowTicks`, `maxRepeats`, and `minIntervalTicks`.

Use `/ch list` and `/ch <channel>` to choose a channel, `/msg <player> <message>` (also `/tell` and `/w`) for direct messages, and `/r <message>` to reply. These private message commands exist only while `[features] channels` is on. When another plugin, such as Foundation or EssentialsX, already registers one of them, that command belongs to the other plugin and Gloss's direct channel is not used for it. Gloss also leaves `/r` when it leaves `/msg`. See [Configuration](/gloss/02-configuration).

Direct messages use `channels/private.json`. In its format and hover card, `sender.*` describes
the sender, `recipient.*` describes the intended recipient in both copies, and `viewer.*` describes
the player reading that copy. For example, `&7[{{ sender.name }} -> {{ recipient.name }}] {{ message }}`
shows the same sender and recipient to both players. The `recipient` role also works with role
functions such as `hasPermission` and `papi`. For ordinary channel messages, it is the viewer.


### Channel filter policy

Channel documents use `schemaVersion: 2`. `filtering.syntax` is `re2`. Expressions support literals, groups, alternation, character classes, repetition, and supported RE2 flags. Lookaround, backreferences, atomic groups, and possessive quantifiers are unsupported. RE2 character classes, Unicode boundaries, and flags can differ from Java regex; for example, `(?U)` makes repetition ungreedy. Use the importer preview to review schema 1 conversions before applying them. Unsupported expressions require an explicit rewrite; no alternate regex engine runs them.

`filtering` can be set on the document or replaced as a whole by a variant. Omitted fields use the defaults below. Limits apply when the selected channel has filters; channels without filters pass the message through unchanged.

| Field | Default | Allowed range / behavior |
| --- | --- | --- |
| `maxInputCharacters` | 4096 | 1–32768 UTF-16 units; oversized input is dropped |
| `maxOutputCharacters` | 16384 | 1–262144 UTF-16 units; also bounds accepted input |
| `maxPatternCharacters` | 1024 | 1–4096 UTF-16 units per expression |
| `maxReplacementCharacters` | 4096 | 0–16384 UTF-16 units per replacement |
| `maxFilters` | 64 | 0–256 entries |
| `maxMatches` | 4096 | 1–65536 matches across the complete chain |
| `maxProgramSize` | 16384 | 16–1000000; bounds compiled expressions and conservative repetition expansion |
| `maxNestingDepth` | 32 | 1–128 nested expression groups |
| `maxWorkUnits` | 2000000 | 1–100000000; each search reserves compiled expression size multiplied by remaining input length plus one |
| `budgetMicros` | 2000 | 1–100000; elapsed target checked during matching and between filters, not a hard execution deadline |
| `onLimit` | `drop` | `drop` cancels the message; `keep-completed` retains only fully completed filters |

A chain that finishes after its elapsed target keeps its completed result and reports the missed target. A limit reached while further work remains uses `onLimit`. `keep-completed` may deliver text that later filters would have removed, so use `drop` when all filters must run. Input above either input or output capacity always drops. Invalid expressions and limits reject the document at load time.
