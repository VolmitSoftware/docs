---
title: "Husk - Developing a project"
description: "Customize project identity, add shared behavior, and extend Minecraft targets"
published: true
date: 2026-12-21T00:53:31.000Z
tags: "husk, development"
editor: markdown
dateCreated: 2026-10-15T03:00:00.000Z
---

Copy the template or create a repository from it, then edit `gradle.properties` to identify your project. Keep shared behavior in the core and connect it to each platform through the supplied entrypoints.

## Project identity

| Property | Purpose |
|---|---|
| `projectId` | Lowercase command name and mod identifier, 2–64 letters, digits, or underscores; starts with a letter |
| `projectName` | Display and artifact name; letters, digits, underscores, and hyphens, starting with a letter |
| `projectGroup` | Dotted Java package used for the Maven group, packaged project classes, and private dependencies |
| `projectVersion` | Semantic project version used in metadata, splash, and filenames |
| `minecraftVersion` | Default individual mod build target |
| `volmLibVersion` | Dependency revision used when a local VolmLib checkout is unavailable or disabled |

For example:

```properties
projectId=example
projectName=Example
projectGroup=com.example.project
projectVersion=1.0.0
minecraftVersion=26.3
```

These values generate `art.arcane.husk.core.BuildIdentity` and expand plugin/mod metadata. The example command becomes `/example`, while the Fabric/Forge/NeoForge configuration directory becomes `config/example/`. The Bukkit data directory follows `projectName`.

The source packages remain `art.arcane.husk`; distribution builds relocate those classes into `projectGroup` and generate matching entrypoint metadata. Use a unique `projectId` and `projectGroup` for each derived project so multiple mods can coexist in one loader. Do not edit generated files under `build/`.

Replace the logo and product description in `HuskSplash` when adding your project's branding. The version, release train, platform, Minecraft support, Java version, and date are supplied at runtime.

## Add shared behavior

Place game-independent services in `core/src/main/java`. The core has no Bukkit or Minecraft dependency and targets Java 17. Build with JDK 25; use Java 17 APIs in shared services so they run on every supported release. Pass required runtime values explicitly through typed records or service constructors, and release owned resources when the runtime closes.

Use `bukkit/src/main/java` for Spigot/Paper/Folia integration. Use `adapters/mod-common/src/main/java` for Minecraft code shared by Fabric, Forge, and NeoForge. Loader-specific registration belongs in the respective adapter's `src/main/java` directory. Mod-common sources are compiled against each target's Minecraft classes.

The supplied status command reads cached configuration. When adding world or entity operations, execute them on the owning scheduler: entity/region schedulers on Folia and the logical server thread on mod loaders. Add VolmLib's Bukkit scheduling dependency only to the Bukkit adapter; keep Bukkit-bound classes out of mod distributions.

## Add or change a Minecraft target

Add a target entry in `gradle/targets.json` with matching Fabric API modules, Fabric Loader, Forge, Forge loader range, NeoForge, `javaVersion`, and `overlays` values. Every target must declare Forge support and `forgeRuntimeMappings`: `srg` for 1.20.1, or `official` for 1.21.1 and 26.x. Set `obfuscated` to `true` when the upstream Minecraft target needs development mappings. Minecraft 1.20.1 uses `neoforgeUsesForge: true` instead of a separate NeoForge dependency. The target key is the exact Minecraft version. It drives the generated supported-version list, Gradle task matrix, mod metadata, and output directories.

`src/main` in `adapters/mod-common` and in each loader module always has the shape of the newest supported Minecraft release, currently 26.4.1. Older targets reach their own shape through overlays. The `overlays` list of each target names folders under `src/`, each written `versions/<name>` or `families/<name>`, in order with the most specific last. A file in an overlay replaces the file at the same relative path in `src/main`, under `java` or `resources`, and a later overlay replaces an earlier one. Shared mod overlays belong under `adapters/mod-common`; loader overlays belong under that loader, and within the same overlay a loader file replaces the shared one. Overlay folders that hold no files need not exist. The newest target has an empty list. The supplied chains are:

| Minecraft | `overlays` |
|---|---|
| 1.20.1 | `versions/26.3`, `families/mapped`, `versions/1.20.1` |
| 1.21.1 | `versions/26.3`, `families/mapped`, `versions/1.21.1` |
| 26.1.2 | `versions/26.3`, `versions/26.1.2` |
| 26.2 | `versions/26.3`, `versions/26.2` |
| 26.3 | `versions/26.3` |
| 26.4.1 | none |

When a new Minecraft release changes an API, update the file in `src/main` to the new shape and move the old file to `src/versions/<previous newest>`. Every older target already chains through that folder, so only the new target entry and the moved files change.

Update the Bukkit API baseline, supported artifact range, and plugin API version when changing the Bukkit target range. Add any required version-specific Bukkit implementations before declaring support. Running `./gradlew build` compiles the Bukkit sources against each declared Spigot API and produces each mod target with its own dependencies.

The supplied 1.20.1 and 1.21.1 targets use official Minecraft mappings for development. Fabric distributions are remapped to intermediary names. Forge 1.20.1 distributions use SRG names; Forge 1.21.1 distributions retain Mojang names. Minecraft 26.x targets use unobfuscated toolchains. Keep Minecraft API differences in the overlay folders; shared game-independent behavior stays in the core.
