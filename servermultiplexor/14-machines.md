---
title: "Multiplexor: Machines"
description: "Manage the Multiplexor servers of other computers over SSH"
published: true
date: 2026-12-24T00:00:00.000Z
tags: servermultiplexor, machines, ssh
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A machine is another computer with its own Multiplexor: a desktop PC, a home server, or a rented Linux server. Add it once, and its servers appear in the Local tab next to the ones on this computer.

Multiplexor connects with your SSH login and opens no port of its own. The other computer runs the servers, builds, and backups with its own Java and disk. Closing the dashboard ends the connection and leaves the Minecraft servers running.

Pterodactyl panels are separate. They belong to the [Remote tab](/servermultiplexor/05-remote-servers).

## Requirements

| Computer | Needs |
|---|---|
| This computer | The OpenSSH client (`ssh`) |
| Linux machine | An SSH server, x64 or ARM64, and a glibc distribution such as Debian, Ubuntu, or Fedora |
| macOS machine | **Remote Login** turned on in the sharing settings |
| Windows machine | The OpenSSH Server feature |

Set up SSH keys first. Multiplexor never asks for a password, so `ssh user@host` has to work without one. Hosts and keys from `~/.ssh/config` are used, and a key with a passphrase works through `ssh-agent`.

## Reach a machine behind a router

On the same network, or with a public address, a machine needs nothing else. For a computer behind a router elsewhere, use one of these:

- Forward a port on the router to the SSH port of the machine, then add it with that port: `user@home.example.com:2222`. Turn off password logins on its SSH server first.
- Connect through another machine that both sides can reach, such as a rented server. This needs no change on the router.
- Use a VPN such as WireGuard or Tailscale and add the machine by its VPN address.

To connect through a rented server, keep this command running on the computer behind the router:

```bash
ssh -N -R 2200:localhost:22 user@droplet.example.com
```

Then describe the route in `~/.ssh/config` on this computer, and add the machine as `user@home`:

```none
Host droplet
  HostName droplet.example.com
  User user

Host home
  HostName localhost
  Port 2200
  ProxyJump droplet
```

## Add a machine

Open the **Workspace** menu (`w`) and choose **Add machine**, or run:

```bash
./start.sh machine add droplet root@203.0.113.10
```

Multiplexor shows the fingerprint of the machine's host key and asks once whether to trust it. Compare it with the one your provider shows, or the one `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` prints on that machine. If the key changes later, Multiplexor refuses to connect.

Setup then does what is missing:

1. It looks for a workspace in `~/Multiplexor` and `~/ServerMultiplexor`, then in `/opt/multiplexor` on Linux and macOS or `\Multiplexor` on the system drive on Windows. Without one, it creates `~/Multiplexor`.
2. It installs the same Multiplexor build that this computer runs.
3. It installs Java 25 inside the workspace if no Java is found, or if the one it finds is older and no server uses it yet. It installs `tmux` through the package manager. If the package manager needs a password, it prints the command to run there.
4. With a `root@` login, it creates a user named `multiplexor` that accepts the same SSH keys, so that Minecraft servers do not run as root.
5. On Linux machines with a public address, it offers to block the RCON ports. RCON uses the game port plus 10000 and sends its password unencrypted.

The firewall rule covers TCP ports 35565 to 36564, which belong to game ports 25565 to 26564. Block the matching port yourself for a server outside that range.

| Option of `machine add` | Purpose |
|---|---|
| `--identity <path>` | Use this private key |
| `--workspace <path>` | Use or create the workspace at this absolute path |
| `--host-key <SHA256:...>` | Accept only this host key, without asking |

## In the dashboard

With at least one machine, the list has a heading for each computer. Sorting works inside each group, and the filter also matches machine names.

```none
|   [ ] Server          Type      State     Port    Version        Players  |
| This Mac                        1/2 up                                    |
| > [ ] paper-dev       PLUGIN    running   25565   Paper 26.3     2/20     |
|   [ ] fabric-dev      FABRIC    stopped   25567   26.3                    |
| droplet                         1/1 up                                    |
|   [ ] lobby           PLUGIN    running   25565   Paper 26.3     4/50     |
| pc                              offline   Connection refused              |
|   [ ] survival        PLUGIN    offline   25565   Paper 26.3              |
```

Server cards, consoles, charts, backups, and addons work as they do for local servers. You can check servers on several machines and start, stop, or delete them together. **New server** has a **Machine** field, and the **Workspace** menu acts on the machine of the selected server.

These actions exist only for servers on this computer: opening the folder, **Push to Remote**, bot swarms, and player sessions.

Click a heading, or open the machine under **Workspace**, for these actions:

| Action | Result |
|---|---|
| **Connect** | Try an offline machine again right away |
| **Check** | Test the connection, version, Java, `tmux`, free disk space, and whether RCON can be reached from this computer |
| **Update Multiplexor** | Install the build that this computer runs, and Java if it is missing |
| **Rename** | Change the name in the list |
| **Remove** | Forget the machine. Its servers and files stay there |

An offline machine keeps its rows, and their actions are blocked. Multiplexor reconnects by itself, waiting between 2 and 60 seconds. An action that was running finishes on a Linux or macOS machine, and the list shows the result after reconnecting. On Windows, the action ends with the connection. Running Minecraft servers stay up on every system.

Both computers need the same Multiplexor version. A machine with another one shows `update needed`, and its actions stay blocked until you choose **Update Multiplexor**.

## Commands

| Command | Behavior |
|---|---|
| `machine list [--json]` | List the machines with login, system, and workspace |
| `machine add <name> <user@host[:port]> [options]` | Set up a machine and save it |
| `machine check <machine>` | Test a machine |
| `machine update <machine>`, `machine update --all` | Install the build that this computer runs. `--all` skips machines it cannot reach and reports them |
| `machine rename <machine> <name>` | Change the name |
| `machine remove <machine>` | Forget the machine |
| `machine copy <server> --to <machine\|local> [--as <name>]` | Copy a stopped server |

The global option `--machine <name>` runs a command on another machine:

```bash
./start.sh --machine droplet instance list
./start.sh --machine droplet runtime start lobby
./start.sh --machine droplet runtime console lobby
```

Dashboard commands name such a server with its machine, as in `/start droplet:lobby`. A name without a machine always means a server on this computer.

## Copy a server to another machine

Stop the server, open its card, and choose **Copy to machine** (`h`). Or run:

```bash
./start.sh machine copy lobby --to droplet
./start.sh machine copy droplet:lobby --to local --as lobby-copy
./start.sh machine copy pc:fabric/survival --to droplet
```

Add the server type, as in `fabric/survival`, for a server outside the active consumer. A copy between two other machines passes through this computer.

The original stays as it is. The copy contains the worlds, plugins or mods, configuration, server jar, heap, and JVM flags. Logs, crash reports, and session locks stay behind, and linked files arrive as real files. Multiplexor compares every file by checksum, and the server appears on the other machine only when all of them match.

A copied server is isolated, so shared drop-ins there do not change it. It gets another port if its own is taken, and it uses the Java of the new machine. Servers in a Velocity network cannot be copied.

The copy runs in the background and shows its progress in the list. To stop it, open the server's menu and choose **Stop copying**. Copying it again to the same name continues with the files that are missing. Multiplexor deletes unfinished copies after seven days.

## Send built plugins

A [project destination](/servermultiplexor/13-project-builds#named-destinations) can be a server or the shared drop-ins of another machine:

```bash
./start.sh projects destination droplet-dropins --dropins --machine droplet --platform plugin --mc 26.3
./start.sh projects destination droplet-lobby --instance lobby --machine droplet
```

The projects build on this computer. After each build, Multiplexor uploads the jars, and the other machine installs them with the same rules as a local delivery: a server has to be stopped and unlocked. If the machine is offline, the build succeeds with a warning. Send the jars later with `projects deploy --to droplet-dropins`.

[All Multiplexor documentation](/servermultiplexor)
