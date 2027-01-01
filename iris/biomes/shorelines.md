---
title: "Shorelines"
description: "Paired atlas reference for 18 direct shoreline roots"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, shore"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

Overworld and Underworld each expose 18 direct shore roots. This consolidated reference keeps ordinary beaches together while preserving every load key, regional selection slot and materially distinct shoreline treatment.

The Frozen Beach large-formation entries use organic supports with a 96-block scan. Overworld uses packed ice supports, and Underworld retains its Nether materials.

Overworld shoreline wildlife follows each biome's native derivative spawn table. See [Tropical ecology](/iris/biomes/tropical#ecology).

## Shoreline selection

Biome and region `rarity` values contribute relative weight as `1 / rarity`. Each selected shore key appears once in each named regional list; the fraction is its conditional slot share within that region, not a whole-world probability.

| Key | Overworld regions and slots | Underworld regions and slots | Biome rarity | Overworld / Underworld primary palettes |
|-----|-----------------------------|------------------------------|--------------|-----------------------------------------|
| `fallen/shore/fingertip-beach` | `fallen-lands` (1/1 slots; region rarity 14, weight `1/14`) | `fallen-lands` (1/1 slots; region rarity 14, weight `1/14`) | `1` / `1` | `minecraft:gravel`, `minecraft:mud`, `minecraft:andesite`, `minecraft:moss_block`, `minecraft:coarse_dirt`, and 1 more / `minecraft:blackstone`, `minecraft:gravel`, `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:basalt` |
| `frozen/shore/beach` | `frozen` (1/1 slots; region rarity 1, weight `1/1`) | `frozen` (1/1 slots; region rarity 1, weight `1/1`) | `1` / `1` | `minecraft:snow_block`, `minecraft:grass_block`, `minecraft:dirt`, `minecraft:packed_ice`, `minecraft:brittle_ice` / `minecraft:blackstone`, `minecraft:basalt`, `minecraft:magma_block` |
| `hot/shore/beach` | `hot` (1/4 slots; region rarity 3, weight `1/3`) | `hot` (1/4 slots; region rarity 3, weight `1/3`) | `1` / `1` | `minecraft:sand`, `minecraft:dirt`, `minecraft:smooth_sandstone` / `minecraft:blackstone`, `minecraft:smooth_basalt` |
| `hot/shore/beach-grass` | `hot` (1/4 slots; region rarity 3, weight `1/3`) | `hot` (1/4 slots; region rarity 3, weight `1/3`) | `1` / `1` | `minecraft:grass_block`, `minecraft:dirt`, `minecraft:smooth_sandstone`, `minecraft:sand` / `minecraft:basalt`, `minecraft:blackstone`, `minecraft:smooth_basalt` |
| `mesa/shore/beach` | `hot` (1/4 slots; region rarity 3, weight `1/3`) | `hot` (1/4 slots; region rarity 3, weight `1/3`) | `1` / `1` | `minecraft:red_sand`, `minecraft:red_sandstone` / `minecraft:blackstone`, `minecraft:smooth_basalt` |
| `mushroom/shore/beach` | `mushroom` (1/1 slots; region rarity 15, weight `1/15`) | `mushroom` (1/1 slots; region rarity 15, weight `1/15`) | `1` / `1` | `minecraft:stone`, `minecraft:andesite`, `minecraft:dirt` / `minecraft:blackstone`, `minecraft:basalt` |
| `ocean/shore/beach` | `magnetics` (1/2 slots; region rarity 15, weight `1/15`); `temperate` (1/3 slots; region rarity 1, weight `1/1`) | `magnetics` (1/2 slots; region rarity 15, weight `1/15`); `temperate` (1/3 slots; region rarity 1, weight `1/1`) | `1` / `1` | `minecraft:grass_block`, `minecraft:dirt`, `minecraft:coarse_dirt`, `minecraft:stone`, `minecraft:andesite` / `minecraft:basalt`, `minecraft:blackstone` |
| `prismatics/shore` | `prismatics` (1/1 slots; region rarity 20, weight `1/20`) | `prismatics` (1/1 slots; region rarity 20, weight `1/20`) | `1` / `1` | `minecraft:calcite`, `minecraft:diorite`, `minecraft:red_sand`, `minecraft:red_sandstone`, `minecraft:magenta_terracotta`, and 27 more / `minecraft:calcite`, `minecraft:diorite`, `minecraft:orange_terracotta`, `minecraft:red_sandstone`, `minecraft:magenta_terracotta`, and 24 more |
| `savanna/shore/beach` | `hot` (1/4 slots; region rarity 3, weight `1/3`) | `hot` (1/4 slots; region rarity 3, weight `1/3`) | `1` / `1` | `minecraft:sand`, `minecraft:grass_block`, `minecraft:dirt`, `minecraft:coarse_dirt`, `minecraft:stone`, and 1 more / `minecraft:basalt`, `minecraft:blackstone` |
| `swamp/shore/beach` | `swamp` (1/1 slots; region rarity 2, weight `1/2`) | `swamp` (1/1 slots; region rarity 2, weight `1/2`) | `1` / `1` | `minecraft:coarse_dirt`, `minecraft:mud` / `minecraft:blackstone` |
| `temperate/shore/beach` | `estranged` (1/2 slots; region rarity 1, weight `1/1`); `forests` (1/2 slots; region rarity 1, weight `1/1`); `magnetics` (1/2 slots; region rarity 15, weight `1/15`); `temperate` (1/3 slots; region rarity 1, weight `1/1`) | `estranged` (1/2 slots; region rarity 1, weight `1/1`); `forests` (1/2 slots; region rarity 1, weight `1/1`); `magnetics` (1/2 slots; region rarity 15, weight `1/15`); `temperate` (1/3 slots; region rarity 1, weight `1/1`) | `1` / `1` | `minecraft:sand`, `minecraft:sandstone` / `minecraft:blackstone`, `minecraft:smooth_basalt` |
| `temperate/shore/oak-beach` | `estranged` (1/2 slots; region rarity 1, weight `1/1`); `forests` (1/2 slots; region rarity 1, weight `1/1`); `temperate` (1/3 slots; region rarity 1, weight `1/1`) | `estranged` (1/2 slots; region rarity 1, weight `1/1`); `forests` (1/2 slots; region rarity 1, weight `1/1`); `temperate` (1/3 slots; region rarity 1, weight `1/1`) | `1` / `1` | `minecraft:grass_block`, `minecraft:sand`, `minecraft:dirt`, `minecraft:coarse_dirt`, `minecraft:stone`, and 1 more / `minecraft:blackstone`, `minecraft:basalt` |
| `tropical/beach` | `tropical` (1/4 slots; region rarity 2, weight `1/2`) | `tropical` (1/4 slots; region rarity 2, weight `1/2`) | `1` / `1` | `minecraft:sand`, `minecraft:dirt`, `minecraft:smooth_sandstone` / `minecraft:blackstone`, `minecraft:smooth_basalt` |
| `tropical/beach-bamboo` | `tropical` (1/4 slots; region rarity 2, weight `1/2`) | `tropical` (1/4 slots; region rarity 2, weight `1/2`) | `1` / `1` | `minecraft:sand`, `minecraft:dirt`, `minecraft:smooth_sandstone` / `minecraft:blackstone`, `minecraft:smooth_basalt` |
| `tropical/beach-charred` | `tropical` (1/4 slots; region rarity 2, weight `1/2`) | `tropical` (1/4 slots; region rarity 2, weight `1/2`) | `1` / `1` | `minecraft:smooth_basalt`, `minecraft:blackstone`, `minecraft:dirt`, `minecraft:smooth_sandstone` / `minecraft:blackstone`, `minecraft:smooth_basalt` |
| `tropical/island-beach` | `tropical` (1/4 slots; region rarity 2, weight `1/2`) | `tropical` (1/4 slots; region rarity 2, weight `1/2`) | `1` / `1` | `minecraft:sand`, `minecraft:dirt`, `minecraft:smooth_sandstone` / `minecraft:blackstone`, `minecraft:smooth_basalt` |
| `tundra/shore/beach` | `terralost` (1/1 slots; region rarity 5, weight `1/5`); `tundra` (1/2 slots; region rarity 2, weight `1/2`) | `terralost` (1/1 slots; region rarity 5, weight `1/5`); `tundra` (1/2 slots; region rarity 2, weight `1/2`) | `1` / `1` | `minecraft:sand`, `minecraft:dirt` / `minecraft:blackstone` |
| `tundra/shore/beach-stone` | `tundra` (1/2 slots; region rarity 2, weight `1/2`) | `tundra` (1/2 slots; region rarity 2, weight `1/2`) | `1` / `1` | `minecraft:stone`, `minecraft:andesite`, `minecraft:dirt` / `minecraft:blackstone`, `minecraft:basalt` |

## Shared paired behavior

Both packs use the same shoreline load keys, generator bands and procedural objects. Only the shipwrecks differ: they lie stranded on Overworld shores and sunken on Underworld shores. Overworld treatments use sand, sandstone, dirt, grass, snow, ice, stone, mushroom or color-specific shore materials. Underworld treatments retain the geometric identity but replace those surfaces, plants and rocks with blackstone, basalt, soul materials, magma and Nether fungi, and add ash effects and their own biome colors. The Underworld shore files also attach Nether surface/cave spawners.

## Pictures

| Biome | Overworld | Underworld |
|---|---|---|
| `fallen/shore/fingertip-beach` | [![Fingertip Beach in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/fallen-shore-fingertip-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/fallen-shore-fingertip-beach.webp) | [![Fingertip Beach in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/fallen-shore-fingertip-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/fallen-shore-fingertip-beach.webp) |
| `frozen/shore/beach` | [![Frozen Beach in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/frozen-shore-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-shore-beach.webp) | [![Frozen Beach in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/frozen-shore-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-shore-beach.webp) |
| `hot/shore/beach` | [![Hot Beach in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/hot-shore-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/hot-shore-beach.webp) | [![Hot Beach in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/hot-shore-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/hot-shore-beach.webp) |
| `hot/shore/beach-grass` | [![Hot Beach Grass in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/hot-shore-beach-grass.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/hot-shore-beach-grass.webp) | [![Hot Beach Grass in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/hot-shore-beach-grass.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/hot-shore-beach-grass.webp) |
| `mesa/shore/beach` | [![Mesa beach in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/mesa-shore-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mesa-shore-beach.webp) | [![Mesa beach in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/mesa-shore-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mesa-shore-beach.webp) |
| `mushroom/shore/beach` | [![Mushroom Beach in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/mushroom-shore-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mushroom-shore-beach.webp) | [![Mushroom Beach in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/mushroom-shore-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mushroom-shore-beach.webp) |
| `ocean/shore/beach` | [![Ocean Beach in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/ocean-shore-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/ocean-shore-beach.webp) | [![Ocean Beach in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/ocean-shore-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/ocean-shore-beach.webp) |
| `prismatics/shore` | [![Prismatics Shore in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/prismatics-shore.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/prismatics-shore.webp) | [![Prismatics Shore in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/prismatics-shore.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/prismatics-shore.webp) |
| `savanna/shore/beach` | [![Savanna Beach in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/savanna-shore-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/savanna-shore-beach.webp) | [![Savanna Beach in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/savanna-shore-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/savanna-shore-beach.webp) |
| `swamp/shore/beach` | [![Swamp Beach in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/swamp-shore-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-shore-beach.webp) | [![Swamp Beach in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/swamp-shore-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-shore-beach.webp) |
| `temperate/shore/beach` | [![Temperate Beach in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/temperate-shore-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-shore-beach.webp) | [![Temperate Beach in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/temperate-shore-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-shore-beach.webp) |
| `temperate/shore/oak-beach` | [![Temperate Oak Beach in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/temperate-shore-oak-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-shore-oak-beach.webp) | [![Temperate Oak Beach in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/temperate-shore-oak-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-shore-oak-beach.webp) |
| `tropical/beach` | [![Tropical Beach in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tropical-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-beach.webp) | [![Tropical Beach in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tropical-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-beach.webp) |
| `tropical/beach-bamboo` | [![Tropical Beach Bamboo in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tropical-beach-bamboo.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-beach-bamboo.webp) | [![Tropical Beach Bamboo in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tropical-beach-bamboo.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-beach-bamboo.webp) |
| `tropical/beach-charred` | [![Tropical Beach Charred in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tropical-beach-charred.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-beach-charred.webp) | [![Tropical Beach Charred in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tropical-beach-charred.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-beach-charred.webp) |
| `tropical/island-beach` | [![Tropical Island Beach in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tropical-island-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-island-beach.webp) | [![Tropical Island Beach in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tropical-island-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-island-beach.webp) |
| `tundra/shore/beach` | [![Tundra Beach in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tundra-shore-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-shore-beach.webp) | [![Tundra Beach in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tundra-shore-beach.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-shore-beach.webp) |
| `tundra/shore/beach-stone` | [![Tundra Stone Beach in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tundra-shore-beach-stone.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-shore-beach-stone.webp) | [![Tundra Stone Beach in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tundra-shore-beach-stone.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-shore-beach-stone.webp) |

## Materially distinct shoreline spotlights

### Fallen shore

The shore of The Fallen Lands lies along its seas and also follows its rivers, ponds and lakes, because the region sets a shore biome width. Rows of fingertips come out of the mud and gravel, and single bones lie between them.

**`fallen/shore/fingertip-beach`: Fingertip Beach.** `plain` maps to `-4..2` relative to the dimension fluid height. Overworld uses `minecraft:gravel`, `minecraft:mud`, `minecraft:andesite`, `minecraft:moss_block`, `minecraft:coarse_dirt`, `minecraft:stone` and decorates with `minecraft:dead_bush`, `minecraft:short_dry_grass`, `minecraft:leaf_litter`. Underworld uses `minecraft:blackstone`, `minecraft:gravel`, `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:basalt` without decorators.

### Frozen beach

This is the pack's snow-and-ice shoreline rather than a recolored sand beach.

**`frozen/shore/beach`: Frozen Beach.** `plain` maps to `-5..1` relative to the dimension fluid height. Overworld uses `minecraft:snow_block`, `minecraft:grass_block`, `minecraft:dirt`, `minecraft:packed_ice`, `minecraft:brittle_ice` and decorates with `minecraft:snow`, `minecraft:stone_button`, `minecraft:short_dry_grass`. Underworld uses `minecraft:blackstone`, `minecraft:basalt`, `minecraft:magma_block` and decorates with `minecraft:polished_blackstone_button`, `minecraft:bone_block`.

### Hot, grassy, mesa and savanna shores

These four share the Hot region but differ in surface mix and vegetation, so their keys are not interchangeable.

**`hot/shore/beach`: Hot Beach.** `plain` maps to `0..1` relative to the dimension fluid height. Overworld uses `minecraft:sand`, `minecraft:dirt`, `minecraft:smooth_sandstone` and decorates with `minecraft:sugar_cane`, `minecraft:turtle_egg`, `minecraft:jungle_button`, `minecraft:tall_dry_grass`, `minecraft:dead_bush`. Underworld uses `minecraft:blackstone`, `minecraft:smooth_basalt` and decorates with `minecraft:basalt`, `minecraft:magma_block`, `minecraft:crimson_button`, `minecraft:fire`.

**`hot/shore/beach-grass`: Hot Beach Grass.** `plain` maps to `0..1` relative to the dimension fluid height. Overworld uses `minecraft:grass_block`, `minecraft:dirt`, `minecraft:smooth_sandstone`, `minecraft:sand` and decorates with `minecraft:sugar_cane`, `minecraft:short_grass`, `minecraft:short_dry_grass`, `minecraft:tall_dry_grass`, `minecraft:tall_grass`, `minecraft:bush`, `minecraft:dandelion`, `minecraft:azure_bluet`, and 1 more. Underworld uses `minecraft:basalt`, `minecraft:blackstone`, `minecraft:smooth_basalt` and decorates with `minecraft:basalt`, `minecraft:crimson_button`, `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:fire`.

**`mesa/shore/beach`: Mesa beach.** `plain` maps to `0..1` relative to the dimension fluid height. Overworld uses `minecraft:red_sand`, `minecraft:red_sandstone` and decorates with `minecraft:sugar_cane`, `minecraft:short_dry_grass`, `minecraft:tall_dry_grass`, `minecraft:dead_bush`, `minecraft:cactus`. Underworld uses `minecraft:blackstone`, `minecraft:smooth_basalt` and decorates with `minecraft:basalt`, `minecraft:fire`, `minecraft:polished_blackstone_button`.

**`savanna/shore/beach`: Savanna Beach.** `plain` maps to `0..0` relative to the dimension fluid height. Overworld uses `minecraft:sand`, `minecraft:grass_block`, `minecraft:dirt`, `minecraft:coarse_dirt`, `minecraft:stone`, `minecraft:andesite` and decorates with `minecraft:short_grass`, `minecraft:short_dry_grass`, `minecraft:tall_dry_grass`, `minecraft:sugar_cane`. Underworld uses `minecraft:basalt`, `minecraft:blackstone` and decorates with `minecraft:fire`, `minecraft:basalt`.

### Ocean and temperate shores

The general-purpose sand shores split into an exposed ocean treatment and two temperate variants; the oak beach carries its own object and vegetation treatment.

**`ocean/shore/beach`: Ocean Beach.** `underwater` maps to `-30..-20` relative to the dimension fluid height. Overworld uses `minecraft:grass_block`, `minecraft:dirt`, `minecraft:coarse_dirt`, `minecraft:stone`, `minecraft:andesite` and decorates with `minecraft:sugar_cane`, `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:cornflower`, `minecraft:azure_bluet`, `minecraft:wildflowers`, `minecraft:bush`. Underworld uses `minecraft:basalt`, `minecraft:blackstone` and decorates with `minecraft:basalt`, `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:nether_sprouts`, `minecraft:fire`.

**`temperate/shore/beach`: Temperate Beach.** `plain` maps to `-5..1` relative to the dimension fluid height. Overworld uses `minecraft:sand`, `minecraft:sandstone` and decorates with `minecraft:turtle_egg`, `minecraft:short_dry_grass`, `minecraft:stone_button`, `minecraft:sugar_cane`. Underworld uses `minecraft:blackstone`, `minecraft:smooth_basalt` and decorates with `minecraft:magma_block`, `minecraft:polished_blackstone_button`, `minecraft:basalt`.

**`temperate/shore/oak-beach`: Temperate Oak Beach.** `plain` maps to `0..0` relative to the dimension fluid height. Overworld uses `minecraft:grass_block`, `minecraft:sand`, `minecraft:dirt`, `minecraft:coarse_dirt`, `minecraft:stone`, `minecraft:andesite` and decorates with `minecraft:short_grass`, `minecraft:short_dry_grass`, `minecraft:tall_dry_grass`, `minecraft:allium`, `minecraft:lily_of_the_valley`, `minecraft:sugar_cane`. Underworld uses `minecraft:blackstone`, `minecraft:basalt` and decorates with `minecraft:fire`, `minecraft:nether_sprouts`, `minecraft:basalt`.

### Mushroom shore

This shoreline extends the rare Mushroom region's fungal identity instead of using an ordinary beach palette.

**`mushroom/shore/beach`: Mushroom Beach.** `plain` maps to `-5..1` relative to the dimension fluid height. Overworld uses `minecraft:stone`, `minecraft:andesite`, `minecraft:dirt` and decorates with `minecraft:stone_button`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`. Underworld uses `minecraft:blackstone`, `minecraft:basalt` and decorates with `minecraft:polished_blackstone_button`, `minecraft:crimson_fungus`, `minecraft:brown_mushroom`.

### Prismatic shore

This one-slot shore belongs only to the Prismatic region and uses its own color-driven material treatment.

**`prismatics/shore`: Prismatics Shore.** `plain` maps to `-3..4` relative to the dimension fluid height. Overworld uses `minecraft:calcite`, `minecraft:diorite`, `minecraft:red_sand`, `minecraft:red_sandstone`, `minecraft:magenta_terracotta`, `minecraft:amethyst_block`, `minecraft:clay`, `minecraft:packed_ice`, and 24 more. Underworld uses `minecraft:calcite`, `minecraft:diorite`, `minecraft:orange_terracotta`, `minecraft:red_sandstone`, `minecraft:magenta_terracotta`, `minecraft:amethyst_block`, `minecraft:clay`, `minecraft:packed_ice`, and 21 more.

### Swamp shore

The swamp shoreline uses wetland-oriented surface and decoration rather than the temperate beach set.

**`swamp/shore/beach`: Swamp Beach.** `plain` maps to `-5..1` relative to the dimension fluid height. Overworld uses `minecraft:coarse_dirt`, `minecraft:mud` and decorates with `minecraft:turtle_egg`, `minecraft:dark_oak_button`, `minecraft:sugar_cane`, `minecraft:firefly_bush`, `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:fern`, `minecraft:mangrove_roots`. Underworld uses `minecraft:blackstone` and decorates with `minecraft:magma_block`, `minecraft:crimson_button`, `minecraft:basalt`, `minecraft:fire`.

### Tropical beach family

All four are direct Tropical slots. Bamboo vegetation, charred black surfaces and the island treatment are substantive variants, not aliases for the base tropical beach.

**`tropical/beach`: Tropical Beach.** `plain` maps to `-3..3` relative to the dimension fluid height. Overworld uses `minecraft:sand`, `minecraft:dirt`, `minecraft:smooth_sandstone` and decorates with `minecraft:sugar_cane`, `minecraft:jungle_button`, `minecraft:dead_brain_coral_fan`, `minecraft:dead_horn_coral_fan`, `minecraft:dead_tube_coral_fan`, `minecraft:short_dry_grass`, `minecraft:tall_dry_grass`. Underworld uses `minecraft:blackstone`, `minecraft:smooth_basalt` and decorates with `minecraft:basalt`, `minecraft:crimson_button`, `minecraft:polished_blackstone_button`, `minecraft:fire`.

**`tropical/beach-bamboo`: Tropical Beach Bamboo.** `plain` maps to `-5..1` relative to the dimension fluid height. Overworld uses `minecraft:sand`, `minecraft:dirt`, `minecraft:smooth_sandstone` and decorates with `minecraft:bamboo`, `minecraft:bamboo_sapling`, `minecraft:leaf_litter`, `minecraft:sugar_cane`. Underworld uses `minecraft:blackstone`, `minecraft:smooth_basalt` and decorates with `minecraft:basalt`, `minecraft:crimson_button`, `minecraft:polished_blackstone_button`.

**`tropical/beach-charred`: Tropical Beach Charred.** `plain` maps to `-3..3` relative to the dimension fluid height. Overworld uses `minecraft:smooth_basalt`, `minecraft:blackstone`, `minecraft:dirt`, `minecraft:smooth_sandstone` and decorates with `minecraft:dark_oak_button`, `minecraft:basalt`, `minecraft:dead_brain_coral_fan`, `minecraft:dead_horn_coral_fan`, `minecraft:dead_tube_coral_fan`, `minecraft:magma_block`. Underworld uses `minecraft:blackstone`, `minecraft:smooth_basalt` and decorates with `minecraft:crimson_button`, `minecraft:basalt`, `minecraft:fire`, `minecraft:magma_block`.

**`tropical/island-beach`: Tropical Island Beach.** `plain` maps to `3..7` relative to the dimension fluid height. Overworld uses `minecraft:sand`, `minecraft:dirt`, `minecraft:smooth_sandstone` and decorates with `minecraft:sugar_cane`, `minecraft:short_dry_grass`, `minecraft:tall_dry_grass`, `minecraft:dead_brain_coral_fan`, `minecraft:dead_horn_coral_fan`, `minecraft:dead_tube_coral_fan`, `minecraft:jungle_button`. Underworld uses `minecraft:blackstone`, `minecraft:smooth_basalt` and decorates with `minecraft:basalt`, `minecraft:fire`, `minecraft:polished_blackstone_button`, `minecraft:crimson_button`.

### Tundra shores

The tundra roots distinguish cold sediment from a deliberately stony coast.

**`tundra/shore/beach`: Tundra Beach.** `plain` maps to `-5..1` relative to the dimension fluid height. Overworld uses `minecraft:sand`, `minecraft:dirt` and decorates with `minecraft:turtle_egg`, `minecraft:stone_button`, `minecraft:sugar_cane`. Underworld uses `minecraft:blackstone` and decorates with `minecraft:magma_block`, `minecraft:polished_blackstone_button`, `minecraft:basalt`.

**`tundra/shore/beach-stone`: Tundra Stone Beach.** `plain` maps to `-5..1` relative to the dimension fluid height. Overworld uses `minecraft:stone`, `minecraft:andesite`, `minecraft:dirt` without decorators. Underworld uses `minecraft:blackstone`, `minecraft:basalt` without decorators.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `fallen/shore/fingertip-beach` | Overworld | `#AAB3B3` | `#B5BDBA` | `#638583` | `#33504F` | `#8E9A7E` | `#849074` |
| `frozen/shore/beach` | Overworld | `#B3CFE2` | `#DBEBF3` | `#66A5BF` | `#2C5566` | `#CEE2EB` | `#ADCAD5` |
| `hot/shore/beach` | Overworld | `#9CC9DD` | `#E8DDC4` | `#67C6C8` | `#2C6869` | `#BAB46F` | `#B8945A` |
| `hot/shore/beach-grass` | Overworld | `#93C7DA` | `#DCD9BF` | `#5EBDBA` | `#276261` | `#AFB55F` | `#8C9F49` |
| `mesa/shore/beach` | Overworld | `#D7B6A4` | `#F0D1B7` | `#A77F68` | `#573F31` | `#BAA75F` | `#A99049` |
| `mushroom/shore/beach` | Overworld | `#C1BFE7` | `#DCD4F1` | `#A8ADDD` | `#595C7D` | `#B1AAD8` | `#C7B7E8` |
| `ocean/shore/beach` | Overworld | `#96C0E5` | `#C4DCE9` | `#539DBA` | `#205568` | `#9DBB67` | `#81A753` |
| `prismatics/shore` | Overworld | `#B0D0DF` | `#D2E7F3` | `#86C3D1` | `#37585F` | `#8DC7C6` | `#A5E2E4` |
| `savanna/shore/beach` | Overworld | `#97C5DE` | `#E6DEC4` | `#61B9B7` | `#29605F` | `#C8BD6B` | `#B2A350` |
| `swamp/shore/beach` | Overworld | `#8FAFAD` | `#A8C2B1` | `#6C6F4D` | `#35371F` | `#88874C` | `#757944` |
| `temperate/shore/beach` | Overworld | `#98C4E4` | `#C8E1EA` | `#5FACBD` | `#25555F` | `#ACBA6E` | `#94A860` |
| `temperate/shore/oak-beach` | Overworld | `#98C0E2` | `#C6DEE8` | `#58A1B8` | `#224F5D` | `#9FB665` | `#83A255` |
| `tropical/beach` | Overworld | `#8ACBEB` | `#BFE5E4` | `#5FCCC9` | `#3D8280` | `#9FB661` | `#7E9F4F` |
| `tropical/beach-bamboo` | Overworld | `#89C9DB` | `#C1E1DB` | `#61C2B1` | `#3E7B71` | `#84AE57` | `#659A4A` |
| `tropical/beach-charred` | Overworld | `#8BAAB6` | `#CABAAF` | `#599291` | `#375C5B` | `#838C5B` | `#68794B` |
| `tropical/island-beach` | Overworld | `#8AD0EB` | `#C3E9E5` | `#6ED2C9` | `#468680` | `#A9B85A` | `#87A54D` |
| `tundra/shore/beach` | Overworld | `#9ABCD9` | `#C0D6E4` | `#5B8F9F` | `#224650` | `#9AA66C` | `#7A8F59` |
| `tundra/shore/beach-stone` | Overworld | `#9AB4D0` | `#BDCFDD` | `#608798` | `#27414D` | `#849B71` | `#66845C` |
| `fallen/shore/fingertip-beach` | Underworld | `#160F0E` | `#302220` | `#D8641C` | `#6A220C` | `#4E3A34` | `#5A443C` |
| `frozen/shore/beach` | Underworld | `#181414` | `#4C6A7E` | `#D05A18` | `#4D1B11` | `#574C48` | `#635A57` |
| `hot/shore/beach` | Underworld | `#191515` | `#436A71` | `#A63E10` | `#4A1812` | `#5C4E4B` | `#766A66` |
| `hot/shore/beach-grass` | Underworld | `#191515` | `#42696D` | `#BB5118` | `#591611` | `#665953` | `#6E6561` |
| `mesa/shore/beach` | Underworld | `#161212` | `#745B54` | `#BA4C0F` | `#4F1A12` | `#605450` | `#605753` |
| `mushroom/shore/beach` | Underworld | `#191415` | `#60607F` | `#A74A26` | `#531F15` | `#5F514E` | `#645A57` |
| `ocean/shore/beach` | Underworld | `#191515` | `#45657A` | `#C7552C` | `#521F13` | `#584C47` | `#706762` |
| `prismatics/shore` | Underworld | `#161312` | `#47636A` | `#C25B2C` | `#4A1E17` | `#8DC7C6` | `#A5E2E4` |
| `savanna/shore/beach` | Underworld | `#181313` | `#42696E` | `#C34613` | `#4C1712` | `#554947` | `#605754` |
| `swamp/shore/beach` | Underworld | `#181514` | `#5C5B4E` | `#A6511D` | `#5D2514` | `#5C504C` | `#6C635E` |
| `temperate/shore/beach` | Underworld | `#191515` | `#436877` | `#B75926` | `#58210F` | `#615351` | `#615A56` |
| `temperate/shore/oak-beach` | Underworld | `#181414` | `#436678` | `#C74B1C` | `#521D16` | `#635653` | `#69615D` |
| `tropical/beach` | Underworld | `#191515` | `#436A6E` | `#B34527` | `#582B1B` | `#574B48` | `#655C59` |
| `tropical/beach-bamboo` | Underworld | `#171313` | `#446967` | `#CC5219` | `#5B1F18` | `#5A4F4A` | `#746865` |
| `tropical/beach-charred` | Underworld | `#161212` | `#445F64` | `#AB4D14` | `#59261D` | `#564B47` | `#6E6561` |
| `tropical/island-beach` | Underworld | `#141111` | `#456B6D` | `#B9530F` | `#4E160E` | `#5E524F` | `#645B57` |
| `tundra/shore/beach` | Underworld | `#181414` | `#4B6372` | `#BF4C0F` | `#5A2714` | `#5E534F` | `#605955` |
| `tundra/shore/beach-stone` | Underworld | `#1A1516` | `#4E606F` | `#B34E23` | `#4E2719` | `#5E524D` | `#675D59` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `fallen/shore/fingertip-beach` | Hands and bones | `procedural/fallen/shore/fingertips`; `procedural/fallen/bones/finger-bones`, `procedural/fallen/bones/lone-rib` |
| `frozen/shore/beach` | Rocks | `procedural/rocks/frost/pressure-ridge` |
|  | Formations | `procedural/formations/ice/`: `iceberg`, `ice-fissure`, `ice-spiral`, `ice-overhang`, `ice-arch`, `crooked-ice-spire`, `snow-drift`, `ice-shard-fan` |
|  | Crystals | `procedural/crystals/surface/frost-bloom`, `procedural/crystals/surface/frost-sprigs` |
| `hot/shore/beach` | Trees | `procedural/trees/hot/skirted-palm` |
|  | Undergrowth | `procedural/undergrowth/shore/driftwood` |
|  | Rocks | `procedural/rocks/coast/beach-stones` |
|  | Ground | `procedural/ground/shell-bar` |
|  | Remains | `procedural/remains/washed-up-cargo` |
| `hot/shore/beach-grass` | Trees | `procedural/trees/hot/doum-palm` |
|  | Rocks | `procedural/rocks/coast/tide-pool`, `procedural/rocks/coast/sea-arch`, `procedural/rocks/coast/beach-stones` |
| `mesa/shore/beach` | Trees | `procedural/trees/mesa/tamarisk` |
|  | Undergrowth | `procedural/undergrowth/shore/driftwood` |
|  | Rocks | `procedural/rocks/red-desert/window-arch` |
|  | Ground | `procedural/ground/shell-bar` |
| `mushroom/shore/beach` | Trees | `procedural/trees/mushroom/puffball` |
|  | Undergrowth | `procedural/undergrowth/shore/driftwood` |
|  | Rocks | `procedural/rocks/mushroom/boulder-nest` |
| `ocean/shore/beach` | Undergrowth | `procedural/undergrowth/shore/driftwood` |
|  | Rocks | `procedural/rocks/coast/beach-stones`, `procedural/rocks/coast/sea-stack` |
|  | Remains | `procedural/remains/washed-up-cargo` |
| `prismatics/shore` | Trees | `procedural/trees/prismatics/young-stacked-pale-oak`, `procedural/trees/prismatics/stacked-pale-oak` |
|  | Rocks | `procedural/rocks/prismatic/`: `black-rubble`, `blue-rubble`, `brown-rubble`, `cyan-rubble`, `gray-rubble`, `green-rubble`, `light-blue-rubble`, `light-gray-rubble`, `lime-rubble`, `magenta-rubble`, `orange-rubble`, `pink-rubble`, `purple-rubble`, `red-rubble`, `white-rubble`, `yellow-rubble` |
|  | Crystals | `procedural/crystals/prismatic/`: `black-shards`, `blue-shards`, `brown-shards`, `cyan-shards`, `gray-shards`, `green-shards`, `light-blue-shards`, `light-gray-shards`, `lime-shards`, `magenta-shards`, `orange-shards`, `pink-shards`, `purple-shards`, `red-shards`, `white-shards`, `yellow-shards` |
| `savanna/shore/beach` | Undergrowth | `procedural/undergrowth/shore/driftwood` |
|  | Rocks | `procedural/rocks/coast/beach-stones`, `procedural/rocks/coast/tide-pool` |
|  | Remains | `procedural/remains/washed-up-cargo` |
| `swamp/shore/beach` | Trees | `procedural/trees/swamp/shore-alder` |
|  | Undergrowth | `procedural/undergrowth/shore/driftwood` |
|  | Rocks | `procedural/rocks/swamp/bog-stones` |
|  | Ground | `procedural/ground/cracked-mud` |
| `temperate/shore/beach` | Undergrowth | `procedural/undergrowth/shore/driftwood` |
|  | Rocks | `procedural/rocks/coast/beach-stones`, `procedural/rocks/coast/tide-pool` |
|  | Ground | `procedural/ground/shell-bar` |
|  | Remains | `procedural/remains/washed-up-cargo` |
| `temperate/shore/oak-beach` | Trees | `procedural/trees/temperate/strand-oak` |
|  | Undergrowth | `procedural/undergrowth/shore/driftwood` |
|  | Rocks | `procedural/rocks/coast/beach-stones`, `procedural/rocks/coast/sea-stack`, `procedural/rocks/coast/sea-arch` |
| `tropical/beach` | Trees | `procedural/trees/tropical/coconut-palm` |
|  | Undergrowth | `procedural/undergrowth/shore/driftwood` |
|  | Rocks | `procedural/rocks/coast/beach-stones`, `procedural/rocks/coast/tide-pool` |
|  | Ground | `procedural/ground/shell-bar` |
|  | Remains | `procedural/remains/washed-up-cargo` |
| `tropical/beach-bamboo` | Rocks | `procedural/rocks/coast/sea-stack`, `procedural/rocks/coast/beach-stones` |
|  | Ground | `procedural/ground/shell-bar` |
| `tropical/beach-charred` | Trees | `procedural/trees/tropical/charred-palm` |
|  | Rocks | `procedural/rocks/volcanic/cinder-boulders`, `procedural/rocks/volcanic/basalt-columns` |
|  | Ground | `procedural/ground/ash-bed` |
| `tropical/island-beach` | Trees | `procedural/trees/tropical/screw-pine`, `procedural/trees/tropical/coconut-palm` |
|  | Undergrowth | `procedural/undergrowth/shore/driftwood` |
|  | Rocks | `procedural/rocks/coast/sea-arch`, `procedural/rocks/coast/tide-pool`, `procedural/rocks/coast/sea-stack` |
|  | Remains | `procedural/remains/washed-up-cargo` |
| `tundra/shore/beach` | Undergrowth | `procedural/undergrowth/shore/driftwood` |
|  | Rocks | `procedural/rocks/coast/beach-stones` |
|  | Ground | `procedural/ground/shell-bar` |
| `tundra/shore/beach-stone` | Rocks | `procedural/rocks/coast/`: `beach-stones`, `tide-pool`, `sea-stack`, `sea-arch` |

## Child and floating variants

None of the 18 shoreline roots declares `children` or `floatingChildBiomes`.

## Inspect shorelines in game

Use any key from the table:

```none
/iris find biome tropical/beach-charred
/iris what biome
```

`what biome` shows the shoreline root at the current position.

## 3D terrain boundaries

Shore biomes omit `terrain3D`. Adjacent land profiles reduce deformation near fluid level and on gentle slopes.

Underworld matches the Estranged shore list and shape settings in Overworld. Both select Sand Beach or Temperate Oak Beach, with shore heights 0.75 to 2.25, shore-height zoom 3.2, and shore-biome zoom 2.5.

Both packs select `temperate/shore/beach`, `temperate/shore/oak-beach`, or `ocean/shore/beach` for Temperate shores. Underworld retains its Nether palettes.
