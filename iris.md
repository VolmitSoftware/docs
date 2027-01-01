---
title: "Iris"
description: "Iris world generation engine for Paper, Purpur, Leaf, Folia, Canvas, Spigot, and mod servers"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---

Iris replaces vanilla world generation. You write dimensions, regions, biomes,
objects and structures as JSON packs. Iris assembles them when it generates a chunk.

<div class="project-summary">

| | |
|---|---|
| Command | `/iris` (`ir`, `irs`) |
| Folia | Supported |
| Permissions | `iris.all` is the whole `/iris` tree and allows pairing Iris Studio, which can change packs. Grant it to administrators only |
| Integrations | WorldEdit, Multiverse-Core, PlaceholderAPI, CraftEngine, Nexo, ItemsAdder, ExecutableItems, MMOItems, EcoItems, MythicMobs, MythicCrucible, KGenerators |

<div class="project-preview">
  <a href="/iris/44-biome-catalog">
    <span class="project-preview-image"><img src="/iris-assets/forest-valley.png" alt="An Iris mountain valley with dense conifer forests and rocky peaks" width="2100" height="1098"></span>
    <span class="project-preview-caption">Browse the biome catalog</span>
  </a>
</div>

</div>

Use Iris commands to create and remove worlds. For Multiverse commands and supported operations, see [Multiverse](/iris/34-multiverse).

## Start here

- [Overview](/iris/00-overview)
- [Installation & Platforms](/iris/01-installation-platforms)
- [Getting Started](/iris/02-getting-started)
- [Configuration](/iris/03-configuration)
- [Commands & Permissions](/iris/04-commands-permissions)
{.links-list}

## Iris Studio

- [Iris Studio *Design dimensions in your browser or in an app*](/iris/studio)
- [Your first dimension *From a template to a saved pack*](/iris/studio/10-first-dimension)
- [Settings *Every setting of every file*](/iris/studio/80-settings)
{.links-list}

## Procedural content

- [Procedural Content *Trees, houses, villages and dungeons from procedural objects*](/iris/procedural)
{.links-list}

### Make your own

- [Your First Procedural Object](/iris/procedural/01-first-object)
- [Make a Tree](/iris/procedural/02-trees)
- [Make Rocks, Mushrooms and Logs](/iris/procedural/03-rocks-and-plants)
- [Make Hands and Arms](/iris/procedural/10-hands-and-arms)
- [Make a House](/iris/procedural/04-houses)
- [Make a Village](/iris/procedural/05-villages)
- [Make a Castle or a Camp](/iris/procedural/06-castles-and-sites)
- [Make a Dungeon](/iris/procedural/07-dungeons)
- [Dungeons from Your Own Rooms](/iris/procedural/08-own-rooms)
- [Place It in the World](/iris/procedural/09-place-in-the-world)
{.links-list}

### Every field

- [Procedural Objects](/iris/17-procedural-objects)
- [Procedural Trees](/iris/17b-procedural-trees)
- [Procedural Buildings](/iris/17c-procedural-buildings)
- [Generated Structures](/iris/21c-generated-structures)
{.links-list}

## Concepts and worlds

- [Concepts & Pack Layout](/iris/05-concepts-pack-layout)
- [Worlds & Lifecycle](/iris/06-worlds-lifecycle)
- [Uninstalling Iris](/iris/06b-uninstalling)
- [Pregeneration](/iris/07-pregeneration)
- [Localization](/iris/08-localization)
- [PlaceholderAPI](/iris/09-placeholderapi)
{.links-list}

## Authoring a pack

### Pack structure

- [Dimensions](/iris/11-dimensions)
- [Regions](/iris/12-regions)
- [Biomes](/iris/13-biomes)
- [Biome Catalog](/iris/44-biome-catalog)
- [Biome Gallery](/iris/biomes/gallery)
- [Snippets](/iris/24-pack-mods-snippets)
- [Pack Management](/iris/25-pack-management)
{.links-list}

### Terrain

- [Volumetric Terrain](/iris/47-volumetric-terrain)
- [Generators, Noise & Expressions](/iris/14-generators-noise)
- [Noise Atlas](/iris/45-noise-atlas)
- [Caves & Carving](/iris/15-caves-carving)
- [Authored Subterrain Features](/iris/15b-subterrain-features)
- [Sulfur Galleries & Hollows](/iris/biomes/carving/sulfur)
- [Hydrology](/iris/36-rivers)
- [Hydrology Policy](/iris/36b-river-policy)
- [Water Inspection](/iris/36c-river-inspection)
{.links-list}

### Image maps

- [Image Maps](/iris/37-image-maps)
- [Image Map Encodings](/iris/38-image-map-encodings)
- [Image Map Configuration & Coordinates](/iris/43-image-map-config-coordinates)
{.links-list}

### Structures and objects

- [Structures Overview](/iris/18-structures-overview)
- [Built-In Pack Structures](/iris/46-overworld-structures)
- [Built-In End Pack](/iris/46b-end-pack)
- [Native Structures & Datapacks](/iris/22-native-structures-datapacks)
- [Objects](/iris/19-objects)
- [Object Placement](/iris/20-object-placement)
- [Vanilla Passthrough](/iris/35-vanilla-passthrough)
- [Mod Worldgen](/iris/48-mod-worldgen)
- [Add Datapacks](/iris/48a-add-datapacks)
- [Datapack Land](/iris/48b-datapack-land)
{.links-list}

### Surfaces and loot

- [Surfaces, Decorators & Deposits](/iris/16-surfaces-decorators-deposits)
- [Loot](/iris/23-loot)
- [Entities & Spawners](/iris/23b-entities-spawners)
- [Markers](/iris/23c-markers)
{.links-list}

## Examples and operations

- [Example - Minimal Dimension](/iris/26-example-minimal-dimension)
- [Example - Configuring Overworld](/iris/27-example-configuring-overworld)
- [Integrations](/iris/28-integrations)
- [Client HUD & Maps](/iris/29-client-hud-protocol)
- [Platform Differences](/iris/30-platform-differences)
- [Multiverse](/iris/34-multiverse)
- [Datapack Export](/iris/49-datapack-export)
{.links-list}

## Developer API

- [API - Getting Started](/iris/90-api-getting-started)
- [API - Terrain](/iris/91-api-terrain)
- [API - World Events](/iris/92-api-world-events)
- [API - Tree Feller](/iris/93-api-tree-feller)
- [API - Modded](/iris/94-api-modded)
{.links-list}

## Support

- [Discord *Support and development chat*](https://volmitsoftware.com/discord)
- [Source *github.com/VolmitSoftware/Iris*](https://github.com/VolmitSoftware/Iris)
- [Spigot *spigotmc.org*](https://www.spigotmc.org/resources/iris-dimension-engine.84586/)
- [BuiltByBit *builtbybit.com*](https://builtbybit.com/resources/iris-dimension-engine.56258/)
- [MCModels *mcmodels.net*](https://mcmodels.net/products/15167/iris-dimension-engine)
- [Dimension packs *github.com/IrisDimensions*](https://github.com/IrisDimensions)
{.links-list}
