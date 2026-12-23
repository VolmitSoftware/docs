---
title: "Biome Catalog"
description: "Paired atlas of the built-in Iris Overworld and Underworld biomes"
published: true
date: 2026-12-21T05:18:52.000Z
tags: "iris, biomes, overworld, underworld"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
Use this atlas to choose and configure biomes in the built-in Overworld and Underworld packs. Each entry lists its load key, selection weights, terrain settings, materials, decoration, and creatures. Paired entries show how the two packs use the same terrain with different materials and ecology.

Both packs use [named procedural recipes](/iris/17-procedural-objects) for trees, fungi, reef shapes, crystals, ruins and terrain formations. Follow a placement’s `place` key to the matching JSON file inside that pack. Paired recipes share shape settings and seeds where the designs match. Underworld uses Nether materials and adds its own formations. The hanging roots in Crystalized Overgrown and its child still size themselves to the local cave opening.

For biome configuration, see [13 - Biomes](/iris/13-biomes). To edit the built-in pack, see [27 - Configuring Overworld](/iris/27-example-configuring-overworld). The [terrain shaping reference](/iris/biomes/terrain-shaping) compares the shared 3D terrain profiles.

Both packs set `hydrology.density` to `0.5`, retaining half the eligible water-feature candidates while keeping their rainfall policies and configured sizes. Both also divide the land into wet and dry climate zones: streams and ponds start only in the wet zones, rivers from them run on through the dry land, and the volcanic biomes keep their lava water in every zone. Overworld river, pond, and lake beds mix gravel, sand, clay, and coarse dirt. Underworld beds mix blackstone, basalt, netherrack, and soul soil. Both palettes use `SIMPLEX` patches.

Overworld water beds grow seagrass, tall seagrass, and short kelp where water depth permits. Underworld lava beds have no aquatic plants. See the [Overworld treatment](/iris/biomes/overworld#water-beds-and-plants), [Underworld treatment](/iris/biomes/underworld#foundation-and-fluids), and [Hydrology](/iris/36-rivers) for configuration.

Each cave family has a pillar design in a main cave, a child passage or a dedicated chamber. Compare the broad flared supports in [Rocky Hollows](/iris/biomes/carving/rocky-cavebiome) with the taller columns in [Ice Ravine](/iris/biomes/carving/ice-ravine). [Underground streams](/iris/36-rivers#undergroundcavepools) can also appear outside the named galleries.

On Minecraft 26.4, compare the brittle ice and hanging icicles in [Ice Ravine](/iris/biomes/carving/ice-ravine) with the floor crystals in [Frost Shards](/iris/biomes/carving/frost-shards). Ordinary Overworld [amethyst geodes](/iris/biomes/carving/amethyst) can form independently of the Hollow Geode gallery.

## Catalog scope

Overworld has 376 reachable biome identities. Underworld shares 374 of them. The two spider variants are exclusive to Overworld.

| Kind | Count | Documentation treatment |
|---|---:|---|
| Direct land roots | 164 | One paired page per root |
| Direct sea roots | 21 | One paired page per root |
| Direct shore roots | 17 | Consolidated in [Shorelines](/iris/biomes/shorelines), with distinct variants called out |
| Region-selected cave roots | 51 | The 16 Prismatic colors share a page. Jungle, Ice Caves and Sulfur each include a second region-selected key on their page |
| Dimension-carving roots | 1 | The global Deep Dark page includes its descendants |
| Authored subterrain roots | 6 | One paired page per dimension-selected room biome |
| Child-only and floating-only variants | 116 | Included with a parent root rather than given an orphan page |

`mountain/shore/beach` and `vanilla/stony_shore` are available in both packs but are not selected by the built-in region lists. See [Shorelines](/iris/biomes/shorelines) for their materials and settings.

## Family navigation

| Family | Direct roots | Child-only variants | Scope |
|---|---:|---:|---|
| [Carving](/iris/biomes/carving) | 58 | 52 | Region cave selectors, six authored room roots and the dimension-level Deep Dark band |
| [Estranged](/iris/biomes/estranged) | 15 | 1 | Surreal woodlands, wetlands, and sculptural terrain |
| [Frozen](/iris/biomes/frozen) | 19 | 7 | Snow, ice, spruce, mountains, cold water, and shores |
| [Hot](/iris/biomes/hot) | 9 | 2 | Dunes, desert mountains, oases, warm water, and shores |
| [Magnetics](/iris/biomes/magnetics) | 6 | 1 | Metallic, glassy, frozen, fungal, and noise-driven terrain |
| [Mesa](/iris/biomes/mesa) | 6 | 7 | Plateaus, valleys, badlands, and shores |
| [Mountain](/iris/biomes/mountain) | 9 | 5 | Mountains, cliffs, highlands, forests, and shores |
| [Mushroom](/iris/biomes/mushroom) | 8 | 2 | Fungal land, water, and shoreline biomes |
| [Ocean](/iris/biomes/ocean) | 5 | 1 | Shared deep, dark, rich, warm, and shoreline roots |
| [Prismatics](/iris/biomes/prismatics) | 18 | 0 | Sixteen color families plus shared sea and shore roots |
| [Savanna](/iris/biomes/savanna) | 5 | 2 | Acacia, savanna, plateau, forest, and shore roots |
| [Swamp](/iris/biomes/swamp) | 13 | 7 | Marshes, mangroves, forests, lakes, oceans, and shores |
| [Temperate](/iris/biomes/temperate) | 31 | 12 | Plains, meadows, forests, waters, and shared shores |
| [Terralost](/iris/biomes/terralost) | 5 | 0 | Alpine, amethyst, and ancient-sand terrain |
| [Tropical](/iris/biomes/tropical) | 18 | 7 | Rainforests, islands, volcanoes, waters, and distinct shores |
| [Tundra](/iris/biomes/tundra) | 16 | 10 | Taiga, redwoods, alpine terrain, mountains, water, and shores |
| [Vanilla](/iris/biomes/vanilla) | 19 | 0 | Vanilla-compatible roots mixed into Iris selectors |

The [Sulfur Galleries and Hollows](/iris/biomes/carving/sulfur) require Minecraft 26.2. The cave root and its child contain short sulfur spikes, taller clusters, mineral pools, banded spires and short hanging mineral drips. Rare dimension-selected sulfur chambers surround shallow lava basins with irregular mineral banks. Overworld uses native sulfur cubes and water pools with occasional geysers; Underworld keeps the same geometry with lava pools and Nether ecology.

Use the regional tables for [Jungle](/iris/biomes/carving/jungle), [Ice Caves](/iris/biomes/carving/ice-caves) and [Sulfur](/iris/biomes/carving/sulfur) to select their smaller variants directly. Each can also appear as a child of its main cave.

The [Carving family](/iris/biomes/carving#authored-room-selection) includes 42 bounded features in each pack. The 33 galleries use existing cave biomes for their rooms and child passages. The other nine features include cenotes, a fault and lava tubes. Select a gallery by ID with `/iris goto cave stillwater-shelf`. The regional cave and the gallery can share a biome while having different shapes.

Overworld [Tundra Autumn and its extended variant](/iris/biomes/tundra/autumn) scatter red shrubs on grass blocks, coarse dirt, and podzol, alongside the red shrub ground cover in the four poplar biomes. These plants require Minecraft 26.3 or newer.

Overworld adds Minecraft 26.4 content. The [Ice Caves](/iris/biomes/carving/ice-caves) cave biome uses `minecraft:ice_caves` as its vanilla derivative, so frostbite mobs spawn there, and is decorated with icicles, ice crystals, brittle ice, calcite and packed ice. Ice-hosted ore deposits are new, frozen surface biomes gain brittle ice and icicles, golden dandelions are added, polished and chiseled sulfur and cinnabar serve as accents, and loot can include the ice ball and the Flurry music disc. The dimension's [`blockFallbacks`](/iris/11-dimensions#version-content-fallbacks-blockfallbacks) table keeps the pack generating on 26.1.2 through 26.3: icicles and ice crystals become air, and brick and chiseled variants become their base block.

Underworld Ice Caves and Underworld Ice Cave Hollows share the Overworld cave geometry in the Frozen and Tundra regions. Soul soil, quartz, soul sand and bone replace the ice, calcite and snow, bone and basalt spikes replace the icicles, and soul fire and shroomlight replace the ice crystals. Underworld adds no ice-cave ore passes, and its `blockFallbacks` table covers the sulfur and cinnabar blocks for 26.1.2 through 26.3.

Overworld wildlife and hostile mobs follow each biome's native derivative spawn table and Minecraft's spawning rules. The [Swamp](/iris/biomes/swamp#ecology), [Temperate](/iris/biomes/temperate#ecology), [Tropical](/iris/biomes/tropical#ecology), and [Mushroom](/iris/biomes/mushroom#ecology) entries describe these native biome identities.

Procedural trees in the [Estranged woodlands](/iris/biomes/estranged) use compact taproots, buttress roots, or wetland stilt roots. [Spindlewood](/iris/biomes/estranged/spindlewood) uses two-block taproots. [Pallid spindles](/iris/biomes/estranged/pallid-necropolis) use three-block buttress roots with a `1.5`-block flare. Each biome entry lists its root settings, which match between packs while tree materials remain distinct.

## Read the atlas

Compare the continuous columns in [Ice Caves](/iris/biomes/carving/ice-caves), the sandstone roof of [Sunken Oasis Hollows](/iris/biomes/carving/sand-hollows) and the hanging growth in [Lush Caves](/iris/biomes/carving/lush). The [Deep Dark](/iris/biomes/carving/standard-deepdark) meets the regional caves along a rolling, patchy boundary. Inside the band, City Basin opens into broad rooms while the Dark Depths side passages have more tightly folded walls.

The [cave families](/iris/biomes/carving) list their `caves/` keys for both packs. Follow the noise key for density and object placement, then the shape key for chambers, tunnels and pillars. Regional cave children have individual layouts even when they share a noise profile. The [Ice Spikes](/iris/biomes/frozen/ice-spikes) entry shows how a surface biome can also select an underground design.

- [Overworld](/iris/biomes/overworld) explains the normal-world environment, selection graph, terrain scale, water, ores, and native structure policy.
- [Underworld](/iris/biomes/underworld) explains the coordinate-compatible Nether treatment, lava, lighting, materials, ecology, and lack of a Nether roof.
- [Shorelines](/iris/biomes/shorelines) collects the short transition biomes that do not need individual pages.
- Individual entries live at `/iris/biomes/<load-key>`. For example, `temperate/plains` is [Temperate Plains](/iris/biomes/temperate/plains), while `carving/standard-deepdark` is [the global Deep Dark family](/iris/biomes/carving/standard-deepdark).

An atlas page lists every region and selection role that can choose the root. Repeated entries are reported as effective weighting because repeated keys in a region or child list are intentional selection weight, not harmless duplication. Child cycles and self-references are described without expanding them forever.

## What counts as in use

Reachability begins at the active dimension file. It follows region land, sea, shore, and cave lists, dimension carving, authored `subterrainFeatures`, children, floating targets, carving references, and the `hydrologyPolicy.shoreBiomes` that a `shoreBiomeWidth` above `0` places while hydrology is enabled. A file outside this graph is omitted even if it parses successfully.

This distinction matters when editing a pack. An authored biome can validate yet never generate because nothing selects it. Use [13 - Biomes](/iris/13-biomes) for the configuration contract and [27 - Example - Configuring Overworld](/iris/27-example-configuring-overworld) for the editing workflow.

## Inspect a biome in game

On Bukkit-family servers:

```none
/iris find biome <load-key>
/iris goto cave ice-caves teleport=false
/iris goto cave shapes/frozen/ice-caves teleport=false
/iris goto cave frost-vaults radius=8192 teleport=false
/iris what biome
```

On Fabric, Forge, and NeoForge, `/iris goto biome <load-key>` is the equivalent locator alias. Generate fresh chunks before judging a pack edit; existing chunks keep their previous terrain and biome data.
