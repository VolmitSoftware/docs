---
title: "Overview"
description: "Adapt skills, knowledge, adaptations, and ability power"
published: true
date: 2026-12-16T01:16:09.579Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---

Adapt tracks 24 skills. Skill XP produces a level and knowledge for that skill. Spend knowledge on that skill’s adaptations, masteries and capstone. Your master level sets the power available across all your skills.

| System | Role |
|---|---|
| Skills | XP from the activity on that skill's page. File: `skills/<id>.toml` |
| Knowledge | Spent only inside the skill that awarded it |
| Adaptations | Level 0 is unlearned. File: `adaptations/<id>.toml` |
| Master level | One curve over master XP from skill level-ups |
| Ability power | `floor(maxPowerScale * sqrt(masterLevel))`, plus any region bonus. Each held adaptation uses one slot, or shares one with the other members of a mastery you own. Region grants use none |
| [Masterworks](/adapt/masterworks) | Keep a skill and gain a perk. Buy masteries to share power, then a capstone to improve the perk |
| [Mutations](/adapt/35-mutations) | Merge two skills for upgrades and three abilities specific to the pair |

Rules and formulas are in [Concepts](/adapt/02-concepts) and [Configuration math](/adapt/05-configuration-math). Files and keys are in [Installation and configuration](/adapt/01-installation-configuration). Every skill is listed in the [Skills catalog](/adapt/10-skills-catalog).

Skill demonstrations start in **First person**. Select **Third person** above any demonstration to switch all demonstrations. Your choice is remembered across skill pages. Hidden and offscreen clips pause, and video controls remain available.
