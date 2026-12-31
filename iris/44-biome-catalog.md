---
title: "Biome Catalog"
description: "Paired atlas of the built-in Iris Overworld and Underworld biomes"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biomes, overworld, underworld"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
Use this atlas to choose and configure biomes in the built-in Overworld and Underworld packs. Each entry lists its load key, selection weights, terrain settings, materials, decoration, and creatures. Paired entries show how the two packs use the same terrain with different materials and ecology.

![A wooded valley, on the left in the Overworld and on the right in the Underworld: green oaks on one side, red trees with lights on the other](https://media.volmitsoftware.com/iris-assets/biomes/both.webp)

## All 386 biomes in pictures

The [Biome Gallery](/iris/biomes/gallery) shows every biome of both packs on one page. Jump to a family: [Carving](/iris/biomes/gallery#carving) (110), [Estranged](/iris/biomes/gallery#estranged) (16), [Fallen Lands](/iris/biomes/gallery#fallen-lands) (11), [Frozen](/iris/biomes/gallery#frozen) (26), [Hot](/iris/biomes/gallery#hot) (11), [Magnetics](/iris/biomes/gallery#magnetics) (7), [Mesa](/iris/biomes/gallery#mesa) (13), [Mountain](/iris/biomes/gallery#mountain) (14), [Mushroom](/iris/biomes/gallery#mushroom) (10), [Ocean](/iris/biomes/gallery#ocean) (6), [Prismatics](/iris/biomes/gallery#prismatics) (18), [Savanna](/iris/biomes/gallery#savanna) (7), [Swamp](/iris/biomes/gallery#swamp) (19), [Temperate](/iris/biomes/gallery#temperate) (43), [Terralost](/iris/biomes/gallery#terralost) (5), [Tropical](/iris/biomes/gallery#tropical) (25), [Tundra](/iris/biomes/gallery#tundra) (26), [Vanilla](/iris/biomes/gallery#vanilla) (19).

Both packs use [named procedural objects](/iris/17-procedural-objects) for trees, rocks, undergrowth, fungi, reefs, crystals, remains and terrain formations. Follow a placement’s `place` key to the matching JSON file inside that pack. Both packs use the same keys, and Underworld builds them of Nether materials. [17b - Procedural Trees](/iris/17b-procedural-trees#trees-of-the-built-in-packs) lists the trees of every biome. The hanging roots in Crystalized Overgrown and its child still size themselves to the local cave opening.

For biome configuration, see [13 - Biomes](/iris/13-biomes). To edit the built-in pack, see [27 - Configuring Overworld](/iris/27-example-configuring-overworld). The [terrain shaping reference](/iris/biomes/terrain-shaping) compares the shared 3D terrain profiles.

Both packs set `hydrology.density` to `0.5`, retaining half the eligible water-feature candidates while keeping their rainfall policies and configured sizes. Both also divide the land into wet and dry climate zones: streams and ponds start only in the wet zones, rivers from them run on through the dry land, and the volcanic biomes keep their lava in every zone. The Fallen Lands stay damp in the dry zones too, see [Hydrology Policy](/iris/36b-river-policy#managed-pack-policies). Overworld river, pond, and lake beds mix gravel, sand, clay, and coarse dirt. Underworld beds mix blackstone, basalt, netherrack, and soul soil. Both palettes use `SIMPLEX` patches.

Overworld water beds grow seagrass, tall seagrass, and short kelp where water depth permits. Underworld lava beds have no aquatic plants. See the [Overworld treatment](/iris/biomes/overworld#water-beds-and-plants), [Underworld treatment](/iris/biomes/underworld#foundation-and-fluids), and [Hydrology](/iris/36-rivers) for configuration.

Each cave family has a pillar design in a main cave, a child passage or a dedicated chamber. Compare the broad flared supports in [Rocky Hollows](/iris/biomes/carving/rocky-cavebiome) with the close, thin pillars of the [Ice Forest](/iris/biomes/carving/ice). [Underground streams](/iris/36-rivers#undergroundcavepools) can also appear outside the named galleries.

On Minecraft 26.4, compare the brittle ice and hanging icicles of the [Frozen Falls with the crystals of the Needle Thicket](/iris/biomes/carving/ice). Ordinary Overworld [amethyst geodes](/iris/biomes/carving/amethyst) can form independently of the Hollow Geode gallery.

## Catalog scope

Both packs have the same 386 reachable biome identities.

| Kind | Count | Documentation treatment |
|---|---:|---|
| Direct land roots | 169 | One paired page per root |
| Direct sea roots | 23 | One paired page per root |
| Direct shore roots | 18 | Consolidated in [Shorelines](/iris/biomes/shorelines), with distinct variants called out |
| Region-selected cave roots | 40 | The 16 Prismatic colors share a page. Underworld also selects `carving/mixed-sandstone`, a child of Sandstone |
| Dimension-carving roots | 1 | The global Deep Dark page includes its descendants |
| Authored subterrain roots | 2 | One paired page per dimension-selected room biome. Rooms that use a child of a cave root are on the page of that root |
| Child-only and floating-only variants | 133 | Included with a parent root rather than given an orphan page |

## Family navigation

| Family | Picture | Direct roots | Child-only variants | Scope |
|---|---|---:|---:|---|
| [Carving](/iris/biomes/carving) | ![Carving, on the left in the Overworld and on the right in the Underworld](https://media.volmitsoftware.com/iris-assets/biomes/families/carving.webp) | 41 | 69 | Region cave selectors, two authored room roots and the dimension-level Deep Dark band |
| [Estranged](/iris/biomes/estranged) | ![Estranged, on the left in the Overworld and on the right in the Underworld](https://media.volmitsoftware.com/iris-assets/biomes/families/estranged.webp) | 15 | 1 | Surreal woodlands, wetlands, and sculptural terrain |
| [Fallen Lands](/iris/biomes/fallen) | ![Fallen Lands, on the left in the Overworld and on the right in the Underworld](https://media.volmitsoftware.com/iris-assets/biomes/families/fallen.webp) | 11 | 0 | Green, quiet land with a few colossal hands of stone and wood, with its own seas, shore and caves |
| [Frozen](/iris/biomes/frozen) | ![Frozen, on the left in the Overworld and on the right in the Underworld](https://media.volmitsoftware.com/iris-assets/biomes/families/frozen.webp) | 19 | 7 | Snow, ice, spruce, mountains, cold water, and shores |
| [Hot](/iris/biomes/hot) | ![Hot, on the left in the Overworld and on the right in the Underworld](https://media.volmitsoftware.com/iris-assets/biomes/families/hot.webp) | 9 | 2 | Dunes, desert mountains, oases, warm water, and shores |
| [Magnetics](/iris/biomes/magnetics) | ![Magnetics, on the left in the Overworld and on the right in the Underworld](https://media.volmitsoftware.com/iris-assets/biomes/families/magnetics.webp) | 6 | 1 | Metallic, glassy, frozen, fungal, and noise-driven terrain |
| [Mesa](/iris/biomes/mesa) | ![Mesa, on the left in the Overworld and on the right in the Underworld](https://media.volmitsoftware.com/iris-assets/biomes/families/mesa.webp) | 6 | 7 | Plateaus, valleys, badlands, and shores |
| [Mountain](/iris/biomes/mountain) | ![Mountain, on the left in the Overworld and on the right in the Underworld](https://media.volmitsoftware.com/iris-assets/biomes/families/mountain.webp) | 9 | 5 | Mountains, cliffs, highlands, and forests |
| [Mushroom](/iris/biomes/mushroom) | ![Mushroom, on the left in the Overworld and on the right in the Underworld](https://media.volmitsoftware.com/iris-assets/biomes/families/mushroom.webp) | 8 | 2 | Fungal land, water, and shoreline biomes |
| [Ocean](/iris/biomes/ocean) | ![Ocean, on the left in the Overworld and on the right in the Underworld](https://media.volmitsoftware.com/iris-assets/biomes/families/ocean.webp) | 5 | 1 | Shared deep, dark, rich, warm, and shoreline roots |
| [Prismatics](/iris/biomes/prismatics) | ![Prismatics, on the left in the Overworld and on the right in the Underworld](https://media.volmitsoftware.com/iris-assets/biomes/families/prismatics.webp) | 18 | 0 | Sixteen color families plus shared sea and shore roots |
| [Savanna](/iris/biomes/savanna) | ![Savanna, on the left in the Overworld and on the right in the Underworld](https://media.volmitsoftware.com/iris-assets/biomes/families/savanna.webp) | 5 | 2 | Acacia, savanna, plateau, forest, and shore roots |
| [Swamp](/iris/biomes/swamp) | ![Swamp, on the left in the Overworld and on the right in the Underworld](https://media.volmitsoftware.com/iris-assets/biomes/families/swamp.webp) | 12 | 7 | Marshes, mangroves, forests, lakes, oceans, and shores |
| [Temperate](/iris/biomes/temperate) | ![Temperate, on the left in the Overworld and on the right in the Underworld](https://media.volmitsoftware.com/iris-assets/biomes/families/temperate.webp) | 31 | 12 | Plains, meadows, forests, waters, and shared shores |
| [Terralost](/iris/biomes/terralost) | ![Terralost, on the left in the Overworld and on the right in the Underworld](https://media.volmitsoftware.com/iris-assets/biomes/families/terralost.webp) | 5 | 0 | Alpine, amethyst, and ancient-sand terrain |
| [Tropical](/iris/biomes/tropical) | ![Tropical, on the left in the Overworld and on the right in the Underworld](https://media.volmitsoftware.com/iris-assets/biomes/families/tropical.webp) | 18 | 7 | Rainforests, islands, volcanoes, waters, and distinct shores |
| [Tundra](/iris/biomes/tundra) | ![Tundra, on the left in the Overworld and on the right in the Underworld](https://media.volmitsoftware.com/iris-assets/biomes/families/tundra.webp) | 16 | 10 | Taiga, redwoods, alpine terrain, mountains, water, and shores |
| [Vanilla](/iris/biomes/vanilla) | ![Vanilla, on the left in the Overworld and on the right in the Underworld](https://media.volmitsoftware.com/iris-assets/biomes/families/vanilla.webp) | 19 | 0 | Vanilla-compatible roots mixed into Iris selectors |

The [Sulfur Galleries](/iris/biomes/carving/sulfur) use Minecraft 26.2 blocks. Their five child caves contain stepped springs, wide bubbling pools, banded spires, dense spikes and cinnabar veins. Rare dimension-selected chimney fields surround a shallow basin. Overworld uses native sulfur cubes and water; Underworld keeps the same geometry with blackstone, lava and Nether ecology.

The [Ice](/iris/biomes/carving/ice), [Moss](/iris/biomes/carving/moss) and [Sulfur](/iris/biomes/carving/sulfur) galleries lead into large halls, and each hall belongs to one of the children of its family.

The [Carving family](/iris/biomes/carving#authored-room-selection) includes 35 bounded features in Overworld and 36 in Underworld. The galleries, 28 in Overworld and 29 in Underworld, use existing cave biomes for their rooms and child passages. The other seven features are six cenotes and a fault. Select a gallery by ID with `/iris goto cave stillwater-shelf`. The regional cave and the gallery can share a biome while having different shapes.

[Tundra Autumn](/iris/biomes/tundra/autumn), the [redwoods](/iris/biomes/tundra/redwood-forest) and the [sequoias](/iris/biomes/tundra/sequia-redwoods) of Overworld have red, orange and golden crowns. The colors change from patch to patch and from tree to tree.

Red shrubs grow in the autumn-colored woods of Overworld, such as [Tundra Autumn](/iris/biomes/tundra/autumn), the taigas and the four poplar biomes. They need Minecraft 26.3. Older versions show a bush or a fern instead.

Overworld adds Minecraft 26.4 content. The [Ice Galleries](/iris/biomes/carving/ice) and their children use `minecraft:ice_caves` as their vanilla derivative, so frostbite mobs spawn there, and are decorated with icicles, ice crystals, brittle ice, calcite and packed ice. Frozen surface biomes gain brittle ice and icicles, golden dandelions are added, polished and chiseled sulfur and cinnabar serve as accents, and loot can include the ice ball and the Flurry music disc. The dimension's [`blockFallbacks`](/iris/11-dimensions#version-content-fallbacks-blockfallbacks) table keeps every biome, tree and building of the pack on 1.21.1 through 26.3: icicles, ice crystals and leaf litter become air, brick and chiseled variants become their base block, copper furnishings become iron or plain copper, and pale oak becomes acacia bark with dark oak leaves.

The Underworld Ice Galleries share the Overworld cave geometry in the Frozen and Tundra regions. Soul soil, soul sand, smooth basalt and quartz replace the ice, snow and calcite, and diorite walls replace the icicles. The `blockFallbacks` table of Underworld covers 1.21.1 through 26.3 in the same way.

Overworld wildlife and hostile mobs follow each biome's native derivative spawn table and Minecraft's spawning rules. Biomes with their own `spawns` add to that table. The [Fallen Lands](/iris/biomes/fallen#ecology), [Swamp](/iris/biomes/swamp#ecology), [Temperate](/iris/biomes/temperate#ecology), [Tropical](/iris/biomes/tropical#ecology), and [Mushroom](/iris/biomes/mushroom#ecology) entries describe these native biome identities.

[The Fallen Lands](/iris/biomes/fallen) are green ridges, karst, hills, woods and a mire, in which a few hands up to 125 blocks high stand. Single fingers and the bones of something as large lie between them.

Procedural trees in the [Estranged woodlands](/iris/biomes/estranged) range from giant baobabs on [buttress roots](/iris/17b-procedural-trees#roots) to stiltroots standing in shallow water. Their procedural objects are in `procedural/trees/estranged/` of each pack. Both packs use the same shapes in different blocks.

## Read the atlas

Compare the pillars of the [Ice Galleries](/iris/biomes/carving/ice), the sandstone roof of [Sunken Oasis Hollows](/iris/biomes/carving/sand-hollows) and the hanging growth in the [Moss Galleries](/iris/biomes/carving/moss). The [Deep Dark](/iris/biomes/carving/standard-deepdark) meets the regional caves along a rolling, patchy boundary. Inside the band, City Basin opens into broad rooms while the Dark Depths side passages have more tightly folded walls.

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
/iris goto cave ice teleport=false
/iris goto cave shapes/ice/galleries teleport=false
/iris goto cave frost-vaults radius=8192 teleport=false
/iris what biome
```

On Fabric, Forge, and NeoForge, `/iris goto biome <load-key>` is the equivalent locator alias. Generate fresh chunks before judging a pack edit; existing chunks keep their previous terrain and biome data.
