---
title: "VolmLib"
description: "The shared library behind the Volmit Software plugin suite"
published: true
date: 2026-12-25T20:00:00.000Z
tags: "volmlib"
editor: markdown
dateCreated: 2026-08-12T00:00:00.000Z
---

VolmLib is a library, not a server plugin. There is no jar to install: every Volmit plugin shades its own copy into its own jar.

These pages are for plugin developers building against it.

| | |
|---|---|
| What it is | A shaded Java library |
| Install | Nothing to install. It ships inside each plugin |
| Provides | Scheduling, commands, localization, diagnostics, PlaceholderAPI, NBT and region-file I/O, Bukkit utilities |
| Dependency | `com.github.VolmitSoftware.VolmLib:<module>:<version>` from JitPack |
| Version | Four numbers, the line `volmLibVersion=` in `gradle.properties` |
| Source | [github.com/VolmitSoftware/VolmLib](https://github.com/VolmitSoftware/VolmLib) |

- [API overview *Packages, dependencies, and threading*](/volmlib/api)
- [Noise and procedural streams *Seeded fields and interpolation*](/volmlib/api/noise)
- [Hunks and coordinate math *Storage, views, and executor ownership*](/volmlib/api/hunks)
- [Director commands *Hidden shortcuts and version output*](/volmlib/api/director)
- [Workspace builds *Build options and logs*](/volmlib/api/building)
- [Placeholders *PlaceholderAPI support*](/volmlib/api/placeholders)
- [Shared localization *Language selection and editing*](/volmlib/api/localization)
- [Shared diagnostic reports *Commands, contents, and API*](/volmlib/api/diagnostics)
- [Update notifications *Release checks, join notices, and /volmit plugins updates*](/volmlib/api/github-releases)
- [Bukkit metrics *bStats collection on Bukkit and Folia*](/volmlib/api/metrics)
- [Cooperative plugin reload *Preparation, cancellation, and committed cleanup*](/volmlib/api/reloading)
- [Inventory-view access *Top inventories and viewers across Bukkit versions*](/volmlib/api/inventory-views)
- [Shared action bars and titles *Overlay priorities and claim lifecycle*](/volmlib/api/hud)
- [Native server access *Version selection, capabilities, and dependencies*](/volmlib/api/native-access)
- [Native spawn protection *Server decisions and capability handling*](/volmlib/api/spawn-protection)
{.links-list}
