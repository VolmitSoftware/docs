---
title: "Player Usage"
description: "Open the Adapt menu and learn or remove adaptations"
published: true
date: 2026-12-21T01:21:54.610Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---

Open the menu by clicking a side of the activator block, which is a bookshelf by default. You can also use `/adapt gui` with the `adapt.gui` permission.

## Open and navigate the menu

**Client panel**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Client panel" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/native-panel.a33c61b90b1d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Client panel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/native-panel-pack.1bce594dcbc0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Client panel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/native-panel-plain.7978185a3e3b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Skill details**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skill details" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/skill-page.b2866720795a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Skill details, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/skill-page-pack.83b1297957be-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Skill details, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/skill-page-plain.4d0facdcb6b7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Browsing skills**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Browsing skills" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/skills-tour.526975b1d83c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Browsing skills, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/skills-tour-pack.12bd797e227c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Browsing skills, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/skills-tour-plain.d55bb2f47191-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

The block click opens the menu when all of these conditions hold:

- You are not sneaking.
- Each hand is empty or holds a non-block item.
- You click a side face, unless `adaptActivatorAllowVerticalFaces` also permits the top and bottom.
- Protection plugins allow the interaction.

The server selects the block with `adaptActivatorBlock`. The menu still opens in a blacklisted world, but XP and adaptations stay off there.

A skill appears after the player has XP, knowledge, or a learned adaptation in it. `guiShowAllSkills` lists every enabled skill that player may use.

The Skills menu shows your level, knowledge and power. Each menu has **Back**, **Previous** and **Next**; `guiBackButton` controls whether **Back** appears.

## Learn and unlearn adaptations

**Unlearning and refunds**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unlearning and refunds" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/unlearn-refund.11e8d1362bec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Unlearning and refunds, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/unlearn-refund-pack.ab402100544a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Unlearning and refunds, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/unlearn-refund-plain.d874ac7fe70f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Buying an upgrade**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Buying an upgrade" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/learn-upgrade.e563f64bcea1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Buying an upgrade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/learn-upgrade-pack.18f3b907052b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Buying an upgrade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/learn-upgrade-plain.27b57806a561-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Learning an adaptation**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Learning an adaptation" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/learn.144f57400931-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Learning an adaptation, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/learn-pack.6ec634c18c15-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Learning an adaptation, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/learn-plain.f6807e96d1f1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Buying levels charges knowledge for each level between your current and selected levels. Learning a new adaptation needs one free power unless another member of a mastery you own already holds the slot. Further levels use no extra power. Vault currency also applies when `learningEconomy.enabled` is true. Pick a level above yours to learn up to it, or a level you own to unlearn back down. The first purchase of a `permanent` adaptation asks you to confirm.

Unlearning returns the knowledge and configured Vault refund. Levels an admin gave for free, or that were learned in debug mode, return nothing. Permanent adaptations cannot be unlearned by players. With `hardcoreNoRefunds`, unlearning returns neither knowledge nor currency.

An adaptation with prerequisites shows a **Requires:** line for each one on every level. Green lines are met. Red lines name an adaptation and level you must learn first. You cannot unlearn an adaptation below a level that another of your learned adaptations requires; the message names those adaptations so you can unlearn them first.

Passive adaptations run after purchase. Active adaptations use the trigger on their skill page. Active level 0 does not run. The gates are in [Concepts](/adapt/02-concepts).

## Masterwork a skill

At skill level 15, open the skill and select **Masterwork**. Review what you gain before selecting **Masterwork** again and then **Confirm**. This costs 0 knowledge and permanently closes mutation for that skill. You keep your levels, knowledge and learned adaptations.

Turn the pages to buy masteries for 20 knowledge each. Each one lets its learned members share one power slot. When you own all the masteries shown, you can buy the capstone for 30 knowledge. Your server can change the prices and required level.

[Watch all 24 Masterwork walkthroughs](/adapt/masterworks) or [compare Masterwork and Mutation](/adapt/02-concepts#masterwork). Use `/adapt masterwork` to list your skills and their status. Specifying a skill with `/adapt masterwork skill=<skill>` makes the choice directly. Both commands need `adapt.masterwork`, which players have by default.

## Personal settings

**Changing preferences**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Changing preferences" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/preferences.28417921f8ce-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Changing preferences, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/preferences-pack.9e2de63e8f23-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Changing preferences, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/preferences-plain.6d59d37b4d79-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Insight HUD**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Insight HUD" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/insight-hud.b615a91e52e2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Insight HUD, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/insight-hud-pack.0839d7154aef-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Insight HUD, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/insight-hud-plain.64fbf9fe5646-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**XP tracker and notifications**

<div class="adapt-demo">
<video aria-label="First-person demonstration of XP tracker and notifications" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/hud-xp-tracker-toast.5f82f0e86ef6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of XP tracker and notifications, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/hud-xp-tracker-toast-pack.2f803813b70a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of XP tracker and notifications, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/hud-xp-tracker-toast-plain.23c8611caf2e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Ability resources**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ability resources" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/hud-ability-resources.72ede238b0f1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ability resources, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/hud-ability-resources-pack.0e7570a94ba0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Editing the HUD**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Editing the HUD" src="https://media.volmitsoftware.com/adapt-assets/demos/ui/hud-editor.3ec2167cc6a7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

When the server permits personal settings, every adaptation has an enable switch and any additional personal controls along the bottom of its level screen. Each skill screen also has a master switch that suppresses your adaptations in that skill while preserving their individual choices. The skill pages list input modes, filters, personal limits, and other supported controls. When `playerSettingsEnabled` is `false`, these controls and resets are hidden and server defaults apply. You can still learn and unlearn under the normal rules.

Left-click a control to cycle forward. Right-click to cycle backward. Each control shows its current value and updates in place.

Some controls open a submenu of on/off entries. Growth Aura's **Growables** button, for example, lists each plant the aura can grow. Click an entry to toggle it. Entries the server has made unavailable are grayed out. Use Back or Escape to return to the level screen.

Changes, resets, locked choices, and control-page navigation have distinct quiet sounds. Your **Aesthetic effects** preference and the server sound settings control whether you hear them.

Gray controls are server-controlled or not yet unlocked. The tooltip shows level requirements and unavailable choices.

**Reset to server defaults** clears the current adaptation's personal overrides. Resetting a skill's master switch preserves its adaptation settings. Turning an adaptation off preserves learned levels and spent knowledge or power. Your choices affect only your player. See [player preference policy](/adapt/01-installation-configuration#player-preferences).

Last Rites, Hourglass Guard, and Void Skin each offer a **Death-save priority** control: First, Normal, or Last. Adapt applies damage modifiers and Borrowed Time before checking whether a hit is lethal, then tries eligible saves in your chosen order. Equal priorities use Last Rites, then Hourglass Guard, then Void Skin. Only the winning save spends its cooldown or pearl; unavailable saves fall through to the next choice. Existing Hourglass protection or a pending Void Skin escape does not spend another save. Cooldowns keep counting while you are offline and survive reconnects, restarts, reloads, unlearning, and changes to these controls.

**Aesthetic effects** turns the decorative particles and sounds of your skills and adaptations on or off: trails, sparkles, auras, celebration bursts and level-ups. Off, nobody sees or hears them, you included. Functional effects, such as pings, range rings, warnings and ready cues, always show. Find it in Settings or use `/adapt effects` with `adapt.effects`. It is gray when the server sets it for everyone.

**Dark mode** draws the Adapt book on dark paper: its pages, tooltips, toasts and HUD. Find it in Settings or use `/adapt theme` with `adapt.theme`; `/adapt theme tone=dark` and `/adapt theme tone=light` set it. It is gray when the server sets it for everyone.

Menu layout and icons: [GUI](/adapt/06-gui-customization).
