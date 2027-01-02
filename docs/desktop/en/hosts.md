---
title: Connect hosts
search: Connect SSH hosts from ~/.ssh/config and WSL
description: Connect your own machine and SSH hosts, prepare them for agents, and use kept shells, character encodings, WSL, hiding and deleting.
---
A host is a machine that runs your agents and terminals. Your own machine needs no SSH; every other host is reached directly over standard SSH. There is no relay server in between.

## Connect {#connect}

The hosts in `~/.ssh/config` are listed from the start. Choose “Connect”. If the host has no stagent yet, it is installed for you. Hosts you haven't connected yet are gathered under “Not connected”, which you can fold.

![The list: three hosts under “not connected” below the local machine, each with a connect button on its right](/desktop/img/docs/hosts-list-en.webp "300x624")

The first time, you see the fingerprint of the host's key and decide whether to trust it. If the key of a host you trusted changes, the app does not connect.

From `~/.ssh/config`, the app reads `Include`, `ProxyJump`, `IdentityFile` and `IdentityAgent`. It does not support `Match`, `ProxyCommand` or `%` tokens, and marks hosts that use them.

## Add a connection {#add}

To add a host that is not in `~/.ssh/config`, use the add button (+) to the right of “By status” and “By host”.

- Enter a name, host, port and user. The key file and password are optional.
- Passwords go into the OS keychain (Keychain on Mac, Credential Manager on Windows), never into the app's files. On Linux they cannot be saved: leave the password empty, and you are asked for it when you connect.
- “Commands on connect” are sent in order once the shell opens. If “Commands on reconnect” is empty, the same ones are sent again.
- For servers that only know old ciphers, choose “Allow legacy algorithms for this connection only”.

![The “Add connection” form with its name, host, port and user fields and the commands on connect](/desktop/img/docs/hosts-add-en.webp "428x737")

To change a connection later, choose “Edit” from the right-click menu of its row or under “Hosts” in the settings. Hosts from the mobile app or from Orca can be [imported together](import).

## Prepare a host {#prepare}

This lets agents started in your usual terminal appear in the list and report states such as “Needs approval”. Do it once per host.

1. Open the host page from the host's heading.
2. Under “Prepare this host”, choose “Make the agents on this host available”.
3. Check the list of files to change, then choose “Set up”.

It supports bash, zsh, fish and PowerShell. Agents in terminals that were already open do not appear, so start them again in a new terminal.

Including “MCP” lets an agent [hand work to other agents](relay#delegation). Leave it out if you don't need it. “Remove the preparation of this host” undoes everything.

stagent is open source under the MIT license. What it puts on your host, what it changes, where it connects and how to remove it are also in [its README](https://github.com/obutora/stagent#what-it-does-on-your-host). The SSH Term apps themselves are not open source.

## Kept shells {#kept-shells}

A kept shell keeps running on the host when you close the app or lose the connection. Reconnect and carry on where you were.

Turn it on or off with “Keep shells running on the host (persistent shell)” on the host page. It is on for your own machine and off for SSH hosts at first.

If a Linux host stops your programs when you log out, the preparation offers “Keep running after logout”.

## Character encoding {#encoding}

Some old servers and network devices do not use UTF-8, and their text comes out garbled. For those, pick the host's encoding under “Character encoding” in “Overview” on the host page. The app does not detect it. It is UTF-8 at first, and a change applies to the terminals you open next. Your own machine does not have this setting.

You can choose UTF-8, Shift_JIS (CP932), EUC-JP, EUC-KR (CP949), GB18030 or Big5.

- Only what goes through the terminal is converted. File names and files in the [filer](filer) stay UTF-8.
- Text with characters the encoding does not have, such as emoji, is not sent, and the app tells you.
- [Kept shells](#kept-shells) work only with UTF-8, because stagent does. With another encoding you get a plain SSH shell, which ends when the connection drops.

## The host page {#host-page}

Open it from the host's heading. Its tabs are:

![The page of the host build-linux, with its tabs along the top and “Overview” open](/desktop/img/docs/hosts-page-en.webp "800x612")

| Tab | What it is for |
|---|---|
| Overview | Preparation, kept shells, the folder for new terminals, the [character encoding](#encoding), disconnecting, removing stagent |
| Tasks | Listing and cleaning up [tasks](tasks) |
| Worktrees | Listing and removing [worktrees](tasks#worktrees) |
| Scheduled runs | Creating [scheduled runs](schedules) and reading their history |
| Stopped agents and shells | Bringing back what [stopped](terminal#restore) with a reboot (not on Windows hosts) |
| Not shown here | Agents the list cannot show, with the reason and what to do |
| Past conversations | Reading and continuing [ended conversations](chat#past) |
| Port forwards | [Forwarding ports](ports) (remote hosts only) |

## Run on WSL {#wsl}

On a Windows host, “Run on” on the host page chooses between Windows and a WSL distribution. Agents, kept shells and terminals then run there. The [filer](filer) does not work on a host set to WSL.

Without “Keep WSL running”, WSL stops a little after you disconnect, and the kept shells go with it.

## Disconnect, hide, delete {#remove}

| Action | What happens |
|---|---|
| Disconnect | The app stops watching the host. Agents and kept shells keep running there |
| Hide | The host leaves the list. Bring it back under “Hosts” in the settings |
| Delete connection… | Deletes a connection saved in the app, with its password. For a host in `~/.ssh/config`, you choose between hiding it and deleting it from the config too (a backup is kept) |
| Remove stagent | Deletes stagent and its data from the host. It deletes nothing while an agent or kept shell is running. This also affects the mobile app: agents, kept shells and scheduled runs stop working on that host |

Hide and delete are in the right-click menu of the host's row. Drag hosts to reorder them.

When you stop using the app, [“Leave SSH Term”](leave) in the settings shows what stays and what goes, and cleans up host by host.

<!-- digest -->
- Your own machine needs no SSH; remote hosts are reached directly over SSH. The first connection installs stagent (`~/.ssh-term/agent`).
- Reads `~/.ssh/config` (Include, ProxyJump, IdentityFile, IdentityAgent). Match, ProxyCommand and % tokens are not supported.
- Add a host: the add button (+) above the list. Change it later with “Edit” in its right-click menu. Passwords go into the OS keychain (not on Linux: leave the field empty there). Commands on connect and reconnect can be set.
- Prepare a host: once, on the host page. It adds shell settings (bash, zsh, fish, PowerShell) and agent hooks so agents from your usual terminal appear in the list. Start agents again in a new terminal afterwards.
- Kept shells keep running on the host after the app closes. On by default for your own machine, off for SSH hosts.
- Character encoding: in “Overview” on an SSH host's page (UTF-8 by default, not detected). Shift_JIS (CP932), EUC-JP, EUC-KR (CP949), GB18030 or Big5. It applies to terminals opened next, and to the terminal only; the filer stays UTF-8. Text with characters the encoding lacks is not sent, and the app says so. Anything but UTF-8 means a plain SSH shell, not a kept one.
- A Windows host can run everything in WSL (“Run on”), but then the filer is not available.
- Disconnecting, hiding or deleting a connection never stops agents or kept shells. “Remove stagent” does make agents, kept shells and scheduled runs unavailable, for the mobile app too; it deletes nothing while something runs. When you stop using the app, clean up each host with “Leave SSH Term” in the settings.
- stagent is open source under the MIT license (github.com/obutora/stagent); the apps are not.
