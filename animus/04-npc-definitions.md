---
title: "Animus: NPC Definitions"
description: "NPC files, spawning, live edits, appearance, text, inventory and presentation limits"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "animus, npcs, definitions, appearance, hotload"
editor: markdown
dateCreated: 2026-11-05T00:00:00.000Z
---

Each NPC is defined in its NPC file, a JSON file at `npcs/<folders>/<id>.json` in the Animus data folder, directly in `npcs/` or up to 8 folders deep, and the file name must be the `id` (`plugins/Animus/` on Bukkit, `config/animus/` on [mod servers](/animus/16-mod-servers)). Animus shows NPCs to players with packets only: no NPC body is registered as a world entity, and a dormant definition creates nothing in the world.

Folders are yours to arrange: `npcs/guard.json`, `npcs/town/guard.json` and `npcs/world/town/market/guard.json` are all valid places. The folder path is the NPC's folder, stored in its `group` field. `folder=` on commands, editor tokens limited to folders and the web editor's folder tree use it. Ids stay unique across every folder, so moving an NPC between folders never clashes with another NPC of the same id. The [web editor](/animus/14-web-editor#npcs-trait-groups-routes-recordings-skins-and-packs) renames and moves folders.

## NPC file

```json
{
  "schemaVersion": 2,
  "revision": 1,
  "uuid": "4f3c2a10-8d5e-4b6a-9c11-2e7f0a9b3c44",
  "id": "guard",
  "group": "town",
  "name": "&6Town Guard",
  "type": "minecraft:player",
  "spawned": false,
  "position": {"world": "world", "x": 0.5, "y": 64, "z": 0.5, "yaw": 0, "pitch": 0},
  "behaviors": ["town:greeting"]
}
```

A Minecraft id written without a namespace, such as `netherite_axe` or `villager`, means the `minecraft:` one. This holds for item, block, entity, sound, particle, effect and other registry ids in every Animus file. The file keeps what you wrote until Animus itself saves it, which writes the full `minecraft:` form.

| Field | Required | Accepted values |
|---|---|---|
| `schemaVersion` | Yes | `2`. Older versions are upgraded at startup and newer ones are refused. |
| `revision` | Yes | Integer of at least 1. Every accepted command or editor change raises it. |
| `uuid` | Yes | Canonical UUID, unique across all NPCs. |
| `id` | Yes | 1-64 lowercase letters, digits, `_` or `-`, starting with a letter or digit. Unique across all folders. |
| `group` | Yes | The folder the file sits in under `npcs/`, such as `town/market`, or empty for a file directly in `npcs/`. Each folder name follows the `id` rules, at most 8 deep. Animus sets it from where the file is, so a file moved to another folder takes that folder. It is not a [trait group](/animus/18-trait-groups); those go in `groups`. |
| `name` | Yes | Printable Unicode and spaces, at most 256 UTF-16 code units, no control characters. `&` color codes apply. |
| `type` | Yes | An entity type, such as `minecraft:llama` or `llama`. Animus shows every living entity type, such as `minecraft:zombie` or the body a [`disguise`](/animus/34-libsdisguises) gives, and every body listed under [body settings](#body-settings), such as `minecraft:painting`; a server shows those its Minecraft version registers. `/animus create`, `/animus edit` and their completion offer every body the server shows. A type the server cannot show is saved but refused at spawn with `packet presentation is unavailable for <type>`. |
| `spawned` | Yes | `true` when the NPC is spawned: it becomes active whenever its chunk is loaded. `false` keeps it despawned: saved, not in the world. |
| `position` | Yes | `world`, and `x`, `y`, `z`, `yaw`, `pitch` as finite numbers within ±30000000. `pitch` must be within -90 to 90 for the NPC to spawn; `/animus spawn` refuses anything else. On Bukkit, `world` is a world name, a world UUID or a dimension key such as `minecraft:the_nether`; mod servers take the forms [their own page](/animus/16-mod-servers#worlds) lists. |
| `skin` | No | SHA-256 of a skin file in `skins/`. See [skins](#skins). |
| `disguise` | No | A [LibsDisguises](/animus/34-libsdisguises) disguise, as `/disguise` takes it or the name of a custom disguise, such as `zombie setBaby true`. With LibsDisguises installed, the NPC shows that body in place of its own `type` and body fields. |
| `behaviors` | No | `namespace:id` references to [behaviors](/animus/07-behaviors). |
| `tags` | No | See [appearance](#appearance-text-and-inventory). |
| `groups` | No | 1-16 [trait group](/animus/18-trait-groups) ids whose shared values the NPC takes before its own. |
| `owner` | No | Canonical player UUID of the player who owns the NPC; none for a server NPC. `/animus create`, `clone`, the Animus menu and the paired web editor set it to the player who made the NPC. See [Owner](#owner). |
| `modules` | No | Module settings keyed by module id, such as `animus:navigation`, `animus:combat`, `animus:health`, `animus:riding` or [`mythic:mob`](/animus/36-mythicmobs#the-mythicmob-module). `animus:modelengine` shows a [Model Engine model](/animus/32-model-engine). Unknown module data is kept as written. |

Appearance, inventory, `movement`, `poses` and `rig` fields are described below and on the [movement](/animus/05-movement-mounts-riding) and [rigs and animations](/animus/06-rigs-animations) pages. Health, cooldowns and running behavior state never belong in the NPC file; Animus does not write them there.

A wrong value names its exact field, for example `$.equipment.head.count: expected integer 1..99`.

## Activation and editing

`/animus create` and **New NPC** in the [Animus menu](/animus/21-in-game-toolkit#new-npc) save a new NPC spawned. A clone, a copy made with **Copy** in the menu, or one made with **Duplicate** in the [web editor](/animus/14-web-editor#npcs-trait-groups-routes-recordings-skins-and-packs), is saved despawned (`spawned: false`), so it does not stand on top of the NPC it came from. An import keeps whether the source plugin had the NPC spawned. `/animus spawn <id>` checks the world, body type, name and equipment against the running server, then saves `spawned: true`. The NPC is active while its chunk is loaded, and it appears once a player is in range and their client has received the chunk. `/animus despawn <id>` saves the NPC despawned and ends its combat immediately; its body disappears for viewers shortly after. A restart restores which NPCs are spawned. It does not resume interrupted work or restore combat health.

```none
/animus create guard name="Town Guard" folder=town
/animus inspect guard
/animus select guard
/animus select
/animus edit guard {"name":"Renamed Guard"}
/animus despawn guard
```

Management commands require `animus.admin` or the [narrower node](/animus/02-commands-permissions#permissions) for that command, such as `animus.npc.edit`. `animus.status` is available to everyone. An administrator selects NPCs with the [wand](/animus/21-in-game-toolkit#the-wand) or `/animus select`; a click without the wand is an ordinary interaction for everyone. `spawn`, `despawn`, `inspect` and `delete` accept the selected NPC when the ID is left out. Console commands always need the ID. See [commands and permissions](/animus/02-commands-permissions) for the full list.

`/animus edit` applies a JSON merge patch: an object merges into the field of the same name, `null` removes a field, any other value replaces it, the rest stay, and the revision goes up. The reply names each changed path. An active NPC keeps its health and current position through an appearance-only edit. An edit that changes `position` moves it. Despawning and spawning again starts the NPC with fresh runtime state.

When a changed [skin](#skins) reference is missing or invalid, the NPC keeps its last valid look and the field error is reported. Accepted definitions have recovery checkpoints: a broken hand edit found at startup keeps the previous accepted definition and leaves the edited file untouched. Deleting an NPC file deletes the NPC. See [storage and recovery](/animus/12-storage-recovery).

### Hand edits apply live

Saving an NPC file applies it within about a second, without `/animus reload`, and a broken edit keeps the last valid version. See [live apply](/animus/03-configuration#live-apply) for the chat line, what needs a restart and the `[hotload]` settings.

## Appearance, text and inventory

<div class="animus-demo">
<p><strong>Edit an NPC</strong> Browser editor.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/editor/03-edit-npc-editor.webm" aria-label="Changing an NPC's skin, equipment and scale" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

These fields are optional. Every viewer sees the same result, and it is rebuilt from the definition after a restart, a rejoin or a chunk reload. A change takes effect through `/animus edit`, a saved file or a reload, which gives viewers a fresh body.

```json
{
  "name": "Captain of the Northern Watch",
  "type": "minecraft:player",
  "equipment": {
    "main_hand": {"id": "minecraft:iron_sword"},
    "head": {"id": "minecraft:iron_helmet", "components": "[damage=12]"},
    "off_hand": {"id": "minecraft:shield"}
  },
  "hologram": {"lines": ["&6Quest giver", "Right-click to talk"]},
  "nameplate": {"visible": true},
  "pose": "sitting",
  "inventory": {"size": 36, "slots": {"0": {"id": "minecraft:bread", "count": 16}}}
}
```

| Field | Accepted values |
|---|---|
| `equipment` | Slots `main_hand`, `off_hand`, `head`, `chest`, `legs`, `feet`, `body`, `saddle`. Each holds one item. Player bodies and armor stands show the first six, a horse shows its armor in `body` and its saddle in `saddle`, a llama shows its carpet in `body`, and turtles, frogs, armadillos and dragons show none. A slot the body cannot show is refused, such as `$.equipment.head: minecraft:horse bodies cannot show head; they show body and saddle`. When an edit changes the body type, set `"equipment": null` in the same edit or drop the slots the new body cannot show. |
| item | `id`, such as `minecraft:iron_sword` or `iron_sword`, optional `count` (1-99, default 1), optional `components`: the text that follows the item id in `/give`, such as `[enchantment_glint_override=true]`, at most 4096 characters. `imported` holds source item data with no equivalent; it is kept and never read. |
| `hologram.lines` | Required in a `hologram`. At most 16 lines of at most 256 characters each. `&` color and format codes apply. |
| `nameplate.visible` | `false` hides the name. Default `true`. |
| `pose` | `standing` (default). Player bodies also accept `sneaking`, `sleeping`, `swimming`, `sitting`, `crawling`, `bellyflop` and `spinning`; every other living body but the ender dragon accepts `sitting`. |
| `armorStand` | Armor stand bodies only: `small`, `arms`, `basePlate` (default `true`), `invisible`, `marker` (no hitbox, so players cannot click it), and `head`, `body`, `leftArm`, `rightArm`, `leftLeg`, `rightLeg` as `[x, y, z]` degrees within ±360. Parts without angles keep the client's default pose. |
| `horse`, `sheep`, `villager`, `player`, `fallingBlock` and the other body fields | Settings only that body has; see [body settings](#body-settings). |
| `bossBar` | A boss bar shown to players near the NPC; see [boss bars, viewers and click redirects](#boss-bars-viewers-and-click-redirects). |
| `viewers` | Which players see the NPC. |
| `clickRedirect` | The UUID of another NPC that receives this NPC's clicks. |
| `inventory` | `size` is a multiple of 9 from 9 to 72; `slots` maps slot numbers to items. The file counts slots from 0, so each number is below `size`. See [inventory](#inventory). |
| `tags` | At most 32 distinct labels of 1-32 lowercase letters, digits, `_` or `-`, starting with a letter or digit. The [web editor](/animus/14-web-editor) uses them to find and group NPCs. The server stores them and does not act on them. |

`skin`, a pose other than `standing`, `armorStand` and another body's settings are refused on a body that cannot show them, so after changing `type`, remove what the old body used. The [web editor](/animus/14-web-editor) lists them under the body with **Remove what is left over**, and offers to take the skin off.

`/animus spawn` checks every equipment item against the running server, so an unknown item or bad component text is refused as `$.equipment.<slot>.id` or `.components`. The [`animus:set-equipment`](/animus/07-behaviors) action replaces a slot until restart or the next definition change.

### Names and text lines

A player name that fits a profile name (16 characters, no `&` codes) stays the normal player nameplate. Longer or colored player names, every non-player name and all hologram lines appear in one text display that rides the body, with the hologram lines above the name. Color and format codes work as in vanilla: a color code clears bold, italic, underline, strikethrough and obfuscated, a format code adds to the style and `&r` resets it. In that one display a style carries on to the lines below until the next color code or `&r`; the name always starts unstyled. With PlaceholderAPI installed on Paper, Spigot or Folia, `%placeholders%` in the name and hologram lines are filled for each player who sees the NPC, and a player NPC whose name holds one shows it on the text display; see [`[placeholders]`](/animus/03-configuration#placeholders). On mod servers they show as written.

`hologram` also accepts:

| Field | Values |
|---|---|
| `billboard` | `center` (default), `fixed`, `vertical` or `horizontal` |
| `shadowed`, `seeThrough` | Boolean |
| `viewRange` | 1-512 blocks; the client hides the text farther away |
| `interpolationDelay`, `interpolationDuration` | 0-1200 ticks |
| `lineHeight` | 0-4 blocks |

A line may also be an object such as `{"text": "...", "marginTop": 0.25, "marginBottom": 0}`, with margins from -4 to 4 blocks. With a line height or any margin, each line and the name get their own display, stacked from the bottom: each line sits its bottom margin plus the line height above the one below and adds its top margin, as Citizens holograms do (0.25 blocks when only margins are set). Each of those displays starts unstyled, so no style carries from one line to the next.

### Body settings

<div class="animus-demo">
<p><strong>New NPC with a body type</strong> Minecraft client.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/in-game/07-new-npc-body-ingame.webm" aria-label="Making a llama NPC named Trader by searching the bodies" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Each of these bodies has one optional object of its own. A setting left out keeps the look a newly spawned animal of that type has.

```json
"type": "minecraft:horse",
"horse": {"color": "chestnut", "markings": "white_dots"},
"equipment": {"saddle": {"id": "minecraft:saddle"}, "body": {"id": "minecraft:iron_horse_armor"}}
```

| Field | Settings |
|---|---|
| `horse` | `color`: `white` (default), `creamy`, `chestnut`, `brown`, `black`, `gray` or `dark_brown`. `markings`: `none` (default), `white`, `white_field`, `white_dots` or `black_dots`. The saddle and armor are the `saddle` and `body` equipment slots. |
| `llama` | `variant`: `creamy` (default), `white`, `brown` or `gray`. `chest`: `true` puts a chest on its back. The carpet is the `body` equipment slot. |
| `frog` | `variant`: `temperate` (default), `warm` or `cold`. |
| `armadillo` | `state`: `idle` (default), `rolling`, `scared` (rolled up) or `unrolling`. |
| `dragon` | `phase`: `hovering` or `sitting`, how a still dragon rests. Left out, it sits on solid ground and hovers in the air. A moving dragon always flaps. |
| `player` | `gameMode`: `survival` (default), `creative`, `adventure` or `spectator` (only a see-through head shows). `cape`, `hat`, `jacket`, `leftSleeve`, `rightSleeve`, `leftPants`, `rightPants`: `shown` (default) or `hidden`. |
| `sheep` | `color`: a dye color (default `white`). `sheared`: `true` for shorn wool. |
| `wolf` | `variant`: `pale` (default), `spotted`, `snowy`, `black`, `ashen`, `rusty`, `woods`, `chestnut` or `striped`. `collar`: a dye color, which shows the wolf as tamed. `sitting`, `angry`, `interested`. |
| `cat` | `variant`: `tabby`, `black`, `red`, `siamese`, `british_shorthair`, `calico`, `persian`, `ragdoll`, `white`, `jellie` or `all_black`. `collar`: a dye color. `sitting`, `lying`. |
| `parrot` | `variant`: `red_blue` (default), `blue`, `green`, `yellow_blue` or `gray`. `sitting`. |
| `fox` | `type`: `red` (default) or `snow`. `sitting`, `crouching`, `interested`, `pouncing`, `sleeping`, `faceplanted`. |
| `axolotl` | `variant`: `lucy` (default), `wild`, `gold`, `cyan` or `blue`. `playingDead`. |
| `rabbit` | `type`: `brown`, `white`, `black`, `white_splotched`, `gold`, `salt` or `evil`. |
| `villager`, `zombieVillager` | `type`: `desert`, `jungle`, `plains` (default), `savanna`, `snow`, `swamp` or `taiga`. `profession`: `none` (default), `armorer`, `butcher`, `cartographer`, `cleric`, `farmer`, `fisherman`, `fletcher`, `leatherworker`, `librarian`, `mason`, `nitwit`, `shepherd`, `toolsmith` or `weaponsmith`. `level`: `novice` (default), `apprentice`, `journeyman`, `expert` or `master`. |
| `creeper` | `powered`: the charged glow. |
| `slime`, `magmaCube` | `size`: 1 to 127. |
| `phantom` | `size`: 0 (default) to 64. |
| `mooshroom` | `variant`: `red` (default) or `brown`. |
| `panda` | `mainGene`, `hiddenGene`: `normal`, `lazy`, `worried`, `playful`, `brown`, `weak` or `aggressive`. `sitting`, `rolling`, `sneezing`, `eating`. |
| `goat` | `leftHorn`, `rightHorn`: `shown` (default) or `hidden`. `screaming`. |
| `pig`, `cow`, `chicken` | `variant`: `temperate` (default), `warm` or `cold`. |
| `shulker` | `color`: a dye color; left out, the undyed purple shell. `peek`: 0 (default, closed) to 100. |
| `pufferfish` | `puff`: `deflated` (default), `half` or `full`. |
| `tropicalFish` | `pattern`: `kob` (default), `sunstreak`, `snooper`, `dasher`, `brinely`, `spotty`, `flopper`, `stripey`, `glitter`, `blockfish`, `betty` or `clayfish`. `baseColor`, `patternColor`: dye colors. |
| `snowGolem` | `pumpkin`: `shown` (default) or `hidden`. |
| `polarBear` | `standing`. |
| `piglin`, `allay` | `dancing`. |
| `bee` | `nectar`, `stung`, `angry`. |
| `vex` | `charging`. |
| `evoker` | `spell`: `none` (default), `summon_vex`, `fangs`, `wololo`, `disappear` or `blindness`. |
| `sniffer` | `state`: `idling` (default), `feeling_happy`, `scenting`, `sniffing`, `searching`, `digging` or `rising`. |
| `bat` | `resting`: hangs upside down. |
| `copperGolem` | `weather`: `unaffected` (default), `exposed`, `weathered` or `oxidized`. |
| `donkey`, `mule` | `chest`: carry a chest. The saddle is the `saddle` equipment slot. |
| `enderman` | `angry`: the open-mouthed scream. |
| `wither` | `invulnerableTicks`: 0 (default) to 1000, the blue charge glow while above 0. `armored`: the arrow shield. |
| `camel` | `sitting`, `dashing`. The saddle is the `saddle` equipment slot. |
| `painting` | `variant`: the painting's id, such as `minecraft:kebab`. `facing`: `north`, `south` (default), `west` or `east`. |
| `itemFrame`, `glowItemFrame` | `item`: an item. `rotation`: 0 (default) to 7 eighth turns. `facing`: `down`, `up`, `north`, `south` (default), `west` or `east`. |
| `fallingBlock` | `block`: a block state such as `minecraft:oak_stairs[facing=east]`; sand when left out. |
| `endCrystal` | `base`: `shown` (default) or `hidden`. |
| `blockDisplay` | `block`: a block state. `billboard`: `fixed` (default), `vertical`, `horizontal` or `center`. |
| `itemDisplay` | `item`: an item. `transform`: `none` (default), `thirdperson_lefthand`, `thirdperson_righthand`, `firstperson_lefthand`, `firstperson_righthand`, `head`, `gui`, `ground` or `fixed`. `billboard` as for block displays. |
| `textDisplay` | `text`: up to 256 characters, `&` codes apply. `billboard` as for block displays. `alignment`: `center` (default), `left` or `right`. `lineWidth`: 1-1024 pixels. `shadowed`, `seeThrough`. |
| `droppedItem` (`minecraft:item` bodies) | `item`: the item lying on the ground. |

Dye colors are `white`, `orange`, `magenta`, `light_blue`, `yellow`, `lime`, `pink`, `gray`, `light_gray`, `cyan`, `purple`, `blue`, `brown`, `green`, `red` and `black`. A field with no other default shows what a newly spawned animal of that type shows. Every platform shows every setting. Paintings, item frames, falling blocks, end crystals, displays and dropped items are not living, so they have no health, attributes, equipment or held item, and a block or item the server does not know shows the body's default. Item frames, paintings and displays have no hitbox, so players cannot click them.

A turtle has no settings of its own; `baby` gives a hatchling. A [trait group](/animus/18-trait-groups) may hold one body's settings for the NPCs of that body type.

### Boss bars, viewers and click redirects

<div class="animus-demo">
<p><strong>Presentation</strong> Minecraft client.</p>
<video src="https://media.volmitsoftware.com/animus-assets/tutorial/in-game/39-presentation-ingame.webm" aria-label="A sheared sheep, a boss bar, a speech bubble and a click redirect" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

```json
"bossBar": {"title": "&6The King", "color": "yellow", "style": "segmented_6", "flags": ["darken_sky"], "range": 40, "progress": "health"},
"viewers": {"mode": "allow", "groups": ["nobles"], "permissions": ["court.enter"]},
"clickRedirect": "0a1b2c3d-0000-4000-8000-000000000606"
```

| Field | Values |
|---|---|
| `bossBar.title` | Up to 256 characters; `&` codes apply. The NPC's name by default. |
| `bossBar.color` | `pink`, `blue`, `red`, `green`, `yellow`, `purple` (default) or `white` |
| `bossBar.style` | `solid` (default), `segmented_6`, `segmented_10`, `segmented_12` or `segmented_20` |
| `bossBar.flags` | Any of `darken_sky`, `play_boss_music` and `create_fog` |
| `bossBar.range` | 1-256 blocks, default 64. Players this close to the NPC see the bar. |
| `bossBar.progress` | 0 to 1, or `health` to follow the NPC's health. Full by default. |
| `bossBar.permission` | Only players with this permission see the bar. |
| `viewers.mode` | `deny` (default) hides the NPC from every player, group and permission listed. `allow` shows it only to players who match every list it has. |
| `viewers.players` | Player UUIDs, at most 256 |
| `viewers.groups` | Permission groups, at most 256. A player is in a group when they have the `group.<name>` permission, which LuckPerms and most permission plugins give a group's members. |
| `viewers.permissions` | Permission nodes, at most 256; holding any one of them matches |
| `viewers.range` | 1-512 blocks. Players farther away are not filtered. |

A player the `viewers` filter hides is never sent the NPC's body, its hologram lines, its GUI hologram or its boss bar, hears none of its speech, sounds or particles, and fires none of its triggers. They are checked again as their permissions change. A `deny` filter counts only groups and permissions set for the player, so an operator still sees the NPC unless they are named or a listed group or permission is set for them. A boss bar shows only while the NPC is spawned and to players who can see it.

Clicking an NPC with `clickRedirect` counts as clicking the NPC with that UUID: its triggers, shops, GUIs and `VirtualNpcInteractionEvent` see the target. The redirect applies while the target is spawned and the `viewers` filter shows it to the player, and on Folia while the same region owns both NPCs; otherwise the click stays with the NPC that was clicked. An attack still hurts only the NPC that was hit, and its `VirtualNpcInteractionEvent` names that NPC, while the target's attack triggers fire. A redirected click never lets the player ride or sit on either NPC.

### Other presentation flags

| Field | Effect |
|---|---|
| `glowing` | Outline around the body |
| `teamColor` | One of the sixteen chat colors; colors the glow and the name |
| `baby` | Baby form of ageable, zombie, piglin and zoglin bodies, such as the horse, llama, turtle, sheep, villager and zombie villager |
| `usingItem` | Main-hand item is raised, as when blocking or drawing a bow |
| `listed` | A player body shows in the tab list |
| `gravity` | `false` makes the body hover instead of falling, whatever its `gravity` attribute says |

### Attributes

`attributes` sets vanilla entity attributes by id. Ids may carry the `minecraft:` namespace; `scale` and `minecraft:scale` are the same attribute, and setting both is refused.

```json
"attributes": {"scale": 1.5, "gravity": 0.02, "movement_speed": 0.3}
```

Every attribute any supported Minecraft version registers is accepted, and each value must be inside its vanilla range, such as 0.0625-16 for `scale`. An unknown id or a value out of range fails the file with the field named, for example `$.attributes.scale: expected 0.0625..16 for scale`. The generated NPC schema lists every id with its range and vanilla default; the web editor and completion read it from there. `air_drag_modifier`, `below_name_distance`, `bounciness`, `friction_modifier` and `name_tag_distance` exist from Minecraft 26.2; on 26.1.2 they are stored but not sent.

Viewers get the attributes with the body when it spawns, and again whenever a behavior changes one. Only the attributes the body's entity type carries are sent: a villager body has no `attack_damage`, so the client never sees it.

Animus also applies these to its own simulation of the NPC:

| Attribute | Effect | The definition field that wins |
|---|---|---|
| `scale` | The body, its hitbox, how far away a click reaches it, the room it needs on paths, its rig bones and its text all grow with it | |
| `movement_speed` | Walking speed. A player body walks 43.17 times the value in blocks per second, so 0.1 walks 4.3; other bodies walk 44.05 times its square, as vanilla mobs do. Kept within 1-10 blocks per second | A route's own speed, then `movement.speed` |
| `step_height` | Blocks climbed without a jump, at most 1.5 | `movement.stepHeight` |
| `jump_strength`, `gravity` | Jump height on paths, at most 3 blocks | |
| `gravity` | How fast an idle body falls; 0 or less hovers | `gravity: false` |
| `safe_fall_distance` | Blocks a path may drop, 0-16; with the `fall` health source, the blocks an idle fall takes before it hurts | `movement.maximumFall` |
| `fall_damage_multiplier` | Scales fall damage with the `fall` health source | |
| `max_health` | Maximum health | `maximumHealth` in `animus:health` |
| `armor`, `armor_toughness` | Vanilla armor reduction of damage | `armor` or `armorFromEquipment` in `animus:health` |
| `knockback_resistance` | The share of knockback ignored; below 0 the NPC takes more | |
| `attack_damage` | Melee damage | `melee.damage` or `melee.fromEquipment` |
| `attack_knockback` | Adds half its value to the 0.4 base melee knockback | `melee.knockback` |
| `attack_speed` | Melee hits per second | `melee.cooldownTicks` |
| `follow_range` | Combat scan range, at most 256 | `targeting.scanRange` |

`movement_speed` also sets the chase speed of a combat NPC unless `pursuit.speed` is set. The combat fields are in the NPC's `animus:combat` module; see [combat](/animus/08-combat).

Every other attribute is stored and sent but changes nothing for an NPC, because it matters only to a real player or to a vanilla mob brain: `block_interaction_range`, `entity_interaction_range`, `block_break_speed`, `mining_efficiency`, `submerged_mining_speed`, `sneaking_speed`, `sweeping_damage_ratio`, `camera_distance`, `luck`, `waypoint_receive_range`, `waypoint_transmit_range`, `flying_speed`, `tempt_range`, `spawn_reinforcements`, `max_absorption`, `burning_time`, `explosion_knockback_resistance`, `movement_efficiency`, `water_movement_efficiency`, `oxygen_bonus` and the 26.2 attributes. NPCs do not slow down in water or run out of air, so the two water attributes have nothing to change.

`/animus npc attribute <npc> <attribute> [value=]` shows, sets or resets one attribute in the file; see [commands](/animus/02-commands-permissions#status-and-npc-management). The behavior action `animus:set-attribute` changes one for the running NPC only. Trait groups may set attributes; they merge attribute by attribute, see [trait groups](/animus/18-trait-groups).

### Poses

Sneaking, sleeping, swimming, crawling, bellyflop and spinning set the body's pose, and the last three are GSit's poses for players: `crawling` is its crawl, `bellyflop` lies face down flat on the ground, lower than a crawl, and `spinning` turns upright in the riptide spin. GSit's lay is `sleeping`. The behavior action `animus:animate` changes the pose for the running NPC; the Animus menu sets it under **All fields**, and the web editor in **Look**.

A sitting body rides a hidden armor stand on the surface under its feet, placed as GSit seats a player. On a bottom slab, a carpet or snow it sits on top. On the lower step of a stair it moves to the middle of the step, faces away from the raised part and sits at half height, also when its position stands on the raised part. Any living body sits this way, as Citizens sits mobs on an armor stand: humanoid mobs bend their legs, and the rest stand on the seat. Hits are still measured against the standing body. A sitting NPC may also ride; while it is on its vehicle the vehicle is its seat. Named look directions for behaviors are set with `poses`; see [movement](/animus/05-movement-mounts-riding#named-poses).

### Anchors

`anchors` names places the NPC can be sent to: `animus:navigate` with `anchor` walks it there, and `animus:teleport` with `"target": "npc"` and `anchor` moves it there at once.

```json
"anchors": {"gate": {"x": 12.5, "y": 64, "z": -3.5}, "pier": {"x": 0.5, "y": 101, "z": 0.5, "world": "world_nether"}}
```

Names are 1-32 lowercase letters, digits, `_` or `-`, at most 64 anchors. Without `world` an anchor is in the NPC's own world. Walking reaches only anchors in that world; teleport the NPC to the others. `/animus npc anchor` lists, adds and removes them.

### Skins

A player body wears the skin file its `skin` names, `skins/<sha256>.json`, named by the SHA-256 of its text so a skin never changes under its name.

```json
{"textureRaw": "ewogICJ0aW1lc3RhbXAiIDog...", "signature": "Kd3x...", "label": "Notch", "player": "Notch"}
```

| Field | Meaning |
|---|---|
| `textureRaw` | Mojang's `textures` property, base64: the skin's address on `textures.minecraft.net` and its arm model |
| `signature` | Mojang's signature of `textureRaw`. Clients draw the NPC's default skin for a texture without one |
| `label` | The name skin lists show |
| `player` | The Minecraft account the skin came from, or a PlaceholderAPI placeholder that fills to one. `refresh` looks it up again |
| `image` | The PNG it was made from, base64, kept until the skin is signed |

A player body without a skin shows one of Minecraft's nine default characters (Steve, Alex, Ari, Efe, Kai, Makena, Noor, Sunny or Zuri) with slim or classic arms, picked from the NPC's `uuid`, so it is the same one on every client. The [web editor](/animus/14-web-editor#npcs-trait-groups-routes-recordings-skins-and-packs) names and draws that same skin.

A skin from a player name, or your own, comes signed from Mojang: `/animus npc skin <npc> <name>`, or **Player name** in the web editor's skin chooser. A skin [MineSkin](https://mineskin.org) already signed is read by its link or id (`https://mineskin.org/skins/<uuid>`, `https://minesk.in/<id>`): `url=` with a MineSkin link, **Skin address** in the Animus menu, or **MineSkin** in the web editor's skin chooser. A PNG or any other PNG address is signed through MineSkin with the key in [`[skins]`](/animus/03-configuration#skins): the web editor's upload on a paired server, `/animus npc skin url=` or `file=`, and **Skin address** in the Animus menu. A skin an NPC or trait group wears that is still unsigned but keeps its `image` or a texture address, such as one uploaded in a web editor that was not paired, is signed within about 15 seconds of being worn: the signed file replaces it, every wearer moves to it as one change with **[Undo]**, and the console says so in one line. An unsigned skin with neither is named once in the console; upload its PNG again. A refused signing is tried again after 30 minutes.

`animus:skin` says where a player body's skin comes from beyond its file:

```json
"modules": {"animus:skin": {"refresh": true, "fromName": true}}
```

| Field | Default | Meaning |
|---|---|---|
| `enabled` | `true` when the object is present | Turns the module on |
| `refresh` | `false` | Looks the skin's `player` up again soon after the option turns on and then every `[skins] refreshMinutes`, and wears the new skin when the player changed theirs. Other NPCs wearing the same file keep it |
| `fromName` | `false` | With no skin set, wears the skin of the Minecraft account named like the NPC, colour codes left out. A name that is no account name is noted once in the console |

Mojang lookups go one at a time, two seconds apart, and each answer is kept for five minutes. A name with no account is asked again after six hours, and one Mojang did not answer after five minutes. Each skin change is one change with **[Undo]** and one console line. Signing and lookups work on Paper, Spigot, Folia and mod servers; PlaceholderAPI skin sources are filled only where PlaceholderAPI runs.

### Mirroring the viewer

A player-bodied NPC with `animus:mirror` shows each viewer that viewer's own skin; other viewers see theirs.

```json
"modules": {"animus:mirror": {"skin": true, "name": true, "equipment": true}}
```

| Field | Default | Meaning |
|---|---|---|
| `enabled` | `true` when the object is present | Turns the module on |
| `skin` | `true` | The viewer's own skin, on a player body. A viewer whose skin the server cannot read, as in offline mode, sees the NPC's own |
| `name` | `false` | The viewer's own name above the NPC |
| `equipment` | `false` | What the viewer held and wore when the NPC came into view |

### Inventory

The inventory is stored data. Nothing renders it and no item moves in or out of it at run time. Modules read it from the definition snapshot, and Java code can use `NpcInventory.of(definition)`.

`/animus inspect` shows the pose, the number of equipped slots and text lines, the owner, and `presentation=unavailable` on a server build that lacks the needed packet support. NPCs still appear there, with their plain body and profile name.

### Owner

`owner` names the player who owns the NPC, as Citizens' owner trait does; an NPC without it is a server NPC. A player owns what they make, and without `animus.admin` they change only NPCs they own, up to their limit of NPCs; only an admin changes the field itself. An owned NPC can never do more than its owner may: running commands, operator commands, lent permissions, server behaviors, reaching other players and making items each need an `animus.owned.*` node its owner holds, checked whenever the definition is saved and again as its behaviors run. [NPCs players own](/animus/02-commands-permissions#npcs-players-own) lists the nodes and what each allows.

`/animus inspect` ends its first line with `owner` and the player's last known name, or their UUID when the server never saw them. In the web editor, **Owner** sits under Basics, Identity, and picks the player by name from the players the paired server has seen; it also takes a UUID typed in. Plugins and modules read it with `NpcDefinition.owner()` and from the definition snapshot.

## Interactions

A player's click is checked against the NPC's current state for reach, line of sight, rate and visibility, then fires the cancellable `VirtualNpcInteractionEvent` with `preview=false` on Bukkit. An NPC with the [combat module](/animus/08-combat) takes player hits as combat damage.

A click with the [wand](/animus/21-in-game-toolkit#the-wand) edits the NPC, and nothing else on the NPC sees it. Any other click that passes goes to these in order:

1. Every behavior with an `interaction` trigger for that click starts. A trigger with a `consume` check keeps the click from everything below while the check holds.
2. The first of these that answers opens, and the rest never see the click: hiring (`animus:hire`, right-click), a [quest](/animus/38-quests) that has something for the player (right-click), the shop (`animus:shop`) and the GUI (`animus:gui`), each on the click its `openOn` names.
3. A right-click without sneaking that nothing above took: the player rides the NPC when **Players can ride it** (`animus:riding`) is on, else takes the [seat](/animus/05-movement-mounts-riding#sitting-on-an-npc).

A sneaking player with `animus.admin` skips the shop, the GUI, quests and hiring. The web editor says who answers each click under **On click**, below an NPC's preview, and a press on the NPC [in the preview](/animus/14-web-editor#npcs-trait-groups-routes-recordings-skins-and-packs) plays what a click does.

## Work and visibility limits

`[npcs]` settings in `config.toml`:

| Setting | Default | Range |
|---|---:|---|
| `enabled` | `true` | Boolean |
| `viewDistance` | 48 | 8-256 blocks |
| `maximumVisible` | 128 | 1-128 NPCs per viewer |
| `maximumViewers` | 256 | 1-1024 |
| `updatesPerTick` | 64 | 1-64 viewers updated per tick |
| `packetsPerTick` | 512 | 1-1024 NPC packets per tick, split evenly across the viewers updated (per region on Folia) |
| `pendingSpawnsPerViewer` | 8 | 1-64 spawns a viewer may have unanswered |
| `lookUpdatesPerTick` | 32 | 1-1024 look-close NPCs that may turn per tick (per region on Folia) |
| `simulationPerTick` | 512 | 16-65536 idle fall and rig animation steps per tick (per region on Folia) |
| `queuePerViewer` | 24 | 4-32 packet operations a viewer may have waiting to send |
| `degradedIntervalTicks` | 4 | 1-40 updates between two cosmetic updates while a budget runs short |

A player sees only NPCs within `viewDistance`, measured horizontally at any height and capped by the player's own view distance, as the server does for real entities. They see at most `maximumVisible` of them at once. With more in range, they see the nearest ones, ranked again as they move; a shown NPC keeps its place until another is 4 blocks nearer, so NPCs at the edge do not flicker. A `config.toml` that still says `maximumVisible = 64` keeps 64; see [configuration](/animus/03-configuration#npcs). A spawned NPC is shown only while its chunk is loaded; Animus never loads a chunk to show one.

When a tick has less packet budget than work, updates give way in this order:

1. Despawns go first. Nothing else is sent to a viewer while one of its despawns waits.
2. Moves, equipment, mounts and new spawns come next.
3. Cosmetic updates come last: look-close turns, rig bone updates, recording poses, arm swings, dragon wing beats and timed hologram text refreshes such as text animations. They use only the budget left after every viewer's despawns, moves and spawns.

Every update carries the NPC's latest state. An NPC that moves several times, or swings several times, before its viewer's next update sends one move or one swing. A swing that waited longer than half a second is skipped. A combat attack is not cosmetic: its swing goes out with moves, so it shows on the next update even while cosmetic updates pause, and it is never skipped for waiting.

Each viewer has at most `queuePerViewer` packet operations waiting to send. Cosmetic updates stop when the queue is three quarters full, and moves and spawns wait for it to drain. A full queue counts as a short packet budget; it never drops the viewer.

After a tick where despawns or moves had to wait, cosmetic updates pause for 20 ticks, and the pause restarts if the budget runs short again. When the idle fall and animation budget (`simulationPerTick`), the route budget or the behavior start budget runs short instead, cosmetic updates and moves of NPCs farther than half of `viewDistance` slow to one update in `degradedIntervalTicks` for 20 ticks. Nearby moves, spawns and despawns keep their full rate, and a distant NPC always moves to where it is now. Animation endings still fire `animation_finished`, and a hologram still redraws at once when it first shows or its NPC moves. `/animus status` shows `presentation=normal`, `presentation=degraded` or `presentation=strained` with a count of deferred cosmetic updates. On Folia each region keeps its own state.

NPCs only appear in chunks the player's client has received. Animus never loads terrain to show an NPC.

## Ender dragon presentation

A `minecraft:ender_dragon` definition has no world entity, no boss bar and no dragon AI. `yaw`, `/animus navigation look` and route facing all mean the direction its head points. It sits with folded wings when resting on solid ground, hovers in place when resting in the air and flaps while moving; `dragon.phase` picks one resting look wherever it is. Clients may play its normal wing and growl sounds.

Clients strike one of the dragon's eight parts. Animus measures each hit against part positions worked out from the dragon's position and facing, with a small allowance for client animation. The part a client claims to have hit is not trusted, and the dragon's broad 16-block bounds do not count as a hit.

## Preview remote control

On Paper and Spigot, with `packetProofEnabled = true`, an administrator can steer their own player-shaped packet preview body:

```none
/animus proof control start <entity-id>
/animus proof control status
/animus proof control stop
```

The administrator stays a normal player and is not mounted. Control starts on a fresh movement key press, moves the body at most 0.1 block per 50 ms step, holds it within 8 blocks of where control began and lasts 30 seconds. Releasing the keys stops it. Sneaking, excessive input, a stale connection, lifecycle changes or unavailable terrain end control. Sprint and jump give no extra speed or flight. At most 8 players control a preview at once, one body each. Previews run no routes, behaviors or real combat. To let players ride saved NPCs, use [Players can ride it](/animus/05-movement-mounts-riding#players-can-ride-it).
