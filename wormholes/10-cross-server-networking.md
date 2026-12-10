---
title: "Cross-Server Networking"
description: "Codes, trust, handoff, transfer modes, and doctor"
published: true
date: 2026-11-26T21:10:00.000Z
tags: "wormholes"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---

Wormholes links servers through pasteable codes. It stores routes under `routes/` and trusted public keys under `trust/` within its data directory: `plugins/Wormholes/` on Bukkit, `config/wormholes/` on Fabric, Forge, and NeoForge servers, or `wormholes/` in the save folder in singleplayer (`config/wormholes/` in the game folder with `shared-singleplayer-store = true`). Linked servers must run compatible Minecraft and Wormholes versions.

Cross-server travel arrives with world-down gravity, including transferred passengers. Native source rotations are converted to world-facing angles for both native and Bukkit destinations; a refused or failed handoff keeps the source gravity frame.

## Enable and auto-enable

| Setting | Default | Role |
|---------|---------|------|
| `[network] enabled` | `false` | Master switch for cross-server networking |
| Import or export | — | Sets `enabled = true` and starts networking if it is off |

Manual enable: set `enabled = true` in
the platform's `wormholes.toml` and reload or restart. Importing or exporting a code also enables networking.

Other network keys:
[01 - Installation & Configuration](/wormholes/01-installation-configuration)
(`[network]` and nested tables).

## Codes

| Kind | Prefix | Source | Contents (encoded) |
|------|--------|--------|---------------------|
| Server | `WHS2.` | `/wormholes server export` | Server name, raw peer endpoint, public and private game endpoints, public key |
| Portal | `WHP6.` | Gateway portal Export UI | Same endpoint/key material plus portal UUID and portal name |

Encoding is URL-safe Base64 after the prefix. Invalid codes reject with a
message naming both prefixes.

### Import

| Command | Effect |
|---------|--------|
| `/wormholes server import <code>` | Accepts `WHS2.` or `WHP6.` |
| `/wormholes network import <code>` | Alias of `server import`. Same `importCode` path |

Import of a **server** code saves route + trust only. Import of a **portal**
code from chat saves route + trust and reports the remote portal name. Linking
a local gateway to that remote portal is done through the portal Link UI. When
import is invoked with a portal context from the UI, `linkRemote` is applied
immediately. In the gateway pair menu, Import takes the code in a text box with
**Apply** on a native screen, or through a chat prompt in the chest menu; see
[Native menus and chest menus](/wormholes/04-portal-types-menus-settings#native-menus-and-chest-menus).
The pair menu's first entry shows the paired server and its link state.

Export of either kind also enables network and starts it. Server export to a
player is click-to-copy. Console prints the raw code.

### Identity collision

Importing a code whose server name equals this server’s local name is rejected
(same-server portal or same identity).

## Storage

```
plugins/Wormholes/
  routes/peers.properties   PeerEntry fields learned from codes / links
  trust/peers.properties    Trusted peer public keys
  identity/                 Local key material for the wire handshake
```

| Action | Storage impact |
|--------|----------------|
| Import code | Saves the route and the trusted key |
| `/wormholes server remove <name>` | Deletes route and trusted key. Drops remote portal registry entries for that peer and the portal announcements this server relays on its behalf |
| TOFU re-trust | Online peer that still has this server may re-register if `trust-on-first-use` remains true. Remove on **both** servers to fully forget |

Peers are **not** configured as `[[peers]]` inside `wormholes.toml`.

Changing `server-name` keeps the server's key. A peer that trusts the same key under both names never sends announcements from the earlier name to the new one, and the renamed server drops copies of its own earlier announcements without logging them. Remove the earlier name on each peer with `/wormholes server remove <old-name>` after moving its portals with `/wh admin portals rename-server`.

## Trust on first use

| `trust-on-first-use` | Behavior |
|----------------------|----------|
| `true` (default) | Unknown peer with no stored key may be trusted on first connection/sideband if policy allows |
| `false` | Unknown peer with no route/trust entry is rejected until an import (or prior trust) stores a key |

If a stored key exists and the peer presents a different key, the connection is
rejected. Import replaces the stored key.

The local identity is an Ed25519 key pair stored as `identity/server.identity`,
with repaired compatibility mirrors at `identity/server.key` and
`identity/server.pub`. Private files are owner-only where POSIX permissions
are available. `/wormholes network status` and import/export messages expose
the public-key fingerprint for comparison. Back up the identity with the
route/trust state. Deleting or replacing it changes this server's fingerprint.
Peers with the old key will reject it until trust is deliberately replaced. The signatures authenticate peer handshakes and status envelopes. They do not encrypt the connection. Raw frames after the handshake have no per-frame authentication, so protect raw transport with a trusted network or VPN.

## Raw peer admission

TCP and Unix-domain listeners allow up to 128 inbound connections that have not completed a handshake. Excess connections close immediately. Ready peers and outbound reconnects do not use this limit.

## Transfer mode

<div class="wormholes-demo" data-demo="cross-server-gateways">
<p><strong>Travel between servers</strong> Select a remote gateway, travel to its server, and return.</p>
<div class="wormholes-demo-variant" data-client="standard">
<p>No client mod</p>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/cross-server-gateways-standard-pov.webm" aria-label="Cross-server gateways, no client mod, first person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/cross-server-gateways-standard-observer.webm" aria-label="Cross-server gateways, no client mod, third person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
</div>
<div class="wormholes-demo-variant" data-client="clientview">
<p>Client mod</p>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/cross-server-gateways-clientview-pov.webm" aria-label="Cross-server gateways, client mod, first person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/cross-server-gateways-clientview-observer.webm" aria-label="Cross-server gateways, client mod, third person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
</div>
</div>

`[network] transfer-mode` selects how players move between servers:

| Mode | Selection |
|------|-----------|
| `auto` (default) | **PROXY** for a name in `proxy-servers` or a peer route with `useProxy`, otherwise **DIRECT** |
| `proxy` | Always through the proxy: the [proxy module](#wormholes-on-the-proxy) when it is enabled, otherwise BungeeCord plugin message `Connect` on channel `BungeeCord` with peer name |
| `direct` | Minecraft transfer to the resolved game host/port |

Use `proxy-servers` to mix proxy backends and direct destinations:

```toml
[network]
transfer-mode = "auto"
proxy-servers = ["lobby", "survival"]
```

Explicit `direct` or `proxy` mode overrides this list. Names must match the imported destination and the proxy server configuration. Imports preserve each endpoint as a host and port pair. Direct transfer requires a client protocol from Minecraft 1.20.5 or later.

### Velocity backends

For two backends behind Velocity, set `transfer-mode = "proxy"` on both. Each backend's `server-name` must match its key under Velocity's `[servers]` table, including case. This applies when the backends share a machine or run in separate containers on that machine. Players join through Velocity.

The examples below use `lobby` and `survival` as placeholder backend names. Replace them with your Velocity server keys. Edit the existing `[network]` table in each backend's `wormholes.toml`.

On `lobby`:

```toml
[network]
server-name = "lobby"
transfer-mode = "proxy"
```

On `survival`:

```toml
[network]
server-name = "survival"
transfer-mode = "proxy"
```

In Velocity's existing `[advanced]` table, enable the [BungeeCord plugin message channel](https://docs.papermc.io/velocity/configuration/#advanced-section):

```toml
[advanced]
bungee-plugin-message-channel = true
```

Save `wormholes.toml`. A `velocity.toml` change applies when Velocity restarts. Link the servers with `/wormholes server export` and `import` in both directions, then link each gateway from its Destination menu. Links are one-way.

`auto` does not detect Velocity forwarding. A manually imported peer uses direct transfer unless `proxy-servers` includes its name or its route selects the proxy. Direct login cannot preserve a forwarded online player UUID on an offline backend, so admission rejects that transfer.

A `connected` peer with a low RTT confirms the Wormholes peer connection. It does not confirm that Velocity recognizes the destination name or accepts the player transfer.

The raw peer link still carries portal views and handoff control. Each backend must reach the other's advertised raw endpoint. In separate containers, `127.0.0.1` refers to the current container. Use a reachable container or host address for the peer link. The Minecraft backend addresses remain the ones configured under Velocity's `[servers]` table.

### Wormholes on the proxy

The Wormholes jar also loads on Velocity and BungeeCord. On the proxy, it introduces backends to each other and moves players between them. Backends linked this way skip code export and import, and a backend's `server-name` does not need to match its proxy server key.

1. Put the Wormholes jar in the proxy's `plugins/` folder and start the proxy. It writes a shared secret to `secret.txt` in its data folder: `plugins/wormholes/` on Velocity or `plugins/Wormholes/` on BungeeCord. Its embedded runtime extracts to `plugins/Wormholes/cache/runtime/`, which must be writable.
2. On each backend, enable networking and the proxy module in `wormholes.toml`, using the contents of `secret.txt`:

   ```toml
   [network]
   enabled = true

   [network.proxy]
   enabled = true
   secret = "paste-secret-here"
   ```

3. Save `wormholes.toml`.
4. Join each backend through the proxy. A backend enrolls with the proxy when a player joins it and receives every other enrolled backend. It trusts each one and saves a route that transfers through the proxy, so `auto` transfer mode uses the proxy for these destinations.
5. Link each gateway from its Destination menu.

When a player uses a gateway, the source backend asks the proxy to move the player. The proxy connects the player to the backend that enrolled under the destination name and returns the result to the source backend.

A backend enrolls again each time a player joins it and every minute while a player is online, which also gives it backends that enrolled after it. Disabling the proxy module stops pending enrollment messages. A backend with no players cannot enroll, so the proxy pings any backend that has not enrolled for 90 seconds and keeps it while it answers. The proxy drops a backend that stops answering, and transfers to it fail until it enrolls again.

The secret signs every message on the `wormholes:proxy` channel, and any server that holds it can enroll, so keep it private. With `[network.proxy] enabled = false`, proxy transfers use the BungeeCord `Connect` channel described in [Velocity backends](#velocity-backends).

`/whproxy` runs on the proxy and requires `wormholes.proxy.admin`:

| Command | Output |
|---------|--------|
| `/whproxy status` | Number of enrolled backends and pending transfers |
| `/whproxy servers` | Each enrolled backend with its proxy server, time since it last enrolled or answered a ping, and capability flags |
| `/whproxy portals` | Each backend's shareable portals |
| `/whproxy transfers` | Transfers waiting for the proxy to connect the player |

## Network endpoints

Each server advertises three independent endpoints:

| Endpoint | Used by | Configuration |
|----------|---------|---------------|
| Raw peer | Wormholes servers for replication and control | `advertise-host-override`, actual bound `listen-port` |
| Public game | Players and game-port sideband | `game-host-override`, `game-port-override` |
| Private game | Verified same-machine or LAN routes | `private-game-host-override`, `private-game-port-override` |

Blank game host uses the advertised host. Blank private host uses a concrete `server-ip` bind address, otherwise the detected LAN address. A zero game-port override uses the actual server game port. Set the public game-port override to the external port when NAT maps it to another internal port.

A peer handshake never replaces the public game port with the internal game port. Signed status replies also advertise the current raw listener port. This repairs raw routes when another process occupies the preferred port.

### Direct endpoint selection

An explicit `client-routes` entry takes priority. The longest matching client CIDR selects the destination host and port for that server.

Without an explicit route, automatic selection uses these rules:

| Client and peer context | Selection |
|-------------------------|-----------|
| Loopback client with verified same-machine endpoint | Verified private endpoint |
| LAN client and verified private destination on the same source-interface subnet | Verified private endpoint |
| LAN client with only a loopback destination | Do not send the client to its own computer |
| Other client with a public endpoint | Public endpoint |
| Private destination outside the known client network | Reject unless an explicit client route supplies the address |

A private IP alone does not prove that two machines share a network. Link-local addresses need an explicit usable route. Endpoint selection performs no DNS lookup on the player thread.

Before admission, an asynchronous probe checks the selected game endpoint. The response must match the stored key, peer name, request nonce, Minecraft version, and wire version. Probes do not trust new keys, mark peers ready, or consume sideband queues.

The source can sometimes reach a private game address but cannot connect through its own public NAT address. In that case, a signed response from the same destination's verified private endpoint can allow the selected public endpoint. This checks destination availability. It cannot prove that the client can reach the public address. A wrong or unauthenticated responder at the selected address still rejects the transfer.

The source stores the selected endpoint for that handoff. Discovery updates cannot change its host or port between admission and dispatch.

### Same machine

Use distinct server names and game ports. Both servers can request raw port 8901. The second listener selects another free port and advertises that port.

For a client on the server machine:

```toml
[network]
server-name = "survival"
advertise-host-override = "127.0.0.1"
game-host-override = "127.0.0.1"
private-game-host-override = "127.0.0.1"
game-port-override = 0
private-game-port-override = 0
```

For clients on other computers, advertise a reachable LAN or public game address. Do not advertise loopback as their destination.

### Public NAT and LAN clients

On a destination whose internal port is 25566 and public port is 30002:

```toml
[network]
server-name = "survival"
game-host-override = "play.example.net"
game-port-override = 30002
private-game-host-override = "192.168.1.20"
private-game-port-override = 25566
```

On a source that needs an explicit LAN route:

```toml
[[network.client-routes]]
server = "survival"
client-cidr = "192.168.1.0/24"
host = "192.168.1.20"
port = 25566
```

Use the same route mechanism for VPN subnets, routed private networks, containers, and split DNS. Entries match the client address that the source server sees. Behind a proxy, configure routes for the forwarding behavior in use.

### Remote and non-forwarded servers

A direct transfer instructs the player's client to open a new connection. The destination therefore needs a game endpoint reachable from that client. Opening only the raw Wormholes port does not provide player access.

A non-forwarded server can serve local or VPN clients that can reach its private address. Internet clients need a forwarded game port, a reachable proxy with backend access, or a suitable tunnel/VPN. Wormholes does not open router ports or relay Minecraft client connections through the raw peer channel.

## Handoff admission

A transfer is admitted when the destination has an open receiving portal, allows inbound travel, and
has capacity. Anything else is refused at the source and the traveler stays put.

### Rate limits

| Source | Value |
|--------|--------|
| Interval | `max(1000 ms, teleport-cooldown-millis)` |
| Scope | Per-player outbound and destination admission rate limiters |
| Failure | Penalty re-applies the interval. Denials can carry `retryAfterMillis` |

### Handoff timeout

`[network] handoff-timeout-ms` (default `5000`, normalized to 50 through 60000 ms)
sets the base source deadline. Direct handoffs add 7000 ms for endpoint verification, giving verification and admission a combined 12-second deadline by default. The source hold uses that combined deadline and cancels on retreat, world change, scheduler retirement, or expiry. The existing 30-second local in-flight limit can cancel a longer configured hold.

After dispatch, the source waits up to 60 seconds for an arrival receipt. Only a confirmed arrival increments the completed transfer count. Lost receipts trigger one status query per second. The destination retains terminal receipts for 120 seconds.

Portal placement retries transient failures up to five times. Destination access is checked again after the asynchronous teleport. A denied arrival requests a new admitted return trip when possible. Otherwise, the player remains at the destination and receives a failure notice.

Gateway placement applies the linked frames' coordinate transform to the traveler's captured position, including movement beyond the source plane. Outgoing velocity follows the same frame transform and the configured momentum policy.

Departure commitment checks movement from the captured hold position. A fast crossing recovered after a delayed portal check does not fail solely because it ended far beyond the aperture. Retreat, further drift, world changes, and expired or replaced holds still cancel departure.

An acknowledged transfer waits for any pending correction, then rechecks the current attempt on the player's entity scheduler before dispatch. Rejection also waits for pending corrections, and callbacks from expired holds or queue tickets cannot cancel a newer crossing.

If a traveler reconnects while destination placement is pending, the new session can resume the active reservation. Callbacks from the retired session cannot change the new placement or its arrival receipt.

Costs commit when the source dispatches the transfer. Rejected dispatches refund the reservation. A later client connection failure is reported separately and does not automatically refund a committed cost.

## Direct transfers and auto-accept

| Mechanism | Setting | Notes |
|-----------|---------|--------|
| Paper or native loader | `accepts-transfers=true` in **destination** `server.properties` + restart | Required for first-class transfer handshakes |
| Compatibility | `[network] auto-accept-transfers = true` (default) | Rewrites a TRANSFER handshake to LOGIN when native transfer acceptance is off |

Native acceptance preserves Paper’s transferred-player flag. Compatibility rewriting still uses the normal login and authentication checks. Proxy forwarding requirements remain active.

Direct transfer is admitted when `auto-accept-transfers` is true or the destination accepts transfers. Otherwise admission fails with `destination does not accept direct transfers`.

## Gateway destination policies

Fabric, Forge, and NeoForge gateways can choose among multiple destinations with `/wh network policy`. Each candidate identifies a peer and a portal UUID or tag; an optional weight influences weighted selection. See [Commands](/wormholes/09-commands-permissions#native-mesh-administration) for the command syntax.

The selection strategies are `FIRST_AVAILABLE`, `LEAST_LOADED`, `ROUND_ROBIN`, `STICKY`, and `NEAREST`. Availability checks include the peer connection, portal state, server draining state, beacon age, minimum TPS, and free player slots. A policy does not bypass the destination's normal admission checks.

When queueing is enabled and every otherwise eligible candidate is full, the player waits at the source portal. The queue shows their position and retries selection. Disconnecting, changing worlds, leaving the hold area, removing or closing the source portal, changing its policy, or reaching the timeout ends the wait.

`[network.policy]` controls the shared policy timing:

| Setting | Default | Meaning |
|---|---|---|
| `beacon-interval-sec` | `5` | Load advertisement interval, at least one second |
| `beacon-stale-sec` | `20` | Maximum beacon age, at least twice the advertisement interval |
| `queue-enabled` | `true` | Allow policies to hold players while candidates are full |
| `queue-max-wait-sec` | `25` | Maximum queue wait, clamped to 1–29 seconds and further limited by the handoff deadline |

## Wire protocol

Linked servers require matching Minecraft and Wormholes releases using wire protocol 26. Update every linked server
together. Keep each server's identity and trust files; gateway targets stay
identified by peer name and portal UUID.

## Remote portal views

When a player views a gateway, the linked server sends an initial block and entity snapshot, followed by changes and world time. Failed chunk loads, captures, and snapshot encoding remain unready and retry while the gateway view is active. Only complete snapshots become ready for projection.

Native ClientView requests destination sections to the viewer's Minecraft render distance, with full block models, destination light, biome colors, sky, fog, weather, and dimension settings. The receiving server waits for complete section data before sending it. Capture extent follows active viewers and releases larger regions after their unsubscribe grace.

The per-portal network-view preset controls standard projection block depth, resample heartbeat,
entity interval, and unsubscribe grace. Exact values and custom clamps are in
[04 - Portal Types, Menus & Settings](/wormholes/04-portal-types-menus-settings).
After the grace period, Wormholes releases the remote view. Raw peers can use Zstandard compression. Status-sideband transport is the lower-volume fallback.

## Non-player entity transfer

A non-player entity crossing a gateway is sent as a snapshot capped at 256 KiB and recreated at
the exit with the portal's position, look, and velocity transform applied.

The destination must have an open receiving portal, allow inbound travel, and accept the entity type. Add blocked entity types to `[network] entity-transfer-deny-types`; native loaders also accept registry identifiers such as `minecraft:creeper`. Wormholes removes the source only after the destination accepts it. Failure restores the source entity.

Players never use this snapshot path. Their profile, capacity, transfer-method,
and client-handoff rules remain the player path described above.

### Mounted groups and leashed entities

Enable `[transit] convoy-enabled` and `convoy-cross-server-enabled` to transfer a player's vehicle, passengers, and eligible nearby leashed entities together. `convoy-max-entities` limits the group size, and `convoy-cross-server-timeout-sec` limits how long the source waits for the destination before restoring the group.

The destination holds the transferred entities until the player arrives, then restores passenger and leash relationships. A denied transfer restores the original group at the source. Once the player has been dispatched, the source copies are removed even if an arrival receipt is lost, preventing duplicate groups.

## Server connect and list

Permission: `wormholes.admin.network`. Player-only for connect.

| Command | Effect |
|---------|--------|
| `/wormholes server connect <name>` | Transfer yourself to a linked server |
| `/wh server <name>` | Same connect path when the second argument has no `=` |
| `/wormholes server list` | Linked servers with ready/offline plus game address |

Unknown names are rejected. A peer that is not reachable reports not-ready and
points at `/wh network status`.

## Related docs

- [01 - Installation & Configuration](/wormholes/01-installation-configuration), full `[network]` key tables
- [09 - Commands & Permissions](/wormholes/09-commands-permissions), permission nodes for network and server commands
- [04 - Portal Types Menus & Settings](/wormholes/04-portal-types-menus-settings), gateway link UI
