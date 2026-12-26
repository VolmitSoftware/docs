---
title: "Recipes, Brewing & Value"
description: "Crafting recipes, custom brewing, and material value settings"
published: true
date: 2026-12-21T01:11:44.918Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Recipes belong to the adaptation that registered them. The player must have learned that adaptation at the recipe's required level. Disabling the skill or adaptation unregisters its recipes. Two recipes with the same key log a warning and the later registration wins. The recipe book updates on join and when the player learns or unlearns an adaptation.

On Folia, Adapt does not register recipes while players are online. It retries until the server is empty.

Rift Gate's recipe registers only when `requireCraftedEye` is true. The backpack mode-cycle recipe is always registered and runs only when `allowModeToggle` is true and the grid holds exactly one empty Adapt backpack. Cherry and Pale Oak log swaps register only when those materials exist. `maxRecipeListPrecaution` bounds the material-value walk. It does not cap how many recipes Adapt registers.

## Custom brewing

The player needs the brewing adaptation that owns the recipe. The stand takes that recipe's base potion in one to three bottle slots, blaze powder in the fuel slot, and one left-click of the ingredient into an empty ingredient slot. One blaze powder is 20 fuel. Adapt counts stored fuel plus powder still in the slot. Fuel is taken when the brew starts. Changing the ingredient, removing the base potions, breaking the stand, or starting another custom recipe on that stand cancels the brew. The reserved fuel stays spent.

If another plugin cancels the ingredient click, Adapt does nothing. Otherwise Adapt cancels the vanilla click and moves the ingredient one tick later, and only if that same stand is still open with an empty ingredient slot.

A finished brew fires `AdaptBrewCompleteEvent` when at least one bottle converts. Gunpowder and dragon's breath still make splash and lingering potions. Level, duration, and amplifier are on [Skill - Brewing](/adapt/15-skill-brewing).

## Material value

Adapt walks vanilla recipes backwards to estimate a material's worth. Skills that pay XP for a broken, placed, or crafted block read that number. `value.valueMultipliers` overrides a material. A block with zero hardness is worth zero. Values recalculate on restart or a relevant config reload.

Each filled slot in a shaped recipe adds its ingredient value, including repeated uses of the same material. That sum is divided by the output stack size.

Registered Adapt recipes are included in the walk. The value cache is `plugins/Adapt/data/value-cache.json`. Recipe keys use the `adapt` namespace, such as `adapt:crafting-backpacks`.

## Reference

### Crafting recipe catalog

**Browsing recipes and tools**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Browsing recipes and tools" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/recipes-tools.9554d8fe00b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Browsing recipes and tools, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/recipes-tools-pack.dbb52c8f2e42-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Browsing recipes and tools, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/recipes-tools-plain.1df3fb2ce69d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Shapes list rows top to bottom, and a space is an empty cell. Symbols are defined in the recipe column. Required level is the learned level of the owning adaptation. Every recipe is level 1 except the chalk wands, the netherite shield, and the Filter Node. Golemancy recipes are tables in their adaptation's configuration. Recipe fields: [Skill - Golemancy](/adapt/34-skill-golemancy#items-and-crafting).

| Adaptation | Key and type | Recipe | Output | Required level |
|---|---|---|---|---:|
| Architect: Chalk Line | `architect-chalk-wand`, shaped | `S` / `T`. Keys: `S` String, `T` Stick | Chalk Wand | 1 |
| Architect: Chalk Line | `architect-measuring-tape`, shaped | `S` / `P`. Keys: `S` String, `P` Paper | Measuring Tape | 1 |
| Architect: Elevator | `elevator`, shaped | `XXX` / `XYX` / `XXX`. Keys: `X` any Wool, `Y` Ender Pearl | Elevator item | 1 |
| Architect: Wireless Redstone | `remote-redstone-torch`, shapeless | Redstone Torch + Target + Ender Pearl | Unbound wireless redstone torch | 1 |
| Blocking: Chain Armorer | `blocking-chainarmorer-boots`, shaped | `I I` / `I I`. Keys: `I` Iron Nugget | Chainmail Boots | 1 |
| Blocking: Chain Armorer | `blocking-chainarmorer-leggings`, shaped | `III` / `I I` / `I I`. Keys: `I` Iron Nugget | Chainmail Leggings | 1 |
| Blocking: Chain Armorer | `blocking-chainarmorer-chestplate`, shaped | `I I` / `III` / `III`. Keys: `I` Iron Nugget | Chainmail Chestplate | 1 |
| Blocking: Chain Armorer | `blocking-chainarmorer-helmet`, shaped | `III` / `I I`. Keys: `I` Iron Nugget | Chainmail Helmet | 1 |
| Blocking: Horse Armorer | `blocking-horsearmorerleather`, shaped | `III` / `IUI` / `III`. Keys: `I` Leather, `U` Saddle | Leather Horse Armor | 1 |
| Blocking: Horse Armorer | `blocking-horsearmoreriron`, shaped | same shape. Keys: `I` Iron Ingot, `U` Saddle | Iron Horse Armor | 1 |
| Blocking: Horse Armorer | `blocking-horsearmorergold`, shaped | same shape. Keys: `I` Gold Ingot, `U` Saddle | Golden Horse Armor | 1 |
| Blocking: Horse Armorer | `blocking-horsearmorerdiamond`, shaped | same shape. Keys: `I` Diamond, `U` Saddle | Diamond Horse Armor | 1 |
| Blocking: Phalanx Crafter | `blocking-phalanx-field-shield`, shaped | `WWW` / `PIP` / ` P `. Keys: `W` White Wool, `P` Oak Planks, `I` Iron Ingot | Shield | 1 |
| Blocking: Phalanx Crafter | `blocking-phalanx-netherite-shield`, shaped | ` N ` / `NSN` / ` N `. Keys: `N` Netherite Ingot, `S` Shield | Netherite Phalanx Shield | 2 |
| Blocking: Saddlecrafter | `blocking-saddlecrafter`, shaped | `I I` / `III`. Keys: `I` Leather | Saddle | 1 |
| Chronos: Time Bomb | `chronos-time-bomb`, shapeless | Snowball + Clock + Diamond + Sand | Time Bomb | 1 |
| Chronos: Time in a Bottle | `chronos-time-in-a-bottle`, shapeless | Clock + Potion + Glass Bottle | Empty Time in a Bottle | 1 |
| Crafting: Backpacks | `crafting-backpacks`, shaped | `LLL` / `LCL` / `LLL`. Keys: `L` Leather, `C` Chest | Backpack in the configured default mode and capacity | 1 |
| Crafting: Backpacks | `crafting-backpacks-mode`, shapeless | One Adapt Backpack, matched through the Bundle ingredient | The same empty backpack in the other mode | 1 |
| Crafting: Leather | `crafting-leather`, campfire | Rotten Flesh. 100-tick cook, 1 recipe XP | Leather | 1 |
| Crafting: Skulls | `crafting-skeletonskull`, shaped | `III` / `IXI` / `III`. Keys: `I` Bone, `X` Bone Block | Skeleton Skull | 1 |
| Crafting: Skulls | `crafting-witherskeletonskull`, shaped | same shape. Keys: `I` Nether Brick, `X` Bone Block | Wither Skeleton Skull | 1 |
| Crafting: Skulls | `crafting-zombieskull`, shaped | same shape. Keys: `I` Rotten Flesh, `X` Bone Block | Zombie Head | 1 |
| Crafting: Skulls | `crafting-creeperhead`, shaped | same shape. Keys: `I` Gunpowder, `X` Bone Block | Creeper Head | 1 |
| Crafting: Skulls | `crafting-dragonhead`, shaped | same shape. Keys: `I` Dragon's Breath, `X` Bone Block | Dragon Head | 1 |
| Golemancy: Angler Core | `golemancy-angler-core`, shaped | ` X ` / `YBY` / ` Z `. Keys: `X` Fishing Rod, `Y` Prismarine Shard, `Z` Dried Kelp, `B` Blank Animus Core | Angler Core | 1 |
| Golemancy: Angler Core | `golemancy-fishing-node`, shaped | ` X ` / ` B ` / `   `. Keys: `X` Fishing Rod, `B` Blank Node | Fishing Node | 1 |
| Golemancy: Animus Binding | `golemancy-crook`, shaped | ` A ` / `RHR` / ` C `. Keys: `A` Amethyst Shard, `R` Redstone, `H` Iron Hoe, `C` Copper Ingot | Artificer's Crook | 1 |
| Golemancy: Animus Binding | `golemancy-blank-core`, shaped | `ARA` / `RPR` / `ARA`. Keys: `A` Amethyst Shard, `R` Redstone, `P` Ender Pearl | Blank Animus Core | 1 |
| Golemancy: Breaker Core | `golemancy-breaker-core`, shaped | ` X ` / `YBY` / ` Z `. Keys: `X` Iron Pickaxe, `Y` Redstone, `Z` Piston, `B` Blank Animus Core | Breaker Core | 1 |
| Golemancy: Breaker Core | `golemancy-breaker-node`, shaped | ` X ` / ` B ` / `   `. Keys: `X` Iron Pickaxe, `B` Blank Node | Breaker Node | 1 |
| Golemancy: Gatherer Core | `golemancy-gatherer-core`, shaped | ` X ` / `YBY` / ` Z `. Keys: `X` Bundle, `Y` String, `Z` Hopper, `B` Blank Animus Core | Gatherer Core | 1 |
| Golemancy: Gatherer Core | `golemancy-collection-node`, shaped | ` X ` / ` B ` / `   `. Keys: `X` Bundle, `B` Blank Node | Collection Node | 1 |
| Golemancy: Guardian Core | `golemancy-guardian-core`, shaped | ` X ` / `YBY` / ` Z `. Keys: `X` Iron Sword, `Y` Iron Ingot, `Z` Shield, `B` Blank Animus Core | Guardian Core | 1 |
| Golemancy: Guardian Core | `golemancy-guard-node`, shaped | ` X ` / ` B ` / `   `. Keys: `X` Iron Sword, `B` Blank Node | Guard Node | 1 |
| Golemancy: Harvester Core | `golemancy-harvester-core`, shaped | ` X ` / `YBY` / ` Z `. Keys: `X` Iron Hoe, `Y` Wheat, `Z` Composter, `B` Blank Animus Core | Harvester Core | 1 |
| Golemancy: Harvester Core | `golemancy-harvest-node`, shaped | ` X ` / ` B ` / `   `. Keys: `X` Iron Hoe, `B` Blank Node | Harvest Node | 1 |
| Golemancy: Lumber Core | `golemancy-lumber-core`, shaped | ` X ` / `YBY` / ` Z `. Keys: `X` Iron Axe, `Y` any Log, `Z` any Sapling, `B` Blank Animus Core | Lumber Core | 1 |
| Golemancy: Lumber Core | `golemancy-lumber-node`, shaped | ` X ` / ` B ` / `   `. Keys: `X` Iron Axe, `B` Blank Node | Lumber Node | 1 |
| Golemancy: Node Weaving | `golemancy-blank-node`, shaped | `CRC` / `RAR` / `CRC`. Keys: `C` Clay Ball, `R` Redstone, `A` Amethyst Shard | 4 Blank Nodes | 1 |
| Golemancy: Node Weaving | `golemancy-deposit-node`, shaped | ` X ` / ` B ` / `   `. Keys: `X` Chest, `B` Blank Node | Deposit Node | 1 |
| Golemancy: Rancher Core | `golemancy-rancher-core`, shaped | ` X ` / `YBY` / ` Z `. Keys: `X` Shears, `Y` Wheat, `Z` Lead, `B` Blank Animus Core | Rancher Core | 1 |
| Golemancy: Rancher Core | `golemancy-pasture-node`, shaped | ` X ` / ` B ` / `   `. Keys: `X` Lead, `B` Blank Node | Pasture Node | 1 |
| Golemancy: Runic Augments | `golemancy-blank-rune`, shaped | ` A ` / `ASA` / ` A `. Keys: `A` Amethyst Shard, `S` Smooth Stone | 2 Blank Runes | 1 |
| Golemancy: Sorter Core | `golemancy-sorter-core`, shaped | ` X ` / `YBY` / ` Z `. Keys: `X` Comparator, `Y` Quartz, `Z` Copper Chest, `B` Blank Animus Core | Sorter Core | 1 |
| Golemancy: Sorter Core | `golemancy-input-node`, shaped | ` X ` / ` B ` / `   `. Keys: `X` Copper Chest, `B` Blank Node | Input Node | 1 |
| Golemancy: Sorter Core | `golemancy-filter-node`, shaped | ` X ` / ` B ` / `   `. Keys: `X` Item Frame, `B` Blank Node | Filter Node | 3 |
| Herbalism: Craftable Cobweb | `herbalism-cobwebblock`, shaped | `III` / `III` / `III`. Keys: `I` String | Cobweb | 1 |
| Herbalism: Mushroom Blocks | `herbalism-redmushblock`, shaped | `II` / `II`. Keys: `I` Red Mushroom | Red Mushroom Block | 1 |
| Herbalism: Mushroom Blocks | `herbalism-brownmushblock`, shaped | `II` / `II`. Keys: `I` Brown Mushroom | Brown Mushroom Block | 1 |
| Herbalism: Mushroom Blocks | `herbalism-mushstemred`, shapeless | Red Mushroom Block | Mushroom Stem | 1 |
| Herbalism: Mushroom Blocks | `herbalism-mushstembrown`, shapeless | Brown Mushroom Block | Mushroom Stem | 1 |
| Herbalism: Myconid | `herbalism-dirt-myconid`, shapeless | Dirt + Red Mushroom + Brown Mushroom | Mycelium | 1 |
| Herbalism: Terralid | `herbalism-dirt-terralid`, shaped | `SSS` / `DDD`. Keys: `S` Wheat Seeds, `D` Dirt | 3 Grass Blocks | 1 |
| Hunter: Snare Line | `hunter-snare`, shaped | `S S` / `SIS` / `S S`. Keys: `S` String, `I` Iron Ingot | 2 Snare items | 1 |
| Ranged: Web Bomb | `ranged-web-bomb`, shaped | `III` / `ISI` / `III`. Keys: `I` Cobweb, `S` Snowball | Unbound Web Bomb | 1 |
| Rift: Rift Access | `rift-remote-access`, shapeless | Ender Pearl + Compass | Unbound remote-access pearl | 1 |
| Rift: Rift Gate | `rift-recall-gate`, shapeless | Ender Pearl + Amethyst Shard + Emerald | Unbound Rift Gate eye | 1 |

### Log Swap family

Axe: Craft Log Swap registers 70 shapeless conversions, all at adaptation level 1. Each takes eight logs of one family plus one sapling of the destination family, or a Mangrove Propagule for Mangrove, and returns eight destination logs. Keys are `axe-swap<source><destination>` with lowercase family names and no underscores, for example `axe-swapdarkoakpaleoak`.

- Birch, Oak, Acacia, Dark Oak, Jungle, Spruce, and Mangrove convert into the
  other families. Those families are Birch, Oak, Acacia, Dark Oak, Jungle,
  Spruce, Mangrove, Cherry, and Pale Oak.
- Cherry converts into Birch, Oak, Acacia, Dark Oak, Jungle, Spruce, and Pale Oak.
- Pale Oak converts into Birch, Oak, Acacia, Dark Oak, Jungle, Spruce, and Cherry.
- The Cherry and Pale Oak entries register only when those materials exist on the server. There is no Cherry to Mangrove or Pale Oak to Mangrove recipe.

### Reconstruction family

Crafting: Reconstruction registers 19 shapeless recipes, all at adaptation level 1. Every one of them takes one base block plus eight of a resource.

| Key family | Ingredients | Output |
|---|---|---|
| `reconstruction-<resource>-ore` | Stone + 8 of Iron Ingot, Gold Ingot, Copper Ingot, Lapis Lazuli, Redstone, Emerald, Diamond, or Coal | The matching Iron, Gold, Copper, Lapis, Redstone, Emerald, Diamond, or Coal Ore |
| `reconstruction-deepslate-<resource>-ore` | Deepslate + the same eight resource choices | The matching Deepslate Ore |
| `reconstruction-nether-gold-ore` | Nether Bricks + 8 Gold Ingots | Nether Gold Ore |
| `reconstruction-nether-quartz-ore` | Nether Bricks + 8 Quartz | Nether Quartz Ore |
| `reconstruction-ancient-debris` | Nether Bricks + 8 Netherite Scrap | Ancient Debris |

### Golemancy infusions

The Animus Plinth performs 22 infusions, one table each under `infusionRecipes` in `skills/adapt/golemancy.toml`. A tier 1 rune takes a Blank Rune on the lodestone, and each higher tier takes the rune of the same aspect one tier lower. Tier 1 costs 2 levels over 100 ticks and needs Runic Augments level 1, tier 2 costs 5 levels over 160 ticks at level 3, and tier 3 costs 10 levels over 240 ticks at level 5. The ritual: [Animus Plinth](/adapt/34-skill-golemancy#animus-plinth).

| Rune | `<aspect>_1` pedestals | `<aspect>_2` pedestals | `<aspect>_3` pedestals |
|---|---|---|---|
| `swiftness` | 2 Sugar, 2 Feather | 2 Rabbit's Foot, 2 Phantom Membrane | 4 Breeze Rod |
| `might` | 2 Iron Ingot, 2 Piston | 2 Iron Block, 2 Sticky Piston | 2 Netherite Scrap, 2 Iron Block |
| `ember` | 2 Blaze Powder, 2 Coal | 2 Blaze Rod, 2 Magma Cream | 2 Ghast Tear, 2 Blaze Rod |
| `tide` | 2 Prismarine Shard, 2 Kelp | 2 Prismarine Crystals, 2 Nautilus Shell | 1 Heart of the Sea, 3 Prismarine Crystals |
| `order` | 2 Quartz, 2 Redstone | 2 Comparator, 2 Quartz Block | 2 Echo Shard, 2 Comparator |
| `entropy` | 2 Gunpowder, 2 Fermented Spider Eye | 2 Eye of Ender, 2 Gunpowder | 2 Shulker Shell, 2 Eye of Ender |
| `bulwark` | 2 Iron Ingot, 2 Obsidian | 2 Diamond, 2 Obsidian | 1 Netherite Ingot, 3 Crying Obsidian |

`masterwork_heart` takes a Heart of the Sea on the lodestone and a Diamond Block, Iron Block, Copper Block, and Snow Block on the pedestals. It costs 15 levels over 300 ticks, needs Masterwork level 1, and makes a Masterwork Heart.

### Custom brewing recipes

All 21 registered brews run 320 ticks. Weak recipes cost 16 fuel units and strong recipes cost 32. Darkness has only the one 16-unit recipe.

| Effect | Weak recipe id, ingredient, base | Strong recipe id, ingredient, base |
|---|---|---|
| Absorption | `brewing-absorption-1`, Quartz + Healing | `brewing-absorption-2`, Quartz Block + Healing |
| Blindness | `brewing-blindness-1`, Ink Sac + Awkward | `brewing-blindness-2`, Glow Ink Sac + Awkward |
| Darkness | `brewing-darkness`, Black Concrete + Night Vision | none |
| Decay / Wither | `brewing-decay-1`, Poisonous Potato + Weakness | `brewing-decay-2`, Crimson Roots + Weakness |
| Mining Fatigue | `brewing-fatigue-1`, Slime Ball + Weakness | `brewing-fatigue-2`, Slime Block + Weakness |
| Haste | `brewing-haste-1`, Amethyst Shard + Speed | `brewing-haste-2`, Amethyst Block + Speed |
| Health Boost | `brewing-healthboost-1`, Golden Apple + Healing | `brewing-healthboost-2`, Enchanted Golden Apple + Healing |
| Hunger | `brewing-hunger-1`, Rotten Flesh + Awkward | `brewing-hunger-2`, Rotten Flesh + Weakness |
| Nausea | `brewing-nausea-1`, Brown Mushroom + Awkward | `brewing-nausea-2`, Crimson Fungus + Awkward |
| Resistance | `brewing-resistance-1`, Iron Ingot + Awkward | `brewing-resistance-2`, Iron Block + Awkward |
| Saturation | `brewing-saturation-1`, Baked Potato + Regeneration | `brewing-saturation-2`, Hay Bale + Regeneration |

### Value settings

| Key | Default | What it does |
|---|---|---|
| `value.baseValue` | `1` | Starting value for every material, and the flat term added to each recipe path |
| `value.valueMultipliers` | see below | Bukkit material name to final multiplier, matched case insensitively. Absent keys use `1` |
| `maxRecipeListPrecaution` | `25` | Ceiling on the running value total. Anything above it collapses to `total / 10 + 1`. It also bounds how many recipes the verbose value dump will visit |

Default `value.valueMultipliers` entries, written into `adapt.toml` when it is first generated:

| Material | x | Material | x | Material | x |
|---|---:|---|---:|---|---:|
| `BLAZE_ROD` | 50 | `EGG` | 1.335 | `DIAMOND_ORE` | 5 |
| `ENDER_PEARL` | 75 | `WHEAT` | 1.25 | `GOLD_ORE` | 4 |
| `GHAST_TEAR` | 100 | `BEETROOT` | 1.25 | `LAPIS_ORE` | 3.5 |
| `LEATHER` | 1.5 | `CARROT` | 1.25 | `COAL_ORE` | 1.35 |
| `BEEF` | 1.125 | `FLINT` | 1.35 | `REDSTONE_ORE` | 4.5 |
| `PORKCHOP` | 1.125 | `IRON_ORE` | 1.75 | `NETHER_GOLD_ORE` | 4.5 |
| `MUTTON` | 1.125 | `CHICKEN` | 1.13 | `NETHER_QUARTZ_ORE` | 1.11 |

Adapt's recipe keys live in the plugin's own namespace, so a full key reads `adapt:crafting-backpacks`. The value cache file is `plugins/Adapt/data/value-cache.json`. `AdaptBrewCompleteEvent` carries the stand block, the recipe, the brewer's UUID, and how many bottles converted.

