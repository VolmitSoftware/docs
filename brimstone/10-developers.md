---
title: "Brimstone: Developers"
description: "Building Brimstone from source, the supported API, and where events and suite metrics are documented"
published: true
date: 2026-11-26T00:00:00.000Z
tags: "brimstone, api, development"
editor: markdown
dateCreated: 2026-11-26T00:00:00.000Z
---

This page covers building Brimstone from source and which parts other plugins can rely on. The events and the suite service are described on the [Integrations](/brimstone/06-integrations) page.

## Building from source

Brimstone needs JDK 25 and builds with its Gradle wrapper. The source is at [github.com/VolmitSoftware/Brimstone](https://github.com/VolmitSoftware/Brimstone), default branch `master`.

```bash
git clone https://github.com/VolmitSoftware/Brimstone.git
cd Brimstone
./gradlew build
```

On Windows, run `.\gradlew.bat build`. The build runs the unit tests, checks the packaged jar and its Java 25 bytecode, and writes the server jar to `BUILDS/Brimstone.jar` in the folder that contains the repository. Pass `-PbuildsDirectory=<path>` to write it somewhere else.

### VolmLib

Brimstone builds against VolmLib. The build uses a local `VolmLib` checkout when it finds one beside the repository or in any parent folder. Point it at another checkout with `-PlocalVolmLibDirectory=<path>` or the `VOLMLIB_DIR` environment variable. Without a local checkout, or with `-PuseLocalVolmLib=false`, it downloads VolmLib `master-SNAPSHOT` from JitPack.

### Language source

The jar downloads translations from the repository's default branch as Git reports it through `origin/HEAD`, or from `master` when Git reports none. A fork can set another branch with `-PlanguageSourceBranch=<branch>`. See [Brimstone languages](/brimstone/04-languages) for how downloads work.

## Supported API

Other plugins can rely on two things:

- The events in `com.volmit.brimstone.api`: `BrimstoneLaunchEvent`, `BrimstoneDetonateEvent`, and the `LaunchSource` enum. See [events for developers](/brimstone/06-integrations#events-for-developers).
- The Volmit suite service that Brimstone registers with Bukkit's service manager. See [Volmit suite service](/brimstone/06-integrations#volmit-suite-service).

Every other class is internal. The release jar keeps the API package intact, but other classes may be removed or changed between releases.

To use the events, add `softdepend: [Brimstone]` to your `plugin.yml` and compile against the Brimstone jar as a provided dependency. Do not shade it into your plugin. The events fire on the thread that owns the launch or explosion location, which is the main thread outside Folia.

## Related pages

- [Integrations *Events, the suite service, and optional plugins*](/brimstone/06-integrations)
- [Troubleshooting *Common problems and what to check*](/brimstone/09-troubleshooting)
{.links-list}
