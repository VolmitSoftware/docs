---
title: "Masterworks"
description: "Watch all 24 Masterwork walkthroughs and compare perks, mastery costs, shared power slots and capstones"
published: true
date: 2026-12-16T01:14:11.000Z
tags: "adapt, masterworks"
editor: markdown
dateCreated: 2026-12-16T01:14:11.000Z
---

At skill level **15**, you can masterwork a skill for **0 knowledge**. You keep your levels, knowledge and learned adaptations. You get a perk straight away and can spend that skill's knowledge on masteries and a capstone later.

**The choice is permanent.** A masterworked skill cannot join a [mutation](/adapt/35-mutations) in either position. If you are choosing between the two paths, compare the [mutation abilities](/adapt/mutation-abilities) before you confirm.

## Choose a skill

Open a skill to watch its walkthrough. The total covers every mastery and the capstone at default prices. You can earn the knowledge over time.

| Walkthrough | Free perk | Masteries | Total knowledge |
|---|---|---|---|
| [Agility](/adapt/masterworks/agility) | Flow State | 3 | 90 |
| [Architect](/adapt/masterworks/architect) | Master Plan | 2 | 70 |
| [Axes](/adapt/masterworks/axes) | Heavy Blow | 4 | 110 |
| [Blocking](/adapt/masterworks/blocking) | Guard Chain | 4 | 110 |
| [Brewing](/adapt/masterworks/brewing) | Volatile Mix | 2 | 70 |
| [Chronos](/adapt/masterworks/chronos) | Stop the Clock | 3 | 90 |
| [Crafting](/adapt/masterworks/crafting) | Workshop | 2 | 70 |
| [Discovery](/adapt/masterworks/discovery) | Naturalist | 4 | 110 |
| [Enchanting](/adapt/masterworks/enchanting) | Steady Anvil | 2 | 70 |
| [Excavation](/adapt/masterworks/excavation) | Loaded Ground | 4 | 110 |
| [Golemancy](/adapt/masterworks/golemancy) | Artificer's Presence | 6 | 150 |
| [Herbalism](/adapt/masterworks/herbalism) | Harvest Moon | 3 | 90 |
| [Hunter](/adapt/masterworks/hunter) | Bloodrush | 3 | 90 |
| [Kinetics](/adapt/masterworks/kinetics) | Perpetual Motion | 3 | 90 |
| [Nether](/adapt/masterworks/nether) | Lavaborn | 2 | 70 |
| [Pickaxe](/adapt/masterworks/pickaxe) | Deep Reach | 3 | 90 |
| [Ranged](/adapt/masterworks/ranged) | Called Shot | 4 | 110 |
| [Rift](/adapt/masterworks/rift) | Riftwalker | 2 | 70 |
| [Seaborne](/adapt/masterworks/seaborne) | Squall | 3 | 90 |
| [Stealth](/adapt/masterworks/stealth) | Living Shadow | 3 | 90 |
| [Swords](/adapt/masterworks/swords) | Parry | 3 | 90 |
| [Taming](/adapt/masterworks/taming) | Pack Mind | 3 | 90 |
| [TragOul](/adapt/masterworks/tragoul) | Lichform | 4 | 110 |
| [Unarmed](/adapt/masterworks/unarmed) | Iron Body | 3 | 90 |

## How to masterwork a skill

1. Open the [Skills menu](/adapt/03-player-usage#open-and-navigate-the-menu), choose a skill and select **Masterwork**. You can read the perk, costs and adaptation bonuses before you commit.
2. Select **Masterwork** on the preview and then **Confirm**. This gives you the perk. You can leave the page here and return later.
3. Turn the pages to choose a **Mastery**. Select **Buy** to spend 20 knowledge from this skill. The mastery adds an effect and groups the listed adaptations into one power slot.
4. When every mastery offered for the skill says **Owned**, select **Buy** on the **Capstone**. It costs 30 knowledge and improves the original perk.

In this [Chronos walkthrough](/adapt/masterworks/chronos), Stop the Clock starts with an eight-block radius and a three-second freeze. Buying Backstep, Borrowed Hours and Still Point unlocks the capstone. Buying the capstone extends the freeze to ten blocks and four seconds.

<div class="adapt-demo">
<video aria-label="How to masterwork Chronos, buy each mastery and unlock the capstone" src="https://media.volmitsoftware.com/adapt-assets/demos/masterworks/chronos.e53320a394ca-ingame.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="How to masterwork Chronos, buy each mastery and unlock the capstone, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/masterworks/chronos-pack.0ec404712468-ingame.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="How to masterwork Chronos, buy each mastery and unlock the capstone, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/masterworks/chronos-plain.4c03b9281493-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

## How power and levels work

**Power** limits how many adaptations you can hold. With [Agility](/adapt/masterworks/agility), learning Wall Jump and Super Jump normally takes two power slots. Buy **Freerunner** and those two adaptations share one slot. You can learn Vault and Ladder Slide in that same slot. You still buy each adaptation and its levels separately. The slot stays in use until you unlearn its last member.

**Bonus levels** make learned adaptations act one level higher by default. An unlearned adaptation stays at zero. Some effects can go past the highest level you can buy. Check the table in your skill's walkthrough for each limit and extra effect.

**Knowledge** belongs to one skill. Freerunner costs 20 Agility knowledge. It leaves your Chronos knowledge untouched. Use the [progression tables](/adapt/38-progression-costs) to plan purchases.

## Check your options

Run `/adapt masterwork` to list your skills and their status. The command with a skill, such as `/adapt masterwork skill=agility`, commits the choice directly. Use the menu to preview first. Players have `adapt.masterwork` by default.

Servers can set the [level requirement and prices](/adapt/01-installation-configuration#masterwork). A mastery needs at least two enabled members and an enabled adaptation that can trigger its effect where one is required. The capstone only needs the masteries your server offers.
