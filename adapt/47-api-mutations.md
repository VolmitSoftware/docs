---
title: "API - Mutations"
description: "Mutating players' skills, mutation kits and Fuel, the three ability slots, signatures, upgrades and tools, mutated ids and missing providers. Experimental"
published: true
date: 2026-11-29T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-26T00:00:00.000Z
---

> The whole `art.arcane.adapt.api.mutation` package, `MutationResult`, `SkillMutateEvent`, `SkillUnmutateEvent`, and the mutation members of `SimpleSkill`, `Skill`, `ContentCatalog`, `ContentRegistrar` and `PlayerProfile` are experimental: they carry `@ApiStatus.Experimental` and may change in a minor version while the mutation system is tuned. Everything on this page runs, the same way for built-in and addon skills.
{.is-info}

A mutation merges two of a player's skills into one mutated skill line. How players use mutations is described in [Mutations](/adapt/35-mutations).

Any two skills merge, in either order, with no table naming the pair. Each skill brings a kit: its words for the mutation's name, its Fuel, its sounds, its tint and its upgrades. A skill without a kit gets one Adapt generates. On top of that, every ordered pair has three ability slots. Each slot holds one hand-made `Signature` that some addon registers for that pair, and a slot nobody filled is not offered.

## Mutating a player's skills

The example merges Geology with another skill both ways. From `GeologyConsole.java`, `/adapt geology mutate <partner>` makes Geology the lead and `/adapt geology lead <partner>` makes it the partner:

```java
MutationResult result = profile.mutate(GeologyAddon.GEOLOGY, invocation.get(PARTNER));
return "status=" + result.status() + " pair=" + result.pair().map(Object::toString).orElse("none");
```

```java
MutationResult result = profile.mutate(invocation.get(PARTNER), GeologyAddon.GEOLOGY);
```

`mutate(lead, partner)` merges the two skills into a mutation that `lead` leads. `unmutate(skill)` splits the mutation the skill is part of and refunds its adaptations; `skill` may be either parent. `mutations()` lists the player's pairs and `mutationOf(skill)` finds the pair a skill is in. Call them from the thread that owns the player. Each fires `SkillMutateEvent` or `SkillUnmutateEvent` first, and a listener can cancel it.

`/adapt geology mutation` reports the player's Geology mutation:

```java
Optional<SkillPair> pair = profile.mutationOf(GeologyAddon.GEOLOGY);
if (pair.isEmpty()) {
  return "pair=none";
}
SkillProgress line = profile.skill(pair.get().lead());
```

| `MutationResult.Status` | Meaning |
|---|---|
| `MUTATED`, `UNMUTATED` | Done; `pair()` holds the pair |
| `UNKNOWN_SKILL` | An id is not a registered skill |
| `UNAVAILABLE_SKILL` | A skill is disabled or vetoed |
| `SAME_SKILL` | Lead and partner are the same |
| `ALREADY_MUTATED` | A skill is already part of a mutation |
| `NOT_MUTATED` | `unmutate` named a skill that is in no mutation |
| `LEVEL_TOO_LOW` | A skill is below the server's required level |
| `LIMIT_REACHED` | The player has the most mutations the server allows |
| `CANCELLED` | A listener cancelled the event |

## Pairs, slots and ids

A `SkillPair` is a lead and a partner, both single-segment skill ids. `(a, b)` and `(b, a)` are different mutations: the lead gives the mutation its noun and emblem, the partner its adjective and trim. `involves(skill)` and `other(skill)` answer for either parent.

A `MutationSlot` is a pair and an `AbilitySlot`: `FIRST`, `SECOND` or `THIRD`. `adaptationKey()` is the slot name in lower case. Each slot is one ability of three levels, priced by `MutationPrice.ABILITY`.

| Form | Example |
|---|---|
| `pair.id()`, the mutated skill | `<lead ns>:mutated/<lead path>/<partner ns>/<partner path>`, such as `example:mutated/geology/adapt/pickaxe` |
| `pair.child(slot.adaptationKey())`, the ability a player learns | `example:mutated/geology/adapt/pickaxe/first` |
| `Signature.id(slot)`, the signature behind it | `example:mutated/geology/adapt/pickaxe/signature/first`, whichever addon registers it |
| `pair.key()`, the line in the player's save | `<lead>+<partner>` with both ids in full, such as `example:geology+adapt:pickaxe`. `SkillPair.parse(key)` reads one back, and is empty for anything that is not two different skill ids |
| `FuelBlock.id(skill)`, a skill's Fuel | `<skill>/fuel`, such as `example:geology/fuel` |

Mutated ids are never parsed; they only name content. The `+` of a line key cannot occur in an id, so a line key splits without knowing any skill.

`AdaptApi.content().mutated(slot)` returns the signature a slot holds, once the pair is built. `signatures()` lists the signatures of every pair built so far.

## Kits

A kit is everything one skill brings to every mutation it joins, built with `MutationKit.builder()` and passed once to `registerMutationKit` in the skill's constructor. Geology's, from `GeologyKit.java`:

```java
public static MutationKit create() {
  String skill = TextKeys.skill(GeologyAddon.GEOLOGY);
  return MutationKit.builder()
      .words(Text.key(skill + ".mutated.noun"), Text.key(skill + ".mutated.adjective"))
      .fuel(Fuel::new)
      .sounds(SoundPalette.of(Sounds.BLOCK_STONE_BREAK, Sounds.BLOCK_DEEPSLATE_BREAK,
          Sounds.BLOCK_AMETHYST_BLOCK_CHIME, Sounds.BLOCK_STONE_HIT))
      .tint(Rgb.of(0x8A6F4E))
      .build();
}
```

| Builder call | Required | Declares |
|---|---|---|
| `fuel(factory)` | Yes | The Fuel a partner's upgrade spends when it overcharges |
| `sounds(SoundPalette)` | Yes | Fight, work and boon cues and a quiet tick, mixed with the other parent's when an ability or upgrade fires |
| `words(noun, adjective)` | No | The mutation's name parts; by default the messages `<skill key>.mutated.noun` and `.mutated.adjective` |
| `tint(Rgb)` | No | Colour of mutated tiles; by default the skill's colour |
| `upgrade(id, factory, sources, fuses)` | No | An upgraded adaptation that stands in for `sources`, adaptations of the same skill, and keeps the code of those in `fuses` running |
| `toolUpgrade(id, factory, sources, fuses)` | No | The same for an upgrade that hands the player a craftable tool; it is priced a little higher |

Setting the Fuel a second time throws `IllegalStateException` at once. `build()` throws `NullPointerException` when the Fuel or the sounds are missing. The kit holds no abilities: those are signatures, registered per pair.

The mutated tile draws the lead's `textures/gui/emblem/<path>.png` under the partner's `textures/gui/trim/<path>.png`, each from its own addon's [asset bundle](/adapt/46-api-art-themes#asset-bundle), and generates either from the kit's tint when it is absent.

### Fuel

A Fuel extends `FuelBlock<C>`, takes the skill's id in its constructor and registers a config that extends `FuelBlock.Config`. It loads config like an adaptation, but no player learns it, it has one level and it never pays skill XP. It implements `canPay(FuelUse use)`, which checks without taking anything, and `pay(FuelUse use)`, which takes the cost. A `FuelUse` carries the player and the upgrade the cost is charged through. Geology's Fuel takes a bite of hunger and never the last two points:

```java
@Override
public boolean canPay(FuelUse use) {
  return use.player().foodLevel() > 2;
}

@Override
public boolean pay(FuelUse use) {
  return payHunger(use, 1);
}
```

`payHunger(use, n)` charges through the upgrade's cost helpers, so ability cost providers see the cost. The Fuel's one-line phrase is the message `<skill key>.fuel` (`TextKeys.fuel(skill)`), such as `fuel = "spend a bite of hunger"` under `[skill.geology]`.

### The default kit

A skill that registers no kit gets one Adapt generates. Its Fuel is a little hunger, its words are the skill's name, its tint is the skill's colour, and it has no upgrades. Its Fuel is a real one with the id `<skill>/fuel` and its own config file, so a kit-less skill still mutates with any other.

## Abilities

Each of a mutation's three abilities is one `Signature`, registered in `AdaptAddon.register` for one slot of one pair. Either parent may belong to any addon, including Adapt. The example fills the first slot of both orders of Geology and Pickaxes, from `GeologyAddon.java`:

```java
registrar.signature(GEOLOGY, PICKAXE, AbilitySlot.FIRST, FaultLine::new);
registrar.signature(PICKAXE, GEOLOGY, AbilitySlot.FIRST, SeamReader::new);
```

A signature extends `Signature<C>`, where `C` extends `Signature.Config`. Its constructor takes the `MutationSlot` and passes it to `super`. It calls `fire(player, target, at, farmed)` from its `@Handle` methods once its action happened. The engine then checks that the player holds the slot's ability at an active level, the cooldown and the farm rule, runs `run(BlockUse use)` and plays the pair's sounds. Fault Line, from `FaultLine.java`, grants Haste when the player breaks natural stone with a pickaxe:

```java
public final class FaultLine extends Signature<FaultLine.Config> {
  private static final Id HASTE = Id.minecraft("haste");

  public FaultLine(MutationSlot slot) {
    super(slot);
    registerConfiguration(Config.class);
    setIcon(Id.minecraft("iron_pickaxe"));
  }

  @Handle(priority = EventPriority.MONITOR)
  public void on(BlockBreakEvent event) {
    PlayerRef player = event.player();
    if (getActiveLevel(player) <= 0 || BonusBreaks.isActive(player) || !Rocks.isStone(event.block().type())
        || !Rocks.isPickaxe(player.inventory().mainHand())) {
      return;
    }
    fire(player, null, event.block().location(), false);
  }

  @Override
  public Outcome run(BlockUse use) {
    addPotionStacks(use.player(), HASTE, 0, hasteTicks(use.level()), false);
    return Outcome.lasting(use.player(), hasteTicks(use.level()));
  }

  @Override
  public long cooldownMillis(int level) {
    return getConfig().cooldownMillis;
  }

  @Override
  public void addSignatureStats(int level, StatLines lines) {
    statLore(lines, Format.duration(hasteTicks(level) * 50L, 1), 1);
  }
}
```

`getActiveLevel(player)` is the player's level in the slot's ability, 0 without it, so checking it first keeps the handler cheap. `BonusBreaks.isActive(player)` skips the extra blocks another ability breaks.

| `Signature` | Does |
|---|---|
| `run(BlockUse use)` | The effect. Required |
| `cooldownMillis(level)` | The wait after a landed run, in milliseconds; 0 for none. Required |
| `paysOut()` | True for an effect that gives items, XP, healing, repairs or growth; it then does not run for a farmed action or target |
| `addSignatureStats(level, lines)` | Stat lines on the ability, labelled with `statLore(lines, value, n)` |
| `registerTool(tool)` | Hands out a `MutationTool` whose recipes need the ability at the tool's level |
| `fire(player, target, at, farmed)` | Asks the engine to run the effect; true when it ran and landed |
| `usable()` | Enabled in its config and both parent skills registered and enabled |
| `getSlot()`, `getSoundPalette()` | The slot it fills, and the lead skill's sounds |

No player learns a signature directly. Its level is the player's level in the ability that holds its slot, from 1 to 3, and it never pays skill XP. A player runs one mutation effect at a time, so a `fire` from inside another ability's `run` is ignored. The ability's stat lines start with its strength, then the signature's own lines, then the cooldown when it has one.

A `BlockUse` carries the player, the ability that runs, its slot and level, the target and the location `fire` was given. `power()` runs from 0 at level 1 to 1 at level 3, `scaled(atFirst, atTop)` lies on that line, and `center()` is the location, else the target, else the player. An `Outcome` is `MISSED` when nothing happened, which starts no cooldown and plays no sound, `INSTANT`, or `lasting(entity, ticks)` for an effect the engine plays the quiet tick for.

Seam Reader pays out experience, so it passes the farm rule on. From `SeamReader.java`:

```java
fire(player, null, event.block().location(), Mutations.farmed(event.block()));
```

`Mutations.farmed(player, entity)`, `farmed(block)` and `farmedHarvest(crop)` tell whether an action came from a spawner, a placed block, bone meal or the like. With `paysOut()` true, the engine skips the run for such an action.

### Messages

A signature's messages are in the registering addon's bundle under `TextKeys.pair(namespace, slot)`: `<namespace>.pair.<lead>.<partner>.<slot>` with both ids dotted. It reads `.name`, `.description` and one `.loreN` label for each stat line. The example's, from `example/lang/en_US.toml`:

```toml
[pair.example.geology.adapt.pickaxe.first]
name = "Fault Line"
description = "Breaking natural stone with a pickaxe grants Haste, then rests a while."
lore1 = "Haste"

[pair.adapt.pickaxe.example.geology.first]
name = "Seam Reader"
description = "Ore you break with a pickaxe drops extra experience. Placed ore gives none."
lore1 = "Experience per ore"
```

### Claims

Each slot takes one signature, and each pair one name, across every installed addon. `registrar.pairName(lead, partner, text)` names the mutation in place of the partner's adjective and the lead's noun. A second claimant is refused when it installs, and the refusal names both addons. A claim is checked when the addon is applied and is held whether or not the parents are registered; it applies once both are. Uninstalling the claiming addon withdraws its claims. Adapt builds the pair of every claimed slot, so its listeners and recipes are live before anyone mutates.

## Upgrades and tools

A `SkillUpgrade` is a stronger adaptation that stands in for its sources once its skill is mutated. It is declared in the kit with `upgrade` or `toolUpgrade`, and its id must match the declaration, conventionally `<skill>/upgrade/<slug>`. It ticks, listens and loads config like any adaptation, but its level is 0 for every player who has not mutated that skill. Its config extends `SkillUpgrade.Config`, or `SkillUpgrade.ToolConfig` for a tool upgrade.

The kit's `UpgradeDeclaration` lists both sets. A player who learns an upgrade stops holding its `sources`, and what they unlocked, such as recipes, brewing and kept settings, reads the level the upgrade lends. `fuses` names the sources whose own code keeps running for that player: every level and active-level query of such an original reads the level the upgrade lends. A source left out of `fuses` stays at 0 for that player, for an upgrade that replaces it with code of its own, and another upgrade may still fuse it. A name in `fuses` that is not one of the sources throws `IllegalArgumentException`. Code that a source unlocked reads its level through `Mutations.level(original, levelOf)` instead of its own level alone, `Mutations.fused(original)` tells whether any upgrade of the skill fuses it, `Mutations.landed(original, player)` tells the fusing upgrades an effect landed, and `Mutations.strength(original, player)` is the multiplier a held upgrade puts on what the original grants.

| `SkillUpgrade` | Does |
|---|---|
| `declareOvercharge()` | Call in the constructor: the upgrade may spend the partner skill's Fuel for a stronger effect. It then needs the message `<upgrade key>.overcharge` and gets the `OVERCHARGE` preference |
| `overcharge(player)` | When the effect fires: pays the partner's Fuel and returns the server's overcharge strength, or 1 when the player has it off or cannot pay |
| `registerTool(tool)` | Hands out a `MutationTool` |
| `upgradePreferences()` | The upgrade's own preferences, in place of `getPlayerPreferences()` |
| `getSources()`, `isSource(original)` | The originals it stands in for |
| `getFuses()`, `fuses(original)` | The sources whose code keeps running at the level it lends |
| `lend(original, level)` | The level it lends a source at its own `level`: the source's top level at the upgrade's top level, one less for each level short of it, never below 1 |

A `MutationTool<D>` is a craftable item an upgrade or signature hands out, built from a `CustomItem.Definition<D>`, its owner and the owner level it needs. It implements `recipes()` and `use(ToolUse)`; its recipes need the owner at that level, and a click with it reaches `use` only for a player who holds the owner at that level. `create(data)`, `read(stack)`, `write(stack, data)` and `is(stack)` work its stacks. A tool whose pair is not registered on the server behaves as its plain base item.

## When a provider is missing

Uninstalling the addon of either parent suspends the mutated line. The player's save keeps it, untouched; it counts toward nothing and is listed by `PlayerProfile.orphans()` ([Players and content](/adapt/48-api-players-content#orphaned-progress)). Installing the addon again resumes it.

An admin splits a suspended line with `/adapt unmutate <player> <skill>`, which gives the parent that is still installed its line back, or through `PlayerProfile.unmutate`. `purgeOrphans(namespace)` and `/adapt orphans purge` split a suspended line first and then delete the missing parent's part.
