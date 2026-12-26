---
title: "Shaped Portals: Developer reference"
description: "Geometry constraints, the portal registry, the Wormholes handoff, and building from source"
published: true
date: 2026-12-25T20:00:00.000Z
tags: "shapedportals, architecture, physics, limits"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

<nav class="doc-breadcrumb" aria-label="Breadcrumb"><a href="/shapedportals">Shaped Portals</a><span aria-hidden="true">/</span><span aria-current="page">Developer reference</span></nav>

Shaped Portals owns shape validation and the registry for native portal surfaces. VolmLib supplies shared services; Wormholes may take ownership of accepted Nether shapes.

## Geometry constraints

| Constraint | Reason |
|---|---|
| Vertical X/Z or horizontal X/Z plane | Nether blocks use a vertical axis; End blocks are always horizontal |
| One connected interior | Diagonal contact does not form a connected portal surface |
| Bounded area, width, and height | Keeps scanning and block changes finite |
| One owning Folia region | There is no atomic multi-region block commit |
| Revalidation before commit | Rejects changes made while integrations inspect the proposal |

Nether ignition tests both vertical axes independently; a shape valid in both is rejected as ambiguous. End activation tests the horizontal X/Z plane from the completed eye frame.

For standalone Nether portals, the [creation event contract](/shapedportals/02-portal-behavior-events#ignition-and-protection-plugins) lets protection plugins cancel the proposal before any block is placed. End portals start from the accepted Eye of Ender placement and fire `BlockCanBuildEvent` and `BlockPlaceEvent` for each proposed cell before revalidating the frame.

## Why portal records are required

Neither `NETHER_PORTAL` nor `END_PORTAL` is a tile state that can hold a persistent data container, and runtime block metadata does not survive a restart. Scanning the world after startup cannot tell a managed portal from a vanilla one.

The registry identifies managed portals across restarts; deleting it leaves their blocks unmanaged. Axes `X` and `Z` identify Nether portals, and `Y` identifies horizontal End portals.

Events mark nearby records for checking and a periodic sweep reconciles loaded records. The plugin never globally cancels `BlockPhysicsEvent` to hold a shape together.

See [Persistent ownership](/shapedportals/02-portal-behavior-events#persistent-ownership) for the stored fields and recovery rules.

## Native mechanics boundary

Shaped Portals uses Bukkit `Orientable` data for Nether axes and ordinary `END_PORTAL` data for horizontal End surfaces. It uses no NMS, packets, or version adapters.

Standalone travel uses Minecraft's destination search, coordinate scaling, and generated frames. Vertical End surfaces, 3D surfaces, exact pairing, and custom destinations require a separate display or teleport system. Wormholes supplies linked travel for Nether shapes it accepts.

No event set covers every external block mutation, which is why the periodic integrity sweep exists.

## Shared systems

VolmLib supplies TOML handling, file watching, localization, command and help presentation, HUD coordination, scheduling, and [diagnostic report collection](/volmlib/api/diagnostics). Shaped Portals owns geometry, registry policy, integrity decisions, commands, presentation settings, and its configuration editor.

Optional React integration reads concurrent counts without touching live world state.

`LanguageService.render`, `renderPrefixed`, and `renderWithoutPrefix` all return `ComponentText`. Send that straight through `ComponentMessenger`; use `.legacy()`, `.plain()`, or `.miniMessage()` only when an output API demands one, and never re-parse a rendered message.

## Wormholes geometry handoff

Shaped Portals submits Nether interior block positions and their vertical axis through the Wormholes `NetherPortalShapes` service. An accepted shape belongs to Wormholes: it does not enter the Shaped Portals registry or repair loop. See [Wormholes API](/wormholes/20-api-getting-started#nether-portal-shapes).

## Build from source

Use Java 25. Build the sibling `Wormholes` API first with `apiJar`, or pass `-PwormholesApiJar=<path>` to select another API jar. The default reads `wormholesVersion` from `../Wormholes/gradle.properties` and uses `../Wormholes/build/libs/Wormholes-<wormholesVersion>-api.jar`. The API is compile-only and is not bundled.

Run from the ShapedPortals repository root:

```powershell
.\gradlew.bat build
```

The build takes VolmLib from JitPack in the version of `volmLibVersion` in `gradle.properties`. A `VolmLib` folder beside the checkout, or beside a folder above it, is used instead when it has the same version, and stops the build when it has another. Use `-PlocalVolmLibDirectory=<path>` or `VOLMLIB_DIR` for another checkout, or `-PuseLocalVolmLib=false` for the published version.

`build` runs verification and creates the selected `build/libs/ShapedPortals v<version> [CraftBukkit] <versions>.jar`. The React pack is written to `build/distributions/react-api-packs/`. After registering the source workspace, `projects build shapedportals --target bukkit` in Multiplexor builds the Wormholes API dependency first and passes its verified jar to the isolated plugin build. Use a named destination to export or deliver the plugin; see [Project builds](/servermultiplexor/13-project-builds).

`publishToMavenLocal` verifies and publishes the shaded plugin and sources as `com.volmit:shapedportals:<version>`. See [Workspace builds](/volmlib/api/building) and [Compatibility](/shapedportals/03-compatibility-operations) for shared checks and platform limits.

## Related pages

- [Shaped Portals home *Feature summary and documentation index*](/shapedportals)
- [Portal behavior *Integrity, protection plugins, and event details*](/shapedportals/02-portal-behavior-events)
- [Compatibility and operations *Platforms, diagnostics, and React metrics*](/shapedportals/03-compatibility-operations)
- [Source repository *Plugin code, build files, and issue tracker*](https://github.com/VolmitSoftware/ShapedPortals)
{.links-list}
