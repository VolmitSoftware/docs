---
title: "Overview"
description: "Iris documentation: Overview"
published: true
date: 2026-12-31T06:45:11.928Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Iris replaces the vanilla chunk generator. Terrain, biomes, caves, structures, objects, and entities come from editable JSON packs. The same engine is available as a Bukkit plugin and as a Fabric, Forge, or NeoForge mod. Java 25 is required, except for the Minecraft 1.20.1 and 1.21.1 mod jars, which use Java 21.

The guides cover server operation and pack authoring. Pages `90` to `94` cover the Java API.

## Choose a learning path

| You want to | Read, in order |
|---|---|
| Get Iris running and make one world | [01 - Installation & Platforms](/iris/01-installation-platforms) → [02 - Getting Started](/iris/02-getting-started) |
| Design a dimension on a screen, without writing JSON | [Iris Studio](/iris/studio) → [Your first dimension](/iris/studio/10-first-dimension) |
| Write a pack from scratch | [05 - Concepts & Pack Layout](/iris/05-concepts-pack-layout) → [25 - Pack Management](/iris/25-pack-management) → [26 - Example - Minimal Dimension](/iris/26-example-minimal-dimension) |
| Shape terrain and lay out biomes | [11 - Dimensions](/iris/11-dimensions) → [12 - Regions](/iris/12-regions) → [13 - Biomes](/iris/13-biomes) → [14 - Generators & Noise](/iris/14-generators-noise) → [47 - Volumetric Terrain](/iris/47-volumetric-terrain) |
| Drive generation from PNG data | [37 - Image Maps](/iris/37-image-maps) → [38 - Image Map Encodings](/iris/38-image-map-encodings) → [43 - Image Map Configuration & Coordinates](/iris/43-image-map-config-coordinates) |
| See a picture of every built-in biome | [Biome Gallery](/iris/biomes/gallery) |
| Look up the settings of a built-in biome | [44 - Biome Catalog](/iris/44-biome-catalog) |
| Find the towns, castles and dungeons of the built-in packs | [46 - Built-In Pack Structures](/iris/46-overworld-structures) |
| Find the biomes, End cities and dungeons of the built-in End pack | [46b - Built-In End Pack](/iris/46b-end-pack) |
| Add caves, surface detail, and vegetation | [15 - Caves & Carving](/iris/15-caves-carving) → [16 - Surfaces, Decorators & Deposits](/iris/16-surfaces-decorators-deposits) → [17 - Procedural Objects](/iris/17-procedural-objects) |
| Place a building or structure | [18 - Structures Overview](/iris/18-structures-overview) → [19 - Objects](/iris/19-objects) → [20 - Object Placement](/iris/20-object-placement) → [21c - Generated Structures](/iris/21c-generated-structures) → [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks) |
| Control what vanilla still generates | [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough) → [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks) for structures |
| Use mod biomes, features, and dimensions on mod loaders | [48 - Mod Worldgen](/iris/48-mod-worldgen) → [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough) |
| Add a datapack such as Terralith to a server, a studio world or Iris Studio | [48a - Add Datapacks](/iris/48a-add-datapacks) |
| Put the land of Minecraft, a datapack or a mod beside Iris land | [48b - Datapack Land](/iris/48b-datapack-land) |
| Deploy a pack to a production server | [25 - Pack Management](/iris/25-pack-management) → [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle) → [07 - Pregeneration](/iris/07-pregeneration) |
| Run a pack's world on a server or client without Iris | [49 - Datapack Export](/iris/49-datapack-export) |
| Make another plugin or mod work with Iris | [28 - Integrations](/iris/28-integrations) → [30 - Platform Differences](/iris/30-platform-differences). If you write Java against Iris, start at [90 - API - Getting Started](/iris/90-api-getting-started) |

## Platforms

One plugin jar covers the Bukkit family. Each mod loader has its own jar for each Minecraft version.

| Platform | Artifact | Minecraft | What is different |
|---|---|---|---|
| Paper / Purpur / Leaf / Canvas | plugin jar | 26.1.2 – 26.4.1 | Nothing. This is the reference plugin target |
| Spigot / CraftBukkit | plugin jar | 26.1.2 – 26.4.1 | Managed `iris:*` creation and generation. Exact vanilla-slot `/iris replace` is unavailable |
| Folia | plugin jar | 26.1.2 – 26.3 | Use Folia through 26.3. `/iris create` creates managed worlds without a restart. See [01 - Installation & Platforms](/iris/01-installation-platforms) and [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle) |
| Fabric | mod jar | 1.20.1, 1.21.1, 26.1.2, 26.2, 26.3, 26.4.1 | Server worldgen plus an optional client HUD. Requires Fabric Loader 0.20.1+ |
| Forge | mod jar | 1.20.1, 1.21.1, 26.1.2, 26.2, 26.3, 26.4.1 | Same. Forge 47.x, 52.x, 64.x, 65.x, 66.x or 68.x, matching the Minecraft version |
| NeoForge | mod jar | 1.21.1, 26.1.2, 26.2, 26.3, 26.4.1 | Same. NeoForge 21.1.x, 26.1.2.x, 26.2.0.x, 26.3.0.65-beta or newer, or 26.4.1.4-beta or newer |

Use `/iris`, `/ir`, or `/irs`. Most commands require `iris.all`; survival tree felling uses `iris.treefeller`.

## Feature map

| Area | What it covers | Doc |
|---|---|---|
| Install and platforms | Plugin vs mod jars, data dirs, first boot, native worldgen matrix | [01 - Installation & Platforms](/iris/01-installation-platforms) |
| First steps | Create, load, teleport, pregen, studio | [02 - Getting Started](/iris/02-getting-started) |
| Configuration | `iris.json` keys, defaults, hotload | [03 - Configuration](/iris/03-configuration) |
| Commands and permissions | Full `/iris` tree, permissions, pairing with Iris Studio, Bukkit vs modded argument style | [04 - Commands & Permissions](/iris/04-commands-permissions) |
| Pack layout | Roots, keys, snippets, generation history | [05 - Concepts & Pack Layout](/iris/05-concepts-pack-layout) |
| Worlds | create / update / load / unload / remove, main world, Folia, generation history | [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle) |
| Uninstalling | Removing Iris, its worlds, datapacks, and files; reinstalling from a clean state | [06b - Uninstalling Iris](/iris/06b-uninstalling) |
| Pregeneration | Starting, pausing, stopping, and viewing jobs | [07 - Pregeneration](/iris/07-pregeneration) |
| Localization | Locales, overrides, client lang | [08 - Localization](/iris/08-localization) |
| PlaceholderAPI | `%iris_…%` keys and display formats | [09 - PlaceholderAPI](/iris/09-placeholderapi) |
| Iris Studio | The editor in the browser and as an app, and the list of every setting | [Iris Studio](/iris/studio) |
| Studio worlds | Test worlds that load pack edits while they run, and the `/iris studio` commands | [25 - Pack Management](/iris/25-pack-management#studio-worlds) |
| Dimensions | Dimension JSON, modes, height, vanilla content | [11 - Dimensions](/iris/11-dimensions) |
| Regions | Region-level content | [12 - Regions](/iris/12-regions) |
| Biomes | Biome JSON, layers, custom biomes, spawns | [13 - Biomes](/iris/13-biomes) |
| Generators and noise | Generators, styles, expressions, images | [14 - Generators & Noise](/iris/14-generators-noise) |
| Volumetric terrain | Biome `terrain3D` profiles, spans, and ledges | [47 - Volumetric Terrain](/iris/47-volumetric-terrain) |
| Noise atlas | All style previews, 3D slices, zoom and octave comparisons, PDF | [45 - Noise Atlas](/iris/45-noise-atlas) |
| Caves and carving | Cave profiles, field modules | [15 - Caves & Carving](/iris/15-caves-carving) |
| Hydrology | Rivers, streams, ponds, lakes, sea inlets, grottos and cave pools, wet and dry climate zones, terrain shaping, bank styles and materials | [36 - Hydrology](/iris/36-rivers) |
| Hydrology policy | Rainfall, pond density, climate zones and their wetness bounds, stream and pond permissions, fluid, water plants and shore biomes per area | [36b - Hydrology Policy](/iris/36b-river-policy) |
| Water inspection | `/iris find river`, the water view of Iris Studio and validation | [36c - Water Inspection](/iris/36c-river-inspection) |
| Image maps | Typed resources, applications, accepted PNG inputs, and the image map editor of Iris Studio | [37 - Image Maps](/iris/37-image-maps) |
| Image-map encodings | Grayscale and RGB heights, color legends, tolerance, alpha, and mask composition | [38 - Image Map Encodings](/iris/38-image-map-encodings) |
| Image-map reference | Complete JSON, axes, transforms, sampling, and `worldBoundary` | [43 - Image Map Configuration & Coordinates](/iris/43-image-map-config-coordinates) |
| Surfaces | Decorators, deposits, palettes | [16 - Surfaces, Decorators & Deposits](/iris/16-surfaces-decorators-deposits) |
| Procedural objects | Recipes for rocks, mushrooms, coral, crystals, ruins and other objects built from parts | [17 - Procedural Objects](/iris/17-procedural-objects) |
| Procedural trees | Crowns, roots, leaf decay, tree felling, saplings | [17b - Procedural Trees](/iris/17b-procedural-trees) |
| Procedural buildings | Houses and towers with rooms, furniture, themes and decay | [17c - Procedural Buildings](/iris/17c-procedural-buildings) |
| Structures overview | Objects, Iris structures and native structures | [18 - Structures Overview](/iris/18-structures-overview) |
| Objects | Creating and importing `.iob` | [19 - Objects](/iris/19-objects) |
| Object placement | Placing objects in biomes and regions | [20 - Object Placement](/iris/20-object-placement) |
| Generated structures | Towns, walled compounds, dungeons, rooms joined at their doors and other sites planned by Iris | [21c - Generated Structures](/iris/21c-generated-structures) |
| Built-in pack structures | Every generated structure of Overworld and Underworld and where it appears | [46 - Built-In Pack Structures](/iris/46-overworld-structures) |
| Built-in End pack | The main islands, biomes, End cities, dungeons and landmarks of the End pack | [46b - Built-In End Pack](/iris/46b-end-pack) |
| Native structures | Vanilla / datapack structures on Iris | [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks) |
| Vanilla passthrough | Enable, deny, or replace vanilla features, mobs, loot, saplings, and gameplay | [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough) |
| Mod worldgen | Mod features and biomes, worldgen catalog, borrowed dimension types, mod-dimension replacement | [48 - Mod Worldgen](/iris/48-mod-worldgen) |
| Datapacks | Where a datapack goes on a server, in singleplayer, in a studio world and in Iris Studio | [48a - Add Datapacks](/iris/48a-add-datapacks) |
| Datapack land | Regions with the land of Minecraft, a datapack or a mod, their borders, heights and contents | [48b - Datapack Land](/iris/48b-datapack-land) |
| Loot and entities | Pack entities, loot, spawners, markers | [23 - Loot](/iris/23-loot), [23b - Entities & Spawners](/iris/23b-entities-spawners), [23c - Markers](/iris/23c-markers) |
| Pack extensions | Reusable JSON snippets | [24 - Snippets](/iris/24-pack-mods-snippets) |
| Pack management | Studio worlds, hotload, download, validate, update-world | [25 - Pack Management](/iris/25-pack-management) |
| Datapack export | Turn a pack into a vanilla worldgen datapack with Iris Studio, for Minecraft 26.3 and later | [49 - Datapack Export](/iris/49-datapack-export) |
| Minimal pack example | Walkthrough | [26 - Example - Minimal Dimension](/iris/26-example-minimal-dimension) |
| Overworld example | Editing the bundled overworld | [27 - Example - Configuring Overworld](/iris/27-example-configuring-overworld) |
| Integrations | WorldEdit, Multiverse, Mythic, item plugins, tree feller, better boats | [28 - Integrations](/iris/28-integrations) |
| Client HUD | Client HUD controls and maps | [29 - Client HUD & Maps](/iris/29-client-hud-protocol) |
| Platform matrix | Bukkit vs Fabric / Forge / NeoForge differences | [30 - Platform Differences](/iris/30-platform-differences) |
| Multiverse | What Multiverse may and may not do with Iris worlds | [34 - Multiverse](/iris/34-multiverse) |
| API: setup | Bukkit public API dependency | [90 - API - Getting Started](/iris/90-api-getting-started) |
| API: terrain | Terrain query service | [91 - API - Terrain](/iris/91-api-terrain) |
| API: events | Engine and pregen events | [92 - API - World Events](/iris/92-api-world-events) |
| API: tree feller | Tree feller service | [93 - API - Tree Feller](/iris/93-api-tree-feller) |
| API: modded | Modded public API (`art.arcane.iris.modded.api`) | [94 - API - Modded](/iris/94-api-modded) |

## Content model

Seven terms carry most of the documentation.

| Term | What it is |
|---|---|
| Pack | A folder of JSON and `.iob` files under `packs/<key>/`. It needs at least one `dimensions/*.json` file |
| Dimension | The root config for one world type: height range, generation modes, which regions it uses, which vanilla content it lets through. One dimension file is one world's ruleset |
| Region / biome / generator | The authoring units under a dimension. Regions divide the map, biomes fill regions, generators produce the actual heightmap noise |
| Object / structure | Placed content. An object is a single saved build (`.iob`). A structure is either a town, compound, site, dungeon or assembly that Iris lays out, or a vanilla, datapack or mod structure that Iris lets through |
| Image map | A typed `image-maps/<key>.json` resource that decodes and places one canonical PNG as height, categorical, or mask data. Dimensions bind maps to generation applications |
| Studio world | A test world that reads the pack folder and loads your edits into new chunks. Iris deletes it when you close it. [Iris Studio](/iris/studio) is the editor for packs, in the browser and as an app |
| Generation history | A production world stores its pack history under `<dimensionRoot>/iris/generation/`. Include it in backups. Staged pack updates apply to new chunks after restart. See [05 - Concepts & Pack Layout](/iris/05-concepts-pack-layout) |
