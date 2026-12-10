---
title: Release downloads
description: Free and premium plugin JARs in a Discord downloads panel, with store purchase verification
published: true
date: 2026-12-03T20:00:00.000Z
tags: ascendant, discord, releases, downloads
editor: markdown
dateCreated: 2026-11-18T12:00:00.000Z
---

The **Release downloads** module posts plugin JARs in a Discord downloads panel, so members can get a new release while store listings wait for approval. It uses the same uploads, storage, retention and download counts as [Beta builds](/ascendant/10-beta-storage-reporting), with its own builds, settings and panel. Free downloads are set per plugin and per platform group, so a plugin can offer its modded JARs for free while its Spigot and Paper JARs stay paid. Members with a premium role can download every JAR, and buyers get that role by verifying a store purchase.

## Download access

Open **Releases > Release downloads**, select **Manage** for a plugin, then open **Download access**. Check the platform groups that are free, list any premium roles, and confirm the change. Changing them requires an owner or administrator with configuration permission.

| Option | JARs it covers |
| --- | --- |
| **Free Spigot and Paper JARs** | CraftBukkit, Paper, Spigot, Purpur, Folia, Velocity, BungeeCord and other server JARs |
| **Free modded JARs** | Fabric, Quilt, Forge and NeoForge |

Any member of the Discord server can download the checked JARs of the plugin's current release. Members without a premium role do not see JARs in an unchecked group on the download card, do not get them in ZIPs, and cannot open their links.

**Premium role IDs** takes up to 25 Discord role IDs, one per line. Members with any listed role can download every JAR of the current release, including unchecked groups. Purchase verification gives one of these roles to verified buyers, and staff can also give the roles by hand. The everyone role and notification roles cannot be premium roles. Premium roles are reserved like beta roles, so self-roles, leveling and other modules cannot hand them out. Do not use a role members can give themselves.

The **Plugins** table shows each plugin's free groups and the number of premium roles. Free downloads and premium roles start empty for every plugin. With no free group and no premium role, the panel does not list the plugin and all of its download links stop working.

## Uploading and publishing

Drop JARs on **Upload builds** on the **Plugins** tab. Each JAR is matched to its plugin. A JAR is not added when its platform group is not free and the plugin has no premium roles. Review the list and publish to make each new build the current release for its plugin. Each JAR is limited by the same upload size as beta builds.

Release builds keep their plugin version and JAR filename. `Iris v3.1.4.jar` becomes build `v3.1.4` with the file still named `Iris v3.1.4.jar`. Uploading the same version again names the build `v3.1.4-buildN`, where N is the plugin's build number, and the filename stays the same.

Staff can edit the changelog on any build from **Builds**. Members see it on the plugin's download card in Discord. Publishing or withdrawing a build updates the downloads panel. Publishing does not send an announcement, and there are no update messages.

## Downloads panel

Administrators set up the panel under **Release downloads > Downloads panel**: the channel, title, description, color and icons, with a preview before posting. The beta panel has the same text settings with its own defaults.

| Setting | Default | Where it shows |
| --- | --- | --- |
| **Plugin list heading** | Plugins and Mods | The heading above the plugin list. Required, up to 100 characters. |
| **Download-all button label** | Download all plugins and mods | The button under the plugin dropdown. Required, up to 80 characters. |
| **Panel note** | Download links expire after 15 minutes. | Small text under the plugin list. Each line is its own note. Empty shows no note. |
| **Link expiry note** | Link expires {timer} | Small text under each private download reply. `{timer}` becomes a live Discord countdown, such as "in 15 minutes". Empty shows no note. |
| **Expired link note** | Link expired. Use the downloads panel again for a new link. | Replaces the link expiry note 5 seconds before the links stop working, and the reply's download buttons turn grey. Empty removes the note. |
| **Verify button label** | Verify a purchase | The button that opens the purchase form. Required, up to 80 characters. The button shows only while the Purchase verification module is on, with a store turned on and a plugin with a buyer role. |
| **Premium plugin label** | Verified buyers | Added after plugins with premium JARs in the plugin list and dropdown, such as "Free modded · Verified buyers". Required, up to 60 characters. |
| **Locked JAR note** | {editions} JARs need a verified purchase. Use Verify a purchase on the downloads panel. | Shown on the download card to members without a premium role when the plugin has premium JARs. `{editions}` becomes the locked platform groups, such as "Spigot and Paper". Empty shows no note. |

The panel lists every plugin whose current release has at least one free JAR, or has premium roles and JARs that need them, with a dropdown to choose one and a download-all button. Until the panel is first saved, its color, platform icons and ZIP icon start from the beta panel's saved settings.

Choosing a plugin replies privately with its download card and one button per JAR the member can download. A member without a premium role who chooses a plugin with no free JARs is told to verify a purchase. The card shows the plugin's catalog description under its version, or its tagline when the description is empty. The download-all button replies with one ZIP of every listed JAR the member can download. Downloaded files keep their full uploaded names, such as `Iris v4.3.8 [Fabric] 26.3+0.19.5.jar`. Turning the panel off leaves its Discord message in place, and member choices then say it is no longer active. The channel is fixed while the panel is on. To move it, turn the panel off, choose the new channel, save, and post it again. The old message stays and no longer works.

## Purchase verification

Buyers verify a purchase from the downloads panel. **Verify a purchase** opens a form with the store, the plugins bought, the transaction or order ID, and an optional store username. No store account is linked and no sign-in is asked for. A verified purchase gives the plugin's buyer role, which unlocks its premium JARs.

Purchase verification is its own module with its own page under **Releases > Purchase verification**. Changes require an owner or administrator with configuration permission. Turning the module off in **Modules** removes the verify button from the downloads panel and stops purchase checks, reviews and PayPal syncs. Buyer roles already given stay, and settings and purchase records remain.

- **Stores**: turn on BuiltByBit, SpigotMC and MCModels separately.
- **Plugins**: for each plugin, choose the **Buyer role** from its premium roles and enter its numeric BuiltByBit resource ID, SpigotMC resource ID and MCModels product ID. The form offers only plugins with a buyer role and an ID for a turned-on store. MCModels needs no ID.

| Store | How a purchase is checked |
| --- | --- |
| **BuiltByBit** | The transaction ID is looked up through the BuiltByBit API and must be a purchase of the chosen plugin's resource. The role is given right away. Without `DOWNLOADS_BUILTBYBIT_TOKEN`, purchases wait for staff review. |
| **SpigotMC** | The PayPal transaction ID from the buyer's PayPal receipt is matched against SpigotMC sales read from PayPal. A match for the chosen resource gives the role right away. An ID that is not found yet waits for review, and the next sync verifies it when the sale shows up. PayPal can take up to 3 hours to list a sale. Without the PayPal variables, purchases wait for staff review. |
| **MCModels** | MCModels has no buyer lookup for sellers, so every purchase waits for staff review. |

Each transaction ID can be linked to one Discord account only. A member who submits an ID already linked to them gets the role again. A member can try 5 times in 10 minutes and have at most 5 purchases waiting for review.

### PayPal sync

With PayPal set up, Ascendant reads SpigotMC sales from PayPal every hour. **Sync PayPal now** runs a sync at once. The first sync reads up to 3 years of sales and can take a few minutes. Each sync reads 31-day windows and repeats the last 3 days to catch late sales. The page shows how far sales have been read, the last sync, the number of SpigotMC sales on record and the last error.

A sale counts as a SpigotMC sale when its PayPal record names a SpigotMC resource. Refunds, reversals and chargebacks mark the sale refunded. A refunded ID cannot be verified, and a member verified with it loses the buyer role.

### Review

The **Purchases** table lists purchases by status, with a search by transaction ID, member or store name. Check the transaction or order in the store before approving it.

| Action | Available for | Result |
| --- | --- | --- |
| **Approve** | Waiting for review, Declined | Gives the buyer role. |
| **Decline** | Waiting for review | Gives no role. |
| **Remove** | Verified, Approved | Takes the buyer role away. |

Each review asks for confirmation and records who made it. The member is not sent a message. They see the role, or try the panel again.

## Download links

Download links are private to the member who asked and expire after 15 minutes. Each link checks that the member is still in the Discord server before the file downloads. Release links use their own signature, so a beta link cannot open a release download and a release link cannot open a beta download.

Turning the module off in **Modules** stops new downloads and staff release changes. The panel then replies that downloads are turned off. Builds, settings and download history remain.

## Downloads, storage and retention

The **Downloads** and **Storage** tabs, and **Download stats** across all plugins, work the same way as for [beta builds](/ascendant/10-beta-storage-reporting): download totals by plugin and member with plugin and mod JARs counted apart, storage quotas, retention of older JARs, pinning and reviewed deletion. **Keep JARs for the current build only** is set on the **Release downloads** page apart from the beta setting. Release and beta counts are kept separately.

## Setup

Release downloads use the same settings as beta Discord links: `BETA_LINK_SECRET` signs the links, the origin of `BETA_DISCORD_REDIRECT_URI` is the link address, and `DISCORD_TOKEN` with `DISCORD_GUILD_ID` check membership. Until those are set, the module reports setup required and the page shows the reason.

| Variable | Default | Meaning |
| --- | --- | --- |
| `RELEASE_DOWNLOADS_DIR` | `./data/release-downloads` | Where release builds, settings, download counts and purchase records are stored. It must be separate from the beta directory and the dashboard assets. |
| `DOWNLOADS_BUILTBYBIT_TOKEN` | empty | BuiltByBit API token used to check BuiltByBit transaction IDs. The same token reads BuiltByBit download counts. |
| `PAYPAL_CLIENT_ID` | empty | Client ID of a PayPal REST app with Transaction Search turned on, used to read SpigotMC sales. |
| `PAYPAL_CLIENT_SECRET` | empty | Secret of the same PayPal REST app. |

The bot role must sit above every buyer role in the Discord role list to give and take them.

Backups include this directory as the **Release downloads** root.
