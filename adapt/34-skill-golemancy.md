---
title: "Skill - Golemancy"
description: "Golemancy XP sources, adaptations, controls, and configuration"
published: true
date: 2026-12-23T18:15:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-10-17T00:00:00.000Z
---
Golemancy gains XP from building and binding golems, fighting beside your bound golems, the jobs your working golems finish, watching other golems kill hostile mobs, repairing and healing golems, tending copper golems, infusing at the Animus Plinth, and, with Bone Frame, the kills of your TragOul skeletal servants.

[Watch the Golemancy Masterwork walkthrough](/adapt/masterworks/golemancy) to see **Artificer's Presence**, the 6 masteries, the capstone and each adaptation’s bonuses.

## Your first worker

A Gatherer can collect items around its home and deliver them to a linked chest. Learn Animus Binding level 1, Node Weaving level 1, and Gatherer Core level 1 before starting.

1. Craft an Artificer's Crook and a Blank Animus Core. Craft the blank core into a Gatherer Core.
2. Build a snow golem with two snow blocks and a carved pumpkin.
3. Hold the Gatherer Core, sneak, and right-click the golem. Keep the required experience levels available and stay nearby until binding finishes.
4. Place a chest nearby. Right-click the golem with the Crook, choose **Link Home Chest**, then right-click the chest with the Crook.
5. Leave the golem in **Work** mode and drop an item near its home. It picks up the item and delivers it to the chest.

This setup needs no placed nodes, frame upgrades, runes, or Animus Plinth. Add Collection Nodes when you want to define pickup areas or filters. A Blank Animus Core binds a Companion that follows and guards you. Use a role core when you want a worker.

## In-game guide

The Golemancy skill page has a **Guide** button. The guide lists how-to pages and one page per Golemancy item, with the crafting grid or the plinth infusion, the steps in order, and which golem bodies the item fits. It shows the pages you have unlocked, and the pages one adaptation level away as locked with the level that unlocks them. Its last page lists which adaptation level unlocks which page. The golem window, the node window and the roster have a Guide button too. The guide opens in the client mod's book, on resource pack pages, or as chest menus, whichever you use.

Every core, rune and Masterwork Heart names the golem bodies it fits in its tooltip, such as "Fits: Frost, Copper, Iron". When a golem refuses a core or a rune, the message names the bodies it fits.

## Items and crafting

<div class="adapt-demo">
<video aria-label="First-person demonstration of Crafting Golemancy items" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golemancy-crafting.1e255b389ee0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Crafting Golemancy items" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golemancy-crafting-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Golemancy items keep what they hold through drops, chests, and restarts, and never act as their base item. [Items, Orbs & Bound Objects](/adapt/36-items-orbs-bound-objects#bound-items) lists each item's base item and stored data.

| Item | Stack | How you get it | Use |
|---|---|---|---|
| Artificer's Crook | 1 | Crafted with Animus Binding level 1 | Opens the Golem GUI and your roster, configures nodes, packs golems with Stasis, sends Overseer signals, and starts infusions |
| Blank Animus Core | 16 | Crafted with Animus Binding level 1 | Binds a Companion golem, and is the base of every role core |
| Role cores | 16 | Crafted with level 1 of their Core adaptation | Bind a golem to its role: Guardian, Gatherer, Harvester, Lumber, Breaker, Rancher, Sorter, or Angler |
| Blank Node | 64 | Crafted with Node Weaving level 1 | The base of every node |
| Nodes | 16 | Crafted with Node Weaving or the Core adaptation that works them | Attach to a block face to mark work for your golems |
| Blank Rune | 16 | Crafted with Runic Augments level 1 | The center item of every tier 1 rune infusion |
| [Runes](/adapt/34-skill-golemancy#runes) | 16 | Infused at the Animus Plinth with Runic Augments | Improve movement, carrying, combat, work, or channel routing. See each rune's effects and tiers below. |
| Masterwork Heart | 1 | Infused at the Animus Plinth with Masterwork level 1 | Turns one of your golems into a masterwork |
| Dormant Golem | 1 | Packing one of your golems with Stasis | Place it to awaken the golem |
| Shattered Core | 1 | Left where your bound golem dies while you are online, with Golem Mending level 4 | Rebuilds the golem on a freshly built body |

Animus Binding level 1 unlocks the Crook and Blank Animus Core recipes:

![Crafting grid for the Artificer's Crook. Top row: amethyst shard in the middle. Middle row: redstone dust, iron hoe, redstone dust. Bottom row: copper ingot in the middle](/adapt-assets/golemancy/recipes/golemancy-crook.png =352x) ![Crafting grid for the Blank Animus Core. Top row: amethyst shard, redstone dust, amethyst shard. Middle row: redstone dust, ender pearl, redstone dust. Bottom row: amethyst shard, redstone dust, amethyst shard](/adapt-assets/golemancy/recipes/golemancy-blank-core.png =352x)

Holding the Crook, a Node (not a Blank Node), a Core (a Blank Animus Core or a role core), or a Dormant Golem in either hand reveals your nodes and your bound golems' status, as described under [Names and status](/adapt/34-skill-golemancy#names-and-status) and Node Weaving. A Dormant Golem or Shattered Core belongs to the player whose golem it holds, and only that player can use it. The Shattered Core a golem leaves where it dies, and a Dormant Golem that drops because your inventory is full when you pack a golem, can be picked up only by that player. Any other Dormant Golem or Shattered Core on the ground, such as one a player throws, can be picked up by anyone. Hoppers never pick up a Dormant Golem or Shattered Core from the ground. Cores, nodes, runes, and Masterwork Hearts carry no owner and can be traded.

Each adaptation lists the crafting recipes it unlocks, and [Infusion recipes](/adapt/34-skill-golemancy#infusion-recipes) lists what the Animus Plinth makes. Every crafting recipe is a table in its adaptation's configuration with these fields:

| Field | Meaning |
|---|---|
| `rows` | 1 to 3 rows of the same width, top to bottom, each up to 3 symbols. A space leaves that slot empty. |
| `keys` | The ingredient for each symbol: a material name, an item tag such as `#planks`, or a Golemancy item such as `golemancy:blank_core`. |
| `result` | The item the recipe makes. |
| `amount` | Items made by one craft, from 1 to 64. |
| `enabled` | Set to `false` to remove the recipe. |

Crafting an unlocked recipe costs no experience levels. The recipe book shows the named custom ingredients and fills the grid with matching items from your inventory. Role cores require a Blank Animus Core, and typed nodes require a Blank Node; ordinary firework stars or clay balls cannot replace them. Redstone Crafters use the same ingredients. Recipe changes apply after a restart.

On Paper 26.2 and 26.3, custom ingredients keep their recipe identity when their names or lore differ. On 26.1.2, custom ingredients must match the configured item’s full name, lore, and other item data.

## Bound golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bound golem bodies" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golemancy-bodies.c7c2bbd9a8d1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bound golem bodies" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golemancy-bodies-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem modes" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golemancy-modes.a6d30e7ade8d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem modes" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golemancy-modes-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

A golem you bind stays yours until you release it. You manage each golem through its Golem GUI and all of your golems through your golem roster, both opened with the Artificer's Crook.

Snow, iron, and copper golems are built from these blocks:

![Front views of the three golem builds: a snow golem of two snow blocks with a carved pumpkin on top, an iron golem of four iron blocks in a T with a carved pumpkin above the middle, and a copper golem of one copper block with a carved pumpkin on top](/adapt-assets/golemancy/diagrams/golem-builds.png =960x)

A bone golem is one of your own TragOul skeletal servants, bound with Bone Frame.

| Body | Bound from | Binding also needs | Bound size | Carries | Rune slots | Cores |
|---|---|---|---|---|---|---|
| Frost | A snow golem a player built | Animus Binding alone | `bodyScaleFrost`, 0.5 | `bodyCarryFrost`, 8 items | `frostSlots`, 1 | `allowedCoresFrost` |
| Copper | A copper golem a player built | Copper Frame | `bodyScaleCopper`, 1.0 | `bodyCarryCopper`, 16 items | `copperSlots`, 2 | `allowedCoresCopper` |
| Iron | An iron golem a player built | Iron Frame | `bodyScaleIron`, 0.36 | `bodyCarryIron`, 64 items | `ironSlots`, 3 | `allowedCoresIron` |
| Bone | One of your own TragOul skeletal servants | Bone Frame | `bodyScaleBone`, 0.49, under one block tall | Nothing | `boneSlots`, 2 | Blank Animus Core or Guardian Core |

Rune slots are the base count before Runic Augments and Masterwork add more. Every body can become a masterwork.

### Awake and asleep

A bound golem sleeps while you are offline, while you are online but your Adapt data has not finished loading, and while the server already has `serverMaxActiveGolems` bound golems awake. It wakes as soon as the reason clears, and golems kept asleep by the server limit wake in turn as room frees. With `guardWhileOwnerOffline` on in the skill configuration, golems bound with a Guardian Core stay awake while you are offline, as described under Guardian Core.

A sleeping golem stays where it is and does not move, work, fight, answer Crook signals, or regenerate. With `dormantInvulnerable` on, it takes no damage while it sleeps.

### Names and status

A golem you bind is named "*Owner*'s *Body* Golem". To rename it, use a name tag on it as you would on any mob. The tag is used up unless you are in Creative. Only the golem's owner can rename it; another player's name tag is refused and stays in that player's hand. The name stays with the golem through server restarts, in its Dormant Golem, and when a Shattered Core rebuilds it.

While you hold the Crook, a Node, a Core, or a Dormant Golem, your golems within `revealRange` blocks show you their status: health, cores, mode, channel, and the Masterwork mark. In Work mode, the status also names the current action or waiting reason, including cargo delivery, missing tools or seeds, unavailable output space, and a pause after getting stuck. Where the name and the status appear depends on the server:

| Server | Golem name | Your golem's status |
|---|---|---|
| [Gloss entity overlays](/gloss/20-entity-overlays) on | No nametag. The first detail line of any player's [Discovery Insight](/adapt/18-skill-discovery) readout of the golem | Below the name in the Gloss overlay of the golem you look at within `labelRange` blocks, or in your Insight readout of it |
| Gloss entity overlays off | The golem's nametag, as on any named mob | A floating label only you see, without the name |

With Gloss entity overlays on, a golem shows no nametag. A player without Discovery Insight sees Gloss's ordinary overlay for the golem's creature type, and a golem's owner sees the name and status in the overlay while holding one of the items above. A name tag on your golem still renames it: the tag is used up, the new name replaces the stored one, and the Insight readout shows it. Bone golems follow the same rules.

Setting golem status labels to hidden in the Animus Binding settings (`status-labels`) hides the status of your golems and skeletal servants in every case. The name and the channel glow stay.

### Golem GUI

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem GUI tour" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golemancy-golem-gui.4e2b61b573fe-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem GUI tour" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golemancy-golem-gui-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Hold the Artificer's Crook in your main hand and right-click one of your bound golems to open its Golem GUI; with Stasis, a sneaking right-click packs the golem instead. Only the golem's owner can open it, whether the golem is awake or asleep. While it is open, the GUI keeps up with the golem: carried items, health, essence, mode, cores, runes and statistics change in place, and the GUI closes if the golem dies, unloads, is packed or is released. The Roster and Node GUIs also update while open.

Unused menu space is black. Empty rune slots are magenta, equipment slots are cyan, second-core slots are orange, and the Masterwork slot is yellow. Locked rune slots are black. Hover over them to read the required level. Each editable slot has a label and instructions.

The top row holds:

- **Body**: the golem's body, health, and current work status, with a note while it is asleep, and its kills, damage dealt, tasks completed, and items moved.
- **Mode**: left-click for the next mode and right-click for the previous one. Companion golems cycle Follow, Stay, and Home; golems with a role core also have Work. In Follow the golem walks after you. In Stay it stands where it was when the mode changed and moves only to fight; after a fight it stands where the fight ended, unless the fight took it more than `leashRadius` blocks from that spot, and then it walks back. In Home it walks home and stands there. In Work it walks only to a job, to deliver what it carries, or back home, and otherwise stands still. Bound golems never wander or flee on their own.
- **Combat**: left-click to turn the golem's combat off or on; it starts on. A golem with combat off never targets or attacks anything: it ignores hostile mobs, does not hit back at what hurts it, does not defend you, takes no Sic from the Overseer, and throws no snowballs. Fights never pull it from its work, and it earns no combat XP. A golem with a Guardian Core, or a masterwork golem with a Guardian Core in either core slot, cannot turn combat off: its button reads Combat: On (Locked) and does nothing when clicked. The setting stays with the golem through chunk unloads, restarts, Stasis packing, and Shattered Core rebuilds. Copper golems never fight, so it changes nothing for them.
- **Channel**: opens a picker with all 16 dye colors and a clear button. Click a color to select it. Without an Order rune, choosing a color replaces the current channel. An active Order rune lets you select several channels, up to its limit. A node with no channel accepts any of your workers; a colored node needs a matching golem channel.
- **Set Home Here**: makes the spot where you stand the golem's home. A golem's home starts where it stood when you bound it. The button shows its job reach, including its Tide rune, and the distance it may travel before returning.
- **Link Home Chest**: shows the golem's home chest, if it has one. Click it, then within 30 seconds right-click a container with the Crook in your main hand to make that container the home chest. Region protection must let you open the container, and the container must be in the golem's world within the skill's `leashRadius` blocks of the golem's home. Working golems deliver items to their home chest when no Deposit Node accepts them. Some roles take supplies and tools from it. Their Core adaptations and [Tools](/adapt/34-skill-golemancy#tools) describe these requirements. Below the chest's position, the button shows the tool the golem holds, or in red the tool its work needs and its home chest lacks. Bone golems have no home chest button. Their Home mode still uses their home position.

The third row holds the golem's cores on the left and its actions on the right:

- **Core**: the core the golem was bound with. Beside it, a masterwork shows the second core slot and the Masterwork slot, both described under Masterwork.
- **Carried Items**: opens a page with the items the golem carries. Click a stack to take it into your inventory, or onto the ground at your feet when your inventory is full. A golem carrying more than 18 stacks shows 17 of them and the count of the rest. **Back** returns to the main page.
- **Snow Trail** on frost golems, described under Animus Binding, or **Colossus Form** on iron golems once you reach Iron Frame's `colossusLevel`.
- **Essence** on Gatherers and on golems that hold essence, described under Gatherer Core.
- **Pack**, with Stasis, described under Stasis.
- **Release**: after you confirm, the golem drops its cores, runes, Masterwork Heart, and carried items, gives you its stored essence as experience, returns the tool it holds to your inventory, or to your feet when your inventory is full, and leaves your roster. A snow, copper, or iron golem turns back into an ordinary golem at its normal size; a bone golem crumbles away, its equipment goes into your inventory or onto the ground at your feet when your inventory is full, and its maximum health cost on you ends.

The bottom row holds the rune slots described under Runic Augments.

A bone golem carries nothing, so in place of Carried Items it has **Equipment**, a page with six slots: Helmet, Chestplate, Leggings, Boots, Main Hand, and Off Hand. Pick up an item and click an empty slot to put one of it on the skeleton. Each armor piece fits only its own slot, a carved pumpkin or a mob head fits the Helmet slot, and either hand takes any item. Click a worn item to take it back. It goes into your inventory, or onto the ground at your feet when your inventory is full. The skeleton wears or holds what you equip. Weapons lose durability on attacks, bows on shots, and armor on hits that armor can absorb. Unbreaking and unbreakable items follow Minecraft rules. Broken items disappear. Equipment and its remaining durability stay with the golem through chunk unloads, restarts, and Stasis packing.


### Tools

Anglers and Breakers use tools from their home chest. An Angler needs a fishing rod. A Breaker needs a pickaxe for Silk Touch, Fortune, and blocks above iron tier. Their Core adaptations describe the requirements. When a job needs a different tool, the golem walks to its home chest and opens it. It takes the cheapest suitable tool and puts its previous tool into the emptied slot. Region protection must let you open the chest. A golem holds one tool at a time, and a copper golem shows it in its hand. Right-clicking a bound copper golem with an empty hand leaves its tool equipped. Each use wears the tool as it would wear in your hand, and Unbreaking lowers the wear. Mending has no effect because golem work drops no experience orbs. A tool that breaks disappears with the break sound, and the golem fetches the next suitable one.

A golem whose home chest holds no suitable tool, or that has no home chest, skips the jobs that need one for 30 seconds before it checks again, or until you link a different home chest, and its Golem GUI shows the tool it needs in red under Link Home Chest. The tool stays with the golem through unloads, restarts, and packing into a Dormant Golem. Releasing the golem gives the tool back to you, and a golem that dies drops its tool with the items it carries.

### Golem roster

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem roster" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golemancy-roster.ee792f2a8751-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem roster" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golemancy-roster-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Your golem roster lists every golem you own. Sneak and right-click the air with the Crook in your main hand, or use `/adapt golem roster`, to open it. Each entry shows the golem's body and core, its health and position while it is loaded or the world and spot it was last seen near otherwise, and its state:

| State | Meaning |
|---|---|
| Active | The golem is in the world, loaded or not. |
| Packed | The golem is held in a Dormant Golem, as described under Stasis. |
| Shattered | The golem left a Shattered Core, as described under Golem Mending. |
| Missing | The golem did not appear when the chunk it was last seen in loaded. |

Entries list Active golems first, then Packed, Shattered, and Missing ones. When you own more golems than fit, arrows in the bottom row turn the page. The bottom row also holds Crook Channel, described under Overseer, and Bone Lattice, described under Bone Frame.

- **Left-click** an entry to locate the golem. A loaded golem in your world glows for you for 10 seconds while a trail of particles points to it. Otherwise, chat names the world and spot it was last seen near, and when that spot is in your world, a trail of particles points toward it.
- **Right-click** an active golem that is loaded in your world to recall it with Stasis's Pocket Roster.
- **Shift-right-click** a packed, shattered, or missing golem to release it for good after you confirm. An active golem is released from its Golem GUI.

While you are online, the roster watches the chunk each of your active golems was last seen in. When that chunk loads and the golem does not appear within 5 seconds, the golem shows as Missing. A missing golem turns Active again when it loads, and it counts toward your golem cap until you release it. A missing golem you release turns back into an ordinary golem and drops nothing if it loads later.

Only one copy of each golem stays bound. Your roster records the golem's newest copy each time the golem unloads, the server stops, or the golem awakens or is rebuilt. An older copy that loads later, such as one from a world backup or from a chunk that a server crash kept from saving, turns back into an ordinary golem and drops nothing. So does a copy of a golem that your roster lists as packed or shattered, or does not list at all, and the older of two copies of one golem that are loaded at once. When neither copy is newer, the copy that loaded second turns back. If the newest copy does not appear after an older one turns back, the golem shows as Missing.

## Animus Plinth

<div class="adapt-demo">
<video aria-label="First-person demonstration of Animus Plinth ritual" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golemancy-plinth-ritual.80cc10b303df-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Animus Plinth ritual" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golemancy-plinth-ritual-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

The Animus Plinth infuses runes and the Masterwork Heart. Build it from a lodestone with a pedestal block exactly two blocks north, east, south, and west of it, all at the same height. The pedestal blocks are the eight chiseled copper blocks, waxed or not, and `pedestalBlocks` in the skill configuration changes the list.

![Top view of the Animus Plinth on a 5 by 5 area: a lodestone in the center and a chiseled copper pedestal two blocks north, east, south, and west of it, with an empty block between each pedestal and the lodestone](/adapt-assets/golemancy/diagrams/animus-plinth-top.png =288x) ![Three-quarter view of the Animus Plinth: the lodestone in the center and the four chiseled copper pedestals at north, east, south, and west, labelled Lodestone and Pedestal (any chiseled copper)](/adapt-assets/golemancy/diagrams/animus-plinth-view.png =466x)

Loading and using a plinth needs Runic Augments level 1:

- Sneak and right-click a pedestal or the lodestone while holding an item to place one of it there. The item floats and turns above the block, and every player can see it.
- Sneak and right-click with an empty hand to take the item back.
- Region protection must let you open containers at the block.
- Right-clicking the lodestone with a compass in either hand still binds the compass.
- These clicks always work the plinth, even while you hold a node; nodes never attach to the blocks of a complete plinth.
- Breaking a pedestal or the lodestone, or moving it with a piston, drops the item on that block. Items on the other blocks stay where they are.

To start an infusion, place its center item on the lodestone and its four pedestal items on the pedestals, then right-click the lodestone with the Artificer's Crook. The pedestal items rise and bob, and a stream of particles leaves each one and circles the lodestone. The four streams spiral in around the center item, which spins faster as they close in, and when the ritual ends they collide in a flash and a ring that sweeps across the plinth. The items and the essence levels are used up and the result pops out above the lodestone. Creative players pay no levels.

The streams take the color of the rune being made: pale cyan for Swiftness, iron grey for Might, flame orange for Ember, deep blue with bubbles for Tide, gold for Order, purple for Entropy, and obsidian violet for Bulwark. The Masterwork Heart's streams are prismatic.

Your action bar shows what an infusion costs before you commit to it. When loading an item makes the items on a complete plinth match an infusion you can perform, and again when you start the ritual, it shows the result and its level cost. A rune's name includes its tier. The line is aqua, for example "Swiftness Rune (Tier 2) costs 5 levels", when you have enough levels. It is red and adds how many levels you have when you do not, for example "Swiftness Rune (Tier 2) costs 5 levels and you have 3". It reads "is free" in Creative and for an infusion whose `essenceLevels` is 0. Taking an item off the plinth, an infusion you have not unlocked, and items that match no infusion show no cost, and a line that has not changed does not repeat within a second.

An infusion starts only when all of the following hold:

- An infusion recipe matches: the item on the lodestone matches its center, and the four pedestal items match its pedestals in any order.
- You have the recipe's unlocking adaptation at its level.
- Region protection lets you interact with and place blocks at the lodestone.
- You have the recipe's essence levels.

Starting an infusion without enough levels is refused with a red action-bar message that gives the cost and the levels you have, such as "Not enough experience: this infusion costs 5 levels and you have 3", and a deny sound. The levels are taken only when the ritual completes. If you no longer have them then, the infusion is refused the same way, nothing is used up, and the items stay on the plinth.

The ritual stops when you move more than 8 blocks from the lodestone, log out, or change worlds, when any block of the plinth breaks, or when an item is taken off or placed on the plinth. When a ritual stops, its streams scatter outward and fade, nothing is used up, and the items stay on the plinth.

### Infusion recipes

Each rune tier is infused from the tier below it.

| Tier | Center | Essence | Ritual | Unlocks at |
|---|---|---|---|---|
| 1 | Blank Rune | 2 levels | 100 ticks (5 s) | Runic Augments level 1 |
| 2 | Tier 1 rune of the same aspect | 5 levels | 160 ticks (8 s) | Runic Augments level 3 |
| 3 | Tier 2 rune of the same aspect | 10 levels | 240 ticks (12 s) | Runic Augments level 5 |

| Rune | Tier 1 pedestals | Tier 2 pedestals | Tier 3 pedestals |
|---|---|---|---|
| Swiftness | 2 `SUGAR`, 2 `FEATHER` | 2 `RABBIT_FOOT`, 2 `PHANTOM_MEMBRANE` | 4 `BREEZE_ROD` |
| Might | 2 `IRON_INGOT`, 2 `PISTON` | 2 `IRON_BLOCK`, 2 `STICKY_PISTON` | 2 `NETHERITE_SCRAP`, 2 `IRON_BLOCK` |
| Ember | 2 `BLAZE_POWDER`, 2 `COAL` | 2 `BLAZE_ROD`, 2 `MAGMA_CREAM` | 2 `GHAST_TEAR`, 2 `BLAZE_ROD` |
| Tide | 2 `PRISMARINE_SHARD`, 2 `KELP` | 2 `PRISMARINE_CRYSTALS`, 2 `NAUTILUS_SHELL` | 1 `HEART_OF_THE_SEA`, 3 `PRISMARINE_CRYSTALS` |
| Order | 2 `QUARTZ`, 2 `REDSTONE` | 2 `COMPARATOR`, 2 `QUARTZ_BLOCK` | 2 `ECHO_SHARD`, 2 `COMPARATOR` |
| Entropy | 2 `GUNPOWDER`, 2 `FERMENTED_SPIDER_EYE` | 2 `ENDER_EYE`, 2 `GUNPOWDER` | 2 `SHULKER_SHELL`, 2 `ENDER_EYE` |
| Bulwark | 2 `IRON_INGOT`, 2 `OBSIDIAN` | 2 `DIAMOND`, 2 `OBSIDIAN` | 1 `NETHERITE_INGOT`, 3 `CRYING_OBSIDIAN` |

Each row shows one rune's infusions from tier 1 to tier 3:

![Swiftness Rune I infusion: a Blank Rune on the lodestone, sugar on two pedestals and feathers on the other two; 2 levels, 5 seconds](/adapt-assets/golemancy/infusions/swiftness_1.png =384x) ![Swiftness Rune II infusion: a Swiftness Rune I on the lodestone, rabbit's feet on two pedestals and phantom membranes on the other two; 5 levels, 8 seconds](/adapt-assets/golemancy/infusions/swiftness_2.png =384x) ![Swiftness Rune III infusion: a Swiftness Rune II on the lodestone, a breeze rod on each pedestal; 10 levels, 12 seconds](/adapt-assets/golemancy/infusions/swiftness_3.png =384x)

![Might Rune I infusion: a Blank Rune on the lodestone, iron ingots on two pedestals and pistons on the other two; 2 levels, 5 seconds](/adapt-assets/golemancy/infusions/might_1.png =384x) ![Might Rune II infusion: a Might Rune I on the lodestone, iron blocks on two pedestals and sticky pistons on the other two; 5 levels, 8 seconds](/adapt-assets/golemancy/infusions/might_2.png =384x) ![Might Rune III infusion: a Might Rune II on the lodestone, netherite scrap on two pedestals and iron blocks on the other two; 10 levels, 12 seconds](/adapt-assets/golemancy/infusions/might_3.png =384x)

![Ember Rune I infusion: a Blank Rune on the lodestone, blaze powder on two pedestals and coal on the other two; 2 levels, 5 seconds](/adapt-assets/golemancy/infusions/ember_1.png =384x) ![Ember Rune II infusion: an Ember Rune I on the lodestone, blaze rods on two pedestals and magma cream on the other two; 5 levels, 8 seconds](/adapt-assets/golemancy/infusions/ember_2.png =384x) ![Ember Rune III infusion: an Ember Rune II on the lodestone, ghast tears on two pedestals and blaze rods on the other two; 10 levels, 12 seconds](/adapt-assets/golemancy/infusions/ember_3.png =384x)

![Tide Rune I infusion: a Blank Rune on the lodestone, prismarine shards on two pedestals and kelp on the other two; 2 levels, 5 seconds](/adapt-assets/golemancy/infusions/tide_1.png =384x) ![Tide Rune II infusion: a Tide Rune I on the lodestone, prismarine crystals on two pedestals and nautilus shells on the other two; 5 levels, 8 seconds](/adapt-assets/golemancy/infusions/tide_2.png =384x) ![Tide Rune III infusion: a Tide Rune II on the lodestone, a heart of the sea on one pedestal and prismarine crystals on the other three; 10 levels, 12 seconds](/adapt-assets/golemancy/infusions/tide_3.png =384x)

![Order Rune I infusion: a Blank Rune on the lodestone, nether quartz on two pedestals and redstone dust on the other two; 2 levels, 5 seconds](/adapt-assets/golemancy/infusions/order_1.png =384x) ![Order Rune II infusion: an Order Rune I on the lodestone, redstone comparators on two pedestals and quartz blocks on the other two; 5 levels, 8 seconds](/adapt-assets/golemancy/infusions/order_2.png =384x) ![Order Rune III infusion: an Order Rune II on the lodestone, echo shards on two pedestals and redstone comparators on the other two; 10 levels, 12 seconds](/adapt-assets/golemancy/infusions/order_3.png =384x)

![Entropy Rune I infusion: a Blank Rune on the lodestone, gunpowder on two pedestals and fermented spider eyes on the other two; 2 levels, 5 seconds](/adapt-assets/golemancy/infusions/entropy_1.png =384x) ![Entropy Rune II infusion: an Entropy Rune I on the lodestone, eyes of ender on two pedestals and gunpowder on the other two; 5 levels, 8 seconds](/adapt-assets/golemancy/infusions/entropy_2.png =384x) ![Entropy Rune III infusion: an Entropy Rune II on the lodestone, shulker shells on two pedestals and eyes of ender on the other two; 10 levels, 12 seconds](/adapt-assets/golemancy/infusions/entropy_3.png =384x)

![Bulwark Rune I infusion: a Blank Rune on the lodestone, iron ingots on two pedestals and obsidian on the other two; 2 levels, 5 seconds](/adapt-assets/golemancy/infusions/bulwark_1.png =384x) ![Bulwark Rune II infusion: a Bulwark Rune I on the lodestone, diamonds on two pedestals and obsidian on the other two; 5 levels, 8 seconds](/adapt-assets/golemancy/infusions/bulwark_2.png =384x) ![Bulwark Rune III infusion: a Bulwark Rune II on the lodestone, a netherite ingot on one pedestal and crying obsidian on the other three; 10 levels, 12 seconds](/adapt-assets/golemancy/infusions/bulwark_3.png =384x)

The Masterwork Heart takes a `HEART_OF_THE_SEA` on the lodestone and a `DIAMOND_BLOCK`, `IRON_BLOCK`, `COPPER_BLOCK`, and `SNOW_BLOCK` on the pedestals. It costs 15 levels, takes 300 ticks (15 s), and unlocks at Masterwork level 1. Masterwork describes how to put the Heart into a golem.

![Masterwork Heart infusion: a heart of the sea on the lodestone, a diamond block, an iron block, a copper block, and a snow block on the pedestals; 15 levels, 15 seconds](/adapt-assets/golemancy/infusions/masterwork_heart.png =384x)

Infusions are the `infusionRecipes` tables in the skill configuration, one table per infusion named by its key, such as `[infusionRecipes.swiftness_1]`. Edit a table to change an infusion, set `enabled = false` to turn it off, or add a table to create a new infusion. Changes apply when the skill configuration reloads. Each table has these fields:

| Field | Meaning |
|---|---|
| `result` | The item made: `golemancy:rune/<aspect>/<tier>`, with aspect `swiftness`, `might`, `ember`, `tide`, `order`, `entropy`, or `bulwark` and tier 1 to 3, or `golemancy:masterwork_heart`. |
| `center` | The item on the lodestone: a material name such as `HEART_OF_THE_SEA`, or a Golemancy item such as `golemancy:blank_rune` or `golemancy:rune/tide/1`. |
| `pedestals` | Exactly four material names or Golemancy items, matched in any order. Repeat an entry to need it on more than one pedestal. |
| `essenceLevels` | Experience levels charged when the infusion completes. |
| `durationTicks` | Ticks the ritual takes, clamped to 20-6000. |
| `unlockAdaptation` | Id of the Golemancy adaptation that unlocks the infusion, such as `adapt:golem/runic_augments` or `adapt:golem/masterwork`. Its region protection rules apply to the ritual. |
| `unlockLevel` | Lowest level of `unlockAdaptation` that can perform the infusion, at least 1. |
| `enabled` | Set to `false` to turn the infusion off. |

A material name never matches a Golemancy item made from that material, so a Masterwork Heart does not count as a plain `HEART_OF_THE_SEA`, and a rune does not count as the plain pottery sherd it is made from, such as `EXPLORER_POTTERY_SHERD`. When two infusions match the same items, the one whose table name comes first alphabetically runs. A table is skipped with a console warning when its `result` is not a rune or the Masterwork Heart, when its `center` or a pedestal is empty, names a material that is not an item, or names an unknown Golemancy item, when `pedestals` does not hold exactly four entries, or when `unlockAdaptation` is empty.

## Player preferences

<div class="adapt-demo">
<video aria-label="First-person demonstration of Player preferences" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golemancy-preferences.92bf7f215bc0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Player preferences" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golemancy-preferences-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Every adaptation has an enable switch in the bottom settings row of its level screen. Server policy controls which choices are available; settings change only your player profile. Defaults preserve the standard behavior, and a control for a perk that unlocks at a later level appears once you reach that level. Server policies are configured as `[playerPreferences.<control-id>]` in the adaptation's TOML file; the control ids are `status-labels`, `node-reveal`, `work-area-outline`, `intercept`, `retaliate-players`, `magnet`, `absorb-orbs`, `tending`, `tilling`, `leaf-sweep`, `sweeping-fists`, `static-overdrive`, `signal-feedback`, `aura`, and `obey-overseer`.

| Adaptation | Personal controls |
| --- | --- |
| Animus Binding | Show or hide the status of your bound golems and your skeletal servants, as a floating label, in the Gloss overlay, or in the Discovery Insight readout. Hidden status leaves the names and the channel glow in place. |
| Node Weaving | Reveal nodes while holding any reveal item or only while holding the Crook; turn off the work-area outline. With Crook only, the other reveal items show neither your nodes nor their outlines. |
| Copper Frame | Turn off Static Overdrive. |
| Iron Frame | Turn off Sweeping Fists. |
| Bone Frame | Stop your skeletal servants from answering Crook signals. Your golems still answer them. |
| Guardian Core | Turn off Intercept; turn off Retaliate against players, which leaves players who hurt you alone while Guardians still retaliate against mobs. With it on, Guardians attack players only where region protection allows PvP. |
| Gatherer Core | Turn off Magnet; turn off absorbing experience orbs, which leaves the orbs on the ground for you. |
| Harvester Core | Turn off Tending; turn off Tilling, which also stops planting empty farmland. |
| Lumber Core | Turn off Leaf Sweep. |
| Overseer | Choose chime and particles or action bar only for signal feedback. Action bar only keeps the action-bar messages and drops the click when you cycle signals, the chime when you send one, and the particle ring around each golem or servant that answers. |
| Masterwork | Turn off the gold aura around your masterwork golems. |

Frost Frame, Breaker Core, Rancher Core, Sorter Core, Angler Core, Runic Augments, Golem Mending, and Stasis have the enable switch.

## Adaptations

Golemancy's adaptations unlock golem binding, frames that strengthen each golem body and your TragOul skeletal servants, nodes, runes, signals sent with the Crook, ways to heal and rebuild your golems, packing them into blocks you carry, and masterwork golems.

The Golemancy skill screen draws four centered rows, one per group, on a single page:

1. Binding: Animus Binding and Node Weaving.
2. Frames: Frost, Copper, Iron, and Bone Frame.
3. Cores: Guardian, Gatherer, Harvester, Lumber, Breaker, Rancher, Sorter, and Angler Core.
4. Command & Care: Runic Augments, Masterwork, Overseer, Golem Mending, and Stasis.

`gui.adaptationOrder` for `golemancy` reorders adaptations inside their own row and never moves one to another row. An adaptation you cannot use is left out without a gap, and a row with nothing left takes no space.

[Masterworking Golemancy](/adapt/masterworks/golemancy) grants Artificer’s Presence. Buy Binding, Golems, Gathering, Logistics, Command and Bodyguards individually. Each mastery groups its learned members into one power slot. You still learn and level those adaptations separately.

Arrows point from each prerequisite to the adaptations it unlocks; unlabelled arrows need level 1.

![Golemancy prerequisite tree: Animus Binding leads to Node Weaving, Frost Frame, Copper Frame, Iron Frame, Bone Frame, Guardian Core, Runic Augments at level 2, Overseer, Golem Mending, and Stasis at level 2; Node Weaving leads to the Gatherer, Harvester, Lumber, Breaker, Rancher, Sorter, and Angler Cores; Masterwork needs Runic Augments level 3 and Animus Binding level 5; Bone Frame also needs TragOul's Skeletal Servant level 1](/adapt-assets/golemancy/diagrams/prerequisite-tree.png =880x)

### Animus Binding (`golem-animus-binding`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Animus Binding" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/animus_binding.d177cc5c4a4b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Animus Binding" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/animus_binding.d91d7a4704fc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Animus Binding, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/animus_binding-pack.671e7c655be3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Animus Binding, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/animus_binding-pack.820d56757322-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Animus Binding, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/animus_binding-plain.3787c4dfb77c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Animus Binding, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/animus_binding-plain.836fe3846b90-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4, 4, 5, 6, 7 knowledge by level

Binds a golem to you as a companion and unlocks the Artificer's Crook and Blank Animus Core recipes at level 1.

Hold an Animus Core in your main hand, sneak, and right-click a snow, copper, or iron golem, or one of your own TragOul skeletal servants. The core leaves your hand as the ritual starts, and the golem freezes and shrinks toward its bound size while the ritual runs. Moving more than 4 blocks from the golem, logging out, the golem dying, the server stopping, or the golem being attacked, standing in fire, caught in lava, or caught in an explosion breaks the ritual: the golem returns to its normal size and the core comes back to your inventory, or drops at your feet for you alone when your inventory is full. Switching your held item, burning after leaving the fire, rain, and melting do not break it. When the ritual finishes, the tithe levels are used up and the golem is named "*Owner*'s *Body* Golem", which you can change with a name tag as described under [Names and status](/adapt/34-skill-golemancy#names-and-status); a binding refused at that moment gives the core back. A Companion golem starts following you; a golem bound with a role core starts working. Creative players pay no levels, but the core is still used.

A binding needs all of the following:

- The golem is not bound already.
- A skeletal servant is yours; someone else's servant is refused.
- A player built the golem. Iron golems that no player built, such as village iron golems, bind only when `allowBindingVillageGolems` is on.
- For `builderExclusiveSeconds` after a golem is built, only the player who built it can bind it.
- Frost golems bind with this adaptation alone. Copper golems also need Copper Frame, iron golems Iron Frame, and skeletal servants Bone Frame.
- The core is allowed for that body by `allowedCoresFrost`, `allowedCoresCopper`, or `allowedCoresIron` in the skill configuration. A skeletal servant takes only a Blank Animus Core or a Guardian Core. A Blank Animus Core binds a Companion; a role core also needs that role's Core adaptation.
- You own fewer golems than your level allows. `hardCapPerPlayer` caps every level.
- The chunk holds fewer than `maxBoundGolemsPerChunk` bound golems.
- Region protection lets you interact with the golem and build where it stands.
- You have the tithe levels for that body. Skeletal servants cost no levels.

Binding a skeletal servant turns it into a bone golem, as described under Bone Frame.

Starting a binding without the tithe levels is refused with a red action-bar message that gives the cost and the levels you have, such as "Not enough experience: binding this golem costs 2 levels and you have 1", and a deny sound; the core stays in your hand. The tithe is taken only when the ritual finishes. If you no longer have the levels then, the binding is refused the same way, nothing is used up, and the core comes back to you. The Animus Binding level screen lists the levels each body costs at that level.

| Level | Golem cap | Ritual | Bind tithe (frost / copper / iron) |
|---|---|---|---|
| 1 | 1 | 4.0 s | 1 / 2 / 3 levels |
| 2 | 2 | 3.5 s | 1 / 2 / 3 levels |
| 3 | 3 | 3.0 s | 1 / 1 / 2 levels |
| 4 | 5 | 2.5 s | 1 / 1 / 2 levels |
| 5 | 7 | 2.0 s | 0 / 1 / 1 levels |

While you hold the Crook, a Node, a Core, or a Dormant Golem, your bound golems within `revealRange` blocks glow for you in their first channel's color, or white when they have no channel, and show you their status as described under [Names and status](/adapt/34-skill-golemancy#names-and-status).

A Companion golem, bound with a Blank Animus Core, follows you by default. Its Golem GUI cycles Follow, Stay, and Home. Bound frost golems leave no snow trail, with or without Frost Frame; turn on Snow Trail in a frost golem's Golem GUI to let it leave snow again. A Companion golem attacks mobs that target you or it within 12 blocks, plus its Tide rune's bonus, up to `leashRadius` blocks: snow golems throw snowballs, iron golems fight in melee, and bone golems use the sword or bow in their main hand. Copper golems never fight. Turn Combat off in a golem's Golem GUI to stop it from attacking.

| Recipe | Pattern | Keys | Yield |
|---|---|---|---|
| Artificer's Crook | ` A ` / `RHR` / ` C ` | H `IRON_HOE`, A `AMETHYST_SHARD`, R `REDSTONE`, C `COPPER_INGOT` | 1 |
| Blank Animus Core | `ARA` / `RPR` / `ARA` | A `AMETHYST_SHARD`, R `REDSTONE`, P `ENDER_PEARL` | 1 |

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `golemCapByLevel` | `[1, 2, 3, 5, 7]` | Most golems you can own at once, from level 1 upward. `hardCapPerPlayer` still caps every level. |
| `ritualSecondsByLevel` | `[4.0, 3.5, 3.0, 2.5, 2.0]` | Seconds the binding ritual takes, from level 1 upward. Each value is clamped to 0.5-30. |
| `titheSnowByLevel` | `[1, 1, 1, 1, 0]` | Experience levels to bind a frost golem, from level 1 upward. |
| `titheCopperByLevel` | `[2, 2, 1, 1, 1]` | Experience levels to bind a copper golem, from level 1 upward. |
| `titheIronByLevel` | `[3, 3, 2, 2, 1]` | Experience levels to bind an iron golem, from level 1 upward. |
| `builderExclusiveSeconds` | `300` | Seconds after a golem is built during which only its builder can bind it. 0 lets anyone bind it at once. |
| `masterworkRitualMultiplier` | `0.5` | Multiplier on the ritual length while Golemancy is masterworked, from 0 to 1. |
| `allowBindingVillageGolems` | `false` | Lets players bind iron golems that no player built. |
| `crookRecipe` | ` A ` / `RHR` / ` C ` | Artificer's Crook recipe. |
| `blankCoreRecipe` | `ARA` / `RPR` / `ARA` | Blank Animus Core recipe. |

### Node Weaving (`golem-node-weaving`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Node Weaving" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/node_weaving.67990c5f7a83-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Node Weaving" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/node_weaving.558adde1136a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Node Weaving, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/node_weaving-pack.973b01a42578-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Node Weaving, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/node_weaving-plain.42a955231f51-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

<div class="adapt-demo">
<video aria-label="First-person demonstration of Node clicks" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golemancy-node-config.c90f61a6b4c0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Node clicks" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golemancy-node-config-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4, 4, 5, 6, 7 knowledge by level · requires Animus Binding level 1

Anchors nodes to block faces so your golems know where to work, and unlocks the Blank Node and Deposit Node recipes at level 1. Each Core adaptation unlocks the recipes for its own nodes.

Hold a node in your main hand, sneak, and right-click a block face. The node attaches to that face and one node item is used up. Each face holds one node. Deposit, Input, and Filter nodes go only on a chest, trapped chest, copper chest, barrel, or shulker box, and Fishing Nodes go only on the side of a block. Nodes never attach to the lodestone or pedestals of a complete Animus Plinth; with Runic Augments level 1, that click works the plinth instead. A placement needs all of the following:

- Region protection lets you interact with the block and build in front of the face. A Deposit, Input, or Filter node also needs access to the container.
- The chunk holds fewer than `maxNodesPerChunk` nodes, counting every player's nodes.
- You own fewer nodes than your level allows.

A node's work area is a box of up to 16 × 16 × 16 blocks around its area center, the block in front of the face. Each side of the box can sit at a different distance from the center, as long as the box holds the center block. A new node starts with no channel, priority 3, a whitelist filter with no entries, and a work area that reaches 2 blocks from the center on every side, or your level's max area radius when that is smaller.

![A node attached to the front face of a chest, with its work area drawn as a dashed box centered on the block in front of that face, labelled Node, Chest, and Work area](/adapt-assets/golemancy/diagrams/node-on-chest.png =720x)

Nodes are hidden until you hold the Crook, a Node (not a Blank Node), a Core, or a Dormant Golem in either hand. You then see your own nodes within `revealRange` blocks. With `nodeVisibility` set to `ANY_GOLEMANCER`, players who have learned Node Weaving see every player's nodes. A node shows its icon flat on the face, glowing in its channel color, and a label with its type, channel, priority, filter count, and status. The status changes at each node check: No container while a Deposit, Input, or Filter Node has no container on its block, Full while a Deposit or Filter Node's container has no empty slot, Blocked for 10 seconds after region protection stops one of your golems there, Working while a golem holds one of the node's jobs and for 10 seconds after a golem works or delivers there, and Idle otherwise. A node switched off by redstone shows Paused. A node with queued work and no current worker shows Waiting. Labels draw within `labelRange` blocks.

Click one of your revealed nodes to configure it. Only the node's owner can configure it, and its label updates after each change.

| Input | Result |
|---|---|
| Right-click with the Crook in your main hand | Opens the Node GUI |
| Left-click with the Crook in your main hand | Moves the channel to the next dye color, then to no channel, then back to white |
| Right-click with a dye, Crook in your off hand | Sets the channel to that dye's color |
| Right-click with any other item, Crook in your off hand | Adds that item to the filter while a slot is free, or removes it when the filter already holds the same item |
| Sneak + right-click with the Crook in your main hand | Raises the priority by 1, from 5 back to 1 (level 3) |
| Sneak + left-click with the Crook in your main hand | Removes the node and gives its item back |

A node stays on its face when the block it is attached to is broken, replaced, or removed by anything, including a golem, an explosion, a piston, fire, or decay. The Crook's sneak and left-click is the only way to remove a node, with or without the block behind it.

Hold the Crook to see nearby work areas as translucent stained-glass boxes. Each box uses its node's channel color, or white with no channel. Only the owner sees these boxes. The area selected for shifting has a glowing border.

The Node GUI shows the node type and its block, and holds these controls:

- **Channel**: click to open the dye picker, then choose a color or **No channel**.
- **Priority** (level 3): left-click raises it and right-click lowers it, from 1 to 5.
- **Redstone** (level 4): cycles Ignored, Works while powered, and Works while unpowered. A node set to work while powered does no work while its block receives no redstone power, and a node set to work while unpowered does no work while its block is powered.
- **X, Y, and Z Area**: show each dimension and its offsets from the block in front of the node. Left-click adds one block to that dimension, and right-click removes one. Shift-click changes it by four blocks. The preview describes the resulting size or the limit that prevents it. Each dimension is at most 16 blocks, and the box must contain the block in front of the node.
- **Shift work area**: closes the GUI and selects this area for shifting. While you shift, the button reads **Finish Shifting the Area**; click it in the reopened Node GUI to finish.
- **Copy node settings / Paste node settings**: copy common settings to your clipboard, then paste onto another node you own of the same type. This copies the channel, priority, redstone mode, area offsets, item and tag filters, and whitelist mode. The destination keeps its location, face, owner, type, and role-specific settings. All copied settings must fit your current unlocks and limits. The clipboard lasts for your session.
- **Filter slots**: pick up an item in your inventory and click an empty lime slot to add it or a filled slot to replace that entry, or right-click a slot to clear it. Your level sets how many slots you have. Locked slots are black and explain the requirement on hover. Setting a filter copies a sample and keeps your item. The sample retains its name, enchantments, and potion type but excludes the contents of shulker boxes, bundles, or other containers, so two different potions take two slots and the same item never takes two. Golems match filter entries by item type, and Sorters with enough Sorter Core levels also tell enchanted books and potions apart, as described under Sorter Core.
- **Whitelist or Blacklist** (level 5): a whitelist lets golems use only matching items, and a blacklist lets them use everything except matching items. An empty filter matches every item, except on a Filter Node, as described under Sorter Core.
- **Add Tag** (level 5): closes the GUI and asks you to type an item tag, such as `#logs` or `#minecraft:saplings`, in chat. A tag without a namespace means `minecraft`. Typing a tag the filter already holds removes it, and typing `cancel` stops. Each tag uses one filter slot, and the prompt ends after 45 seconds.

#### Shifting an area with the Crook

Work areas can be smaller than 16 × 16 × 16 blocks and can sit off-center. Use the Node GUI's axis controls to size the box.

1. Hold the Crook in your main hand and stand inside one of your work areas.
2. Sneak twice in quick succession to enter shift mode. You can also use **Shift Area with the Crook** in the Node GUI.
3. Look along the direction you want to move the box. Hold sneak and scroll forward or backward to move it one block along that axis or in the opposite direction. Look up or down to move vertically.
4. Sneak twice again to finish. Putting the Crook away also ends shift mode.

Each accepted step saves the new position. The node must stay inside the box, and the area must fit the world height and your unlocked reach. A refused step explains the limit and leaves the area where it is. The selected box glows, and the action bar shows the shift axis. Ordinary hotbar scrolling works outside shift mode.

Shift mode ends when you change worlds, log out, swap hands, change hotbar slots without sneaking, or leave it inactive until its timeout. It also ends if the selected node is removed or its chunk unloads. Crook interactions during shift mode do not remove nodes or send Overseer signals.

Golems bound with a role core work their owner's nodes while in Work mode. A golem takes jobs only from nodes whose work lies within `baseWorkRadius` blocks of its home, plus its Tide rune's bonus, and only from the node types its core works. A node with no channel hands jobs to every one of your golems; a node with a channel hands them only to golems on that channel, and a golem with no channel works only nodes with no channel. A golem has one channel, or more with an Order rune. A golem takes the highest-priority job first, then the nearest one. It keeps its claim on a job for `taskLeaseSeconds` seconds, renewed while it gets closer or keeps working; if it gets less than half a block closer within `stuckTimeoutSeconds` seconds, it gives the job up and skips it for 10 seconds, or less with an Order rune, while other golems may take it. A golem that gives up `stuckReleasesBeforePause` jobs or containers in a row rests for `stuckPauseSeconds` seconds before it looks for work again. A node switched off by redstone hands out no jobs, and the jobs it already handed out are cancelled. Changing a node's channel or settings also cancels its outstanding jobs so golems use the current settings. A golem with no job stands where it is. One that stands idle more than 5.5 blocks from home for `idleReturnSeconds` seconds, or strays beyond `leashRadius` blocks of home, walks back and stands at home until it has a job. Iron golems in Colossus Form take no jobs.

A Deposit Node accepts the items your working golems carry. A golem carrying items delivers them when it can carry no more, or when it has no job to do. It walks to the highest-priority Deposit Node, then the nearest, within `baseWorkRadius` blocks of its home, plus its Tide rune's bonus, whose channel it matches, whose filter accepts at least one of its items, and whose container has room. A Deposit Node switched off by redstone takes nothing. Items no Deposit Node takes go to the golem's linked home chest. With neither, the golem keeps its items; a golem carrying as many items as it can hold takes no new jobs and shows an angry particle above its head every 3 seconds until it can deliver. A Deposit Node or home chest that is a shulker box never takes shulker boxes, so the golem keeps them for another container. A container that cannot take the rest of a golem's items is skipped for 10 seconds. A double chest counts as one container, and region protection must let the golem's owner open the container. A golem opens a container's lid while it puts items in or takes items out, and the lid closes a moment after its last visit.

Collection and Pasture nodes with no items or animals wait up to 10 seconds between searches. Nearby item and animal spawning prompts another check; items or animals that move into the area are found by the next search.

Nodes are stored with their chunk and appear again with their settings when the chunk loads, whether or not the block behind them is still there. Guard, Collection, Harvest, Lumber, Breaker, Pasture, and Fishing nodes keep working from their face and work area with no block behind them; a Fishing Node still needs the open water in front of it. Every `nodeScanIntervalTicks`, a Deposit, Input, or Filter node checks that its block is a container. While the block is not a chest, trapped chest, copper chest, barrel, or shulker box, the node shows No container, hands out no jobs, and takes no items from or delivers none to a golem. It resumes by itself when one of those containers stands on its block again.

| Level | Node cap | Maximum side offset | Filter slots | Unlocks |
|---|---|---|---|---|
| 1 | 4 | 8 | 3 | Node placement and configuration, whitelist filters |
| 2 | 8 | 12 | 6 | |
| 3 | 12 | 15 | 6 | Node priority 1-5 |
| 4 | 18 | 15 | 9 | Redstone gating |
| 5 | 24 | 15 | 18 | Blacklist filters and `#tag` filter entries |

| Recipe | Pattern | Keys | Yield |
|---|---|---|---|
| Blank Node | `CRC` / `RAR` / `CRC` | C `CLAY_BALL`, R `REDSTONE`, A `AMETHYST_SHARD` | 4 |
| Deposit Node | ` X ` / ` B ` / `   ` | X `CHEST`, B `golemancy:blank_node` | 1 |

![Crafting grid for the Blank Node. Top row: clay ball, redstone dust, clay ball. Middle row: redstone dust, amethyst shard, redstone dust. Bottom row: clay ball, redstone dust, clay ball; makes 4](/adapt-assets/golemancy/recipes/golemancy-blank-node.png =352x) ![Crafting grid for the Deposit Node. Top row: chest in the middle. Middle row: Blank Node in the middle](/adapt-assets/golemancy/recipes/golemancy-deposit-node.png =352x)

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `nodeCapByLevel` | `[4, 8, 12, 18, 24]` | Most nodes you can own at once, from level 1 upward. |
| `maxAreaRadiusByLevel` | `[8, 12, 15, 15, 15]` | Maximum distance in blocks from the area center to each side, from level 1 upward. Values are clamped to 1–15. Each complete dimension is limited to 16 blocks, and the area must contain its center block. |
| `filterSlotsByLevel` | `[3, 6, 6, 9, 18]` | Filter entries a node can hold, from level 1 upward. Each value is capped at 18. |
| `firstNodeXp` | `200` | Golemancy XP paid the first time you place each type of node. |
| `blankNodeRecipe` | `CRC` / `RAR` / `CRC`, yields 4 | Blank Node recipe. |
| `depositNodeRecipe` | ` X ` / ` B ` / `   ` | Deposit Node recipe. |
| `masterworkNodeCapMultiplier` | `2` | Multiplier on `nodeCapByLevel` while you have Golemancy masterworked. Values below 1 load as 1. |

### Frost Frame (`golem-frost-frame`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Frost Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/frost_frame.ab5803c27109-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Frost Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/frost_frame.65cb6424cb54-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Frost Frame, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/frost_frame-pack.33fba74bce52-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Frost Frame, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/frost_frame-pack.e0780ae71703-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Frost Frame, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/frost_frame-plain.75ba6d9505b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Frost Frame, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/frost_frame-plain.bdb85ebacfb8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 6, 6, 8, 10, 12 knowledge by level · requires Animus Binding level 1

Strengthens your bound frost golems with extra health, damaging snowballs, and protection from rain and heat. Frost golems bind with Animus Binding alone; Frost Frame only makes them stronger.

Every bound frost golem you own gains the extra maximum health for your current level. When a golem reaches a new highest maximum health, it heals by the amount gained; losing levels and learning them again does not heal it a second time. The bonus follows your level: when you learn or unlearn levels, your awake golems update shortly and sleeping golems update when they wake. Releasing a golem removes the bonus.

When a snowball from one of your bound frost golems hits the golem's target or a hostile mob, it deals your level's snowball damage. Other mobs take vanilla snowball damage, and a snowball never deals less than vanilla, so blazes still take 3. Rain and water never hurt your bound frost golems, and damage from warm biomes is multiplied by your level's `warmBiomeDamageMultiplierByLevel` value.

- **Chill** (level 3): each snowball hit that damages its target gives it Slowness I for `chillTicks` ticks.
- **Extra snowball** (level 4): each snowball has an `extraSnowballChance` chance to be followed 5 ticks later by a second snowball at the same target. The second snowball's hit lands even though the first hit just hurt the target.
- **Frostbite** (level 5): when `frostbiteHits` snowball hits damage the same target within `frostbiteWindowMillis` milliseconds, the target stays fully frozen for `frostbiteFreezeTicks` ticks and then thaws at the normal rate. A target that is already frozen for longer stays frozen, and a target whose freezing another plugin holds in place is left as it is. Frostbite cannot freeze that target again for `frostbitePerTargetCooldownMillis` milliseconds, and hits during that time do not count.

| Level | Bonus health | Snowball damage | Warm biome damage | Unlocks |
|---|---|---|---|---|
| 1 | +4 | 1 | 100% | Immune to rain and water |
| 2 | +8 | 2 | 50% | |
| 3 | +12 | 2 | None | Chill: Slowness I for 2 s on hit |
| 4 | +16 | 3 | None | Extra snowball: 25% chance per throw |
| 5 | +20 | 4 | None | Frostbite: 4 hits in 5 s freeze the target for 5 s, at most once per 10 s per target |

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `healthBonusByLevel` | `[4, 8, 12, 16, 20]` | Extra maximum health for your bound frost golems, from level 1 upward. A golem heals by any gain above the highest maximum health it has had. |
| `snowballDamageByLevel` | `[1, 2, 2, 3, 4]` | Damage a bound frost golem's snowball deals to the golem's target or a hostile mob, from level 1 upward. Snowballs never deal less than vanilla. |
| `warmBiomeDamageMultiplierByLevel` | `[1.0, 0.5, 0.0, 0.0, 0.0]` | Multiplier on the damage bound frost golems take in warm biomes, from level 1 upward. 0 makes them immune. |
| `chillLevel` | `3` | Level at which snowball hits apply Chill. |
| `chillTicks` | `40` | Ticks of Slowness I a Chill hit applies. |
| `fireRateBonusLevel` | `4` | Level at which bound frost golems can throw an extra snowball. |
| `extraSnowballChance` | `0.25` | Chance, from 0 to 1, that each snowball is followed 5 ticks later by a second one at the same target. |
| `frostbiteLevel` | `5` | Level at which snowball hits can freeze the target with Frostbite. |
| `frostbiteHits` | `4` | Snowball hits that must land on one target within `frostbiteWindowMillis` to freeze it. |
| `frostbiteWindowMillis` | `5000` | Milliseconds within which the `frostbiteHits` hits must land. |
| `frostbiteFreezeTicks` | `100` | Ticks a Frostbite target stays fully frozen before it starts to thaw. |
| `frostbitePerTargetCooldownMillis` | `10000` | Milliseconds before Frostbite can freeze the same target again. |
| `masterworkFrostbiteShotRadius` | `10.0` | Blocks around a frost golem within which, while you have Golemancy masterworked, a Frostbite freeze makes it throw a bonus snowball at the nearest other hostile mob. |
| `masterworkApexSlowRadius` | `4.0` | Blocks around each of your awake frost golems within which hostile mobs are slowed while you have the Golems group (Apex Forms), from 0 to 16. 0 turns the aura off. |
| `masterworkApexSlowTicks` | `30` | Ticks of Slowness I each Apex Forms pulse gives the hostile mobs it reaches. Values below 1 load as 1. |
| `masterworkApexPulseMillis` | `1000` | Milliseconds between Apex Forms pulses. Values below 250 load as 250. |

### Copper Frame (`golem-copper-frame`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Copper Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/copper_frame.ad7016f42883-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Copper Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/copper_frame.78198f35a04a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Copper Frame, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/copper_frame-pack.fac16510ae33-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Copper Frame, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/copper_frame-pack.552dcfe42f49-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Copper Frame, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/copper_frame-plain.79f8fc6a708a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Copper Frame, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/copper_frame-plain.915c0bb66317-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 6, 6, 8, 10, 12 knowledge by level · requires Animus Binding level 1

Lets you bind copper golems and strengthens them with extra health, carry capacity, and speed, plus armor from their patina. Copper golems bind only after you learn Copper Frame.

Every bound copper golem you own gains the extra maximum health and movement speed for your current level, and carries up to your level's `carryByLevel` items at once, never fewer than the skill's `bodyCarryCopper`. When a golem reaches a new highest maximum health, it heals by the amount gained. The bonuses follow your level: when you learn or unlearn levels, your awake golems update shortly and sleeping golems update when they wake. Releasing a golem removes them.

Bound copper golems never turn into statues as they oxidize. Each oxidation stage counts as patina, from 0 when unaffected through exposed and weathered to 3 when oxidized. Every stage gives the golem `patinaArmorPerStage` armor and slows it by `patinaSpeedPenaltyPerStage`. When the golem's stage changes, for example when you scrape it with an axe, its armor and speed follow at once.

- **Patina armor doubled** (level 3): each stage gives twice `patinaArmorPerStage` armor.
- **Static Overdrive** (level 4): when lightning strikes within `overdriveRadius` blocks of one of your awake bound copper golems, the golem gets Speed II for `overdriveSeconds` seconds and its work interval is multiplied by `overdriveWorkIntervalMultiplier` for that time, which halves it by default. A golem can be overdriven again `overdriveCooldownSeconds` seconds after its last Static Overdrive started.
- **No patina slowdown** (level 5): patina does not slow your copper golems; its armor stays.

| Level | Bonus health | Carry | Speed | Unlocks |
|---|---|---|---|---|
| 1 | +4 | 16 | +0% | Never turns into a statue. Patina: +2 armor and -5% speed per oxidation stage |
| 2 | +8 | 32 | +5% | |
| 3 | +12 | 48 | +10% | Patina armor doubled |
| 4 | +16 | 64 | +15% | Static Overdrive: lightning within 16 blocks gives 60 s of Speed II and halves the work interval, at most once per 300 s per golem |
| 5 | +20 | 128 | +20% | Patina does not slow the golem |

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `healthBonusByLevel` | `[4, 8, 12, 16, 20]` | Extra maximum health for your bound copper golems, from level 1 upward. A golem heals by any gain above the highest maximum health it has had. |
| `carryByLevel` | `[16, 32, 48, 64, 128]` | Items your bound copper golems can carry at once, from level 1 upward. A value below `bodyCarryCopper` keeps that base. |
| `speedBonusByLevel` | `[0.0, 0.05, 0.1, 0.15, 0.2]` | Fraction added to your bound copper golems' movement speed, from level 1 upward. 0.05 is 5% faster. |
| `patinaArmorPerStage` | `2` | Armor a bound copper golem gains for each oxidation stage, from 0 when unaffected to 3 when oxidized. |
| `patinaSpeedPenaltyPerStage` | `0.05` | Fraction of movement speed a bound copper golem loses for each oxidation stage. 0 removes the slowdown. |
| `patinaArmorDoubleLevel` | `3` | Level at which patina armor is doubled. |
| `patinaPenaltyRemovedLevel` | `5` | Level from which patina does not slow copper golems. |
| `overdriveLevel` | `4` | Level at which nearby lightning triggers Static Overdrive. |
| `overdriveRadius` | `16.0` | Blocks from a lightning strike within which your bound copper golems gain Static Overdrive, from 0 to 64. Larger values load as 64. |
| `overdriveSeconds` | `60` | Seconds of Speed II and faster work that Static Overdrive gives. |
| `overdriveCooldownSeconds` | `300` | Seconds after a Static Overdrive starts before the same golem can be overdriven again. |
| `overdriveWorkIntervalMultiplier` | `0.5` | Multiplier on a bound copper golem's work interval while Static Overdrive lasts. 0.5 makes it work twice as fast; 1 leaves it unchanged. |
| `masterworkApexHitCooldownSeconds` | `20` | Seconds after a bound copper golem's own hit starts Static Overdrive, while you have the Golems group (Apex Forms), before its hits can start it again. Values below 1 load as 1. |

### Iron Frame (`golem-iron-frame`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/iron_frame.76906f1f85ee-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/iron_frame.b68b4e3ff738-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Iron Frame, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/iron_frame-pack.4c90298264a3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Iron Frame, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/iron_frame-plain.a07416cae7bd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 6, 6, 8, 10, 12 knowledge by level · requires Animus Binding level 1

Lets you bind iron golems and strengthens them with extra health, armor, and attack, stronger ingot repairs, sweeping punches, and a full-size Colossus Form. Iron golems bind only after you learn Iron Frame.

Every bound iron golem you own gains the extra maximum health, armor, and attack damage for your current level. When a golem reaches a new highest maximum health, it heals by the amount gained. The bonuses follow your level: when you learn or unlearn levels, your awake golems update shortly and sleeping golems update when they wake. Releasing a golem removes them.

While you are online, anyone who repairs one of your bound iron golems with an iron ingot heals it by your level's `ingotHealBonusByLevel` on top of the vanilla 25 health. The extra health counts toward repair XP like the rest of the repair.

- **Sweeping Fists** (level `sweepLevel`): each punch from one of your awake bound iron golems also hits up to your level's `sweepTargetsByLevel` other hostile mobs within `sweepRadius` blocks of the punched mob, nearest first, for `sweepDamageFraction` of the punch's damage. The golem deals these hits, so its kills and damage count as its own. Sweeping Fists hits only hostile mobs, and never Adapt minions or mobs that region protection shields from you.
- **Colossus Form** (level `colossusLevel`): the Golem GUI of each of your bound iron golems shows a Colossus Form toggle. Turning it on grows the golem to `colossusScale` over `colossusGrowTicks` ticks and raises its total attack damage, frame bonus included, by `colossusAttackBonus`. The golem grows only when a golem of that size fits where it stands; otherwise it stays at its bound size and an action-bar warning tells you there is not enough room. A golem in Colossus Form takes no work. Turning the toggle off shrinks it back to its bound size over the same time, and while a golem is changing size the toggle only shows an action-bar warning to wait. The form lasts through chunk unloads and restarts. Your golems shrink back to their bound size on their own when you drop below `colossusLevel` or when Iron Frame is turned off, and releasing a golem ends Colossus Form.

| Level | Bonus health | Bonus armor | Bonus attack | Ingot repair bonus | Unlocks |
|---|---|---|---|---|---|
| 1 | +10 | +2 | +1.5 | +5 | |
| 2 | +20 | +4 | +3.0 | +10 | |
| 3 | +30 | +6 | +4.5 | +15 | Sweeping Fists: each punch also hits 1 nearby hostile mob for 50% damage |
| 4 | +40 | +8 | +6.0 | +20 | |
| 5 | +50 | +10 | +7.5 | +25 | Sweeping Fists hits 2 nearby hostile mobs. Colossus Form: grows to full iron golem size over 1 s with +20% attack, and takes no work while grown |

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `healthBonusByLevel` | `[10, 20, 30, 40, 50]` | Extra maximum health for your bound iron golems, from level 1 upward. A golem heals by any gain above the highest maximum health it has had. |
| `armorBonusByLevel` | `[2, 4, 6, 8, 10]` | Extra armor for your bound iron golems, from level 1 upward. |
| `attackBonusByLevel` | `[1.5, 3.0, 4.5, 6.0, 7.5]` | Extra attack damage for your bound iron golems, from level 1 upward. |
| `ingotHealBonusByLevel` | `[5, 10, 15, 20, 25]` | Extra health an iron ingot repair restores on your bound iron golems, on top of the vanilla 25, from level 1 upward. |
| `sweepLevel` | `3` | Level at which your bound iron golems' punches also hit nearby hostile mobs with Sweeping Fists. |
| `sweepTargetsByLevel` | `[0, 0, 1, 1, 2]` | Extra hostile mobs each punch also hits with Sweeping Fists, from level 1 upward. |
| `sweepDamageFraction` | `0.5` | Fraction of a punch's damage that Sweeping Fists deals to each extra mob. 0.5 is half. |
| `sweepRadius` | `2.0` | Blocks around the punched mob within which Sweeping Fists finds extra hostile mobs, from 0 to 8. Larger values load as 8. |
| `colossusLevel` | `5` | Level at which the Golem GUI offers Colossus Form for your bound iron golems. Golems in Colossus Form shrink back when you drop below it. |
| `colossusScale` | `1.0` | Scale a bound iron golem grows to in Colossus Form, from 0.36 to 1.5. Values outside that range load as the nearest limit. 1.0 is the vanilla iron golem size. |
| `colossusAttackBonus` | `0.2` | Fraction added to a bound iron golem's total attack damage, frame bonus included, while it is in Colossus Form. 0.2 is 20% more. |
| `colossusGrowTicks` | `20` | Ticks a bound iron golem takes to grow into Colossus Form or shrink back. |
| `masterworkColossusSweepRadiusMultiplier` | `2.0` | Multiplier on `sweepRadius` for a bound iron golem in Colossus Form while you have Golemancy masterworked. The result is capped at 8. |
| `masterworkColossusExtraSweepTargets` | `2` | Extra hostile mobs each Sweeping Fists punch hits for a bound iron golem in Colossus Form while you have Golemancy masterworked. Values below 0 load as 0. |

### Bone Frame (`golem-bone-frame`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/bone_frame.4ac0c8983e76-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/bone_frame.17ddd7b9c95b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bone Frame, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/bone_frame-pack.c04942a7c301-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bone Frame, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/bone_frame-plain.b75b1f70e9da-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

3 levels · 4, 4, 5 knowledge by level · requires Animus Binding level 1 and TragOul's Skeletal Servant level 1

Brings your TragOul skeletal servants into Golemancy: they answer your Crook signals, glow in your servant channel with status labels only you see, wear a Bone Lattice of runes, and pay Golemancy XP for their kills.

Bone Frame works on the servants you summon with Skeletal Servant. Servants never attack your bound golems, with or without Bone Frame.

- **Crook signals** (level 1): with Overseer, your servants within the signal radius answer Follow, Hold, and Sic; Home and Work do not reach them. Follow makes a servant walk back to you when it is more than 4 blocks away and has no live target; a fighting servant keeps its fight until it is more than the skill's `leashRadius` blocks from you, and then drops it and walks back. Hold makes a servant stand where it was when the signal arrived and attack only what attacks it, then walk back to that spot. Sic sends every servant in range after the creature you look at for the Overseer's `sicHoldSeconds` seconds, or until the creature dies or leaves their world, whatever the servant stance and even while it holds; then the servant goes back to its Follow or Hold order, and a holding servant walks back to its spot. A Follow or Hold signal ends the attack sooner. An order lasts until the servant's lifetime ends or another signal replaces it. When your Crook has a channel, only servants on that channel answer, so servants without a channel ignore it.
- **Servant channel and labels** (level 1): while you hold the Crook, a Node, a Core, or a Dormant Golem, your servants within the skill's `revealRange` blocks glow for you alone in your servant channel's color, or white when you have none, and those within `servantLabelRange` blocks show you a status with the servant's name, health, seconds left, and channel. The status is a floating label only you see; with Gloss entity overlays on, it shows in the Gloss overlay of the servant you look at, or in your Discovery Insight readout of it, instead.
- **Servant menu** (level 1): open your golem roster and click Bone Lattice at the bottom. The lower rows hold the 16 dye channels; click one to set your servant channel, or click Servant Channel: None to clear it. The top row holds your lattice slots. Empty slots are magenta. Locked slots are black and name the Bone Frame level that opens them.
- **Bone Lattice** (level 2): pick up a rune from your inventory and click an empty slot in the servant menu to set it. Only the aspects in `latticeAspects` fit, and runes of one aspect stack as they do in a golem. Click a slotted rune to take it back; it goes into your inventory, or drops at your feet when your inventory is full. A rune in a slot your level does not open does nothing, but you can still take it back.
- **Lattice runes on summon:** each servant you summon wears the lattice runes for its lifetime, each at the lower of the rune's tier and the highest tier your Runic Augments level allows, with the Runic Augments values for that tier. Swiftness adds movement speed, Might adds attack damage, Bulwark adds armor, armor toughness, and knockback resistance, and Ember sets what the servant hits on fire. At the tiers where Runic Augments makes golems immune to fire, an Ember rune gives the servant Fire Resistance. Without Runic Augments, lattice runes do nothing. Changes to the lattice apply to servants you summon afterwards. The lattice applies only to unbound servants: binding a servant removes its lattice effects, and from then on the runes in the bone golem's own slots drive its stats.
- **Servant kill XP** (level 1): your servants' kills of hostile mobs pay Golemancy XP, as described in [Earning XP](/adapt/34-skill-golemancy#earning-xp).
- **Bone golems** (level 1): bind one of your own servants with Animus Binding and a Blank Animus Core or a Guardian Core to make it a Companion or Guardian bone golem, as described under [Animus Binding](/adapt/34-skill-golemancy#animus-binding-golem-animus-binding).

A bone golem works like your other bound golems, with these differences:

- The ritual shrinks the skeleton to the skill's `bodyScaleBone`, 0.49 by default, so it stands under one block tall. It keeps that size through chunk unloads and restarts.
- It leaves your servant pack: it never expires, takes no slot of your Skeletal Servant cap, and shows a golem label instead of a servant label. It stays in the world, counts toward your golem cap, sleeps while you are offline, and answers Crook signals as a golem.
- Binding strips the gear it was summoned with, which vanishes without dropping, and the lattice effects, and it keeps the Skeletal Servant bonuses. It starts with nothing equipped; you equip it from the equipment row of its Golem GUI, as described under [Golem GUI](/adapt/34-skill-golemancy#golem-gui). Unbound servants keep their summon gear. It holds runes in its own slots like your other golems, as described under [Runic Augments](/adapt/34-skill-golemancy#runic-augments-golem-runic-augments). It can become a masterwork like your other golems, as described under [Masterwork](/adapt/34-skill-golemancy#golem-masterwork-golem-masterwork).
- Skeletal Servant's `healthCostPerMinion` maximum health cost stays reserved while the bone golem lives, including after you rejoin or restart. Each skeleton counts once. The cost also stays while the bone golem is packed or shows as Missing in your roster, until you release it there.
- When it dies, it drops its core at the skill's `deathDropCoreChance`, each rune at `deathDropRuneChance`, and none of a skeleton's own loot or experience, it drops the items it wears and holds where it dies, and its health cost ends. It never leaves a Shattered Core, even with Golem Mending.
- Releasing it from its Golem GUI crumbles the skeleton, drops its core and runes, and ends its health cost.
- Stasis packs it into a bone block and can recall it. Its equipped items, their durability, and its daylight immunity remain with it. Packing keeps its maximum health cost reserved.
- Unlearning Skeletal Servant dismisses your servants and bone golems and restores their reserved maximum health. Bound golems drop their cores, runes, and supplied equipment. Packed bone golems in your inventory return their contents immediately. Packed bone golems stored elsewhere return their contents when you next place them.

| Level | Lattice slots | Servant kill XP | Unlocks |
|---|---|---|---|
| 1 | 0 | 35% of the kill value | Crook signals, servant channel glow, status labels, and the servant menu |
| 2 | 2 | 35% of the kill value | Bone Lattice |
| 3 | 3 | 100% of the kill value | |

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `latticeSlotsByLevel` | `[0, 2, 3]` | Bone Lattice rune slots your servants get on summon, from level 1 upward, from 0 to 7. |
| `latticeAspects` | `["swiftness", "might", "ember", "bulwark"]` | Rune aspects the Bone Lattice accepts, as aspect ids. Other runes are refused. Unknown entries are ignored with a console warning. |
| `servantShareByLevel` | `[0.35, 0.35, 1.0]` | Share of the golem kill value that your servants' kills of hostile mobs pay into Golemancy, from level 1 upward. 1.0 pays the full value. |
| `servantLabelRange` | `8.0` | Blocks within which your servants show status labels while you hold the Crook, a Node, a Core, or a Dormant Golem, from 1 to 64. Values outside that range load as the nearest limit. |
| `masterworkLatticeAspects` | `["tide", "entropy"]` | Rune aspects the Bone Lattice also accepts while you have Golemancy masterworked, as aspect ids such as `tide`. |

### Guardian Core (`golem-guardian-core`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Guardian Core" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/guardian_core.712a3d3ce14c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Guardian Core" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/guardian_core.4f5de16d26c8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Guardian Core, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/guardian_core-pack.8e70f2f4d368-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Guardian Core, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/guardian_core-plain.7818a707e0ce-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 6, 6, 8, 10, 12 knowledge by level · requires Animus Binding level 1

Makes golems bound with a Guardian Core defend their home, you, or a Guard Node's area, and unlocks the Guardian Core and Guard Node recipes at level 1.

Bind a golem with a Guardian Core through Animus Binding. Snow and iron golems take the core by default, and `allowedCoresFrost` and `allowedCoresIron` in the skill configuration decide whether they can; with Bone Frame, your skeletal servants always take it. A new Guardian starts in Work mode, and its Golem GUI cycles Work, Follow, Stay, and Home.

A Guardian guards the area within your level's `perceptionByLevel` blocks of its guard point, plus its Tide rune's bonus, up to `leashRadius` blocks: you while it follows you, the spot where it was told to stay while it stays, and its home in Home and Work mode. In Work mode it also guards the work area of each of your Guard Nodes that lies within `baseWorkRadius` blocks of its home, plus its Tide rune's bonus, has a channel the golem matches, and is not switched off by redstone. A Guard Node's area only counts within `leashRadius` blocks of the Guardian's home, so a Guardian never chases a mob past its leash. Inside its guarded area a Guardian attacks the nearest hostile mob, or the nearest mob that is targeting you or the Guardian, and lets go of a mob that leaves the area. Guardians never attack your pets or Adapt minions, and while you are online they never attack mobs that region protection shields from you. Creepers are left alone unless `targetCreepers` is on, and mobs with a custom name unless `ignoreNamedMobs` is off. Iron Guardians fight in melee. Frost Guardians are sentries: they throw snowballs only at mobs within `sentryRange` blocks of themselves and never chase mobs farther away.

Place a Guard Node with Node Weaving. Its channel, work area, and redstone setting work like any other node's. A Guard Node hands out no jobs; it shows Working while one of your Guardians fights a mob inside its area and for 10 seconds after.

- **Intercept** (level `interceptLevel`): every `interceptIntervalMillis` milliseconds, each Guardian turns the mobs inside its guarded area that are targeting you onto itself.
- **Retaliate** (level `retaliateLevel`): for `retaliateWindowMillis` milliseconds after something hurts you, your Guardians attack it while it is inside their guarded area, and drop the mob they were fighting to do so. This includes creepers, named mobs, and players where region protection allows PvP. An arrow or other projectile counts as its shooter.
- **Bulwark Presence** (level `bulwarkLevel`): while you are within `bulwarkRadius` blocks of one of your awake Guardians, you take `bulwarkDamageReduction` less damage. More Guardians nearby do not add to it. Damage from the void, the kill command, and the world border is not reduced.
- **Last Stand** (level `lastStandLevel`): when a hit leaves one of your Guardians alive below `lastStandHealthFraction` of its maximum health, it gains Resistance for `lastStandTicks` ticks at amplifier `lastStandAmplifier`. Each Guardian can trigger Last Stand once per `lastStandCooldownMillis` milliseconds.

With `guardWhileOwnerOffline` on in the skill configuration, your Guardians stay awake while you are offline. They then guard level 1's radius, attack only hostile mobs, and use none of Intercept, Retaliate, Bulwark Presence, or Last Stand. Region protection cannot be checked while you are offline, so offline Guardians also attack hostile mobs that it would shield from you. Guardians do no jobs, so they pay no work XP; their fights pay the damage, kill, and tanking XP in Earning XP.

| Level | Guard radius | Unlocks |
|---|---|---|
| 1 | 8 | Guards against hostile mobs |
| 2 | 12 | Intercept: every 3 s, mobs targeting you turn onto your Guardians |
| 3 | 16 | Retaliate: Guardians attack whatever hurt you in the last 5 s |
| 4 | 20 | Bulwark Presence: 15% less damage within 4 blocks of an awake Guardian |
| 5 | 24 | Last Stand: Resistance II for 5 s below 20% health, at most once per 60 s per Guardian |

| Recipe | Pattern | Keys | Yield |
|---|---|---|---|
| Guardian Core | ` X ` / `YBY` / ` Z ` | X `IRON_SWORD`, Y `IRON_INGOT`, Z `SHIELD`, B `golemancy:blank_core` | 1 |
| Guard Node | ` X ` / ` B ` / `   ` | X `IRON_SWORD`, B `golemancy:blank_node` | 1 |

![Crafting grid for the Guardian Core. Top row: iron sword in the middle. Middle row: iron ingot, Blank Animus Core, iron ingot. Bottom row: shield in the middle](/adapt-assets/golemancy/recipes/golemancy-guardian-core.png =352x) ![Crafting grid for the Guard Node. Top row: iron sword in the middle. Middle row: Blank Node in the middle](/adapt-assets/golemancy/recipes/golemancy-guard-node.png =352x)

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `perceptionByLevel` | `[8, 12, 16, 20, 24]` | Blocks around a Guardian's guard point within which it attacks, from level 1 upward. Each value, plus the Guardian's Tide rune bonus, is clamped to 1 up to `leashRadius` in the skill configuration. |
| `targetCreepers` | `false` | Lets Guardians attack creepers. |
| `ignoreNamedMobs` | `true` | Keeps Guardians from attacking mobs that have a custom name, unless Retaliate sends them after one that hurt you. |
| `interceptLevel` | `2` | Level at which Guardians use Intercept. |
| `interceptIntervalMillis` | `3000` | Milliseconds between a Guardian's Intercept checks, at least 500. Lower values load as 500. |
| `retaliateLevel` | `3` | Level at which Guardians use Retaliate. |
| `retaliateWindowMillis` | `5000` | Milliseconds after something hurts you during which your Guardians retaliate against it. |
| `bulwarkLevel` | `4` | Level at which Bulwark Presence protects you. |
| `bulwarkRadius` | `4.0` | Blocks from one of your awake Guardians within which Bulwark Presence protects you, from 0 to 16. Values outside that range load as the nearest limit. |
| `bulwarkDamageReduction` | `0.15` | Fraction of damage Bulwark Presence removes, from 0 to 1. 0.15 is 15% less. |
| `lastStandLevel` | `5` | Level at which Guardians use Last Stand. |
| `lastStandHealthFraction` | `0.2` | Fraction of maximum health, from 0 to 1, that a Guardian must drop below for Last Stand to trigger. 0.2 is 20%. |
| `lastStandTicks` | `100` | Ticks of Resistance Last Stand gives. |
| `lastStandAmplifier` | `1` | Resistance amplifier Last Stand gives. 0 is Resistance I and 1 is Resistance II. Values above 3 count as 3. |
| `lastStandCooldownMillis` | `60000` | Milliseconds after Last Stand triggers before it can trigger again on the same Guardian. |
| `sentryRange` | `10.0` | Blocks within which frost Guardians shoot, from 1 to 10, the snow golem's throwing range. Values outside that range load as the nearest limit. |
| `masteryBodyguardsRadius` | `8.0` | Bodyguards Mastery: blocks from a creature you hit within which your awake Guardians and skeletal servants count as near it. |
| `masteryBodyguardsSlow` | `0.2` | Bodyguards Mastery: fraction of its movement speed a creature you hit near your guards loses, from 0 to 1. 0.2 is 20% slower. |
| `masteryBodyguardsSlowTicks` | `60` | Bodyguards Mastery: ticks the slow lasts after each hit. |
| `masteryBodyguardsAttackMillis` | `10000` | Bodyguards Mastery: milliseconds your Guardians near the creature stay on it before they go back to their own targets. |
| `guardianCoreRecipe` | ` X ` / `YBY` / ` Z ` | Guardian Core recipe. |
| `guardNodeRecipe` | ` X ` / ` B ` / `   ` | Guard Node recipe. |
| `masterworkBulwarkMaxGuardians` | `3` | Most awake Guardians whose Bulwark Presence stacks while you have Golemancy masterworked; each one near you adds `bulwarkDamageReduction` again. Values below 1 load as 1. |

### Gatherer Core (`golem-gatherer-core`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gatherer Core" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/gatherer_core.26602a2da865-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Gatherer Core" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/gatherer_core.58c8debfe9a6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Gatherer Core, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/gatherer_core-pack.9801d45b292d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Gatherer Core, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/gatherer_core-pack.42e0574387ec-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Gatherer Core, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/gatherer_core-plain.65a86b59b4c3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Gatherer Core, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/gatherer_core-plain.4f1c832ded7b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 6, 6, 8, 10, 12 knowledge by level · requires Node Weaving level 1

Makes golems bound with a Gatherer Core pick up dropped items and deliver them, and unlocks the Gatherer Core and Collection Node recipes at level 1.

Bind a golem with a Gatherer Core through Animus Binding. Snow, copper, and iron golems take the core by default; `allowedCoresFrost`, `allowedCoresCopper`, and `allowedCoresIron` in the skill configuration decide which bodies can. A new Gatherer starts in Work mode, and its Golem GUI cycles Work, Follow, Stay, and Home.

In Work mode a Gatherer picks up dropped items in the work area of each of your Collection Nodes that lies within its work radius (`baseWorkRadius` plus Tide), has a channel the golem matches, and is not switched off by redstone. A Collection Node's filter decides which items Gatherers take from its area, including the items Magnet pulls and the items Gatherers pick up at once. While every Collection Node on a matching channel within its work radius is switched off by redstone, a Gatherer gathers nothing. With no Collection Node on a matching channel within its work radius, the Gatherer picks up items within your level's `pickupRadiusByLevel` blocks of its home, plus its Tide rune's bonus, but never beyond its work radius (`baseWorkRadius` plus Tide). It walks to the nearest item, takes as much of the stack as it can carry, and delivers its load to a Deposit Node or its home chest as described under Node Weaving. Each stack it picks up earns `workXpPerStack` work XP. With React's [item super stacker](/react/04-features-entity-systems#item-super-stacker), a Gatherer takes the items out of a merged item bundle, as many as it can carry, and leaves the rest in the bundle on the ground. Place a Collection Node with Node Weaving; its channel, work area, filter, and redstone setting work like any other node's.

Gatherers leave these items alone:

- Items still under their pickup delay, and items that players or mobs cannot pick up, such as display items.
- Items another player threw, until `foreignItemSeconds` seconds after they dropped, and items another player owns.
- Items and experience orbs within `deathSiteRadius` blocks of the spot where any player died, for `deathSiteSeconds` seconds after the death.
- Items and experience orbs in blocks where region protection stops you from interacting or breaking blocks, and items where a protection plugin stops mobs from picking items up. Protection is checked for you wherever you are, so Gatherers keep working while you are in another world.

Higher levels add these perks:

- **Essence** (from level 2 with the default `essenceCapByLevel`): Gatherers also collect experience orbs in their gathering area and store the experience as essence, up to your level's cap. The Golem GUI of a Gatherer, or of any golem that still holds essence, shows an Essence button with the stored experience points; click it to take them all as experience. Releasing a golem gives you its essence as experience, or drops it as an experience orb when you are offline, and a bound golem that dies drops its essence as experience. Claimed and released essence qualifies for Discovery XP, Experimental Unity, and Echo of Knowledge when their requirements are met.
- **Magnet** (level `magnetLevel`): items within `magnetRadius` blocks of a Gatherer that it can pick up fly toward it while the Gatherer stands inside its gathering area and has room to carry them. Region protection must let you interact and break blocks both where the Gatherer stands and where the item lies.
- **Instant pickup** (level `instantPickupLevel`): a Gatherer picks up items and absorbs experience orbs within `instantPickupRadius` blocks without walking to them.
- **Carry bonus** (level `carryBonusLevel`): Gatherers carry `carryBonusFraction` more items. The bonus adds to other carry bonuses, such as a Might rune's.

| Level | Pickup radius | Unlocks |
|---|---|---|
| 1 | 4 | Picks up items around its home or in Collection Nodes and delivers them |
| 2 | 6 | Essence: stores up to 500 experience points from experience orbs |
| 3 | 8 | Essence storage grows to 1500 experience points |
| 4 | 10 | Magnet: pulls items within 3 blocks |
| 5 | 12 | Instant pickup within 1.5 blocks; carries 50% more items |

| Recipe | Pattern | Keys | Yield |
|---|---|---|---|
| Gatherer Core | ` X ` / `YBY` / ` Z ` | X `BUNDLE`, Y `STRING`, Z `HOPPER`, B `golemancy:blank_core` | 1 |
| Collection Node | ` X ` / ` B ` / `   ` | X `BUNDLE`, B `golemancy:blank_node` | 1 |

![Crafting grid for the Gatherer Core. Top row: bundle in the middle. Middle row: string, Blank Animus Core, string. Bottom row: hopper in the middle](/adapt-assets/golemancy/recipes/golemancy-gatherer-core.png =352x) ![Crafting grid for the Collection Node. Top row: bundle in the middle. Middle row: Blank Node in the middle](/adapt-assets/golemancy/recipes/golemancy-collection-node.png =352x)

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `pickupRadiusByLevel` | `[4, 6, 8, 10, 12]` | Blocks around a Gatherer's home within which it picks up items when none of your Collection Nodes serve it, from level 1 upward. A Tide rune adds its bonus. Values above 64 count as 64. |
| `essenceCapByLevel` | `[0, 500, 1500, 1500, 1500]` | Experience points a Gatherer can store as essence, from level 1 upward. 0 means it absorbs no experience orbs. |
| `magnetLevel` | `4` | Level at which Gatherers use Magnet. |
| `magnetRadius` | `3.0` | Blocks around a Gatherer within which Magnet pulls items toward it, from 0 to 16. Values outside that range load as the nearest limit. |
| `instantPickupLevel` | `5` | Level at which Gatherers pick up items next to them at once. |
| `instantPickupRadius` | `1.5` | Blocks around a Gatherer within which it picks up items and absorbs experience orbs at once, from 0 to 4. Values outside that range load as the nearest limit. |
| `carryBonusLevel` | `5` | Level at which Gatherers carry more items. |
| `carryBonusFraction` | `0.5` | Fraction added to a Gatherer's carry capacity from `carryBonusLevel`. 0.5 is 50% more. |
| `foreignItemSeconds` | `30` | Seconds after an item drops during which Gatherers leave it alone when another player threw it, from 0 to 600. Items another player owns are never picked up. |
| `deathSiteRadius` | `8.0` | Blocks around the spot where a player died within which Gatherers pick up nothing, from 0 to 64. |
| `deathSiteSeconds` | `300` | Seconds after a player dies during which Gatherers leave items and experience orbs near that spot alone, from 0 to 3600. 0 turns the protection off. |
| `workXpPerStack` | `0.5` | Golemancy work XP a Gatherer earns you for each item stack it picks up. |
| `gathererCoreRecipe` | ` X ` / `YBY` / ` Z ` | Gatherer Core recipe. |
| `collectionNodeRecipe` | ` X ` / ` B ` / `   ` | Collection Node recipe. |

### Harvester Core (`golem-harvester-core`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Harvester Core" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/harvester_core.63c077e5e44c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Harvester Core" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/harvester_core.eb046acb69e8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Harvester Core, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/harvester_core-pack.df5cdb3f3fec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Harvester Core, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/harvester_core-pack.bdea07c79aef-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Harvester Core, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/harvester_core-plain.4c7cdeaccc48-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Harvester Core, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/harvester_core-plain.11e296233f13-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 6, 6, 8, 10, 12 knowledge by level · requires Node Weaving level 1

Makes golems bound with a Harvester Core harvest and replant the crops in a Harvest Node's area, then tend and till the field at higher levels, and unlocks the Harvester Core and Harvest Node recipes at level 1.

Bind a golem with a Harvester Core through Animus Binding. Snow and copper golems take the core by default; `allowedCoresFrost` and `allowedCoresCopper` in the skill configuration decide which bodies can. A new Harvester starts in Work mode, and its Golem GUI cycles Work, Follow, Stay, and Home. Harvesters work only in Work mode and only on Harvest Nodes, so place a Harvest Node with Node Weaving and set its work area over your field. Include both the crops and the soil below them so the golem can sow and till. Its channel, priority, work area, and redstone setting work like any other node's.

At each node check, a Harvest Node looks over part of its work area and hands out a harvest job for each ripe crop listed in `crops` that its filter accepts. A filter entry matches a crop by its block or by the item that plants it, so `WHEAT_SEEDS` or `WHEAT` both match wheat and `SWEET_BERRIES` matches sweet berry bushes. A crop is ripe at its maximum growth age. A torchflower is ripe once it has grown into the flower on farmland, a sweet berry bush when fully grown, and cave vines while they carry glow berries. From level `extendedCropsLevel`, melons and pumpkins attached to a stem are ripe, and sugar cane, bamboo, and cactus are harvested from the second block of a stalk upward. Stems and the bottom block of a stalk are never harvested, and Harvesters work only inside the node's current work area.

A Harvester walks to its job, works for its level's `actionIntervalTicksByLevel` ticks, then harvests the crop and carries the drops. It replants the crop with one seed from those drops, such as a wheat seed for wheat or a carrot for carrots; when the drops hold no seed, the spot is left empty. Sweet berry bushes and cave vines keep growing after their berries are picked, melons and pumpkins leave their stem, and stalks keep their bottom block. In the same action it also harvests other ripe crops of that node within 3 blocks that no other golem is walking to, up to its level's `cropsPerActionByLevel` crops in all. Region protection must let you break every block the harvest removes, such as each block of a stalk above its base and both halves of a pitcher plant; otherwise nothing is removed and the node shows Blocked. A Harvester delivers what it carries to a Deposit Node or its home chest like any other working golem, and drops it cannot carry fall to the ground. Swiftness runes and Copper Frame's Static Overdrive shorten the action time.

- **Tending** (level `tendingLevel`): while it has no harvest job, a Harvester bone meals a young crop in one of your Harvest Nodes' areas, at most once per `tendingIntervalMillis` milliseconds. Each bone meal comes from its linked home chest, so a Harvester without a home chest or without bone meal in it does not tend. Region protection must let you interact with the crop and build where it stands. Nether wart, cave vines, stalks, melons, pumpkins, and crops in the server's [`blacklistedGrowables`](/adapt/01-installation-configuration#growth-blacklist) list are not tended.
- **Tilling** (level `tillingLevel`): Harvest Nodes also hand out jobs to till dirt with nothing above it into farmland. While it has no harvest job, a Harvester plants empty farmland using suitable carried seeds first, then seeds from its linked home chest, and it plants freshly tilled farmland at once. It plants wheat, carrots, potatoes, beetroots, torchflowers, and pitcher plants that are listed in `crops` and accepted by the node's filter, prefers the crop growing next to the spot, and never tills dirt or plants farmland beside a melon or pumpkin stem, so the fruit has room to grow. Region protection must let you break and build at the dirt it tills, and build above the farmland it plants.
- **Bountiful** (level `bountifulLevel`): each harvest has a `bountifulChance` chance to roll its drops a second time. An Entropy rune then doubles each drop that wins its own roll. Melons, pumpkins, stalk blocks, and torchflowers that a player placed get neither roll, however long ago they were placed. Crops grown from seeds you planted, torchflowers included, and melons, pumpkins, and stalks that grow where a placed block once stood get both.

Each harvested crop pays `workXpPerCrop` work XP, as described in Earning XP; tilling, planting, and tending pay none. Golem harvests never pay Herbalism or any other skill.

| Level | Action time | Crops per action | Unlocks |
|---|---|---|---|
| 1 | 2 s | 1 | Harvests ripe crops and replants them from their drops |
| 2 | 1.5 s | 1 | Melons, pumpkins, sugar cane, bamboo, and cactus |
| 3 | 1.2 s | 2 | Tending: bone meal from the home chest on young crops, once per 10 s |
| 4 | 0.9 s | 3 | Tilling: re-tills dirt and plants empty farmland from carried seeds or the home chest |
| 5 | 0.6 s | 4 | Bountiful: 10% chance to roll a harvest's drops again |

| Recipe | Pattern | Keys | Yield |
|---|---|---|---|
| Harvester Core | ` X ` / `YBY` / ` Z ` | X `IRON_HOE`, Y `WHEAT`, Z `COMPOSTER`, B `golemancy:blank_core` | 1 |
| Harvest Node | ` X ` / ` B ` / `   ` | X `IRON_HOE`, B `golemancy:blank_node` | 1 |

![Crafting grid for the Harvester Core. Top row: iron hoe in the middle. Middle row: wheat, Blank Animus Core, wheat. Bottom row: composter in the middle](/adapt-assets/golemancy/recipes/golemancy-harvester-core.png =352x) ![Crafting grid for the Harvest Node. Top row: iron hoe in the middle. Middle row: Blank Node in the middle](/adapt-assets/golemancy/recipes/golemancy-harvest-node.png =352x)

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `actionIntervalTicksByLevel` | `[40, 30, 24, 18, 12]` | Ticks a Harvester spends on each harvest, tilling, planting, or tending action after it reaches the spot, from level 1 upward. Values below 1 count as 1. |
| `cropsPerActionByLevel` | `[1, 1, 2, 3, 4]` | Crops a Harvester harvests in one action, from level 1 upward: the crop it walked to, plus other ripe crops of the same Harvest Node within 3 blocks that no other golem is walking to. Values below 1 count as 1. |
| `crops` | `["WHEAT", "CARROTS", "POTATOES", "BEETROOTS", "NETHER_WART", "COCOA", "SWEET_BERRY_BUSH", "CAVE_VINES", "TORCHFLOWER_CROP", "PITCHER_CROP", "MELON", "PUMPKIN", "SUGAR_CANE", "BAMBOO", "CACTUS"]` | Blocks Harvesters work, by block name. `TORCHFLOWER_CROP` covers grown torchflowers on farmland, `CAVE_VINES` covers both cave vine blocks, `MELON`, `PUMPKIN`, `SUGAR_CANE`, `BAMBOO`, and `CACTUS` need `extendedCropsLevel`, and any other name is harvested at its maximum growth age. Unknown names are ignored, and melon and pumpkin stems are ignored with a warning. |
| `extendedCropsLevel` | `2` | Level at which Harvesters also harvest melons, pumpkins, sugar cane, bamboo, and cactus. |
| `tendingLevel` | `3` | Level at which Harvesters use Tending. |
| `tendingIntervalMillis` | `10000` | Milliseconds after a Harvester uses bone meal before it can use another, at least 1000. Lower values load as 1000. |
| `tillingLevel` | `4` | Level at which Harvesters use Tilling. |
| `bountifulLevel` | `5` | Level at which harvests can roll their drops a second time with Bountiful. |
| `bountifulChance` | `0.1` | Chance, from 0 to 1, that a Bountiful harvest rolls its drops a second time. 0.1 is 10%. Values outside that range load as the nearest limit. |
| `workXpPerCrop` | `0.4` | Golemancy work XP paid for each crop a Harvester harvests. Values below 0 load as 0. |
| `harvesterCoreRecipe` | ` X ` / `YBY` / ` Z ` | Harvester Core recipe. |
| `harvestNodeRecipe` | ` X ` / ` B ` / `   ` | Harvest Node recipe. |

### Lumber Core (`golem-lumber-core`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lumber Core" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/lumber_core.e6c833ff1774-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lumber Core" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/lumber_core.9a60771edc35-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lumber Core, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/lumber_core-pack.0a18eb16121c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lumber Core, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/lumber_core-pack.4e318741db8f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lumber Core, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/lumber_core-plain.95e57c4889e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lumber Core, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/lumber_core-plain.7ab915755946-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 6, 6, 8, 10, 12 knowledge by level · requires Node Weaving level 1

Makes golems bound with a Lumber Core fell the natural trees in a Lumber Node's area and carry off their logs, then replant, sweep leaves, and fell bigger trees at higher levels, and unlocks the Lumber Core and Lumber Node recipes at level 1.

Bind a golem with a Lumber Core through Animus Binding. Copper and iron golems take the core by default; `allowedCoresCopper` and `allowedCoresIron` in the skill configuration decide which bodies can. A new Lumber golem starts in Work mode, and its Golem GUI cycles Work, Follow, Stay, and Home. Lumber golems work only in Work mode and only on Lumber Nodes, so place a Lumber Node with Node Weaving and set its work area over the bottom of your trees. Its channel, priority, work area, and redstone setting work like any other node's.

At each node check, a Lumber Node looks over part of its work area and hands out a felling job for each natural tree whose trunk starts there. Only the bottom of the trunk has to be inside the work area.

A tree is every log, wood block, and stripped log or wood block joined to it, side by side or only at an edge or corner, whatever its species. Crooked and diagonal branches, bark rings, flared roots, and the trees of world generators such as poplars are felled whole. Its trunk is the tallest column of logs rising from the ground; every other column rising from the ground that is at least 3 blocks and at least half as tall counts as another trunk. A huge fungus is made of its stems instead. A tree is natural when all of these hold:

- Its trunk stands on dirt, a grass block, podzol, coarse dirt, rooted dirt, mycelium, a moss block, a pale moss block, mud, muddy mangrove roots, farmland, stone, andesite, diorite, granite, tuff, calcite, deepslate, gravel, clay, sand, red sand, a snow block, ice, packed ice, blue ice, or terracotta of any color. A mangrove may also stand on mangrove roots, and a huge fungus stands on crimson or warped nylium.
- Leaves that no player placed grow within 2 blocks of its top logs, including leaves that never decay, which world generators often place. For a huge fungus, wart blocks or shroomlights take the place of leaves.
- No player placed any of its logs, however long ago, apart from the bottom logs of its trunks, where planted saplings and fungi grow. A tree with several trunks may have none or all of their bottom logs placed. A placed log beside a trunk, and a wide fungus stem with any placed bottom stem, are never cut.
- None of its logs touches a building block: planks, glass and glass panes, doors, trapdoors, stairs, slabs, fences, fence gates, walls, torches, lanterns, wool, carpet, concrete, bricks, tiles, cobblestone, polished, smooth, cut or chiseled stone, signs, banners, beds, buttons, pressure plates, ladders, rails, chains, bars, candles, chests, barrels, shelves, crafting tables, furnaces and other workstations, glazed terracotta, or leaves a player placed. Soil, stone, ores, plants, vines, cocoa, snow, moss, mushrooms, and bee nests are not building blocks.

Trees that break any of these rules, including houses and other builds made of logs, are never cut. A tree that is turned down is looked at again a minute later, so a tree you fix, for example by removing a block built against it, is offered within a minute.

A tree may have at most your level's `copperTreeCapByLevel` logs for a copper golem, or `ironTreeCapByLevel` logs for an iron golem; golems of any other body use the copper limit. A Lumber Node offers each tree only to the golems that can fell it, and trees too big for every golem are left standing.

A Lumber golem walks to the bottom of the trunk, works for a second, then fells the tree from the top down at your level's `logsPerSecondByLevel` and carries the logs. It fells only as many logs at a time as it has room for. Region protection must let you break every block it fells in that second; otherwise none of them is felled and the node shows Blocked. If something is built against the tree while it is being felled, the golem stops felling it. A Lumber golem that fills up delivers what it carries to a Deposit Node or its home chest like any other working golem. The felling stays open while the Lumber Node keeps working, and the next Lumber golem to take the job finishes the same tree. A felling is dropped a minute after its node stops working, for example when the node is broken, switched off by redstone, or unloaded. Leaves left behind decay as usual; leaves that never decay stay until Leaf Sweep or a player breaks them. Swiftness runes and Copper Frame's Static Overdrive speed up felling, and an Entropy rune can double each drop.

- **Replanting** (level `replantLevel`): after felling a tree, the golem plants a matching sapling where the trunk stood. The spot must be empty and have suitable soil. The sapling comes from what the golem carries, then its linked home chest, then eligible matching drops around the felled tree. The golem takes only the saplings it needs. When none are available, the node remembers the stump for five minutes and offers another replant attempt every five seconds. The golem can deliver logs and take other jobs between attempts. Protected items, pickup delays, and canceled pickup events still apply. A tree with a 2x2 trunk uses four saplings when four are available. Otherwise, the golem plants one sapling. Dark oaks and pale oaks require all four. Azalea trees are replanted with an azalea, or a flowering azalea when at least half of the azalea leaves near the top are flowering. A mangrove standing on its roots is not replanted. Region protection must let you build where the sapling goes.
- **Leaf Sweep** (level `leafSweepLevel`): 2 seconds after the last log falls, the golem breaks the felled tree's leaves that no log holds up any more, including leaves that never decay, and carries their saplings, sticks, and apples. It looks at up to 64 leaves a second and pauses while it has no room left. Leaves still held up by another tree's logs and leaves a player placed stay where they are, and leaves region protection does not let you break are left to decay as usual.
- **Mega trees** (level `megaTreeLevel`): Lumber golems also fell trees with more than one trunk, felling them as one tree: trunks wider than one block, such as a 2x2 spruce, jungle, dark oak, or pale oak, and trees whose trunks are joined by roots or branches. Thick fungus stems are covered under Nether fungi.
- **Nether fungi** (level `netherLevel`): Lumber golems also fell huge crimson and warped fungi, including thick-stemmed ones once mega trees are unlocked. They take the fungus's wart blocks and shroomlights from the top down along with the stems, without counting them against the logs per second, and Replanting plants a matching fungus on the nylium.

Each felled log or stem pays `workXpPerLog` work XP, as described in Earning XP; leaves, wart blocks, shroomlights, and replanting pay none. Golem felling never pays Axes or any other skill.

| Level | Logs per second | Logs per tree (copper / iron) | Unlocks |
|---|---|---|---|
| 1 | 1 | 24 / 64 | Fells natural trees from the top down and carries the logs |
| 2 | 1.5 | 32 / 96 | Replanting: plants a sapling where the trunk stood |
| 3 | 2 | 48 / 128 | Leaf Sweep: breaks decaying leaves and carries their saplings, sticks, and apples |
| 4 | 3 | 64 / 192 | Fells mega trees: wide trunks and trunks joined by roots or branches |
| 5 | 4 | 96 / 256 | Fells huge crimson and warped fungi with their wart blocks and shroomlights, and replants fungus |

| Recipe | Pattern | Keys | Yield |
|---|---|---|---|
| Lumber Core | ` X ` / `YBY` / ` Z ` | X `IRON_AXE`, Y `#logs`, Z `#saplings`, B `golemancy:blank_core` | 1 |
| Lumber Node | ` X ` / ` B ` / `   ` | X `IRON_AXE`, B `golemancy:blank_node` | 1 |

![Crafting grid for the Lumber Core. Top row: iron axe in the middle. Middle row: any log, Blank Animus Core, any log. Bottom row: any sapling in the middle](/adapt-assets/golemancy/recipes/golemancy-lumber-core.png =352x) ![Crafting grid for the Lumber Node. Top row: iron axe in the middle. Middle row: Blank Node in the middle](/adapt-assets/golemancy/recipes/golemancy-lumber-node.png =352x)

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `logsPerSecondByLevel` | `[1.0, 1.5, 2.0, 3.0, 4.0]` | Logs a Lumber golem fells per second once it reaches a tree, from level 1 upward. Values load between 0.05 and 64. |
| `copperTreeCapByLevel` | `[24, 32, 48, 64, 96]` | Most logs a tree can have for a copper golem, or a golem of any body other than iron, to fell it, from level 1 upward. Values below 1 count as 1. |
| `ironTreeCapByLevel` | `[64, 96, 128, 192, 256]` | Most logs a tree can have for an iron golem to fell it, from level 1 upward. Values below 1 count as 1. |
| `replantLevel` | `2` | Level at which Lumber golems use Replanting. |
| `leafSweepLevel` | `3` | Level at which Lumber golems use Leaf Sweep. |
| `megaTreeLevel` | `4` | Level at which Lumber golems fell mega trees: trunks wider than one block and trunks joined by roots or branches. |
| `netherLevel` | `5` | Level at which Lumber golems fell huge crimson and warped fungi. |
| `workXpPerLog` | `0.6` | Golemancy work XP paid for each log or stem a Lumber golem fells. Values below 0 load as 0. |
| `lumberCoreRecipe` | ` X ` / `YBY` / ` Z ` | Lumber Core recipe. |
| `lumberNodeRecipe` | ` X ` / ` B ` / `   ` | Lumber Node recipe. |

### Breaker Core (`golem-breaker-core`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breaker Core" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/breaker_core.3edf3df6c275-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Breaker Core" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/breaker_core.cd00cfbd251f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Breaker Core, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/breaker_core-pack.fd10ff321bf2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Breaker Core, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/breaker_core-pack.9857d6a3b393-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Breaker Core, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/breaker_core-plain.f33471bdb2f7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Breaker Core, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/breaker_core-plain.fecd63ede186-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breaker Core" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golem-breaker-core.89a9cba5975f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Breaker Core" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golem-breaker-core-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 6, 6, 8, 10, 12 knowledge by level · requires Node Weaving level 1

Makes golems bound with a Breaker Core break the blocks a Breaker Node's filter lists inside its work area, such as the output of a cobblestone or basalt generator or the ice of an ice farm, and unlocks the Breaker Core and Breaker Node recipes at level 1.

Bind a golem with a Breaker Core through Animus Binding. Copper and iron golems take the core by default and share the level table below; `allowedCoresCopper` and `allowedCoresIron` in the skill configuration decide which bodies can, and copper and iron golems bind only after you learn Copper Frame or Iron Frame. A new Breaker starts in Work mode, and its Golem GUI cycles Work, Follow, Stay, and Home. Breakers work only in Work mode and only on Breaker Nodes, so place a Breaker Node with Node Weaving and set its work area over the blocks to mine. Its channel, priority, work area, and redstone setting work like any other node's.

A Breaker Node needs a whitelist filter: it breaks only the blocks its filter lists, and a node with an empty filter or a blacklist breaks nothing. A filter entry matches a block by its block or by the item that places it, so `REDSTONE` matches redstone wire, and an item tag such as `#minecraft:coal_ores` matches each block whose item the tag holds, here both coal ores. At each node check, a Breaker Node looks over part of its work area and hands out a break job for each listed block your level can mine: one no harder than your level's `maxHardnessByLevel`, that your level's pickaxe in `toolByLevel` can harvest, and that is not water or lava. Breakers never break the blocks in `blacklist`, blocks with a block entity, such as chests, furnaces, signs, beds, and spawners, or the blocks of an Animus Plinth. A Breaker breaks the block a node is placed on like any other block, including its own node's block, when the filter lists it and it lies in the work area; the node stays in place.

A Breaker walks to its job, works for its level's `intervalTicksByLevel` ticks, then breaks the block and carries the drops. Breaking a block updates its neighbors as mining does, so water and lava flow back into a generator and sand or gravel above the block falls, and a waterlogged block leaves its water behind. Region protection must let you break the block; otherwise it stays and the node shows Blocked. A Breaker delivers what it carries to a Deposit Node or its home chest like any other working golem, and drops it cannot carry fall to the ground. Swiftness runes shorten the time per block. An Entropy rune doubles each drop that wins its own roll, except on blocks a player placed and for drops of the broken block itself, such as cobblestone from cobblestone or stone mined with Silk Touch.

A Breaker mines without a tool up to an iron pickaxe: when your level's pickaxe, capped at iron, harvests the block, the drops are rolled as if that pickaxe broke it, and nothing wears. A block that needs a better pickaxe, such as obsidian, which needs a diamond pickaxe, is broken only while the Breaker holds a pickaxe of that tier from its home chest, as described under [Tools](/adapt/34-skill-golemancy#tools). Your level still decides which blocks the Breaker may mine, through its pickaxe in `toolByLevel` and its `maxHardnessByLevel`; the pickaxe from the chest supplies the tier. The Breaker takes the cheapest pickaxe that harvests the block, in the order wooden, stone, copper, golden, iron, diamond, then netherite, and each block that needs it wears it by one durability point, with Unbreaking lowering the wear. Without a suitable pickaxe, the Breaker skips those blocks, keeps breaking the others, and its Golem GUI shows the pickaxe it needs, such as Needs a Diamond Pickaxe in Its Home Chest.

The bottom row of a Breaker Node's GUI shows whether the node has the whitelist entries it needs, and holds the Silk Touch and Fortune toggles. Turning one of them on turns the other off, so a node's break mode is plain, Silk Touch, or Fortune, and the Breaker looks for a pickaxe with that mode's enchantment that also harvests the block. On a block above iron tier with Silk Touch or Fortune on, it uses a pickaxe of that tier with the enchantment when the home chest has one, and otherwise breaks the block normally with a plain pickaxe of that tier.

- **Silk Touch** (level `silkTouchLevel`): Breakers mine blocks whole, such as stone instead of cobblestone or ice instead of nothing, while they hold a Silk Touch pickaxe from the home chest. Each block mined whole wears the pickaxe by one point. Without one, they break the block normally and the Golem GUI shows Needs a Silk Touch Pickaxe in Its Home Chest.
- **Fortune** (level `fortuneLevel`): Breakers mine with the Fortune level, I to III, of the Fortune pickaxe they hold from the home chest, which raises the drops of ores and the other blocks Fortune affects, and each such block wears the pickaxe by one point. Without a Fortune pickaxe no Fortune applies, and the Golem GUI shows Needs a Fortune Pickaxe in Its Home Chest.

Each broken block pays `workXpPerBlock` work XP, as described in Earning XP. Golem mining never pays Pickaxes or any other skill.

| Level | Time per block | Hardest block | Pickaxe tier | Unlocks |
|---|---|---|---|---|
| 1 | 2 s | 2 (cobblestone) | Stone, without a tool | Breaks the blocks a Breaker Node's filter lists |
| 2 | 1.5 s | 3 (deepslate) | Iron, without a tool | |
| 3 | 1 s | 5 | Iron, without a tool | Silk Touch toggle, with a Silk Touch pickaxe from the home chest |
| 4 | 0.75 s | 10 | Diamond, with a matching pickaxe from the home chest above iron | |
| 5 | 0.5 s | 50 (obsidian) | Netherite, with a matching pickaxe from the home chest above iron | Fortune toggle, with a Fortune pickaxe from the home chest; obsidian with a diamond or netherite pickaxe from the home chest |

| Recipe | Pattern | Keys | Yield |
|---|---|---|---|
| Breaker Core | ` X ` / `YBY` / ` Z ` | X `IRON_PICKAXE`, Y `REDSTONE`, Z `PISTON`, B `golemancy:blank_core` | 1 |
| Breaker Node | ` X ` / ` B ` / `   ` | X `IRON_PICKAXE`, B `golemancy:blank_node` | 1 |

![Crafting grid for the Breaker Core. Top row: iron pickaxe in the middle. Middle row: redstone dust, Blank Animus Core, redstone dust. Bottom row: piston in the middle](/adapt-assets/golemancy/recipes/golemancy-breaker-core.png =352x) ![Crafting grid for the Breaker Node. Top row: iron pickaxe in the middle. Middle row: Blank Node in the middle](/adapt-assets/golemancy/recipes/golemancy-breaker-node.png =352x)

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `intervalTicksByLevel` | `[40, 30, 20, 15, 10]` | Ticks a Breaker spends on each block after it reaches it, from level 1 upward. Values below 1 count as 1. |
| `maxHardnessByLevel` | `[2.0, 3.0, 5.0, 10.0, 50.0]` | Hardest block a Breaker breaks, from level 1 upward. Stone is 1.5, cobblestone 2, deepslate 3, and obsidian 50. |
| `toolByLevel` | `["STONE_PICKAXE", "IRON_PICKAXE", "IRON_PICKAXE", "DIAMOND_PICKAXE", "NETHERITE_PICKAXE"]` | Best pickaxe tier a Breaker may mine with, by item name, from level 1 upward, and blocks this pickaxe cannot harvest are left alone. Up to an iron pickaxe the Breaker mines without a tool, and drops are rolled as if that pickaxe broke the block. Blocks that need a better pickaxe are broken only with a pickaxe of their tier from the home chest. Names that are not a pickaxe use the default pickaxe for that level, with a warning. |
| `silkTouchLevel` | `3` | Level at which Breaker Nodes can turn on Silk Touch, which needs a Silk Touch pickaxe from the home chest. |
| `fortuneLevel` | `5` | Level at which Breaker Nodes can turn on Fortune, at the Fortune level of a Fortune pickaxe from the home chest. |
| `blacklist` | `["BEDROCK", "BARRIER", "COMMAND_BLOCK", "CHAIN_COMMAND_BLOCK", "REPEATING_COMMAND_BLOCK", "STRUCTURE_BLOCK", "STRUCTURE_VOID", "JIGSAW", "SPAWNER", "TRIAL_SPAWNER", "VAULT", "END_PORTAL_FRAME", "REINFORCED_DEEPSLATE", "BUDDING_AMETHYST", "#beds", "#doors"]` | Blocks Breakers never break, by block name or `#` block tag. Unknown names and tags are ignored. Blocks with a block entity, the block any node is placed on, and the blocks of an Animus Plinth are never broken either. |
| `workXpPerBlock` | `0.4` | Golemancy work XP paid for each block a Breaker breaks. Values below 0 load as 0. |
| `breakerCoreRecipe` | ` X ` / `YBY` / ` Z ` | Breaker Core recipe. |
| `breakerNodeRecipe` | ` X ` / ` B ` / `   ` | Breaker Node recipe. |

### Rancher Core (`golem-rancher-core`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rancher Core" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/rancher_core.01f0ef71c1ea-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rancher Core" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/rancher_core.825fd1aca93c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rancher Core, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/rancher_core-pack.8e919e921aba-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rancher Core, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/rancher_core-pack.e4bf85fbf480-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rancher Core, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/rancher_core-plain.d7da209a1eac-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rancher Core, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/rancher_core-plain.2397abd27689-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 6, 6, 8, 10, 12 knowledge by level · requires Node Weaving level 1

Makes golems bound with a Rancher Core tend the animals in a Pasture Node's area: they breed pairs up to the node's keep count, and at higher levels shear sheep, milk cows, goats, and mooshrooms, and cull spare adults. Unlocks the Rancher Core and Pasture Node recipes at level 1.

Bind a golem with a Rancher Core through Animus Binding. Copper and iron golems take the core by default; `allowedCoresCopper` and `allowedCoresIron` in the skill configuration decide which bodies can, and only iron Ranchers cull. A new Rancher starts in Work mode, and its Golem GUI cycles Work, Follow, Stay, and Home. Ranchers work only in Work mode and only in the work area of each of your Pasture Nodes that lies within their work radius (`baseWorkRadius` plus Tide), has a channel the golem matches, and is not switched off by redstone. Place a Pasture Node with Node Weaving and set its work area over your pen. Its channel, priority, work area, and redstone setting work like any other node's; its filter is not used.

Pasture Nodes tend the animals listed in `species`. The bottom row of a Pasture Node's GUI holds its settings:

- **Species**: all tended animals, or one of them. Left-click for the next species, right-click for the previous one.
- **Keep count**: from 2 to 64, and `defaultKeep` until you change it. Left-click raises it and right-click lowers it. Each species is counted on its own, inside the work area, including animals Ranchers leave alone. For breeding, adults and babies count, plus one for every pair in love, and a lone animal in love counts as a pair; for culling, only adults count.
- **Breeding, Shearing, Milking, and Culling**: click a toggle to switch it. Breeding, Shearing, and Milking start on and Culling starts off. A toggle stays locked until you reach its level.

When the task board has nothing for it, a Rancher looks for work in your Pasture Nodes, highest priority first, then nearest first. In each node it takes culling jobs first, then breeding, shearing, and milking, and the nearest animal for each. It walks to the animal, works for `actionIntervalTicks` ticks, then acts. Region protection must let you damage the animal, for culling and for every other action; otherwise nothing happens and the node shows Blocked. Ranchers never touch invulnerable animals, NPCs, Adapt minions, or animals you tamed. Swiftness runes and Copper Frame's Static Overdrive shorten the action time.

- **Breeding** (level 1): while a species' breeding count in the area is below the keep count, a Rancher feeds that species' breeding food to two adults that are ready to breed, one after the other, and each goes into love mode. It starts a pair only when it has food for both animals. When an adult it fed is still waiting in love, it feeds the ready adult nearest to it within 8 blocks. It never finishes a pair a player started. The food comes from what the golem carries, then from its linked home chest. Parents wait out their breeding cooldown as usual, and births from parents a Rancher fed give no experience.
- **Shearing** (level `shearLevel`): Ranchers shear adult sheep and carry 1 to 3 wool of the sheep's color. Mooshrooms are never sheared.
- **Milking** (level `milkLevel`): Ranchers milk adult cows, goats, and mooshrooms into an empty bucket and carry the milk bucket. A mooshroom fills an empty bowl with mushroom stew instead when a bowl is at hand, unless it holds a suspicious stew, which it keeps for you. Buckets and bowls come from what the golem carries, then from its linked home chest.
- **Culling** (level `cullLevel`, iron golems only): while a species has more adults in the area than the keep count, an iron Rancher kills the nearest spare adult with one blow and carries its loot. Culled animals drop no experience. It never culls babies, or named, leashed, tamed, ridden, or equipped animals, such as a saddled pig or a llama wearing a carpet.
- **Husbandry** (level `husbandryLevel`): parents a Rancher fed wait `husbandryCooldownMultiplier` times the normal breeding cooldown before they can breed again, and each cull rolls the animal's loot `husbandryExtraLootRolls` more times while the game rule that lets mobs drop loot is on.

A Rancher delivers what it carries to a Deposit Node or its home chest like any other working golem, and items it cannot carry fall to the ground. Each animal it feeds pays half of `workXpPerPair`, each sheep it shears `workXpPerShear`, each bucket or bowl it fills `workXpPerMilk`, and each animal it culls `workXpPerCull` work XP, as described in Earning XP. A cull is a golem kill, so it never pays Hunter or any other skill's kill rewards, and animals pay no Golemancy kill XP. Breeding by a Rancher never pays Taming.

| Level | Unlocks |
|---|---|
| 1 | Breeding: feeds pairs while a species is below the keep count |
| 2 | Shearing: shears sheep and carries their wool |
| 3 | Milking: fills buckets and bowls from the home chest at cows, goats, and mooshrooms |
| 4 | Culling: iron Ranchers cull adults above the keep count |
| 5 | Husbandry: half the breeding cooldown for parents it fed, and one extra loot roll for each cull |

| Recipe | Pattern | Keys | Yield |
|---|---|---|---|
| Rancher Core | ` X ` / `YBY` / ` Z ` | X `SHEARS`, Y `WHEAT`, Z `LEAD`, B `golemancy:blank_core` | 1 |
| Pasture Node | ` X ` / ` B ` / `   ` | X `LEAD`, B `golemancy:blank_node` | 1 |

![Crafting grid for the Rancher Core. Top row: shears in the middle. Middle row: wheat, Blank Animus Core, wheat. Bottom row: lead in the middle](/adapt-assets/golemancy/recipes/golemancy-rancher-core.png =352x) ![Crafting grid for the Pasture Node. Top row: lead in the middle. Middle row: Blank Node in the middle](/adapt-assets/golemancy/recipes/golemancy-pasture-node.png =352x)

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `species` | `["COW", "MOOSHROOM", "SHEEP", "PIG", "CHICKEN", "GOAT", "RABBIT"]` | Animals Pasture Nodes tend, by entity type name. Each Pasture Node tends all of them or the one species chosen in its GUI. Names that are not animals, and hostile animals such as hoglins, are ignored. |
| `defaultKeep` | `8` | Keep count of a Pasture Node until you change it in its GUI. Ranchers breed a species while its adults, babies, and pairs in love number fewer than this, and cull adults above it. Values load between 2 and 64. |
| `actionIntervalTicks` | `40` | Ticks a Rancher spends on each breeding, shearing, milking, or culling action after it reaches the animal. Values below 1 load as 1. |
| `shearLevel` | `2` | Level at which Ranchers shear sheep. |
| `milkLevel` | `3` | Level at which Ranchers milk cows, goats, and mooshrooms. |
| `cullLevel` | `4` | Level at which iron Ranchers cull adults above the keep count. |
| `husbandryLevel` | `5` | Level at which Ranchers use Husbandry. |
| `husbandryCooldownMultiplier` | `0.5` | Multiplier, from 0 to 1, on the breeding cooldown of parents a Rancher fed once Husbandry is unlocked. 0.5 halves it. Values outside that range load as the nearest limit. |
| `husbandryExtraLootRolls` | `1` | Extra times a culled animal's loot is rolled once Husbandry is unlocked, from 0 to 8. Values outside that range load as the nearest limit. |
| `workXpPerPair` | `4.0` | Golemancy work XP paid for each pair of animals a Rancher feeds, half for each animal. Values below 0 load as 0. |
| `workXpPerShear` | `2.0` | Golemancy work XP paid for each sheep a Rancher shears. Values below 0 load as 0. |
| `workXpPerMilk` | `1.0` | Golemancy work XP paid for each bucket or bowl a Rancher fills. Values below 0 load as 0. |
| `workXpPerCull` | `1.0` | Golemancy work XP paid for each animal a Rancher culls. Values below 0 load as 0. |
| `rancherCoreRecipe` | ` X ` / `YBY` / ` Z ` | Rancher Core recipe. |
| `pastureNodeRecipe` | ` X ` / ` B ` / `   ` | Pasture Node recipe. |
| `masterworkStrayReach` | `16` | Blocks past a Pasture Node's area within which, while you have Golemancy masterworked, your Ranchers find animals that wandered out of it and lead them back. 0 turns it off. |

### Sorter Core (`golem-sorter-core`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sorter Core" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/sorter_core.fed42b0e8653-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sorter Core" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/sorter_core.8fefe4f5a6c5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sorter Core, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/sorter_core-pack.be2027d0b29e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sorter Core, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/sorter_core-pack.9a8d1a6a164d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sorter Core, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/sorter_core-plain.0b5b0c488724-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sorter Core, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/sorter_core-plain.2d09e5e11c8e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 6, 6, 8, 10, 12 knowledge by level · requires Node Weaving level 1

Makes copper golems bound with a Sorter Core empty the container under an Input Node into the containers around it that already hold each item, and unlocks the Sorter Core and Input Node recipes at level 1 and the Filter Node recipe at level `filterLevel`.

Bind a copper golem with a Sorter Core through Animus Binding. Only copper golems take the core by default; `allowedCoresCopper` and the other `allowedCores` lists in the skill configuration decide which bodies can, and copper golems bind only after you learn Copper Frame. A bound Sorter never carries items between copper chests on its own the way an unbound copper golem does; it sorts only for your Input Nodes. A new Sorter starts in Work mode, and its Golem GUI cycles Work, Follow, Stay, and Home. Sorters work only in Work mode, so place an Input Node with Node Weaving on the container you want emptied, such as the chest your hoppers fill. Its channel, priority, and redstone setting work like any other node's; its work area and filter are not used.

An Input Node serves the chests, trapped chests, copper chests, barrels, and shulker boxes within your level's `destinationRadiusByLevel` blocks of its block, in loaded chunks, that region protection lets you open, up to the nearest `maxServedContainers` of them. A double chest counts as one container. Containers under another Input Node, and containers under a Filter Node that does not serve this Input Node, are never served.

At each node check, an Input Node hands out fetch and restock jobs first, then a sort job for each kind of item in its container that has somewhere to go. When the node holds as many jobs as it can, a fetch or restock job replaces the sort job for the item the Input Node holds least of. A Sorter takes the job, opens the container, and takes up to your level's `stacksPerTripByLevel` stacks, as many items as it can carry: first the job's item, then other items that have somewhere to go. It walks to the nearest place one of its items goes, puts in every item that belongs there, and moves on to the next, and it takes no new job while it still has somewhere to take what it carries. When a container fills up before the Sorter gets there, it skips that container for 10 seconds and tries the next place. Items that have nowhere left to go go back into the Input Node's container, or to a Deposit Node or the Sorter's home chest like any other golem's items when that container is full. A Sorter only uses containers within `baseWorkRadius` blocks of its home, plus its Tide rune's bonus, and leaves items bound elsewhere for your other Sorters. Sorters skip containers region protection does not let you open, and the Input Node shows Blocked while protection stops a Sorter at a container. A Sorter opens each container's lid while it puts items in or takes items out.

A Sorter puts each item in the first of these that has room for it:

1. (level `filterLevel`) A Filter Node whose filter accepts the item, highest priority first, then the nearest to the Input Node.
2. The nearest container that already holds the same item.
3. (level `groupsLevel`) The nearest container that holds an item of the same group in `groups`, so birch logs join oak logs.
4. (level `filterLevel`) An overflow Filter Node whose filter accepts the item, highest priority first, then the nearest.

The same item means the same item type. From level `preciseLevel`, enchanted books also need the same enchantments, at any level, and potions, splash and lingering potions, and tipped arrows need the same potion. The same rule decides which Filter Node entries an item matches; tag entries match by item type. Sorters move shulker boxes only from level `shulkerBoxLevel`, whole with their contents, and never put a shulker box into a shulker box.

The bottom row of an Input Node's GUI holds these controls:

- **Matching**: Same Item, Item Groups (level `groupsLevel`), or Enchantments and Potions (level `preciseLevel`); left-click for the next and right-click for the previous. Same Item turns off item groups, and Item Groups turns off enchantment and potion matching. A new Input Node uses the highest your level allows.
- **Destination Radius**: left-click grows it by 2 blocks and right-click shrinks it, from 2 up to your level's radius. A new Input Node uses your level's radius.
- **Fetch Items** (level `fetchLevel`): opens the fetch menu described below.

From level `filterLevel`, a Filter Node marks a served container for chosen items; below that level, Sorters leave containers under Filter Nodes alone. A Filter Node serves your Input Nodes on its channel; one with no channel serves all of them. A Filter Node switched off by redstone takes nothing, and one whose filter is empty takes nothing unless it is an overflow. Its label shows Full while its container has no empty slot. The bottom row of a Filter Node's GUI holds these controls:

- **Overflow**: click to switch. An overflow Filter Node takes the items no other place takes; its filter still applies, so an empty filter takes everything.
- **Restock** (level `restockLevel`): left-click raises the amount and right-click lowers it, through 1, 4, 8, 16, 32, 64, 128, 256, and 512. A Filter Node with a restock amount keeps that many of each item its whitelist lists and takes nothing else. Sorters stop putting an item in once it holds the amount. While it holds less, the Input Node hands out a restock job: a Sorter takes the missing items from the nearest other served container, including the Input Node's own, and brings them over. Restocking Filter Nodes never take an item from each other. A restock amount does nothing on an overflow or blacklist Filter Node.

From level `indexLevel`, Sorters keep an index of what the containers they serve hold and read a container again only after `indexRefreshSeconds` seconds, or at once after a player clicks in it or closes it, a hopper moves items in or out of it, or a Sorter works it. The server indexes at most `maxIndexedContainers` containers at once.

From level `fetchLevel`, **Fetch Items** in an Input Node's GUI lists every item stored in the containers the Input Node serves, including its own, with the amount available. The bottom row sets how many to request at a time: 1, 8, 16, 32, or 64. The selected amount is lime with an enchantment glint. The other amount buttons are white. Click an item to request that many, or what is available when that is less. One of your Sorters takes the items from the nearest container that holds them, as many as it can carry per trip, and brings them to you; what does not fit in your inventory drops at your feet. Logging off or changing worlds ends your request, and the Sorter puts the items away again. If you are farther than `baseWorkRadius` blocks from its home, plus its Tide rune's bonus, it also puts them away, and the request takes them up again on a later trip while it lasts. A new request replaces your previous one, and a request ends after `fetchTimeoutSeconds` seconds.

Each stack a Sorter puts away, restocks, or brings you pays `workXpPerStack` work XP, as described in Earning XP. Items it returns to the Input Node pay nothing.

| Level | Destination radius | Stacks per trip | Unlocks |
|---|---|---|---|
| 1 | 8 | 1 | Sorts into containers that already hold each item |
| 2 | 12 | 1 | Item groups |
| 3 | 16 | 2 | Filter Nodes and overflow Filter Nodes |
| 4 | 20 | 2 | Enchantment and potion matching, shulker boxes, restock amounts |
| 5 | 24 | 4 | Index and Fetch Items |

| Recipe | Pattern | Keys | Yield |
|---|---|---|---|
| Sorter Core | ` X ` / `YBY` / ` Z ` | X `COMPARATOR`, Y `QUARTZ`, Z `COPPER_CHEST`, B `golemancy:blank_core` | 1 |
| Input Node | ` X ` / ` B ` / `   ` | X `COPPER_CHEST`, B `golemancy:blank_node` | 1 |
| Filter Node | ` X ` / ` B ` / `   ` | X `ITEM_FRAME`, B `golemancy:blank_node` | 1 |

![Crafting grid for the Sorter Core. Top row: redstone comparator in the middle. Middle row: nether quartz, Blank Animus Core, nether quartz. Bottom row: copper chest in the middle](/adapt-assets/golemancy/recipes/golemancy-sorter-core.png =352x) ![Crafting grid for the Input Node. Top row: copper chest in the middle. Middle row: Blank Node in the middle](/adapt-assets/golemancy/recipes/golemancy-input-node.png =352x) ![Crafting grid for the Filter Node. Top row: item frame in the middle. Middle row: Blank Node in the middle](/adapt-assets/golemancy/recipes/golemancy-filter-node.png =352x)

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `destinationRadiusByLevel` | `[8, 12, 16, 20, 24]` | Blocks around an Input Node within which a Sorter puts items away, from level 1 upward. Each Input Node can narrow it in its GUI. Values outside 1 to 64 load as the nearest limit. |
| `stacksPerTripByLevel` | `[1, 1, 2, 2, 4]` | Stacks a Sorter takes from a container on each trip, from level 1 upward. Its carry limit still applies. Values outside 1 to 64 load as the nearest limit. |
| `groupsLevel` | `2` | Level at which Sorters also use containers that hold another item of the same group. |
| `groups` | `["logs=#minecraft:logs", "planks=#minecraft:planks", "ores=#minecraft:coal_ores,#minecraft:iron_ores,#minecraft:copper_ores,#minecraft:gold_ores,#minecraft:redstone_ores,#minecraft:lapis_ores,#minecraft:diamond_ores,#minecraft:emerald_ores,NETHER_QUARTZ_ORE,NETHER_GOLD_ORE,ANCIENT_DEBRIS", "stone=STONE,COBBLESTONE,DEEPSLATE,COBBLED_DEEPSLATE,GRANITE,DIORITE,ANDESITE,TUFF,CALCITE,BLACKSTONE,BASALT,SMOOTH_BASALT,NETHERRACK,END_STONE", "wool=#minecraft:wool", "food=APPLE,BREAD,CARROT,POTATO,BAKED_POTATO,BEETROOT,MELON_SLICE,SWEET_BERRIES,GLOW_BERRIES,COOKIE,PUMPKIN_PIE,GOLDEN_CARROT,BEEF,COOKED_BEEF,PORKCHOP,COOKED_PORKCHOP,CHICKEN,COOKED_CHICKEN,MUTTON,COOKED_MUTTON,RABBIT,COOKED_RABBIT,COD,COOKED_COD,SALMON,COOKED_SALMON,DRIED_KELP", "redstone=REDSTONE,REDSTONE_TORCH,REPEATER,COMPARATOR,LEVER,PISTON,STICKY_PISTON,OBSERVER,HOPPER,DROPPER,DISPENSER,REDSTONE_LAMP,TARGET,DAYLIGHT_DETECTOR,TRIPWIRE_HOOK,STONE_PRESSURE_PLATE,STONE_BUTTON", "saplings=#minecraft:saplings", "seeds=WHEAT_SEEDS,BEETROOT_SEEDS,MELON_SEEDS,PUMPKIN_SEEDS,TORCHFLOWER_SEEDS,PITCHER_POD"]` | Item groups, written as `name=members` with members separated by commas. A member is an item name or `#` item tag. An item in two groups counts for the first. Entries that name no item or tag are ignored with a warning. |
| `filterLevel` | `3` | Level at which Sorters use Filter Nodes, including overflow Filter Nodes, and the Filter Node recipe unlocks. |
| `preciseLevel` | `4` | Level at which Sorters tell enchanted books apart by their enchantments, and potions and tipped arrows by their potion. |
| `shulkerBoxLevel` | `4` | Level at which Sorters move shulker boxes, whole with their contents. |
| `restockLevel` | `4` | Level at which Filter Nodes can set a restock amount. |
| `indexLevel` | `5` | Level at which Sorters keep an index of what their containers hold. |
| `fetchLevel` | `5` | Level at which you can fetch items from an Input Node's GUI. |
| `indexRefreshSeconds` | `30` | Seconds an indexed container's contents are trusted before a Sorter reads the container again, from 1 to 3600. |
| `maxIndexedContainers` | `1024` | Most containers the server indexes at once, from 1 to 16384. The oldest entry is dropped when the index is full. |
| `fetchTimeoutSeconds` | `120` | Seconds a fetch request waits for a Sorter before it ends, from 10 to 3600. |
| `maxServedContainers` | `128` | Most containers one Input Node serves, nearest first, from 1 to 1024. Containers beyond the limit are left alone. |
| `workXpPerStack` | `0.3` | Golemancy work XP paid for each stack a Sorter puts away or brings you. Values below 0 load as 0. |
| `sorterCoreRecipe` | ` X ` / `YBY` / ` Z ` | Sorter Core recipe. |
| `inputNodeRecipe` | ` X ` / ` B ` / `   ` | Input Node recipe. |
| `filterNodeRecipe` | ` X ` / ` B ` / `   ` | Filter Node recipe, unlocked at level `filterLevel`. |

### Angler Core (`golem-angler-core`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Angler Core" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/angler_core.895b0d877dbd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Angler Core" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/angler_core.c264fedbbedc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Angler Core, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/angler_core-pack.1fc5ab551669-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Angler Core, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/angler_core-pack.13b79b002591-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Angler Core, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/angler_core-plain.ed260088421d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Angler Core, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/angler_core-plain.a950049e8fe0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 6, 6, 8, 10, 12 knowledge by level · requires Node Weaving level 1

Makes golems bound with an Angler Core fish the open water in front of a Fishing Node with a fishing rod from their home chest and deliver the catch, with more luck, a junk filter, faster catches in the rain, and double catches at higher levels, and unlocks the Angler Core and Fishing Node recipes at level 1.

Your Anglers catch fish only while you have Angler Core learned. Unlearning it prevents further catches, including a pending catch, without consuming rod durability. The golem keeps its installed core, rod, and cargo, and its Fishing Node stays in place. Relearning Angler Core lets the same setup resume.

Bind a golem with an Angler Core through Animus Binding. Copper and iron golems take the core by default; `allowedCoresCopper` and `allowedCoresIron` in the skill configuration decide which bodies can. A new Angler starts in Work mode, and its Golem GUI cycles Work, Follow, Stay, and Home. Anglers work only in Work mode and only at Fishing Nodes, so place a Fishing Node with Node Weaving on the side of a block, facing the water. Fishing Nodes go only on the side of a block; placing one on the top or bottom of a block is refused with an action-bar message and keeps the node. A Fishing Node's channel, priority, and redstone setting work like any other node's; its work area setting has no effect.

A Fishing Node fishes the water in front of its face: a patch 5 blocks wide that starts at the face and reaches 5 blocks out, centered on the node. The water is open, as it is for a fishing bobber, when four layers of that patch, from one block below the node to two blocks above it, hold nothing but water source blocks and air. The lowest layer must be all water, every layer above it must be all water or all air, and no water layer may sit above an air layer, so a node at the waterline or one block above it suits most ponds, rivers, and oceans. Seagrass, kelp, and bubble columns count as water and lily pads count as air; flowing water, waterlogged blocks, and every other block close the water. A node without open water hands out no jobs and shows Blocked, and changes to the water are noticed within 10 seconds.

Each Fishing Node seats one Angler for each of `maxAnglersPerChunk`, up to 5, on the blocks right in front of its face, and offers one free seat at a time. At most `maxAnglersPerChunk` Anglers fish at once in one chunk, counting every Fishing Node in that chunk; other Anglers wait until a seat frees up.

An Angler needs a fishing rod from its home chest, as described under [Tools](/adapt/34-skill-golemancy#tools). It takes the first rod in the chest before it walks to its seat; without a home chest or a rod in it, it stays idle, fishes nothing, and its Golem GUI shows Needs a Fishing Rod in Its Home Chest. An Angler walks to its seat and casts, then lands one catch every `catchIntervalSecondsByLevel` seconds and carries it. Each catch wears the rod by one durability point, a double catch counting once, and Unbreaking lowers the wear. Luck of the Sea on the rod adds its level to your level's `luckByLevel`, and each Lure level takes 5 seconds off the catch time, down to 1 second, before the rain multiplier. Each catch is rolled from the `fish`, `junk`, and `treasure` tables. The category is picked by `fishWeight`, `junkWeight`, and `treasureWeight`, each changed by its luck shift times your level's `luckByLevel`, the way Luck of the Sea shifts vanilla fishing toward treasure, and the item is picked by its weight in that table. Treasure enchanted books and treasure with durability, such as bows and fishing rods, come enchanted as if at an enchanting table with `treasureEnchantLevels` levels, treasure enchantments included. After each catch it carries, the Angler delivers it to a Deposit Node or its home chest like any other working golem and returns to its seat, or to another free seat. With nowhere to deliver, it keeps fishing until it is full. Catches it cannot carry fall to the ground beside it. Region protection must let you interact with the seat block; otherwise the Angler stops and the node shows Blocked. Swiftness runes and Copper Frame's Static Overdrive shorten the catch time, and an Entropy rune can double each catch. Each cast drops a red and white bobber onto the water with the fishing bobber's sound. The bobber floats until a bite dips it with a small splash just before the catch, and the Angler pulls it out as it lands the catch.

The bottom row of a Fishing Node's GUI shows whether the node found open water, and holds the junk filter toggle.

- **Junk filter** (level `junkFilterLevel`): set the node's junk toggle to Discard, and Anglers throw junk catches back instead of carrying them.
- **Rain** (level `rainLevel`): while rain falls on the water, the catch time is multiplied by `rainIntervalMultiplier`. Rain falls on the water during a storm when nothing above the water blocks the sky and the biome is neither cold enough for snow nor too dry for rain.
- **Double catch** (level `doubleCatchLevel`): each catch has a `doubleCatchChance` chance to bring up a second catch, rolled on its own.

Each catch pays `workXpPerCatch` work XP, as described in Earning XP, including junk the filter throws back and both catches of a double catch. Golem fishing drops no experience orbs and never pays Seaborne or any other skill.

| Level | Catch time | Luck | Unlocks |
|---|---|---|---|
| 1 | 60 s | 0 | Fishes the open water at a Fishing Node with a rod from the home chest and delivers each catch |
| 2 | 50 s | 0 | |
| 3 | 40 s | 1 | Junk filter toggle |
| 4 | 32 s | 1 | 25% shorter catch time in the rain |
| 5 | 25 s | 2 | 10% chance of a double catch |

| Recipe | Pattern | Keys | Yield |
|---|---|---|---|
| Angler Core | ` X ` / `YBY` / ` Z ` | X `FISHING_ROD`, Y `PRISMARINE_SHARD`, Z `DRIED_KELP`, B `golemancy:blank_core` | 1 |
| Fishing Node | ` X ` / ` B ` / `   ` | X `FISHING_ROD`, B `golemancy:blank_node` | 1 |

![Crafting grid for the Angler Core. Top row: fishing rod in the middle. Middle row: prismarine shard, Blank Animus Core, prismarine shard. Bottom row: dried kelp in the middle](/adapt-assets/golemancy/recipes/golemancy-angler-core.png =352x) ![Crafting grid for the Fishing Node. Top row: fishing rod in the middle. Middle row: Blank Node in the middle](/adapt-assets/golemancy/recipes/golemancy-fishing-node.png =352x)

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `catchIntervalSecondsByLevel` | `[50, 42, 34, 26, 20]` | Seconds an Angler waits for each catch, from level 1 upward. Each Lure level on its rod takes 5 seconds off, down to 1 second, before the rain multiplier. Values below 1 count as 1. |
| `luckByLevel` | `[0, 0, 1, 1, 2]` | Fishing luck of each catch, from level 1 upward. Luck of the Sea on the Angler's rod adds its level. Each point changes the category weights by their luck shifts. Values below 0 count as 0. |
| `junkFilterLevel` | `3` | Level at which Fishing Nodes can turn on the junk filter. |
| `rainLevel` | `4` | Level at which Anglers catch faster while rain falls on their water. |
| `rainIntervalMultiplier` | `0.75` | Multiplier on the catch time while rain falls on the water. 0.75 is 25% shorter. Values load between 0.05 and 1. |
| `doubleCatchLevel` | `5` | Level at which a catch can bring up a second catch. |
| `doubleCatchChance` | `0.1` | Chance, from 0 to 1, that a catch brings up a second catch. 0.1 is 10%. Values outside that range load as the nearest limit. |
| `maxAnglersPerChunk` | `2` | Most Anglers that fish at once in one chunk, counting every Fishing Node in it. Each Fishing Node seats up to 5 of them. Values below 1 load as 1. |
| `fishWeight` | `85` | Weight of the fish category at 0 luck. |
| `fishLuckShift` | `-1` | Change to the fish weight per point of luck. |
| `junkWeight` | `10` | Weight of the junk category at 0 luck. |
| `junkLuckShift` | `-2` | Change to the junk weight per point of luck. Weights never drop below 0. |
| `treasureWeight` | `5` | Weight of the treasure category at 0 luck. |
| `treasureLuckShift` | `2` | Change to the treasure weight per point of luck. |
| `fish` | `["COD:60", "SALMON:25", "TROPICAL_FISH:2", "PUFFERFISH:13"]` | Fish catches as `MATERIAL:weight`, or `MATERIAL:weight:min:max` for a stack of min to max items. Entries that are not an item or have no weight above 0 are ignored with a warning. |
| `junk` | `["LILY_PAD:17", "LEATHER_BOOTS:10", "LEATHER:10", "BONE:10", "STRING:5", "FISHING_ROD:2", "BOWL:10", "STICK:5", "INK_SAC:1:10:10", "TRIPWIRE_HOOK:10", "ROTTEN_FLESH:10"]` | Junk catches, in the same format as `fish`. |
| `treasure` | `["NAME_TAG:1", "SADDLE:1", "BOW:1", "FISHING_ROD:1", "ENCHANTED_BOOK:1", "NAUTILUS_SHELL:1"]` | Treasure catches, in the same format as `fish`. `ENCHANTED_BOOK` and items with durability, such as bows and fishing rods, are enchanted with `treasureEnchantLevels`. |
| `treasureEnchantLevels` | `30` | Enchantment levels for treasure enchanted books and durable treasure, as at an enchanting table, treasure enchantments included. Values load between 1 and 30. |
| `workXpPerCatch` | `6` | Golemancy work XP paid for each catch, including junk the filter throws back. Values below 0 load as 0. |
| `anglerCoreRecipe` | ` X ` / `YBY` / ` Z ` | Angler Core recipe. |
| `fishingNodeRecipe` | ` X ` / ` B ` / `   ` | Fishing Node recipe. |

### Runic Augments (`golem-runic-augments`)

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Runic Augments" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/runic_augments.d7ad2ce18d0c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Runic Augments, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/runic_augments-pack.f4750d1cb818-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Runic Augments, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/runic_augments-plain.9e729cbf7440-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

<div class="adapt-demo">
<video aria-label="First-person demonstration of Runic Augments" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golem-runic-augments.619294ae0cf4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Runic Augments" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golem-runic-augments-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 11, 11, 14, 17, 20 knowledge by level · requires Animus Binding level 2

Lets you infuse runes at the Animus Plinth and slot them into your bound golems for speed, carrying, fire, reach, channels, yield, and armor. Level 1 unlocks loading and using the Animus Plinth, tier 1 rune infusions, and the Blank Rune recipe. The level screen lists the levels it costs to infuse each tier your level unlocks, as a range when the aspects of a tier cost different amounts.

Each bound golem has rune slots: `frostSlots` for a frost golem, `copperSlots` for a copper golem, `ironSlots` for an iron golem, or `boneSlots` for a bone golem, plus your level's `extraSlotsByLevel`. With the defaults, frost golems have 1, 2, and 3 slots at levels 1, 2, and 4, copper and bone golems 2, 3, and 4, and iron golems 3, 4, and 5. A masterwork golem has Masterwork's `extraRuneSlots` more. The Golem GUI shows the slots in its bottom row; a locked slot names the Runic Augments level that opens it.

- **Slotting a rune:** with the Golem GUI open, pick up a rune from your inventory and click an empty slot, or shift-click the rune in your inventory. One rune from the stack moves into the golem.
- **Taking a rune back:** click or shift-click a slotted rune. It goes into your inventory, or drops at your feet when your inventory is full.
- A golem can hold several runes of one aspect, in the same or different tiers. The strongest counts in full and each further one counts `stackFalloff` times the one before it: 100%, 50%, 25% with the default 0.5. Speed, melee damage, carrying, reach, armor, armor toughness, extra channels, and Ember and Weakness seconds add up. Work-delay and retry cuts and Entropy's doubling chance combine so they stay below 100%. Weakness strength comes from the strongest rune, and fire, lava, and water protection hold while any of the runes grants them. Knockback resistance and water movement stop at 1.
- A body cannot take the runes `runeBodyBlocks` lists for it; by default, frost golems cannot take Ember runes.
- Your golems use runes up to your level's `maxTierByLevel` tier. A higher-tier rune can still be slotted, but it stays inert, and the Golem GUI shows why in red. Runes in slots your level does not open, and runes a body cannot use, are inert the same way.
- Rune effects follow your level: when you learn or unlearn levels, your awake golems update shortly and sleeping golems update when they wake.
- Runes stay in the golem through chunk unloads and restarts. Releasing a golem drops its runes, and when a bound golem dies each rune drops at the `deathDropRuneChance` set in the skill configuration, unless the golem leaves a Shattered Core through Golem Mending, which keeps its runes.

| Level | Extra rune slots | Highest usable tier | Unlocks |
|---|---|---|---|
| 1 | +0 | 1 | Animus Plinth, tier 1 infusions, Blank Rune recipe |
| 2 | +1 | 1 | One extra rune slot |
| 3 | +1 | 2 | Tier 2 infusions |
| 4 | +2 | 2 | Second extra rune slot |
| 5 | +2 | 3 | Tier 3 infusions |

#### Runes

Rune item tooltips show configured effects. Installed rune tooltips show active effects with Masterwork strength, or the reason the rune is inactive. When a golem holds more than one rune of an aspect, each of those runes shows its strength and the aspect's total, and every installed rune shows what one more rune of its tier would add.

Each rune has an aspect, which determines its effect, and a tier from I to III, which determines its strength. The values below are for one rune, use the default configuration and apply to bound golems. [Masterwork](/adapt/34-skill-golemancy#golem-masterwork-golem-masterwork) can strengthen these effects.

| Rune | Tier 1 | Tier 2 | Tier 3 |
|---|---|---|---|
| [Swiftness](/adapt/34-skill-golemancy#swiftness-rune) | +10% movement speed, 10% less time between work actions | +20% speed, 20% less time | +30% speed, 30% less time |
| [Might](/adapt/34-skill-golemancy#might-rune) | +50% carry capacity, +2 melee attack damage | +100% capacity, +4 melee damage | +150% capacity, +6 melee damage |
| [Ember](/adapt/34-skill-golemancy#ember-rune) | Hits set the target on fire for 2 s | Fire for 4 s, immune to fire | Fire for 6 s, immune to fire and lava |
| [Tide](/adapt/34-skill-golemancy#tide-rune) | +4 blocks of work radius and mob detection range | +8 blocks, breathes underwater | +12 blocks, breathes underwater, moves through water as fast as on land |
| [Order](/adapt/34-skill-golemancy#order-rune) | 2 channels total | 3 channels total, 50% shorter retry wait | 4 channels total, 75% shorter retry wait |
| [Entropy](/adapt/34-skill-golemancy#entropy-rune) | 5% chance to double each eligible work drop | 10% chance, hits apply Weakness I for 3 s | 15% chance, hits apply Weakness II for 3 s |
| [Bulwark](/adapt/34-skill-golemancy#bulwark-rune) | +4 armor | +8 armor, +2 armor toughness | +12 armor, +4 armor toughness, +0.5 knockback resistance |

##### Swiftness rune

Swiftness makes the golem move faster and shortens its work delays, including waits at containers. With only Swiftness III, a two-second work delay becomes 1.4 seconds. The movement bonus also applies to fighting golems.

##### Might rune

Might increases the number of items a working golem can carry and adds melee attack damage. For a golem that carries 16 items, Might I, II, and III give capacities of 24, 32, and 40 items. This example assumes no other capacity bonuses. Bone golems use the melee damage bonus but carry no items.

##### Ember rune

Ember sets living targets on fire when the golem hits them, including hits from its projectiles. Higher tiers also protect the golem itself. Tier II covers fire, burning, magma blocks, and campfires. Tier III adds lava immunity. Frost golems cannot use Ember under the default body restrictions.

##### Tide rune

Tide extends the golem's reach from home when it selects jobs, Deposit Nodes, Collection Nodes, and Guard Nodes. It also expands a Gatherer's pickup radius when it works without a Collection Node. The selected area of each node stays the same.

Companions and Guardians gain more range to notice and engage mobs, limited by `leashRadius`. Tiers II and III prevent drowning and protect frost golems from water damage. Tier III also improves movement through water.

##### Order rune

Order lets one golem use several dye channels at once. Click the channel button in the Golem GUI to open the channel picker. Click a dye to select it, or click a selected dye to remove it. The golem can take jobs from and deliver to nodes on any selected channel.

Tiers II and III also shorten the wait before retrying a job the golem abandoned. The usual 10-second wait becomes 5 seconds with Order II or 2.5 seconds with Order III. If the golem loses channel capacity, it keeps the first selected channels in dye order, starting with white.

##### Entropy rune

Entropy gives Harvester, Lumber, Breaker, and Angler output a chance to double. Each eligible dropped stack gets its own roll. A successful roll adds another stack of the same items. Enchanted items, such as enchanted books, bows, and rods from Angler treasure, never double. Items collected from the ground and combat loot receive no bonus.

Breaker bonuses exclude player-placed blocks and drops that reproduce the broken block, including Silk Touch output. Harvester bonuses exclude player-placed columns, gourds, and torchflowers. At tiers II and III, melee and projectile hits also apply Weakness, which reduces the target's melee damage.

##### Bulwark rune

Bulwark increases the golem's armor, helping it absorb damage that armor protects against. Higher tiers add armor toughness for stronger hits, and tier III adds knockback resistance. These bonuses protect the golem itself. The separate Guardian Core ability, Bulwark Presence, protects its owner.

##### Rune effects by body

Copper golems use movement, work, carrying, channel, and defensive bonuses. They never attack, so melee damage and effects applied on hit have no use for them.

Bone golems can use every aspect. They receive movement, combat, defensive, and channel bonuses, but their lack of work and cargo makes work speed, carrying, and bonus yield irrelevant. Their arrows can apply Ember's fire and Entropy's Weakness.

Unbound Skeletal Servants use the separate [Bone Lattice rules](/adapt/34-skill-golemancy#bone-frame-golem-bone-frame). Its default aspects are Swiftness, Might, Ember, and Bulwark.

#### Blank Rune recipe

| Recipe | Pattern | Keys | Yield |
|---|---|---|---|
| Blank Rune | ` A ` / `ASA` / ` A ` | A `AMETHYST_SHARD`, S `SMOOTH_STONE` | 2 |

![Crafting grid for the Blank Rune. Top row: amethyst shard in the middle. Middle row: amethyst shard, smooth stone, amethyst shard. Bottom row: amethyst shard in the middle; makes 2](/adapt-assets/golemancy/recipes/golemancy-blank-rune.png =352x)

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `extraSlotsByLevel` | `[0, 1, 1, 2, 2]` | Extra rune slots every bound golem you own gets on top of its body's slots, from level 1 upward. |
| `maxTierByLevel` | `[1, 1, 2, 2, 4]` | Highest rune tier your bound golems can use, from level 1 upward. Slotted runes above it stay in place but do nothing. |
| `frostSlots` | `1` | Rune slots a bound frost golem has before Runic Augments adds extra slots, from 0 to 9. |
| `boneSlots` | `2` | Rune slots a bound bone golem has before Runic Augments adds extra slots, from 0 to 9. |
| `copperSlots` | `2` | Rune slots a bound copper golem has before Runic Augments adds extra slots, from 0 to 9. |
| `ironSlots` | `3` | Rune slots a bound iron golem has before Runic Augments adds extra slots, from 0 to 9. |
| `stackFalloff` | `0.5` | How much each further rune of an aspect counts, from 0 to 1. A golem's strongest rune of an aspect counts in full; 0.5 makes the next count 50%, then 25%, and so on. 0 makes extra runes of an aspect do nothing. |
| `runeBodyBlocks` | `["ember:frost"]` | Runes a golem body cannot use, as `aspect:body` entries. Listed runes cannot be slotted into that body, and any already slotted do nothing. Unknown entries are ignored with a console warning. |
| `blankRuneRecipe` | ` A ` / `ASA` / ` A `, yields 2 | Blank Rune recipe. |
| `swiftnessSpeedByTier` | `[0.1, 0.2, 0.3]` | Fraction added to a golem's movement speed by a Swiftness rune of tier 1, 2, and 3. 0.1 is 10% faster. |
| `swiftnessWorkIntervalByTier` | `[0.1, 0.2, 0.3]` | Fraction cut from the time between a golem's work actions by a Swiftness rune of tier 1, 2, and 3. The time never drops below 5% of normal. |
| `mightCarryByTier` | `[0.5, 1.0, 1.5]` | Fraction added to a golem's carry capacity by a Might rune of tier 1, 2, and 3. 0.5 is 50% more. |
| `mightAttackByTier` | `[2.0, 4.0, 6.0]` | Attack damage added to a golem by a Might rune of tier 1, 2, and 3. |
| `emberIgniteSecondsByTier` | `[2, 4, 6]` | Seconds an Ember rune of tier 1, 2, and 3 sets whatever its golem hits on fire. |
| `emberFireImmuneByTier` | `[false, true, true]` | Whether an Ember rune of tier 1, 2, and 3 makes its golem immune to fire damage. |
| `emberLavaImmuneByTier` | `[false, false, true]` | Whether an Ember rune of tier 1, 2, and 3 makes its golem immune to lava damage. |
| `tideRadiusByTier` | `[4.0, 8.0, 12.0]` | Blocks a Tide rune of tier 1, 2, and 3 adds to its golem's work radius, to a Gatherer's pickup radius, to the range in which a Companion or Guardian golem attacks mobs, up to `leashRadius`, and to how far it notices mobs. |
| `tideWaterBreathingByTier` | `[false, true, true]` | Whether a Tide rune of tier 1, 2, and 3 lets its golem breathe underwater. |
| `tideSwimSpeedByTier` | `[0.0, 0.0, 1.0]` | Water movement efficiency a Tide rune of tier 1, 2, and 3 adds to its golem. 1.0 moves through water as fast as on land. |
| `orderChannelsByTier` | `[1, 2, 3]` | Extra channels an Order rune of tier 1, 2, and 3 gives its golem on top of its one channel. |
| `orderReclaimDelayByTier` | `[0.0, 0.5, 0.75]` | Fraction cut from the 10 seconds an Order golem skips a job it gave up on, by rune tier 1, 2, and 3. 0.5 is half as long. |
| `entropyBonusYieldByTier` | `[0.05, 0.1, 0.15]` | Chance for each drop of Harvester, Lumber, Breaker, or Angler work to be doubled by an Entropy rune of tier 1, 2, and 3. 0.05 is 5%. |
| `entropyWeaknessLevelByTier` | `[0, 1, 2]` | Weakness level an Entropy rune of tier 1, 2, and 3 puts on whatever its golem hits. 0 applies none. |
| `entropyWeaknessSecondsByTier` | `[0, 3, 3]` | Seconds the Weakness from an Entropy rune of tier 1, 2, and 3 lasts. |
| `bulwarkArmorByTier` | `[4.0, 8.0, 12.0]` | Armor added to a golem by a Bulwark rune of tier 1, 2, and 3. |
| `bulwarkToughnessByTier` | `[0.0, 2.0, 4.0]` | Armor toughness added to a golem by a Bulwark rune of tier 1, 2, and 3. |
| `bulwarkKnockbackResistanceByTier` | `[0.0, 0.0, 0.5]` | Knockback resistance added to a golem by a Bulwark rune of tier 1, 2, and 3. 1.0 means no knockback. |

### Overseer (`golem-overseer`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Overseer" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/overseer.492b65d58681-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Overseer" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/overseer.7877522a808d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Overseer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/overseer-pack.426d26cd75cf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Overseer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/overseer-pack.58a1261b8868-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Overseer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/overseer-plain.eae54af6b909-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Overseer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/overseer-plain.fc882224550f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4, 4, 5, 6, 7 knowledge by level · requires Animus Binding level 1

Lets you signal your bound golems with the Artificer's Crook to follow you, hold, go home, or work, and as it grows, to attack what you look at, answer only on one channel, rally to you, and guard you in formation.

Hold the Crook in your main hand:

| Input | Result |
|---|---|
| Sneak + left-click the air | Picks the next signal: Follow, Hold, Home, and Work, then Sic from level `sicLevel`. The action bar shows the signal. |
| Left-click the air | Sends the current signal. |

Left-clicking a node, a golem, or any other entity never sends a signal. Your signal starts at Follow and goes back to Follow when you log out.

A signal reaches your awake golems within your level's `radiusByLevel` blocks of you in the same world. Each signal plays a chime only you hear, puts a ring of particles around every golem that answers, and starts a `signalCooldownMillis` cooldown before you can send the next one.

- **Follow, Hold, Home, and Work** set the golem's mode, the same modes its Golem GUI cycles: Follow walks after you, Hold makes it stay where it stands, Home sends it home, and Work puts it back to work. A golem that does not have the mode ignores the signal; Companion golems have no Work mode unless they are masterworks with a second role core.
- **Sic** (level `sicLevel`): look at a creature within `sicRange` blocks and send Sic. Your Companion and Guardian golems in range attack it for `sicHoldSeconds` seconds, or until it dies or leaves their world, and then choose their own targets again. A Follow, Hold, Home, or Work signal ends the attack sooner, and a golem that goes past `leashRadius` from you, its Stay spot, or its home drops the attack and comes back. Frost golems never chase: they take a Sic target only when it is within the Guardian Core `sentryRange` blocks of them, and otherwise ignore the signal. The target glows red for you alone for `sicGlowSeconds` seconds. Your look passes through armor stands, your pets, bound golems, and other Adapt minions, and Sic never targets any of them. Sic targets players only where region protection allows PvP, and other creatures only where region protection allows you to attack them. When nothing valid is in sight, the action bar says so and nothing is sent. A golem with Combat turned off in its Golem GUI ignores Sic and keeps working; the action bar tells you once how many golems ignored it. A Guardian never has combat off, so it always answers.
- **Crook channel** (level `channelFilterLevel`): sneak and right-click the air with the Crook to open your golem roster, click Crook Channel at the bottom, and pick a dye. The Crook in your main hand keeps that channel, and its signals then reach only golems that have it, including the extra channels of an Order rune. Pick All Golems to clear it. Below level `channelFilterLevel`, the Crook signals every golem.
- **Rally** (level `rallyLevel`): a Follow signal also teleports your awake golems in the same world that are beyond the signal radius to you and puts them in Follow mode. The Crook channel still applies. Rally works only while you stand on the ground; a Follow signal sent in the air reaches only golems within the signal radius and leaves Rally ready. After a Rally, it cools down for `rallyCooldownSeconds` seconds, and Follow signals during the cooldown reach only golems within the signal radius.
- **Formation** (level `formationLevel`): your awake golems in Follow mode stand evenly spaced on a ring `formationRingRadius` blocks around you, and each keeps its place while the same golems follow you. You gain `formationArmorPerGolem` armor for each of them within `formationArmorRange` blocks of you, up to `formationArmorMax`. The armor updates every second and goes away when you log out, die, change worlds, or drop below level `formationLevel`.

| Level | Signal radius | Unlocks |
|---|---|---|
| 1 | 16 blocks | Follow, Hold, Home, and Work signals |
| 2 | 24 blocks | Sic: your Companion and Guardian golems attack the creature you look at for 20 s |
| 3 | 32 blocks | Crook channel: signals reach only golems on the Crook's channel |
| 4 | 48 blocks | Rally: Follow teleports golems beyond the radius to you, once per 60 s |
| 5 | 64 blocks | Formation: following golems ring you, +1 armor for each within 8 blocks, up to +6 |

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `radiusByLevel` | `[16, 24, 32, 48, 64]` | Blocks from you within which your golems hear a signal, from level 1 upward. Each value is clamped to 1-128. |
| `signalCooldownMillis` | `1000` | Milliseconds after you send a signal before you can send another. |
| `sicLevel` | `2` | Level at which Sic joins the signal cycle. |
| `sicRange` | `24.0` | Blocks within which you must look at a creature to send Sic, from 1 to 64. Blocks in the way stop your look. Values outside that range load as the nearest limit. |
| `sicGlowSeconds` | `5` | Seconds the Sic target glows for you alone. 0 turns the glow off. |
| `sicHoldSeconds` | `20` | Seconds your golems attack a Sic target before they choose their own targets again, at least 1. |
| `channelFilterLevel` | `3` | Level at which the Crook channel limits your signals to golems on that channel. |
| `rallyLevel` | `4` | Level at which a Follow signal also teleports your golems beyond the signal radius to you. |
| `rallyCooldownSeconds` | `60` | Seconds after a Rally before a Follow signal can rally golems again. |
| `formationLevel` | `5` | Level at which your following golems ring you and give you armor. |
| `formationRingRadius` | `2.5` | Blocks from you at which following golems stand in the ring, from 1 to 8. |
| `formationArmorPerGolem` | `1.0` | Armor you gain for each following golem within `formationArmorRange` blocks of you. |
| `formationArmorMax` | `6.0` | Most armor the formation gives you, from 0 to 30. |
| `formationArmorRange` | `8.0` | Blocks from you within which a following golem counts toward your formation armor. |

### Golem Mending (`golem-mending`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/mending.2dbec08f315d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/mending.210da1a6f937-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Golem Mending, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/mending-pack.eb2ea9f89a48-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Golem Mending, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/mending-plain.e02c39487953-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4, 4, 5, 6, 7 knowledge by level · requires Animus Binding level 1

Heals your golems with copper ingots, snow blocks, and bone meal, lets them regenerate near you and at home, and rebuilds a fallen golem from the Shattered Core it leaves behind.

Right-click one of your bound golems or servants with its healing item to heal it:

| Item | Heals | Base health |
|---|---|---|
| Copper ingot | Your bound copper golems | `copperIngotHeal` |
| Snow block | Your bound frost golems | `snowBlockHeal` |
| Bone meal | Your TragOul skeletal servants and bone golems | `boneMealHeal` |

Each heal restores its base health plus your level's `healBonusByLevel` fraction of it, never above the maximum health, and uses up one item unless you are in creative mode. A golem or servant at full health refuses the item, and an action-bar message says so. Copper ingot and snow block heals on golems count toward repair XP as described in Earning XP; bone meal heals do not. While you are online, an iron ingot repair of one of your bound iron golems, by anyone, also heals your level's `healBonusByLevel` fraction of the vanilla 25 health, on top of the vanilla repair and any Iron Frame bonus.

- **Regeneration near you** (level `ownerRegenLevel`): your awake golems heal `ownerRegenAmount` health every `regenIntervalSeconds` seconds while they are within `ownerRegenRadius` blocks of you in the same world.
- **Regeneration at home** (level `homeRegenLevel`): a golem with no job and no target heals `homeRegenAmount` health every `regenIntervalSeconds` seconds while it is within `homeRegenRadius` blocks of its home. When both regenerations apply, the golem heals the larger amount, not both. Sleeping golems never regenerate.
- **Shattered Core** (level `shatterLevel`): when one of your bound golems dies while you are online, it still drops the items it carries, its tool, and its essence as experience, but instead of dropping cores and runes at the skill's `deathDropCoreChance` and `deathDropRuneChance`, it leaves a Shattered Core where it died, and an action-bar message tells you. The Shattered Core keeps the golem's cores, runes, Masterwork Heart, channels, mode, home, home chest, name, and record of kills, damage, jobs, and items moved. Only you can pick it up; hoppers and other mobs cannot take it. It never despawns, and damage such as fire, lava, cactus, and explosions cannot destroy it. When a golem dies below the bottom of the world, its Shattered Core appears at the lowest block height, where it can still fall into the void and be lost. The golem stays in your roster as shattered and still counts toward your golem cap. A golem that dies before you reach `shatterLevel`, and every bone golem, drops its cores and runes as usual. A golem that dies while you are offline drops none of its cores, runes, Masterwork Heart, carried items, tool, or essence, only the loot the mob drops on its own, and its roster entry shows as Missing once the chunk it died in loads while you are online; release it from your roster.
- **Reborn** (level `rebornLevel`): a rebuilt copper golem keeps the oxidation stage and wax it had when it died, and every rebuilt golem gets Resistance with amplifier `rebornResistanceAmplifier`, Resistance II by default, for `rebornResistanceSeconds` seconds.

To rebuild a shattered golem, hold its Shattered Core in your main hand, sneak, and right-click a freshly built golem of the same body within 3 blocks. The golem is bound to you at once with everything the Shattered Core kept, at full health, and the Shattered Core is used up. A rebuilt golem that has to sleep because the server is at its limit of awake golems wakes at full health. A rebuild has no ritual, costs no tithe, pays no bind XP, and earns no first-bind challenge. It needs all of the following:

- The Shattered Core is yours.
- The golem is still shattered in your roster, and this is the Shattered Core it left behind.
- You have Golem Mending level `shatterLevel`.
- The golem is not bound already. A player built it; iron golems that no player built rebuild only when `allowBindingVillageGolems` is on. For `builderExclusiveSeconds` after a golem is built, only the player who built it can use it.
- You can bind that body: copper golems need Copper Frame and iron golems Iron Frame. The skill's `allowedCoresFrost`, `allowedCoresCopper`, or `allowedCoresIron` list allows every core the golem had.
- Region protection lets you interact with the golem and build where it stands.
- The chunk holds fewer than `maxBoundGolemsPerChunk` bound golems. Your golem cap is not checked again, because the shattered golem already counts toward it.

Shift-right-click a shattered golem in the Roster GUI to release it for good. Its Shattered Core then crumbles the next time you use it. A Shattered Core also crumbles when its golem is not shattered, for example because it was already rebuilt, and when it is not the exact Shattered Core the golem left behind.

| Level | Heal bonus | Unlocks |
|---|---|---|
| 1 | +20% | Copper ingots, snow blocks, and bone meal heal your golems and servants |
| 2 | +40% | Regeneration: 0.5 health every 5 s within 16 blocks of you |
| 3 | +60% | Regeneration: 1 health every 5 s while idle within 4 blocks of home |
| 4 | +80% | Shattered Core on death, rebuilt on a freshly built body |
| 5 | +100% | Reborn golems keep their copper state and get 10 s of Resistance II |

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `healBonusByLevel` | `[0.2, 0.4, 0.6, 0.8, 1.0]` | Fraction added to every heal you give your golems and servants with items, from level 1 upward. 0.2 heals 20% more. An iron ingot repair of a bound iron golem gains this fraction of the vanilla 25. |
| `copperIngotHeal` | `4.0` | Health a copper ingot restores to your bound copper golem before the level bonus. Values below 0 load as 0. |
| `snowBlockHeal` | `2.0` | Health a snow block restores to your bound frost golem before the level bonus. Values below 0 load as 0. |
| `boneMealHeal` | `2.0` | Health bone meal restores to your TragOul skeletal servant or bone golem before the level bonus. Values below 0 load as 0. |
| `ownerRegenLevel` | `2` | Level at which your awake golems regenerate while you are near them. |
| `ownerRegenAmount` | `0.5` | Health your golems regenerate every `regenIntervalSeconds` while they are within `ownerRegenRadius` blocks of you. Values below 0 load as 0. |
| `ownerRegenRadius` | `16.0` | Blocks from you, in the same world, within which your golems regenerate. Values below 0 load as 0. |
| `homeRegenLevel` | `3` | Level at which your idle golems regenerate at home. |
| `homeRegenAmount` | `1.0` | Health your golems regenerate every `regenIntervalSeconds` while they are idle, with no job and no target, within `homeRegenRadius` blocks of their home. When both regenerations apply, only the larger one heals. Values below 0 load as 0. |
| `homeRegenRadius` | `4.0` | Blocks from its home within which an idle golem regenerates. Values below 0 load as 0. |
| `regenIntervalSeconds` | `5` | Seconds between regeneration heals. Values below 1 load as 1. |
| `shatterLevel` | `4` | Level at which your bound golems leave a Shattered Core when they die while you are online. |
| `rebornLevel` | `5` | Level at which a golem rebuilt from its Shattered Core keeps its copper oxidation stage and wax and gains Resistance. |
| `rebornResistanceSeconds` | `10` | Seconds of Resistance a reborn golem gains. Values below 0 load as 0, which gives none. |
| `rebornResistanceAmplifier` | `1` | Amplifier of the Resistance a reborn golem gains. 0 is Resistance I and 1 is Resistance II. Values load between 0 and 255. |
| `masterworkFieldRepairRadius` | `16` | Blocks from you within which a golem gets Field Repair while you have the Command group, from 0 to 64. |
| `masterworkFieldRepairThreshold` | `0.30` | Share of its maximum health a golem must drop below for Field Repair, from 0 to 1. 0.3 is 30%. |
| `masterworkFieldRepairFraction` | `0.40` | Share of its maximum health Field Repair heals at once, from 0 to 1, paid with the repair items you carry at their usual heal per item. 0.4 is 40%. |
| `masterworkFieldRepairCooldownSeconds` | `30` | Seconds before the same golem can get Field Repair again. Values below 1 load as 1. |

### Stasis (`golem-stasis`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stasis" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/stasis.ac9b5cd2c5db-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stasis" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/stasis.6f3f9bdeb92e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stasis, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/stasis-pack.ccfe883e702e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stasis, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/stasis-pack.18be94e2f8af-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stasis, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/stasis-plain.ace826df0e0a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stasis, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/stasis-plain.468cc26e572c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

3 levels · 6, 6, 8 knowledge by level · requires Animus Binding level 2

Packs one of your bound golems into a Dormant Golem block that you carry and place to wake the golem again, with its loadout, cargo, and health.

Hold the Artificer's Crook in your main hand, sneak, and right-click one of your bound golems to pack it. Without Stasis, the same click opens the Golem GUI. With Stasis, the Golem GUI also shows a Pack button next to Release, which packs the golem the same way. At level 1, packing is a `channelSecondsByLevel` channel while particles spiral into the golem, and the golem holds still. Moving more than `channelAbortDistance` blocks from the golem breaks the channel. Switching away from the Crook or damage to the golem also breaks it. An action-bar message tells you. From level 2, there is no channel. Packing waits for the saved golem state before removing its body. You pack one golem at a time, and only while you are online.

The packed golem leaves the world without drops and becomes a Dormant Golem in your inventory. If delivery is interrupted, Adapt retries that same packed identity when you are available, including after a restart. Only one copy of that identity can awaken the golem. Frost, bone, and iron golems become snow, bone, and iron blocks respectively. A copper golem becomes a copper block with its oxidation stage and wax. The item lists the golem's cores, runes, and health. It keeps the golem's cores, runes, Masterwork Heart, channels, mode, home, home chest, and name. Its statistics, carried items, held tool, equipped items and their durability, essence, health, oxidation, and wax also remain intact. When your inventory is full, the Dormant Golem drops at your feet. Only you can pick it up. Hoppers and other mobs cannot take it. It never despawns, and damage cannot destroy it. The golem stays in your roster as packed and still counts toward your golem cap.

To awaken the golem, place its Dormant Golem like a block. No block appears: a closed statue stands at that spot, rattles and bursts into plates, leaving the golem at its bound size facing you, and the Dormant Golem is used up. It wakes with everything the Dormant Golem kept. An awakened iron golem keeps whether a player built it. Awakening pays no build or bind XP. An awakening needs all of the following; otherwise an action-bar message names the reason and you keep the Dormant Golem:

- The Dormant Golem is yours, and you have Stasis.
- The golem is still packed in your roster, and this is the Dormant Golem it was packed into.
- You can bind that body: copper golems need Copper Frame and iron golems Iron Frame. The skill's `allowedCoresFrost`, `allowedCoresCopper`, or `allowedCoresIron` list allows every core the golem has.
- The block where you place it is open: nothing solid fills it, it holds no lava or fire, and for a frost golem it holds no water.
- The chunk holds fewer than `maxBoundGolemsPerChunk` bound golems, and the server has fewer than `serverMaxActiveGolems` awake golems.
- Golemancy is enabled in that world, and the server and region protection let you place blocks there.

**Packed healing** (level `packedHealLevel`): when you awaken a golem, it heals `packedHealAmount` health for every full `packedHealIntervalSeconds` seconds it spent packed, never above its maximum health. Your level when you place the Dormant Golem decides the healing; below `packedHealLevel`, the golem wakes with the health it had when it was packed.

**Pocket Roster** (level `recallLevel`): sneak and right-click the air with the Crook to open your Roster GUI, then right-click one of your active golems that is loaded in your world. It packs at once from any distance, without a channel, and its Dormant Golem goes into your inventory. After a recall, Pocket Roster cools down for `recallCooldownSeconds` seconds; a recall that fails does not start the cooldown.

Shift-right-click a packed golem in the Roster GUI to release it for good. Its Dormant Golem then crumbles the next time you place it. A Dormant Golem also crumbles when its golem is not packed, for example because it already awakened, and when it is not the exact Dormant Golem the golem was packed into.

| Level | Packing | Unlocks |
|---|---|---|
| 1 | 2 s channel | Pack your golems into Dormant Golems and place them to awaken |
| 2 | Instant | Packed golems heal 1 health for every 10 s spent packed |
| 3 | Instant | Pocket Roster: recall loaded golems in your world from the Roster GUI, once per 60 s |

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `channelSecondsByLevel` | `[2.0, 0.0, 0.0]` | Seconds you channel to pack a golem, from level 1 upward. 0 packs at once. Values load between 0 and 30. |
| `channelAbortDistance` | `4.0` | Blocks you and the golem can be apart before a packing channel breaks. Values below 0 load as 0. |
| `packedHealLevel` | `2` | Level at which packed golems heal for the time they spend packed. |
| `packedHealAmount` | `1.0` | Health a packed golem heals for each `packedHealIntervalSeconds` it spent packed, added when it awakens and never above its maximum health. Values below 0 load as 0. |
| `packedHealIntervalSeconds` | `10` | Seconds a golem must stay packed for each `packedHealAmount` of healing. Values below 1 load as 1. |
| `recallLevel` | `3` | Level at which Pocket Roster lets you recall a loaded golem in your world from the Roster GUI. |
| `recallCooldownSeconds` | `60` | Seconds after a Pocket Roster recall before you can recall another golem. Values load clamped to 0 through 60. |

### Golem Masterwork (`golem-masterwork`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Masterwork" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/masterwork.f818ef01bd1f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Golem Masterwork, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/masterwork-pack.7de0dd620b84-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Golem Masterwork, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/masterwork-plain.61fbf058cffb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

<div class="adapt-demo">
<video aria-label="First-person demonstration of Masterwork" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golem-masterwork.1e9049da0cde-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Masterwork" src="https://media.volmitsoftware.com/adapt-assets/demos/golemancy/golem-masterwork-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

3 levels · 11, 11, 14 knowledge by level · requires Runic Augments level 3 and Animus Binding level 5

Turns one of your golems into a masterwork with a Masterwork Heart infused at the Animus Plinth. A masterwork has an extra rune slot, more health, a gold frame on its label, and a gold aura, and at higher levels a second core and stronger runes. Level 1 unlocks the Masterwork Heart infusion, and the level screen lists the levels it costs.

To designate a masterwork, open the golem's Golem GUI, pick up a Masterwork Heart, and click the Masterwork slot in the third row, beside the cores. One Heart from the stack goes into the golem. The slot shows how many masterworks you have and how many your level allows. A designation needs all of the following:

- You have Masterwork level 1.
- You have fewer masterworks than your level's `maxMasterworksByLevel`. Every masterwork in your roster counts: golems in unloaded chunks, packed golems, and shattered golems too.

A masterwork golem gains:

- `extraRuneSlots` more open rune slots on top of its body's slots and your Runic Augments slots. With the defaults, a masterwork iron golem at Runic Augments level 3 has 5 open slots.
- `healthBonusFraction` more maximum health, 25% by default. The bonus multiplies the golem's whole maximum health, frame bonuses included, and the golem heals by any gain above the highest maximum health it has had. On a bone golem it raises the skeleton's maximum health and leaves the maximum health cost the golem takes from you unchanged.
- A gold ✦ on each side of its name on the status label only you see. The label of a golem with two cores names both.
- A ring of gold sparkles every `auraIntervalTicks` ticks while it is awake.

Its size stays the same.

- **Second core** (level `dualCoreLevel`): the Golem GUI of a masterwork shows a second core slot in its third row, beside the core. Pick up a role core and click the slot to put it in. The second core must be a role core the golem does not hold yet, allowed for that body by the skill's `allowedCoresFrost`, `allowedCoresCopper`, or `allowedCoresIron`, and its Core adaptation must be learned; a Blank Animus Core never fits. A bone body allows only Blank and Guardian cores, so a bone golem bound with a Blank Animus Core can take a Guardian Core as its second core, and one bound with a Guardian Core has nothing to add. The golem then works the nodes and jobs of both cores. With a Guardian Core as either core, it picks its targets as a Guardian, and fighting comes before work. A Companion golem with a second role core can also be set to Work mode. Click the second core to take it back. Below level `dualCoreLevel`, a second core that is still slotted does nothing.
- **Runes one tier higher** (level `tierUpLevel`): a masterwork's runes act one tier higher. A tier 1 rune uses the tier 2 values, a tier 2 rune the tier 3 values, and a tier 3 rune the tier 3 values plus `tierThreeBoost`, 25% more by default. Whole-number values, such as burn seconds, channels, and Weakness levels, round to the nearest whole number. Fire immunity, lava immunity, and water breathing follow the rune's own tier, and a rune above your Runic Augments `maxTierByLevel` stays inert.

Click the Masterwork Heart in the Golem GUI to take the designation back. The Heart, the second core, and each rune beyond the slots the golem has without the masterwork bonus go into your inventory, or drop at your feet when your inventory is full. A Companion golem in Work mode that loses its second core goes back to Follow.

Releasing a masterwork drops its Heart along with its cores, runes, and carried items. A packed or shattered masterwork released from the Roster GUI loses its Heart with the rest of its Dormant Golem or Shattered Core. When a masterwork dies, its Heart drops at `heartDeathDropChance`, every time by default. A masterwork that leaves a Shattered Core through Golem Mending keeps its Heart, and the rebuilt golem is still a masterwork.

The extra slots, health, aura, second core, and stronger runes follow your Masterwork level.

| Level | Masterworks | Unlocks |
|---|---|---|
| 1 | 1 | Masterwork Heart infusion; a masterwork gains +1 rune slot, +25% maximum health, a gold label frame, and a gold aura |
| 2 | 1 | Second core slot |
| 3 | 2 | Runes act one tier higher; tier 3 runes gain 25% |

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `maxMasterworksByLevel` | `[1, 1, 2]` | Masterwork golems you can have at once, from level 1 upward. Masterworks that are unloaded, packed, or shattered count. |
| `healthBonusFraction` | `0.25` | Fraction added to a masterwork golem's maximum health. 0.25 is 25% more. Values below 0 load as 0. |
| `extraRuneSlots` | `1` | Rune slots a masterwork golem has on top of its body's slots and your Runic Augments slots, from 0 to 9. |
| `dualCoreLevel` | `2` | Level at which a masterwork golem takes a second core and works both roles. |
| `tierUpLevel` | `3` | Level at which a masterwork golem's runes act one tier higher. |
| `tierThreeBoost` | `0.25` | Fraction added to the values of a tier 3 rune in a masterwork golem once its runes act one tier higher, from 0 to 4. 0.25 is 25% more. Values outside that range load as the nearest limit. |
| `heartDeathDropChance` | `1.0` | Chance a masterwork golem drops its Masterwork Heart when it dies, from 0 to 1. A golem that leaves a Shattered Core keeps its Heart instead. |
| `auraIntervalTicks` | `40` | Ticks between the gold sparkles around your awake masterwork golems, at least 1. |
| `masterworkExtraMasterworks` | `1` | Masterwork golems you can have on top of `maxMasterworksByLevel` while you have Golemancy masterworked. Values below 0 load as 0. |

## Commands

| Command | Permission | Purpose |
|---|---|---|
| `/adapt golem roster` | None | Open your golem roster |
| `/adapt golem returns [id=<return-id>] [outcome=list\|delivered\|missing]` | Operator and `adapt.golemancy.admin` | Inspect node-item deliveries and confirm their outcome |
| `/adapt golem list [player]` | `adapt.golemancy.admin` | List a player's golems |
| `/adapt golem release <id> [player]` | `adapt.golemancy.admin` | Release one of a player's golems |
| `/adapt golem wake [player]` | `adapt.golemancy.admin` | Wake a player's loaded golems |

What each command does: [04 - Commands & Permissions](/adapt/04-commands-permissions#golems). `/adapt give golemancy` gives one of every Golemancy item; ids such as `golemancy/crook`, `golemancy/core/guardian`, and `golemancy/rune/might/2`: [Giving items](/adapt/04-commands-permissions#giving-items).

## Earning XP

- Building a snow, copper, or iron golem pays `buildSnowXp`, `buildCopperXp`, or `buildIronXp` to the player who placed its carved pumpkin or jack o'lantern, and counts toward `golemancy.built`. The golem must appear within `buildAttributionWindowMillis` milliseconds and `buildAttributionRadius` blocks of that placement. Each golem type has its own `buildXpCooldownMillis` cooldown per player; builds during the cooldown still count toward the stat. Heads placed by dispensers pay nothing.
- Binding a golem with Animus Binding pays `bindFrostXp`, `bindCopperXp`, or `bindIronXp` and counts toward `golemancy.bound`. Each golem pays and counts only on its first binding; a golem that was released and bound again pays nothing and does not count. Each golem type has its own `bindXpCooldownMillis` cooldown per player; bindings during the cooldown still count toward the stat. The first time you bind each body (frost, copper, and iron), you also earn that body's first-bind challenge and `firstBindXp`.
- Build and bind XP together pay at most `bindXpHourlyCap` in any 60 minutes. First-bind challenges do not count toward that cap.
- When your bound golem damages a hostile mob, you earn the damage dealt times `assistDamageXpMultiplier` times the body multiplier: `assistBodyMultiplierFrost`, `assistBodyMultiplierCopper`, or `assistBodyMultiplierIron`. Frost golem snowballs count. Damage beyond the victim's remaining health does not count. You earn damage XP at most once per `assistCooldownMillis`, but every hit counts toward `golemancy.golem.damage`.
- When your bound golem or its snowball kills a hostile mob, you earn the kill value, `golemKillXpBase` plus the victim's maximum health times `golemKillMaxHealthMultiplier`, and the kill counts toward `golemancy.golem.kills`. Raiders that belong to an active raid pay `raidXpMultiplier` times as much. A kill whose final blow comes from a bound golem or its snowball is a golem kill: it pays only Golemancy, and other skills and adaptations grant no kill XP or kill rewards for it, even when you hit the mob shortly before.
- When your bound golem takes damage from a hostile mob, you earn the damage taken times `tankXpMultiplier`, at most once per `tankCooldownMillis`. Damage beyond the golem's remaining health does not count.
- Damage, kill, and tanking XP pay in full while you are within `ownerProximityRadius` blocks of the golem. Farther away or in another world, they pay `distantOwnerXpMultiplier` times as much, and nothing while you are offline. Mobs from spawners, trial spawners, spawn eggs, breeding, and other farmable sources pay nothing unless `rewardSpawnedMobKills` is true in `adapt.toml`, and Adapt minions and Excavation grave mobs pay nothing.
- When an iron golem or snow golem that is not bound kills a hostile mob, every player within `witnessRadius` blocks of the golem who can use Golemancy earns `witnessXpMultiplier` times the kill value. One golem pays each player at most once per `witnessCooldownMillis`, and each player earns at most `witnessHourlyCap` witness XP in any 60 minutes. Mobs from spawners, trial spawners, spawn eggs, breeding, and other farmable sources pay nothing unless `rewardSpawnedMobKills` is true. Adapt minions, such as TragOul skeletal servants and Stealth shadow decoys, and Excavation grave mobs pay nothing.
- Repairing a player-built iron golem with an iron ingot, or healing one of your bound golems with a copper ingot or snow block through Golem Mending, pays `repairXpPerHealth` per point of health restored. Only health that hostile mobs took away counts; damage from players is never paid back as XP.
- Scraping an oxidation stage off a copper golem with an axe pays `copperScrapeXp`, for stages the golem oxidized on its own; the stages it was built with, or came back from a Dormant Golem or Shattered Core with, pay nothing. Waxing a copper golem with honeycomb pays `copperWaxXp`, once per golem.
- Crafting Golemancy items pays `craftCrookXp`, `craftBlankCoreXp`, `craftRoleCoreXp`, `craftNodeXp`, or `craftBlankRuneXp` for each craft, and `craftBlankNodeXp` for each Blank Node a craft makes. A shift-click pays for every craft it makes. Creative mode pays nothing.
- Placing your first node of each type pays Node Weaving's `firstNodeXp`.
- Completing an infusion at the Animus Plinth pays `infuseRuneTier1Xp`, `infuseRuneTier2Xp`, or `infuseRuneTier3Xp` for a rune of that tier, or `infuseMasterworkHeartXp` for a Masterwork Heart, and counts toward `golemancy.infusions`.
- With Bone Frame, when one of your TragOul skeletal servants kills a hostile mob, you earn your Bone Frame level's `servantShareByLevel` share of the kill value, with the same raid, spawner, and owner-distance rules as a golem kill. Kills of Adapt minions and Excavation grave mobs pay nothing. Servant kills do not count toward `golemancy.golem.kills`, and TragOul still pays its own XP.
- When one of your working golems finishes a job, you earn the work XP that its Core adaptation sets for that job. Work XP pays only while you are online and within `workXpOwnerRadius` blocks of the golem, and you earn at most `workXpHourlyCap` work XP in any 60 minutes. Golem labor never pays other skills. Each finished job counts toward `golemancy.tasks`, and each item your golems deliver into a container counts toward `golemancy.items.moved`. Items a Sorter puts back into its Input Node's container count toward neither.

**Reaching level 15**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reaching level 15" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/golemancy/level_up.60b082aa4a4c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Reaching level 15" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/golemancy/level_up.b343504e92ad-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Reaching level 15, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/golemancy/level_up-pack.8c681fbf3cbb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reaching level 15, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/golemancy/level_up-pack.503e52643839-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Reaching level 15, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/golemancy/level_up-plain.f5a9de363cdb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reaching level 15, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/golemancy/level_up-plain.12b49bd8b76b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

## Reference

### Skill configuration defaults

Written to `plugins/Adapt/skills/adapt/golemancy.toml` on first load.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `enabled` | `true` | Turns the whole Golemancy skill on or off. |
| `skillColor` | `""` | Color for Golemancy in menus and text, as `#RRGGBB`. Empty uses the skill's own teal. |
| `xpMultiplier` | `1.0` | Scales every gameplay XP award of this skill before anti-farming rules and boosts. `2` doubles it, `0.5` halves it, `0` stops it. Orb and admin XP is not scaled. |
| `xpSources` | `{}` | Multiplier per XP source, on top of `xpMultiplier`; `0` stops a source. Source names: `build`, `bind`, `first_bind`, `craft`, `assist`, `tank`, `kill`, `servant`, `work`, `repair`, `copper`, `witness`, `general` for unlabelled XP, and the id of an adaptation or upgrade without `adapt:` for the XP it pays. Example: `[xpSources]` then `build = 0.0`. |
| `xpProtections` | all `"inherit"` | Per-skill overrides of the XP anti-farming rules: `all`, `freshness`, `novelty`, `earningLimits`, `placedBlocks`, `repeatBlocks`, `spawnedMobs`, `combatBudget`, `itemTransfer`, `upgradeXpCap`. Each is `"inherit"` (follow `xpProtections` in `adapt.toml`), `"on"` (apply for this skill even when the global switch is off) or `"off"`. A rule left at inherit takes `all`. `repeatBlocks` is the same-spot decay that pays less each time one block spot is mined again; `"off"` pays that skill full block XP at a stone generator. |
| `buildSnowXp` | `40` | Skill XP paid for building a snow golem. |
| `buildCopperXp` | `90` | Skill XP paid for building a copper golem. |
| `buildIronXp` | `180` | Skill XP paid for building an iron golem. |
| `buildXpCooldownMillis` | `20000` | Milliseconds before one player earns build XP again for the same golem type. |
| `buildAttributionWindowMillis` | `250` | Milliseconds allowed between placing the head block and the golem appearing. |
| `buildAttributionRadius` | `3.0` | Blocks allowed between the placed head block and the golem. |
| `witnessRadius` | `16.0` | Blocks from a killing golem within which players earn witness XP. |
| `witnessXpMultiplier` | `0.35` | Fraction of the kill value paid to each witness. |
| `witnessCooldownMillis` | `6000` | Milliseconds before one golem pays the same player witness XP again. |
| `witnessHourlyCap` | `1200` | Most witness XP one player can earn in any 60 minutes. |
| `golemKillXpBase` | `15` | Base kill value before the victim's health is added. |
| `golemKillMaxHealthMultiplier` | `1.0` | Kill value added per point of the victim's maximum health. |
| `repairXpPerHealth` | `2.0` | Skill XP per point of hostile damage repaired on an iron golem or healed on a bound golem with Golem Mending. |
| `copperScrapeXp` | `60` | Skill XP per oxidation stage scraped off a copper golem. |
| `copperWaxXp` | `30` | Skill XP for the first wax on each copper golem. |
| `craftCrookXp` | `60` | Skill XP for each Artificer's Crook crafted. |
| `craftBlankCoreXp` | `40` | Skill XP for each Blank Animus Core crafted. |
| `craftRoleCoreXp` | `90` | Skill XP for each role core crafted. |
| `craftBlankNodeXp` | `5` | Skill XP for each Blank Node a craft makes, so one craft of the default recipe pays four times this value. |
| `craftNodeXp` | `15` | Skill XP for each typed node crafted. |
| `craftBlankRuneXp` | `10` | Skill XP for each Blank Rune craft, not per rune in the result. |
| `challengeBuiltReward` | `500` | Skill XP paid by the golem building challenges. |
| `bindFrostXp` | `100` | Skill XP for the first binding of a frost golem. |
| `bindCopperXp` | `220` | Skill XP for the first binding of a copper golem. |
| `bindIronXp` | `450` | Skill XP for the first binding of an iron golem. |
| `bindXpCooldownMillis` | `20000` | Milliseconds before one player earns bind XP again for the same golem type. |
| `bindXpHourlyCap` | `1200` | Most build and bind XP one player can earn together in any 60 minutes. First-bind challenges do not count. Values below 0 count as 0. |
| `firstBindXp` | `600` | Skill XP paid with each first-bind challenge. |
| `assistDamageXpMultiplier` | `3.0` | Skill XP per point of damage your bound golems deal to hostile mobs, before the body multiplier. |
| `assistBodyMultiplierFrost` | `2.0` | Body multiplier for damage XP from bound frost golems, including their snowballs. |
| `assistBodyMultiplierCopper` | `1.0` | Body multiplier for damage XP from bound copper golems. |
| `assistBodyMultiplierIron` | `1.0` | Body multiplier for damage XP from bound iron golems. |
| `assistCooldownMillis` | `1500` | Milliseconds before one player earns damage XP from their bound golems again. |
| `raidXpMultiplier` | `1.5` | Kill XP multiplier for raiders that belong to an active raid. |
| `ownerProximityRadius` | `48.0` | Blocks from a bound golem within which its owner earns full damage, kill, and tanking XP. |
| `distantOwnerXpMultiplier` | `0.25` | Multiplier on damage, kill, and tanking XP for owners farther than `ownerProximityRadius` or in another world, clamped to 0-1. |
| `tankXpMultiplier` | `1.5` | Skill XP per point of damage your bound golems take from hostile mobs. |
| `tankCooldownMillis` | `2000` | Milliseconds before one player earns tanking XP from their bound golems again. |
| `challengeBoundReward` | `500` | Skill XP paid by the golem binding challenges. |
| `challengeGolemKillsReward` | `500` | Skill XP paid by the bound golem kill challenges. |
| `dormantInvulnerable` | `true` | Makes bound golems invulnerable while they sleep. |
| `guardWhileOwnerOffline` | `false` | Keeps golems bound with a Guardian Core awake while their owner is offline. |
| `serverMaxActiveGolems` | `1500` | Most bound golems awake on the server at once; the rest sleep until room frees. |
| `maxBoundGolemsPerChunk` | `8` | Most bound golems allowed in one chunk when binding. |
| `hardCapPerPlayer` | `32` | Most golems one player can own at once, counting bound, packed, and shattered golems. Missing golems count until they are released. |
| `bodyScaleFrost` | `0.50` | Size of a bound frost golem as a multiple of its normal size. |
| `bodyScaleCopper` | `1.00` | Size of a bound copper golem as a multiple of its normal size. |
| `bodyScaleIron` | `0.36` | Size of a bound iron golem as a multiple of its normal size. |
| `bodyScaleBone` | `0.49` | Size of a bound bone golem as a multiple of its normal size. |
| `bodyCarryFrost` | `8` | Items a bound frost golem can carry at once. |
| `bodyCarryCopper` | `16` | Items a bound copper golem can carry at once before Copper Frame raises it. |
| `bodyCarryIron` | `64` | Items a bound iron golem can carry at once. |
| `allowedCoresFrost` | `["BLANK", "GUARDIAN", "GATHERER", "HARVESTER"]` | Cores a frost golem can be bound with. |
| `allowedCoresCopper` | `["BLANK", "GATHERER", "HARVESTER", "LUMBER", "BREAKER", "RANCHER", "SORTER", "ANGLER"]` | Cores a copper golem can be bound with. |
| `allowedCoresIron` | `["BLANK", "GUARDIAN", "GATHERER", "LUMBER", "BREAKER", "RANCHER", "ANGLER"]` | Cores an iron golem can be bound with. |
| `deathDropCoreChance` | `0.5` | Chance that each core drops when a bound golem dies without leaving a Shattered Core. |
| `deathDropRuneChance` | `0.5` | Chance that each rune drops when a bound golem dies without leaving a Shattered Core. |
| `brainIntervalTicks` | `5` | Ticks between bound golem decisions, clamped to 2-20. Lower values make golems react faster. |
| `followTeleportDistance` | `32` | Blocks from its owner, in the same world, at which a following golem teleports to them instead of walking. The minimum is 8. |
| `leashRadius` | `48` | Blocks a fighting or working golem may stray from its owner, home, or stay spot before it drops the fight or job and walks back. It is also the farthest a linked home chest may be from the golem's home. The minimum is 8. Keep it at least `baseWorkRadius` plus the largest Tide rune bonus so golems can finish jobs at the edge of their reach. |
| `idleReturnSeconds` | `8` | Seconds a working golem stands idle away from home before it walks back. |
| `copperRepathTicks` | `10` | Ticks between path refreshes for a moving copper golem, clamped to 2-20. |
| `revealRange` | `32.0` | Blocks around you within which your golems glow in their channel color and show you their status, your skeletal servants glow with Bone Frame, and your nodes appear while you hold the Crook, a Node, a Core or a Dormant Golem. |
| `labelRange` | `8.0` | Blocks within which revealed golem and node labels are drawn on screen, and within which a golem you look at shows you its status in the Gloss entity overlay. |
| `revealPollTicks` | `10` | Ticks between checks that reveal or hide golems and nodes as you move while holding the Crook, a Node, a Core or a Dormant Golem. |
| `maxNodesPerChunk` | `16` | Most nodes allowed in one chunk, counting every player's nodes. |
| `nodeScanIntervalTicks` | `40` | Ticks between checks of each node, clamped to 5-1200. Each check hands out the node's jobs and refreshes its label status. |
| `blocksPerNodeScan` | `64` | Maximum candidate positions checked per node pass, clamped to 1–4096. Known targets and changed blocks receive priority. Surveyed areas with no targets use fewer checks; a periodic sweep still checks every position. |
| `maxOpenTasksPerNode` | `16` | Most unfinished jobs one node can hand out to golems at once, clamped to 1-256. |
| `nodeVisibility` | `"OWNER"` | Who sees nodes while holding the Crook, a Node, a Core or a Dormant Golem. `OWNER` shows each player only their own nodes; `ANY_GOLEMANCER` also shows every node to players who have learned Node Weaving. |
| `taskLeaseSeconds` | `20` | Seconds a golem keeps its claim on a node job without making progress before another golem may take it, clamped to 5-600. |
| `baseWorkRadius` | `32` | Blocks around its home within which a working golem takes node jobs, finds Deposit Nodes, and defends Guard Nodes, clamped to 4-128. |
| `stuckTimeoutSeconds` | `4` | Seconds a golem walking to a job or a container may go without getting half a block closer before it gives up and skips that job or container for 10 seconds, clamped to 1-60. |
| `stuckReleasesBeforePause` | `3` | Jobs or containers in a row a golem may give up because it got stuck before it rests for `stuckPauseSeconds`, clamped to 1-100. |
| `stuckPauseSeconds` | `15` | Seconds a trapped golem rests without looking for jobs or containers, clamped to 0-600. 0 never rests it. |
| `workXpHourlyCap` | `2400` | Most work XP one player can earn from their golems' finished jobs in any 60 minutes. Values below 0 count as 0. |
| `workXpOwnerRadius` | `96` | Blocks from a working golem within which its owner earns work XP. Owners farther away or in another world earn none. Values below 0 count as 0. |
| `challengeTasksReward` | `500` | Skill XP paid by the golem job challenges. |
| `challengeItemsMovedReward` | `500` | Skill XP paid by the golem item hauling challenges. |
| `pedestalBlocks` | the eight chiseled copper blocks | Blocks that work as Animus Plinth pedestals. Names that are not blocks, and `LODESTONE`, are ignored with one console warning each. |
| `infusionRecipes` | the infusions listed above | Infusions the Animus Plinth performs, one table per infusion. See Infusion recipes for the fields. |
| `infuseRuneTier1Xp` | `60` | Skill XP for each tier 1 rune infused. |
| `infuseRuneTier2Xp` | `180` | Skill XP for each tier 2 rune infused. |
| `infuseRuneTier3Xp` | `450` | Skill XP for each tier 3 rune infused. |
| `infuseMasterworkHeartXp` | `1500` | Skill XP for each Masterwork Heart infused. |
| `challengeInfusionsReward` | `500` | Skill XP paid by the infusion challenges. |
| `masterworkPresenceRange` | `24` | Blocks from you within which your golems work faster, hit harder and share your beneficial potion effects (Artificer's Presence). |
| `masterworkPresenceBonus` | `0.25` | How much faster golems near you work, and how much more damage their hits deal. 0.25 is 25%; 0 turns both off. |
| `masterworkPresencePulseTicks` | `20` | Ticks between shares of your beneficial potion effects with golems near you. A shared effect lasts this long plus half a second, never longer than you have it. |
| `capstonePresenceRange` | `48` | Capstone: blocks from you within which Artificer's Presence reaches your golems once the Capstone is bought. |
| `masterworkLinkedNodesCount` | `3` | Binding group, Linked Nodes: nodes of its kind past its work radius that a golem also works when nothing within its radius needs work. Values below 0 count as 0; 0 turns the perk off. |
| `masterworkLinkedNodesRange` | `96` | Binding group, Linked Nodes: farthest a linked node may be from the golem's home, in blocks. While a golem works a linked node, its leash is measured from that node. |
| `masterworkWideFieldsScale` | `1.5` | Gathering group, Wide Fields: how many times larger on each axis a harvest, lumber, breaker, pasture or fishing node's work area is, clamped to 1 through 4. Stored areas and the area editor keep their own sizes. 1 turns the perk off. |

### Challenges

| Challenge | Threshold | Reward knob |
|---|---|---|
| `challenge_golemancy_built_10` | 10 | `challengeBuiltReward` |
| `challenge_golemancy_built_100` | 100 | `challengeBuiltReward` x 3 |
| `challenge_golemancy_bound_5` | 5 | `challengeBoundReward` |
| `challenge_golemancy_bound_25` | 25 | `challengeBoundReward` x 3 |
| `challenge_golemancy_golem_kills_50` | 50 | `challengeGolemKillsReward` |
| `challenge_golemancy_golem_kills_500` | 500 | `challengeGolemKillsReward` x 3 |
| `challenge_golemancy_golem_kills_5000` | 5000 | `challengeGolemKillsReward` x 8 |
| `challenge_golemancy_first_bind_frost` | First frost golem bound | `firstBindXp` |
| `challenge_golemancy_first_bind_copper` | First copper golem bound | `firstBindXp` |
| `challenge_golemancy_first_bind_iron` | First iron golem bound | `firstBindXp` |
| `challenge_golemancy_tasks_1000` | 1000 | `challengeTasksReward` |
| `challenge_golemancy_tasks_25000` | 25000 | `challengeTasksReward` x 3 |
| `challenge_golemancy_items_moved_10000` | 10000 | `challengeItemsMovedReward` |
| `challenge_golemancy_items_moved_250000` | 250000 | `challengeItemsMovedReward` x 3 |
| `challenge_golemancy_infusions_10` | 10 | `challengeInfusionsReward` |
| `challenge_golemancy_infusions_100` | 100 | `challengeInfusionsReward` x 3 |

## See also

Catalog: [Skills](/adapt/10-skills-catalog). Rules: [Concepts](/adapt/02-concepts). Golem commands: [04 - Commands & Permissions](/adapt/04-commands-permissions#golems).

Upgrades after a mutation: [Golemancy upgrades](/adapt/upgrades/golemancy).
