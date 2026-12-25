---
title: "Iris Studio: Water"
description: "Design the rivers, ponds, lakes, sea and beaches of a dimension in the Water step"
published: true
date: 2026-12-24T23:45:00.000Z
tags: "iris, iris-studio, wizard, water, rivers"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

**Water** is step 8 of a new dimension. The upper half is about water on the land: streams, rivers, ponds and lakes. The lower half is about the sea and its beaches. Both halves work on their own, so you can have a dry land by an ocean, or a land full of lakes with no sea at all.

![The Water step with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard2/water.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Rivers, ponds and lakes** | The main switch for all water on the land |
| 2 | **Density (0–1)** | How much of the possible water appears |
| 3 | **Climate zones** | Splits the land into wet and dry parts |
| 4 | **Streams and rivers**, **Ponds and lakes** | Water or lava, chosen separately |
| 5 | **Water templates** | Eight ready-made styles of water. You can combine them |
| 6 | **Map**, **Surface**, **Height**, **3D** | Four ways to look at the result |

Scroll down in the step for **Biome water policies** and **Ocean and shore**.

> The pictures below show a design with one region and no trees, so that nothing hides the water. Yours has plants on it as well. [Vegetation](/iris/studio/37-wizard-vegetation) explains them.
{.is-info}

## Look at your water

The preview on the right follows every change after a moment. It opens at the place nearest to the middle of the world that has land and, where the design has them, several biomes.

- **Map** shows the water from above. Every kind has its own color, and the sea is a plain dark blue. The list below the map names the colors and says how much of the area each one covers.
- **Surface** colors the map by biome, so you see beaches and seas. **Height** shows high and low land.
- **3D** opens one [region file](/iris/studio/01-concepts#region-file) of 512 by 512 blocks. It is the region in the middle of the map, or the one you selected. The line below the map names it.
- Scroll to zoom the map, and drag with the middle mouse button to move it. Drag with the left button to measure an area. A right click removes the measured area.
- **Fit current region** brings the map back to one region.
- **World seed** picks the world you look at. The same number gives the same rivers. It is only for looking: the server decides the seed of the real world.

| Color on the map | Name in the list | What it is |
|---|---|---|
| Blue, light to dark | **Stream**, **River**, **Major river** | Flowing water, from narrow to wide |
| Very light blue | **Cascade**, **Waterfall** | A place where a river drops |
| Bright blue | **Mouth** | The last stretch of a river, where the sea runs in |
| Blue-green, or a dull blue | **Pond**, **Lake** | Standing water |
| Teal | **Sea inlet** | A narrow arm of the sea |
| Purple | **Grotto** | A sea cave. You see it through the ground |
| Pink | **Sinking river** | A river that runs into the ground and ends in a hall far below |

When you zoom far out, the map leaves out small things. **Cascade** and **Waterfall** go first, then **Sea inlet**, **Grotto** and **Sinking river**. Zoom in and they come back.

The browser knows the land, but it calculates the water with a quick sketch of its own, which is why the line says **sketched rivers**. These rivers run downhill through valleys and join each other, and it shows how much water of each kind there is. In the finished world Iris works out the exact course of every river and the shape of its bed and shores. The [desktop app](/iris/studio/73-desktop-app) shows those.

## Set how much water there is

<div class="studio-demo">
<p><strong>Less water, more water, lava</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard2/water-clip-editor.webm" aria-label="Opening the 3D preview of the Water step, lowering the density to 0.2, raising it to 1 and filling the ponds with lava" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Water** in the list on the left.
2. Click **3D** above the preview.
3. Type `0.2` in **Density (0–1)**. Most streams and ponds disappear. The river stays.
4. Type `1`. The land holds as many streams and ponds as it can.
5. Click the word beside **Ponds and lakes** and choose `lava`. The ponds turn orange. The streams stay blue, because **Streams and rivers** is a choice of its own.

| Density 0 | Density 0.2 |
|---|---|
| ![Hills without any water](https://media.volmitsoftware.com/iris-assets/studio/wizard2/density-none.webp) | ![The same hills with a wide river, a few streams and one pond](https://media.volmitsoftware.com/iris-assets/studio/wizard2/density-low.webp) |
| **Density 0.5** | **Density 1** |
| ![The same hills with a longer river, more streams and three ponds](https://media.volmitsoftware.com/iris-assets/studio/wizard2/density-half.webp) | ![The same hills with thin streams on every side as well](https://media.volmitsoftware.com/iris-assets/studio/wizard2/density-full.webp) |

| **Streams and rivers** on lava | **Ponds and lakes** on lava |
|---|---|
| ![A lava river and lava streams, with blue ponds between them](https://media.volmitsoftware.com/iris-assets/studio/wizard2/channels-lava.webp) | ![Lava ponds, with a blue river and blue streams](https://media.volmitsoftware.com/iris-assets/studio/wizard2/ponds-lava.webp) |

| Name on screen | What it does | Start and limits | What changes in the world | File and field |
|---|---|---|---|---|
| **Rivers, ponds and lakes** | Turns all water on the land on or off | On for Rolling hills, Standard Overworld, Continental, Archipelago, Tropical and Frozen. Off for the others | Off gives land without streams, ponds, lakes and water caves. The sea stays. The settings below it disappear, and the regions from the library lose their own water rules | `dimensions/<identifier>.json`: `hydrology.enabled` |
| **Density (0–1)** | The share of possible sources, ponds, lakes, sea inlets and cave pools that are kept | 0.5, from 0 to 1 | 0 leaves no water. A low number takes away streams and ponds first and the large rivers last. 1 keeps every place that suits | `hydrology.density` |
| **Climate zones** | Lays wet and dry zones over the land, most of them wider than a thousand blocks | True | In a dry zone no stream or pond begins. A river from a wet zone still runs through. False spreads the water evenly | `hydrology.climate.enabled` |
| **Streams and rivers** | What flows | water, or lava | Lava streams light up the land at night and burn what falls in. Where lava meets water, Iris lines the edge with obsidian | `hydrology.tiers[].fluid`, `hydrology.fluids` |
| **Ponds and lakes** | What stands still | water, or lava | The same for ponds and lakes | `hydrology.ponds.fluid`, `hydrology.fluids` |
| **World seed** | The world shown in the preview | 1337 | Other places for the same kind of water. All steps share this number | No file |

A stream needs a slope to begin, at least one block of height. Completely flat land has only ponds.

How much rain a region gets also matters. **Rainfall** and the climate of each region are in [Regions](/iris/studio/33-wizard-regions-biomes).

### Wet and dry zones

The zones are large. Scroll down on **Map** to zoom out, until it shows about 2,000 blocks:

| **Climate zones** on | **Climate zones** off |
|---|---|
| ![A wide map with rivers and ponds, and large stretches of dry land between them](https://media.volmitsoftware.com/iris-assets/studio/wizard2/climate-on.webp) | ![The same map with rivers, streams and ponds everywhere](https://media.volmitsoftware.com/iris-assets/studio/wizard2/climate-off.webp) |

Turn the zones off for a small world, so that no part of it stays dry. Leave them on for large worlds, where dry land between the rivers makes a river worth finding.

## Choose a style with water templates

A template is a set of values for one kind of water. Turn on as many as you like. Where two of them set the same value, the one further down the list wins.

| Template | What it makes in the world | What it needs |
|---|---|---|
| **Mountain stream** | Narrow, quick streams, 1 to 5 blocks wide, with rapids and waterfalls from 4 blocks of height. They begin higher up, so there are more of them. The bed is gravel and andesite, the edge cobblestone | Slopes. Raise the high terrain in [Geography](/iris/studio/32-wizard-geography) |
| **River delta** | The largest rivers widen near the sea and split into three arms | A sea with a low, flat coast. The arms form where the ground is at most 6 blocks above the water. There also has to be enough land for a large river |
| **Winding river** | Rivers in long bends through a flat valley, with side arms, dry gravel, rocks and broad waterfalls. The shoreline follows the land | Gentle land |
| **Lake country** | Hollows from 16,384 square blocks on count as lakes, up to 14 blocks deep, with a wide shallow edge. That is a square of 128 by 128 blocks. The water covers the lower part of the hollow | Wide hollows, which come from a large terrain scale |
| **Oases** | More dry land, with small round ponds of 14 to 36 blocks across and sand around them | **Climate zones** on |
| **Underground river** | Four times as many pools in caves. Some of them run as small streams, and some are fed by a river above | Caves. See [Underground](/iris/studio/36-wizard-underground) |
| **Tidal caves** | Sea caves with side passages in tall coasts, and narrow arms of the sea between cliffs | A sea |
| **Sinking rivers** | Side rivers that run into the ground and fall 80 to 180 blocks to a lake in a large hall | Rivers with side rivers, and at least 100 blocks of rock below them |

### What each template does to the map

Each pair shows the same piece of land in **Map**, without and with one template.

| Without a template | With **Mountain stream** |
|---|---|
| ![A map with rivers and a few streams](https://media.volmitsoftware.com/iris-assets/studio/wizard2/template-mountain-stream-off.webp) | ![The same map with more and longer streams beside the rivers](https://media.volmitsoftware.com/iris-assets/studio/wizard2/template-mountain-stream-on.webp) |

The streams begin higher up the slopes, so they are longer and there are more of them.

| Without a template | With **River delta** |
|---|---|
| ![A river that ends in one wide bay](https://media.volmitsoftware.com/iris-assets/studio/wizard2/template-river-delta-off.webp) | ![The same river split into two arms with land between them](https://media.volmitsoftware.com/iris-assets/studio/wizard2/template-river-delta-on.webp) |

One wide mouth turns into separate arms with land between them. This land is low and flat: **Low offset** is 1 and **High offset** is 6 in [Geography](/iris/studio/32-wizard-geography).

| Without a template | With **Winding river** |
|---|---|
| ![Rivers with smooth, even banks](https://media.volmitsoftware.com/iris-assets/studio/wizard2/template-winding-river-off.webp) | ![The same rivers, narrower and with uneven banks](https://media.volmitsoftware.com/iris-assets/studio/wizard2/template-winding-river-on.webp) |

The water fills a little more than half of the bed, and its width changes all along the river. Dry gravel and rocks take the rest of the bed.

| Without a template | With **Lake country** |
|---|---|
| ![Water in hollows of different sizes, all in the color of ponds](https://media.volmitsoftware.com/iris-assets/studio/wizard2/template-lake-country-off.webp) | ![The same water, with the largest hollow in the darker color of lakes](https://media.volmitsoftware.com/iris-assets/studio/wizard2/template-lake-country-on.webp) |

The water in a large hollow counts as **Lake** instead of **Pond**. In the finished world a lake also gets the wide shallow edge. This land has wide hollows, because **Terrain scale** is 3 in [Geography](/iris/studio/32-wizard-geography).

| Without a template | With **Oases** |
|---|---|
| ![Land with rivers, a few streams and a tunnel below the ground](https://media.volmitsoftware.com/iris-assets/studio/wizard2/template-oases-off.webp) | ![The same land with smaller rivers, fewer streams and a new pond](https://media.volmitsoftware.com/iris-assets/studio/wizard2/template-oases-on.webp) |

The land gets drier, so the rivers are smaller and there are fewer streams. Small ponds appear in the dry land.

| Without a template | With **Tidal caves** |
|---|---|
| ![A coast with a river mouth and three arms of the sea](https://media.volmitsoftware.com/iris-assets/studio/wizard2/template-tidal-caves-off.webp) | ![The same coast with a branching sea cave between two arms of the sea](https://media.volmitsoftware.com/iris-assets/studio/wizard2/template-tidal-caves-on.webp) |

A sea cave with side passages appears behind the coast, in purple. The arms of the sea, in teal, lie in other places.

| Without a template | With **Sinking rivers** |
|---|---|
| ![A river with a few streams](https://media.volmitsoftware.com/iris-assets/studio/wizard2/template-sinking-rivers-off.webp) | ![The same river with pink tunnels below the ground that end in a round hall](https://media.volmitsoftware.com/iris-assets/studio/wizard2/template-sinking-rivers-on.webp) |

Pink is a river below the ground. The round end is the hall with its lake. You see both through the hills.

**Underground river** changes nothing on this map, because its pools lie in caves. Choose a cave layout in [Underground](/iris/studio/36-wizard-underground) and open **Region caves** there. The pools are the small blue spots on the floors of the caves. The picture **Cave room** in [Water](/iris/studio/60-hydrology) shows one of them up close.

### What they do to a river bed

**Mountain stream** and **Winding river** also change what you see in a cut through the water. This is what Studio shows later under **Pack → [Water](/iris/studio/60-hydrology)**:

| A stream | A stream with **Mountain stream** |
|---|---|
| ![Cut through a small stream with sandy banks](https://media.volmitsoftware.com/iris-assets/studio/wizard2/channel-plain-stream.webp) | ![Cut through a stream with a stony bed and steep hollow banks](https://media.volmitsoftware.com/iris-assets/studio/wizard2/channel-mountain-stream.webp) |

| A river | A river with **Winding river** |
|---|---|
| ![Cut through a river with a deep round bed](https://media.volmitsoftware.com/iris-assets/studio/wizard2/channel-plain-river.webp) | ![Cut through a wide shallow river with flat ground beside it](https://media.volmitsoftware.com/iris-assets/studio/wizard2/channel-winding-river.webp) |

And this is land that Iris made with them. You find these samples on the start page and in the **Foundation** step:

| Rolling hills, with **Winding river** | Continental, with **River delta** and **Sinking rivers** |
|---|---|
| ![A river that winds through green hills, with cherry trees, golden poplars and a walled town behind it](https://media.volmitsoftware.com/iris-assets/studio/wizard2/iris-rolling-hills.webp) | ![A river that runs past a walled town into a wide sea](https://media.volmitsoftware.com/iris-assets/studio/wizard2/iris-continental.webp) |

| Archipelago, with **Tidal caves** | Frozen, with **Mountain stream** and **Sinking rivers** |
|---|---|
| ![Sandy islands in a deep blue sea, one of them with a forest and a walled town](https://media.volmitsoftware.com/iris-assets/studio/wizard2/iris-archipelago.webp) | ![A snowy forest below a white mountain, between a frozen sea and a frozen lake](https://media.volmitsoftware.com/iris-assets/studio/wizard2/iris-frozen.webp) |

A switched-off template does not remove a kind of water. Iris then uses its own values. Land with rivers still gets some that sink into the ground, and a coast still gets arms of the sea and sea caves. The templates make more of them, or larger ones. To remove one kind completely, turn it off under **Pack → [Water](/iris/studio/60-hydrology)** after creating the project.

All values of a template go into the `hydrology` part of `dimensions/<identifier>.json`. [Hydrology](/iris/36-rivers) lists every field.

## Make one biome wetter or drier

<div class="studio-demo">
<p><strong>Three water policies for the same biome</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard2/policy-clip-editor.webm" aria-label="Giving the starter biome the policies Wetlands, Oasis and No local sources one after another and watching the rivers and ponds change" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Scroll to **Biome water policies**. There is one row for the starter biome and one for each biome you added in [Biomes](/iris/studio/33-wizard-regions-biomes).
2. Click the choice in the row, which is **Inherit region** at the start.
3. Choose **Wetlands**. More rain falls, so the rivers get much wider.
4. Choose **Oasis** the same way. The rivers and streams disappear, and ponds take their place.
5. Choose **No local sources**. The biome is left without water of its own.

| Inherit region | Wetlands | Dry uplands |
|---|---|---|
| ![Two rivers, a few streams and a pond](https://media.volmitsoftware.com/iris-assets/studio/wizard2/policy-inherit-region.webp) | ![The same rivers, much wider, with more streams](https://media.volmitsoftware.com/iris-assets/studio/wizard2/policy-wetlands.webp) | ![Thin rivers with hardly any streams, and no ponds](https://media.volmitsoftware.com/iris-assets/studio/wizard2/policy-dry-uplands.webp) |
| **Oasis** | **No local sources** | **Headwaters** |
| ![Four ponds and no streams](https://media.volmitsoftware.com/iris-assets/studio/wizard2/policy-oasis.webp) | ![No water at all](https://media.volmitsoftware.com/iris-assets/studio/wizard2/policy-no-local-sources.webp) | ![Wide rivers with a few streams](https://media.volmitsoftware.com/iris-assets/studio/wizard2/policy-headwaters.webp) |

| Policy | What it does | Values it writes |
|---|---|---|
| **Inherit region** | The biome follows its region. This is the start value | Nothing |
| **Wetlands** | More rain and two and a half times as many ponds. Stays wet inside a dry zone | `rainfall` 1.6, `pondDensity` 2.5, `wetness` 0.7 to 1, `streams` and `ponds` `ALLOW` |
| **Dry uplands** | Slightly less rain and half the ponds. Stays dry inside a wet zone | `rainfall` 0.9, `pondDensity` 0.5, `wetness` 0 to 0.35 |
| **Oasis** | Three times as many ponds, also in dry zones. No stream begins here | `rainfall` 1.25, `pondDensity` 3, `climateZones` false, `streams` `BLOCK`, `ponds` `ALLOW` |
| **No local sources** | No pond and no stream begins here | `streams` and `ponds` `BLOCK` |
| **Headwaters** | Much rain and few ponds, so streams begin here and grow quickly | `rainfall` 1.8, `pondDensity` 0.5, `streams` and `ponds` `ALLOW` |

A policy decides where water begins. A river that begins in a wet biome still flows through a biome with **No local sources**. The values go into `biomes/<key>.json` under `hydrologyPolicy`, and [River policy](/iris/36b-river-policy) explains each of them.

## Make a sea and its beaches

<div class="studio-demo">
<p><strong>Add a sea, make it deeper and change the beach</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard2/coast-clip-editor.webm" aria-label="Turning on dedicated ocean and shore biomes, setting a deep depth of 60 and a shore width of 10, and choosing the Glacial shelf layers for the beach" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **3D**, then scroll to **Ocean and shore**.
2. Turn on **Dedicated ocean and shore biomes**. Low land sinks below the sea, a strip of sand appears along it, and narrow arms of the sea reach into the hills.
3. Type `60` in **Deep depth**. The seabed moves down. The line below the fields shows the result: **Sea Y 63 · Seabed Y 3 to 58**.
4. Type `10` in **Minimum shore width** for a wider beach.
5. Click the choice beside **Shore layers** and choose **Glacial shelf** for a beach of snow and ice.

| No sea biomes | With sea and shore biomes |
|---|---|
| ![Green hills with a river and streams, and no sea](https://media.volmitsoftware.com/iris-assets/studio/wizard2/coast-off.webp) | ![The same hills beside a wide sea with a sandy beach and a small island, and a river that flows into the sea](https://media.volmitsoftware.com/iris-assets/studio/wizard2/coast-on.webp) |

![The Ocean and shore settings with seven numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard2/coast-panel.webp)

| | Name on screen | What it does | Start and limits | What changes in the world | File and field |
|---|---|---|---|---|---|
| 1 | **Ocean water**, **Ocean lava** | What fills the sea | Water. Lava for Volcanic and Underworld | Lava also fills every place below sea level. The first choice of blocks for seabed and shore turns to **Volcanic stone** | `dimensions/<identifier>.json`: `fluidPalette` |
| 2 | **Dedicated ocean and shore biomes** | Gives the sea and the beach their own biomes | On for Standard Overworld, Continental, Tropical, Archipelago, Frozen, Volcanic and Underworld | Off uses the starter biome on land and in the sea, so there is no beach and no deep seabed | `biomes/coast/sea.json`, `biomes/coast/shore.json`, and `seaBiomes` and `shoreBiomes` in `regions/*.json` |
| 3 | **Shallow depth** | Blocks between the surface and the highest seabed | 5, from 1 to 2032 | Larger numbers make the water drop off right at the beach | `biomes/coast/sea.json`: `generators[0].max` |
| 4 | **Deep depth** | Blocks between the surface and the lowest seabed | 38, or less if the world is shallow. From 1 to 2032, and at least **Shallow depth** | Deeper seas. The seabed has to stay above the floor of the world | `biomes/coast/sea.json`: `generators[0].min` |
| 5 | **Minimum shore width** | How many blocks of beach there are at least | 3, and 6 for Tropical. From 0 to 64 | 0 leaves only a thin edge on steep coasts. Large numbers also put the beach blocks on low slopes further inland | `regions/*.json`: `shoreMinimumWidth` |
| 6 | **Seabed layers** | The blocks of the seabed | Reef bed. Volcanic stone for a lava sea | Color and material under water | `biomes/coast/sea.json`: `layers` |
| 7 | **Shore layers** | The blocks of the beach | Sandstone. Glacial shelf for Frozen, Volcanic stone for a lava sea | Color and material of the beach | `biomes/coast/shore.json`: `layers` |

A curved arrow appears beside a layer choice after you change it. It brings the start value back.

| Shallow 2, deep 10 | Shallow 20, deep 60 |
|---|---|
| ![A flat sea with a seabed close to the surface](https://media.volmitsoftware.com/iris-assets/studio/wizard2/coast-shallow.webp) | ![The same sea reaching far down](https://media.volmitsoftware.com/iris-assets/studio/wizard2/coast-deep.webp) |

| Shore width 0 | Shore width 24 |
|---|---|
| ![A coast with almost no beach](https://media.volmitsoftware.com/iris-assets/studio/wizard2/shore-none.webp) | ![The same coast with a wide beach and sand on some slopes inland](https://media.volmitsoftware.com/iris-assets/studio/wizard2/shore-wide.webp) |

### The six layer choices

Each choice is a stack of blocks from the surface down, mixed at random. These pictures use a shore width of 8.

| Sandstone | Forest floor | Sedimentary rock |
|---|---|---|
| ![A beach of sand](https://media.volmitsoftware.com/iris-assets/studio/wizard2/shore-sandstone.webp) | ![A beach of grass and podzol](https://media.volmitsoftware.com/iris-assets/studio/wizard2/shore-forest-floor.webp) | ![A beach of gravel and clay](https://media.volmitsoftware.com/iris-assets/studio/wizard2/shore-sedimentary-rock.webp) |
| Sand and suspicious sand over sandstone | Grass, podzol and coarse dirt over dirt and stone | Gravel and clay over calcite, tuff and stone |
| **Volcanic stone** | **Glacial shelf** | **Reef bed** |
| ![A black beach](https://media.volmitsoftware.com/iris-assets/studio/wizard2/shore-volcanic-stone.webp) | ![A white beach](https://media.volmitsoftware.com/iris-assets/studio/wizard2/shore-glacial-shelf.webp) | ![A beach of sand mixed with gravel](https://media.volmitsoftware.com/iris-assets/studio/wizard2/shore-reef-bed.webp) |
| Blackstone, basalt and some magma over smooth basalt and deepslate | Snow and packed ice over packed and blue ice, then stone | Sand, gravel and clay over sandstone |

You can mix your own blocks later in [Materials](/iris/studio/53-palettes).

### A sea of lava

| **Ocean water** | **Ocean lava** |
|---|---|
| ![A blue sea with a sandy beach](https://media.volmitsoftware.com/iris-assets/studio/wizard2/coast-on.webp) | ![The same sea and the mouth of the river filled with lava](https://media.volmitsoftware.com/iris-assets/studio/wizard2/coast-lava.webp) |

The rivers and ponds keep their own settings. The mouths of the rivers, the narrow arms of the sea and the sea caves fill with the same as the sea. For a world without any water, choose lava in all three places.

### Where the sea begins

The height of the water comes from **Sea level** in [World settings](/iris/studio/31-wizard-world). How much of the world is land comes from **Land chance** in [Geography](/iris/studio/32-wizard-geography). Two hints in this step remind you of that:

- **Land chance is 1. Lower it in Geography to include ocean basins.** With 1, only land that lies below sea level by itself is under water.
- **These settings affect starter and custom regions. Template regions keep their own coasts.** The regions you picked from the library bring their own beaches and seabeds.

## Messages you may see

| Message | What to do |
|---|---|
| **Check this number** | The field is empty, not a number or outside its limits |
| **Keep ocean depths between 1 and 2032, with shallow depth first.** | **Deep depth** is smaller than **Shallow depth**. Swap them |
| **Ocean floor Y -137 is below the build floor Y -64. Reduce deep depth in Water or raise sea level.** | The sea is deeper than the world. With sea level 63 and a floor at -64, 127 is the deepest that fits |
| **Use a minimum shore width from 0 to 64 blocks.** | Type a smaller width |
| **Enable a cave in Underground to give cave pools and streams space to form.** | **Underground river** is on and the dimension has no caves. Choose one in [Underground](/iris/studio/36-wizard-underground) |
| **Tidal caves need a coastline. Enable dedicated ocean and shore biomes below.** | **Tidal caves** is on and there is no sea |

## Change it later

After **Create project**, all of this is under **Pack → [Water](/iris/studio/60-hydrology)**, with many more settings: width and depth of every river size, banks, water plants, waterfalls, caves under the sea. The button **Water templates** there offers the same eight templates. The sea and its beach are ordinary biomes. Open them under **Pack → Biomes**, where **Design** has a tab [Materials](/iris/studio/53-palettes) for their blocks and a tab [Geography](/iris/studio/52-geography) for their heights.
